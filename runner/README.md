# nace-browser

`nace-browser` runs the Drex Browser Use agent in a local Chromium, for coding agents: a CLI and an MCP server over the
same run. Drex Max makes the clicks and keystrokes; an LLM (Claude Haiku 5.5 by default) plans, reads and checks.

```bash
npm install -g @nace-ai/browser
nace-browser install          # Playwright's Chromium, once (about 170 MB)
# with DREX_API_KEY and ANTHROPIC_API_KEY set in your shell profile:
nace-browser run "What is the top story?" --url https://news.ycombinator.com --json
claude mcp add --scope user nace-browser -- nace-browser mcp
```

You need Node 20 or later. A Drex API key comes from [console.nace.ai](https://console.nace.ai/dashboard/api-keys).

- `run --json` and the MCP tool `browser_task` return the same result shape.
- A best-effort guard denies recognized risky clicks; `--allow-risky` disables it on the CLI. Unrecognized clicks
  and Enter can still send, pay, delete or order. Use only tasks and accounts where you authorize those effects.
- Two agents are packaged: `loop`, an LLM-driven agent (the default), and `default`, the agent as it has worked.
  `--mode default` on `run` and `mcp` (or `NACE_BROWSER_MODE=default`) selects the older agent; an unknown mode is an error. The result's `agent_mode`
  says which agent ran.
  The loop's page reads run the LLM's JavaScript sealed: in an isolated world with no way to the page's own code, the
  network or the page's address, every request the tab makes failed while it runs, and off-site navigations nobody
  started blocked after it (README, Loop mode). One residual is accepted: a read can still remove or reorder a select's
  existing options.
- Sign-ins and CAPTCHAs end the run; `nace-browser login URL` opens a window to sign in once per profile.
- Profiles live in `~/.nace/browser/profiles/<name>`, one run at a time each; `--temp-profile` uses a throwaway one.
- Keys come only from the environment and are never written to disk. Keep them out of MCP config files.

Full documentation, with setups for Claude Code, Codex, Cursor, Hermes and Pi:
https://github.com/nace-ai/drex-browser-harness-pub/blob/main/docs/runner.md
