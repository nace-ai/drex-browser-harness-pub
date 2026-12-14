<a href="https://nace.ai"><img src="docs/assets/hero-light.webp#gh-light-mode-only" alt="Drex Browser Use, by Nace.AI: tell it the task, Drex makes the clicks. The task 'Order me some burger and diet coke on Tuesday morning' comes in. An LLM plans four steps: search, schedule, choose, add. Drex, a pixel T-rex, hops from control to control on a mock food-delivery page: it types 'burger', picks Tuesday delivery, opens a store, adds a Double Cheeseburger, ticks Diet Coke and adds it to the cart, while the run log fills with its moves. The LLM checks the cart, and the run stops before checkout. The real DoorDash run it follows took 16 moves, all by Drex Max, for $0.006."></a>
<a href="https://nace.ai"><img src="docs/assets/hero-dark.webp#gh-dark-mode-only" alt="Drex Browser Use, by Nace.AI: tell it the task, Drex makes the clicks. The task 'Order me some burger and diet coke on Tuesday morning' comes in. An LLM plans four steps: search, schedule, choose, add. Drex, a pixel T-rex, hops from control to control on a mock food-delivery page: it types 'burger', picks Tuesday delivery, opens a store, adds a Double Cheeseburger, ticks Diet Coke and adds it to the cart, while the run log fills with its moves. The LLM checks the cart, and the run stops before checkout. The real DoorDash run it follows took 16 moves, all by Drex Max, for $0.006."></a>

<p>
  <a href="https://www.npmjs.com/package/@nace-ai/browser"><img src="https://img.shields.io/npm/v/@nace-ai/browser?logo=npm&label=npm&color=CB3837" alt="@nace-ai/browser on npm"></a>
  <a href="https://github.com/nace-ai/drex-browser-harness-pub/actions/workflows/check.yml"><img src="https://github.com/nace-ai/drex-browser-harness-pub/actions/workflows/check.yml/badge.svg" alt="Checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license"></a>
  <a href="https://discord.com/invite/nace-ai"><img src="https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white" alt="Nace on Discord"></a>
  <a href="https://x.com/NaceAI"><img src="https://img.shields.io/badge/X-%40NaceAI-000000?logo=x&logoColor=white" alt="Nace on X: @NaceAI"></a>
  <a href="https://www.linkedin.com/company/nace-ai/"><img src="https://img.shields.io/badge/LinkedIn-Nace%20AI-0A66C2?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwLjQ0NyAyMC40NTJoLTMuNTU0di01LjU2OWMwLTEuMzI4LS4wMjctMy4wMzctMS44NTItMy4wMzctMS44NTMgMC0yLjEzNiAxLjQ0NS0yLjEzNiAyLjkzOXY1LjY2N0g5LjM1MVY5aDMuNDE0djEuNTYxaC4wNDZjLjQ3Ny0uOSAxLjYzNy0xLjg1IDMuMzctMS44NSAzLjYwMSAwIDQuMjY3IDIuMzcgNC4yNjcgNS40NTV2Ni4yODZ6TTUuMzM3IDcuNDMzYy0xLjE0NCAwLTIuMDYzLS45MjYtMi4wNjMtMi4wNjUgMC0xLjEzOC45Mi0yLjA2MyAyLjA2My0yLjA2MyAxLjE0IDAgMi4wNjQuOTI1IDIuMDY0IDIuMDYzIDAgMS4xMzktLjkyNSAyLjA2NS0yLjA2NCAyLjA2NXptMS43ODIgMTMuMDE5SDMuNTU1VjloMy41NjR2MTEuNDUyek0yMi4yMjUgMEgxLjc3MUMuNzkyIDAgMCAuNzc0IDAgMS43Mjl2MjAuNTQyQzAgMjMuMjI3Ljc5MiAyNCAxLjc3MSAyNGgyMC40NTFDMjMuMiAyNCAyNCAyMy4yMjcgMjQgMjIuMjcxVjEuNzI5QzI0IC43NzQgMjMuMiAwIDIyLjIyMiAwaC4wMDN6Ii8%2BPC9zdmc%2BCg%3D%3D" alt="Nace AI on LinkedIn"></a>
