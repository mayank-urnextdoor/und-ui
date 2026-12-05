---
'@und-ui/cli': minor
---

New package `@und-ui/cli` with the `und` command: `und init` detects the stack (plain HTML, PHP, Vite, React, Next, Vue, Angular, Svelte, Solid) and writes a setup that loads only what is used plus an UND UI block in `AGENTS.md`; `und add` prints (or installs) per-component imports; `und docs` and `und list` show component APIs offline; `und template list|show|add` copies page templates; `und theme list|create` makes a theme from a brand colour; `und doctor` checks an install. Every command takes `--json` for coding agents, and the package ships `llms.txt` and `llms-full.txt`. The repository also adds `AGENTS.md` and an `und-ui` agent plugin for Claude Code and Codex.
