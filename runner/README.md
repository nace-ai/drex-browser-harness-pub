# nace-browser

![Drex Browser Use, by Nace.AI: tell it the task, Drex makes the clicks. An LLM plans the steps and Drex Max makes each move on the page, then the run stops before checkout.](https://raw.githubusercontent.com/nace-ai/drex-browser-harness-pub/main/docs/assets/hero-light.webp)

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

Setup for Claude Code, Codex, pi, Cursor, OpenCode, Hermes and other MCP clients:
https://github.com/nace-ai/drex-browser-harness-pub#-add-it-to-your-agent. Full documentation:
https://github.com/nace-ai/drex-browser-harness-pub/blob/main/docs/runner.md

## Community

For questions or support, reach out in the Nace Discord: https://discord.com/invite/nace-ai

[![Join the Nace Discord][nace-discord-badge]][nace-discord] [![Follow Nace on X][nace-x-badge]][nace-x] [![Nace AI on LinkedIn][nace-linkedin-badge]][nace-linkedin]

[nace-discord]: https://discord.com/invite/nace-ai
[nace-x]: https://x.com/NaceAI
[nace-linkedin]: https://www.linkedin.com/company/nace-ai/
[nace-discord-badge]: https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white
[nace-x-badge]: https://img.shields.io/badge/X-%40NaceAI-000000?logo=x&logoColor=white
[nace-linkedin-badge]: https://img.shields.io/badge/LinkedIn-Nace%20AI-0A66C2?logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0iI2ZmZiIgZD0iTTIwLjQ0NyAyMC40NTJoLTMuNTU0di01LjU2OWMwLTEuMzI4LS4wMjctMy4wMzctMS44NTItMy4wMzctMS44NTMgMC0yLjEzNiAxLjQ0NS0yLjEzNiAyLjkzOXY1LjY2N0g5LjM1MVY5aDMuNDE0djEuNTYxaC4wNDZjLjQ3Ny0uOSAxLjYzNy0xLjg1IDMuMzctMS44NSAzLjYwMSAwIDQuMjY3IDIuMzcgNC4yNjcgNS40NTV2Ni4yODZ6TTUuMzM3IDcuNDMzYy0xLjE0NCAwLTIuMDYzLS45MjYtMi4wNjMtMi4wNjUgMC0xLjEzOC45Mi0yLjA2MyAyLjA2My0yLjA2MyAxLjE0IDAgMi4wNjQuOTI1IDIuMDY0IDIuMDYzIDAgMS4xMzktLjkyNSAyLjA2NS0yLjA2NCAyLjA2NXptMS43ODIgMTMuMDE5SDMuNTU1VjloMy41NjR2MTEuNDUyek0yMi4yMjUgMEgxLjc3MUMuNzkyIDAgMCAuNzc0IDAgMS43Mjl2MjAuNTQyQzAgMjMuMjI3Ljc5MiAyNCAxLjc3MSAyNGgyMC40NTFDMjMuMiAyNCAyNCAyMy4yMjcgMjQgMjIuMjcxVjEuNzI5QzI0IC43NzQgMjMuMiAwIDIyLjIyMiAwaC4wMDN6Ii8%2BPC9zdmc%2BCg%3D%3D
