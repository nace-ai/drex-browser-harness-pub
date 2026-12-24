import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { agentMayRead, agentRunOver, checkAgentUrl } from "../src/agent-access.ts";
import { PAIRING_VERSION, newCode, proof, randomToken } from "../src/pairing.ts";

const dir = await mkdtemp(join(tmpdir(), "bridge-safety-"));
await build({
  entryPoints: [join(resolve("src"), "bridge.ts")],
  outfile: join(dir, "bridge.mjs"),
  bundle: true,
  platform: "node",
  format: "esm",
  packages: "external",
});
const { createBridge } = await import(pathToFileURL(join(dir, "bridge.mjs")));
await rm(dir, { recursive: true, force: true });

test("a coding agent's run always asks before a risky action", () => {
  assert.equal(agentRunOver("a page", undefined).approvals, true);
  assert.equal(agentRunOver(undefined, false).approvals, true);
  assert.deepEqual(agentRunOver("x", true), { report: { expect: "x" }, approvals: true, planning: true });
});

test("a coding agent reads only the tabs its runs opened or worked in", () => {
  const seen = new Set([7, 12]);
  assert.equal(agentMayRead(7, seen), true);
  assert.equal(agentMayRead(12, seen), true);
  assert.equal(agentMayRead(3, seen), false); // the person's own tab
  assert.equal(agentMayRead(3, new Set()), false);
});

test("checkAgentUrl allows only http(s) URLs and rejects non-web schemes and non-strings", () => {
  assert.equal(checkAgentUrl("http://localhost:3000/signup"), "http://localhost:3000/signup");
  assert.equal(checkAgentUrl("HTTPS://EXAMPLE.COM/app?a=1"), "https://example.com/app?a=1");
  for (const bad of [
    "file:///etc/passwd",
    "javascript:alert(1)",
    "chrome://settings",
    "chrome-extension://abcdefghijklmnopabcdefghijklmnop/sidepanel.html",
    "data:text/html,<h1>x</h1>",
    "about:blank",
    "not a url",
    "",
    null,
    undefined,
    123,
    {},
  ]) {
    assert.throws(() => checkAgentUrl(bad), /http or https/, String(bad));
  }
});

test("bridge openTab allows only http(s) URLs before touching chrome.tabs, and excludes file: tabs", async (t) => {
  const prevChrome = globalThis.chrome;
  const prevWebSocket = globalThis.WebSocket;
  const created = [];
  const updated = [];
  const runs = [];
  const tabsById = new Map([[99, { id: 99, title: "Local", url: "file:///etc/passwd", active: false }]]);
  let lastOpenedId = 10;
  let lastSock = null;
  let pendingReply = null;
  const listeners = new Set();

  class FakeWebSocket {
    static OPEN = 1;
    static CLOSED = 3;
    readyState = 1;
    sent = [];
    constructor() {
      lastSock = this;
      queueMicrotask(() => this.onopen?.());
    }
    send(raw) {
      const msg = JSON.parse(raw);
      this.sent.push(msg);
      if (pendingReply && msg.id === pendingReply.id) {
        const resolve = pendingReply.resolve;
        pendingReply = null;
        resolve(msg);
      }
    }
    close() {
      this.readyState = FakeWebSocket.CLOSED;
      this.onclose?.();
    }
  }

  globalThis.WebSocket = FakeWebSocket;
  globalThis.chrome = {
    runtime: { getManifest: () => ({ version: "0.1.10" }) },
    windows: { getLastFocused: async () => ({ id: 1 }) },
    tabs: {
      get: async (id) => {
        if (!tabsById.has(id)) throw new Error("No tab");
        return tabsById.get(id);
      },
      create: async (opts) => {
        created.push(opts.url);
        const tab = { id: ++lastOpenedId, title: "Created", url: opts.url, active: !!opts.active };
        tabsById.set(tab.id, tab);
        return tab;
      },
      update: async (id, opts) => {
        updated.push({ id, url: opts.url });
        const tab = { ...(tabsById.get(id) ?? { id, title: "Updated" }), url: opts.url, active: !!opts.active };
        tabsById.set(id, tab);
        return tab;
      },
      query: async () => [...tabsById.values()],
      onUpdated: {
        addListener: (fn) => {
          listeners.add(fn);
          queueMicrotask(() => fn(lastOpenedId, { status: "complete" }));
        },
        removeListener: (fn) => listeners.delete(fn),
      },
    },
  };

  const code = newCode();
  const bridge = createBridge({
    run: async (task) => {
      runs.push(task);
      return {
        status: "done",
        record: [],
        totals: { drexUsd: 0, llmUsd: 0, drexMoves: 0, llmMoves: 0, seconds: 0.1 },
        report: { url: tabsById.get(lastOpenedId)?.url ?? "", title: "Page" },
      };
    },
    busy: () => false,
    agentTab: () => 99,
    onState: () => {},
  });
  t.after(() => {
    bridge.set(false);
    globalThis.chrome = prevChrome;
    globalThis.WebSocket = prevWebSocket;
  });

  bridge.set(true, code);
  await new Promise((r) => setTimeout(r, 10));
  const serverNonce = randomToken();
  await lastSock.onmessage({ data: JSON.stringify({ type: "challenge", v: PAIRING_VERSION, nonce: serverNonce }) });
  const auth = lastSock.sent.find((m) => m.type === "auth");
  assert.ok(auth);
  await lastSock.onmessage({
    data: JSON.stringify({
      type: "welcome",
      v: PAIRING_VERSION,
      proof: await proof(code, "server", serverNonce, auth.nonce),
    }),
  });
  assert.equal(bridge.connected(), true);

  let nextId = 1;
  const call = (method, params) =>
    new Promise((resolve) => {
      const id = nextId++;
      pendingReply = { id, resolve };
      void lastSock.onmessage({ data: JSON.stringify({ id, method, params }) });
    });

  for (const url of [
    "file:///etc/passwd",
    "javascript:alert(1)",
    "chrome://settings",
    "chrome-extension://abcdefghijklmnopabcdefghijklmnop/sidepanel.html",
    "data:text/html,<h1>x</h1>",
    "not a url",
    "",
  ]) {
    const reply = await call("run", { task: "check", url });
    assert.match(reply.error ?? "", /http or https/, JSON.stringify(url));
  }
  assert.deepEqual(created, []);
  assert.deepEqual(updated, []);
  assert.deepEqual(runs, []);

  // valid http: creates ownTab, valid https: reuses it via tabs.update
  const r1 = await call("run", { task: "first", url: "http://localhost:3000/signup" });
  assert.equal(r1.error, undefined);
  assert.equal(r1.result.status, "done");
  const r2 = await call("run", { task: "second", url: "https://example.com/app" });
  assert.equal(r2.error, undefined);
  assert.equal(r2.result.status, "done");
  assert.deepEqual(created, ["http://localhost:3000/signup"]);
  assert.deepEqual(updated, [{ id: 11, url: "https://example.com/app" }]);
  assert.equal(runs.length, 2);

  // file:// tabs are never listed or readable through the bridge even if marked as agentTab
  const tabsReply = await call("tabs", {});
  assert.equal(tabsReply.error, undefined);
  assert.equal(
    tabsReply.result.some((tab) => tab.url.startsWith("file:")),
    false,
  );
  const readReply = await call("read", { tab_id: 99 });
  assert.match(readReply.error ?? "", /can't look at file:/);
});