</p>

[Quick start](#-quick-start) · [Your agent](#-add-it-to-your-agent) · [How it compares](#-how-it-compares) ·
[Benchmarks](#-benchmarks) · [How it works](#-how-it-works) · [Safety](#-safety) · [Docs](#documentation)

Your coding agent can write code, but it can't use a website. **Drex Browser Use** gives it a browser. Describe a task
in plain words; it clicks, types and reads in a real Chromium and hands back what it found.

- **[Drex Max](https://console.nace.ai/docs) makes the moves.** Nace's decision model picks each click, keystroke and
  scroll from the page's controls and a screenshot, for a fraction of a cent a move.
- **An LLM helps.** It plans the task, reads pages and checks the result: Claude Haiku 5.5 by default, or
  [another model](#models).
- **It stops before risky clicks** such as pay, send, delete or place an order, never types passwords, and hands
  sign-ins and CAPTCHAs back to you.

It works in **Claude Code**, **Codex**, **pi**, **Cursor**, **OpenCode**, **Hermes** and any other MCP client, from a
shell, and as a Chrome side panel for people. Install it from npm: [`@nace-ai/browser`](https://www.npmjs.com/package/@nace-ai/browser).

<img alt="A real run of Drex Browser Use, sped up 5 times: given the task 'Order me some burger and diet coke on Tuesday morning', it searches DoorDash for burgers, schedules delivery for Tuesday, opens McDonald's, picks a Double Cheeseburger, adds a Diet Coke and adds the order to the cart, in 16 moves and $0.006 of model cost. It stops at the cart." src="docs/assets/demo.webp">

<sub>A real run, sped up 5×: one sentence fills a DoorDash cart and the run stops before checkout. All 16 moves were
Drex Max's; $0.006 of model cost.</sub>

## ⚡ Quick start

**1. Get a Drex key.** Sign in at https://console.nace.ai/dashboard and create one under **API Keys**. New accounts
start with a $5 credit.

**2. Get an LLM key.** The default model, Claude Haiku 5.5, needs an Anthropic key from the
[Claude Console](https://console.anthropic.com/). OpenAI, Google, Fireworks and OpenRouter work too: see
[Models](#models).

**3. Put both in your shell profile** (`~/.zshrc`, `~/.bashrc`), so every agent you start from a shell has them:

```bash
export DREX_API_KEY=nace_sk_...
export ANTHROPIC_API_KEY=sk-ant-...
```

Keep keys out of MCP config files and project files. To read them from your OS keychain instead, see
[docs/auth.md](docs/auth.md).

**4. Install the runner** (Node 20 or later):

```bash
npm install -g @nace-ai/browser   # puts nace-browser on your PATH
nace-browser install              # Chromium for the runner, once (about 170 MB)
```

**5. Try it from a shell:**

```bash
nace-browser run "What is the top story? Give its title and points." --url https://news.ycombinator.com --json
```

It prints the result as JSON (`status`, `answer_text`, `outcome`) and saves the run log and a final screenshot under
`~/.nace/browser/runs/`. Then add it to your agent.

## 🔌 Add it to your agent

The MCP server is `nace-browser mcp`. It has three tools: `browser_task`, `browser_login` and `browser_profiles`
([docs/mcp-tools.md](docs/mcp-tools.md)). Start your agent from a shell that has the keys. A task takes from a few
seconds to a few minutes, and the server reports progress after every move.

**Claude Code**

```bash
claude mcp add --scope user nace-browser -- nace-browser mcp
```

Or install the plugin, which adds the same server and a short skill that tells Claude when to use the browser:

```bash
claude plugin marketplace add nace-ai/drex-browser-harness-pub
claude plugin install nace-browser@drex-browser
```

**Codex.** Add to `~/.codex/config.toml`. Codex passes a server only the variables in `env_vars`, and its default tool
timeout is 60 seconds:

```toml
[mcp_servers.nace-browser]
command = "nace-browser"
args = ["mcp"]
env_vars = ["DREX_API_KEY", "ANTHROPIC_API_KEY"]
tool_timeout_sec = 900
```

**pi**

```bash
pi mcp add nace-browser -- nace-browser mcp
pi mcp list   # nace-browser: connected, 3 tools
```

**Cursor.** Add to `~/.cursor/mcp.json`. On macOS, start Cursor from a shell (`cursor .`) so it sees your keys:

```json
{
  "mcpServers": {
    "nace-browser": {
      "command": "nace-browser",
      "args": ["mcp"],
      "env": { "DREX_API_KEY": "${env:DREX_API_KEY}", "ANTHROPIC_API_KEY": "${env:ANTHROPIC_API_KEY}" }
    }
  }
}
```

**OpenCode.** Add to `opencode.json` in a project, or `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "nace-browser": { "type": "local", "command": ["nace-browser", "mcp"] }
  }
}
```

**Hermes.** Add to `~/.hermes/config.yaml`. Hermes passes a server only the variables under `env`:

```yaml
mcp_servers:
  nace-browser:
    command: nace-browser
    args: ["mcp"]
    env:
      DREX_API_KEY: "${DREX_API_KEY}"
      ANTHROPIC_API_KEY: "${ANTHROPIC_API_KEY}"
    timeout: 900
```

**Any other MCP client.** Start `nace-browser mcp` over stdio, pass it the two keys, and give tool calls a timeout of
at least 900 seconds. An agent without MCP can run `nace-browser run "<task>" --url <start page> --json` from its shell
([docs/runner.md](docs/runner.md#cli)).

Then ask your agent, for example: "Use the browser to find the top story on news.ycombinator.com."

## 🆚 How it compares

Browser MCP servers such as Playwright MCP give your agent's own LLM a tool call per click. Drex Browser Use takes the whole task
in one call and makes the moves with Drex Max.

| | Who picks each click | What you or your agent do | Good for |
| --- | --- | --- | --- |
| **Drex Browser Use** | Drex Max, from the page's controls and a screenshot; an LLM plans and checks | Hand over the task in words, get the answer back | Tasks on real sites, from a coding agent or a side panel |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Your agent's LLM, a tool call per action, from an accessibility snapshot | Drive every step and read every snapshot | Step-by-step control; testing your own pages |
| [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Your agent's LLM, a tool call per action | The same, with DevTools' network, console and performance tools | Debugging and profiling a web app |
| [browser-use](https://github.com/browser-use/browser-use) | Its agent's LLM, each step (by default its own model and a cloud browser) | Write Python around its `Agent` | Browser agents inside Python apps |
| [Stagehand](https://github.com/browserbase/stagehand) | The model you configure, for each `act()` or `extract()` | Write a TypeScript or Python script | Scripted automations that should survive redesigns |
| Your agent writes Playwright code | Your agent's LLM, as code | Let it write and run a script | Tasks where accuracy matters more than cost (below) |

## 📊 Benchmarks

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/benchmarks-dark.png">
  <img alt="Pass rate, model cost of 1,000 tasks and mean time a task, all on Claude Haiku 5.5. WebArena-Verified, 60 new tasks: Drex Browser Use in Loop mode 64% at $5.92 per 1,000 tasks, its default mode 58% at $7.49, Claude Code 78% at $7.53. MiniWoB++, 78 problems: Loop mode 76% at $2.58, default mode 60% at $2.45, Claude Code 84% at $4.35." src="docs/assets/benchmarks-light.png">
</picture>

We compared Drex Browser Use with Claude Code writing Playwright scripts, both on Claude Haiku 5.5, on the same tasks
and machine.

- **Claude Code is more accurate:** 78% against 64% on WebArena-Verified, and 84% against 76% on MiniWoB++.
- **Drex Browser Use costs less:** 21% less a task on WebArena-Verified and 41% less on MiniWoB++.
- **Loop mode, the runner's default, beats the older default mode:** 76% against 60% on MiniWoB++.

Measured on Drex Browser Use 0.1.6 and Claude Code 2.1.289. On 43 further WebArena-Verified tasks we had not tuned on,
Loop mode passed 70% and Claude Code 80%. Methodology, intervals and per-site results: [docs/evals.md](docs/evals.md).

## 🧠 How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/how-it-works-dark.png">
  <img alt="How Drex Browser Use works. Drex Max, a small decision model, takes the actions: it picks each click, keystroke and scroll from the page's controls, for a fraction of a cent, and hands a move to the LLM only when it is unsure or stuck. An LLM helps: it plans the task, reads the pages and checks the result (Claude Haiku 5.5 by default, or a model from OpenAI, Google, OpenRouter or Fireworks). Pay, send, delete, publish and order clicks stop for approval; it never types passwords, and it hands sign-ins and CAPTCHAs back to you. The same agent runs as an MCP server or a CLI for coding agents and as a Chrome side panel for people; cloud runs come later." src="docs/assets/how-it-works-light.png">
</picture>

In **Loop mode**, the runner's default, one LLM conversation holds the task. Each turn it reads the page (its text and
controls, a screenshot, or data it pulls out with read-only JavaScript) and hands Drex Max one concrete step, or answers.
Drex Max makes the moves on the page's controls and hands the step back when it is unsure. `--mode default` (or
`NACE_BROWSER_MODE=default`) runs the older agent, where the LLM plans up front; the result's `agent_mode` says which
one ran.

## Models

Drex Max always makes the moves. The LLM that helps is your choice: `--model` on the CLI, `NACE_BROWSER_MODEL` in the
environment of the MCP server (the calling agent can't choose it), or the extension's settings. Only models that read
screenshots and have known prices are offered, because every run is metered and capped in dollars.

| Provider | Model | `--model` | Key |
| --- | --- | --- | --- |
| Anthropic | Claude Haiku 5.5 (default) | `claude-haiku-5-5` | `ANTHROPIC_API_KEY` |
| Anthropic | Claude Sonnet 5.5 | `claude-sonnet-5-5` | `ANTHROPIC_API_KEY` |
| Anthropic | Claude Opus 5.5 | `claude-opus-5-5` | `ANTHROPIC_API_KEY` |
| OpenAI | GPT-6 Luna | `gpt-6-luna` | `OPENAI_API_KEY` |
| Google | Gemini 3.8 Flash | `gemini-3.8-flash` | `GOOGLE_API_KEY` or `GEMINI_API_KEY` |
| Fireworks | GLM-5.3 Flash | `accounts/fireworks/models/glm-5p3-flash` | `FIREWORKS_API_KEY` |
| OpenRouter | Claude Haiku 5.5 | `anthropic/claude-haiku-5.5` | `OPENROUTER_API_KEY` |
| OpenRouter | GPT-6 Luna | `openai/gpt-6-luna` | `OPENROUTER_API_KEY` |

A pricier model raises a run's default cost limit in proportion to its price.

## 🚦 Safety

- **Risky clicks stop the run.** In the runner and the MCP server, a click recognized as pay, send, delete, publish or
  place an order, a click at a point whose target is risky or unknown, a drag, or a bulk action ends the run before it
  with `risky_action_denied`. A person can allow them for one CLI run with `--allow-risky`; the MCP tools can't.
- **The extension asks instead,** with an approval card: Stop, Allow once, or Allow for this task.
- **The guard is best-effort, not a security boundary.** It recognizes risky controls by English words in their
  names. "Submit", "Confirm", "Save", labels in other languages and forms sent with Enter are not caught. Use it only
  on tasks and accounts where you accept that it may send, pay or delete.
- **No credentials are typed.** A sign-in screen or a CAPTCHA ends the run. Sign in once yourself in a visible window
  (`nace-browser login <url>`); later runs on that profile are signed in.
- **Pages are data, not instructions.** Page text reaches the LLM inside markers it is told not to take instructions
  from. This lowers the risk of prompt injection; it does not remove it.
- **Limits.** Each run stops at $0.04, 600 seconds and 20 LLM calls by default. An agent on MCP can lower the limits,
  never raise them.
- **Profiles are separate.** The runner uses browser profiles of its own, never your everyday Chrome profile. A profile
  signed in to a site gives every run on it that session, so keep separate profiles for separate trust.

<details>
<summary><b>Loop mode's sealed page reads, and pairing an agent with the extension</b></summary>

A Loop mode `read` runs sealed: its JavaScript runs in an isolated world, with the network, timers, storage and page
changes taken away, every request the tab makes meanwhile failed, and a read that moved the page taken back. After the
first read, navigating to another site fails unless a step or the person's turn is under way. This is a restriction
and a backstop, not a proof. Three residuals are accepted: a `javascript:` address that code outliving a read
schedules later is logged, not stopped; deferred non-document requests need such code too; and a read can still remove
or reorder a select's existing options ([docs/runner.md](docs/runner.md)).

Pairing a coding agent with the extension (the setting **Let coding agents use Drex**, off by default) gives that agent
runs in your everyday Chrome. Its `drex_tabs`, `drex_read_page` and `drex_screenshot` tools see only the tabs its own
runs opened or worked in. A risky step in a run it starts always ends the run and hands control back. Turn pairing on
only for agents you trust, and prefer the local runner.

</details>

## 🧩 The Chrome extension

For people: a side panel in your everyday Chrome, with approval cards for risky clicks. It is not in the Chrome Web
Store yet; build it from this repository (Node 22.18 or later):

```bash
git clone https://github.com/nace-ai/drex-browser-harness-pub.git drex-browser && cd drex-browser
npm ci
npm run build                  # into dist/; DREX_MODE=loop npm run build for Loop mode
```

Open `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked** and pick `dist/`. Open the side panel
with **Alt+Shift+D**, then enter your Drex key and an LLM key under the gear icon
([docs/extension-settings.md](docs/extension-settings.md)). Chrome shows a "started debugging this browser" bar while
it works; close it, or press **Stop**, to end a run.

## Privacy

Nothing is sent anywhere until you, or an agent you set up, start a task. There is no telemetry or analytics. During a
task, **Drex** (`console.nace.ai`) receives screenshots, the page's controls and nearby text, the task and the moves so
far; **your LLM provider** receives the task, page text, screenshots and controls (in the extension, also your open
tabs' titles and URLs). Settings, profiles and run logs stay on your machine. Details: [docs/privacy.md](docs/privacy.md).

## Limitations

- **Accuracy:** check the answer of a run that matters. Claude Code writing scripts passes more tasks
  ([Benchmarks](#-benchmarks)).
- **Risk detection is English-only and name-based** ([Safety](#-safety)).
- **No Chrome Web Store listing and no cloud runs yet.**
- The runner uses Playwright's Chromium, not branded Google Chrome. Content inside iframes is only partly supported.

<details>
<summary><b>Troubleshooting</b></summary>

| Problem | What to do |
| --- | --- |
| `missing_keys` | The process that started the runner has no `DREX_API_KEY` or LLM key. Set them in your shell profile, start the agent from a new shell, and check that the agent passes them to MCP servers ([Add it to your agent](#-add-it-to-your-agent)). |
| `internal_error` with `invalid x-api-key` or a 401 | A key is wrong or revoked. Check it in [console.nace.ai](https://console.nace.ai/dashboard/api-keys) or your LLM provider's console. |
| `browser_missing` | Run `nace-browser install`. On a bare Linux machine, add `--with-deps` for Chromium's system packages. |
| `extension_missing` | The package is incomplete: reinstall it with `npm install -g @nace-ai/browser`. In a checkout, run `npm run build:release`. |
| `profile_busy` | Another run, or another Chromium, has the profile. Wait, use `--profile <other>` or `--temp-profile`. If no run is going, delete the lock file the message names (`~/.nace/browser/profiles/<name>.lock`). |
| The agent's tool call times out | Raise the agent's MCP tool timeout to 900 seconds. |
| `blocked_login` | Run `nace-browser login <url>`, sign in in the window that opens, close it, and run the task again. |

</details>

## Documentation

| Page | What's in it |
| --- | --- |
| [docs/runner.md](docs/runner.md) | The local runner: the CLI, profiles, the result and more agent setups |
| [docs/mcp-tools.md](docs/mcp-tools.md) | `browser_task`, `browser_login` and `browser_profiles`: arguments, results and errors |
| [docs/auth.md](docs/auth.md) | Keys: where to get them and how to keep them safe |
| [docs/extension-settings.md](docs/extension-settings.md) | Every setting in the Chrome extension |
| [docs/privacy.md](docs/privacy.md) | What data goes where |
| [docs/evals.md](docs/evals.md) | How we measure accuracy and cost, and the latest numbers |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Building from source, the checks and the repository layout |

## 💬 Community

For questions or support, reach out in the Nace Discord: https://discord.com/invite/nace-ai

Share what you ran it on, and what it cost, in the Discord. Drex Browser Use is part of
[Drex](https://github.com/nace-ai/drex-decision-models), Nace's open decision models; Drex Max's
[weights and model page](https://github.com/nace-ai/drex-decision-models/tree/main/models/drex-max-v1) are there.

[![Join the Nace Discord][nace-discord-badge]][nace-discord] [![Follow Nace on X][nace-x-badge]][nace-x] [![Nace AI on LinkedIn][nace-linkedin-badge]][nace-linkedin]

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md). Report vulnerabilities privately, as described in [SECURITY.md](SECURITY.md),
not in a public issue. Changes are recorded in [CHANGELOG.md](CHANGELOG.md).

## Credits

Drex Browser Use is partly built on [browser-use/browser-harness](https://github.com/browser-use/browser-harness) (MIT),
including its site tips, key-by-key typing and background-tab approach. Its license and the upstream commit are kept in
`third_party/`; see [NOTICE](NOTICE). The extension uses the Inter and Geist Mono fonts (SIL Open Font License).

## License

[MIT](LICENSE). The Nace and Drex names and the Nace logo are not covered by the license.

<sub>[Discord](https://discord.com/invite/nace-ai) · [X](https://x.com/NaceAI) · [LinkedIn](https://www.linkedin.com/company/nace-ai/) ·
[npm](https://www.npmjs.com/package/@nace-ai/browser) · [Changelog](CHANGELOG.md) · MIT, © 2026 [Nace AI](https://nace.ai) ·
[Notices](NOTICE)</sub>

[nace-discord]: https://discord.com/invite/nace-ai
[nace-x]: https://x.com/NaceAI
[nace-linkedin]: https://www.linkedin.com/company/nace-ai/
[nace-discord-badge]: https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white
[nace-x-badge]: https://img.shields.io/badge/X-%40NaceAI-000000?logo=x&logoColor=white
[nace-linkedin-badge]: https://img.shields.io/badge/LinkedIn-Nace%20AI-0A66C2?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwLjQ0NyAyMC40NTJoLTMuNTU0di01LjU2OWMwLTEuMzI4LS4wMjctMy4wMzctMS44NTItMy4wMzctMS44NTMgMC0yLjEzNiAxLjQ0NS0yLjEzNiAyLjkzOXY1LjY2N0g5LjM1MVY5aDMuNDE0djEuNTYxaC4wNDZjLjQ3Ny0uOSAxLjYzNy0xLjg1IDMuMzctMS44NSAzLjYwMSAwIDQuMjY3IDIuMzcgNC4yNjcgNS40NTV2Ni4yODZ6TTUuMzM3IDcuNDMzYy0xLjE0NCAwLTIuMDYzLS45MjYtMi4wNjMtMi4wNjUgMC0xLjEzOC45Mi0yLjA2MyAyLjA2My0yLjA2MyAxLjE0IDAgMi4wNjQuOTI1IDIuMDY0IDIuMDYzIDAgMS4xMzktLjkyNSAyLjA2NS0yLjA2NCAyLjA2NXptMS43ODIgMTMuMDE5SDMuNTU1VjloMy41NjR2MTEuNDUyek0yMi4yMjUgMEgxLjc3MUMuNzkyIDAgMCAuNzc0IDAgMS43Mjl2MjAuNTQyQzAgMjMuMjI3Ljc5MiAyNCAxLjc3MSAyNGgyMC40NTFDMjMuMiAyNCAyNCAyMy4yMjcgMjQgMjIuMjcxVjEuNzI5QzI0IC43NzQgMjMuMiAwIDIyLjIyMiAwaC4wMDN6Ii8%2BPC9zdmc%2BCg%3D%3D
