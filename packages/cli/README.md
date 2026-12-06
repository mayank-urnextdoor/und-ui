# @und-ui/cli

The UND UI command line. It sets up a project for any stack, prints the imports for the
components you use, shows component docs offline, copies page templates, creates themes and
checks an install. Every command takes `--json`, so coding agents can use it too.

Node 20 or newer. No runtime dependencies.

```sh
npm install -D @und-ui/cli     # or: npx @und-ui/cli <command>
```

## Commands

| Command                                    | What it does                                                                                                         |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| `und init`                                 | Detects the stack and writes the setup files plus an UND UI block in `AGENTS.md`                                     |
| `und add <component...>`                   | Prints the import lines for this stack (`--install` adds missing packages)                                           |
| `und docs [component]`                     | A component's API offline: attributes, properties, events, slots, parts, CSS properties, keyboard, ARIA              |
| `und list [query]`                         | Lists the components                                                                                                 |
| `und template list \| show \| add <slug>`  | Page templates: list, show, copy into a folder                                                                       |
| `und theme list \| create <name> --accent` | Built-in themes; a theme stylesheet from your brand colour                                                           |
| `und doctor`                               | Checks the install: packages and versions, CDN pinning, tokens, unknown tags, imports, `all.js`, the AGENTS.md block |

Stacks `und init` detects: plain HTML, PHP (and other server-rendered sites), Vite or any
bundler, React, Next.js, Vue (and Nuxt), Angular, Svelte (and SvelteKit) and Solid. Override
with `--framework <name>`. Every snippet loads only what is used: one module per element (or
the CDN autoloader), the base tokens plus the one theme in use, and the pre-upgrade styles.

```sh
und init --components button,dialog --theme kesar
und add tabs                 # tabs brings tab and tab-panel
und docs text-field --json
und template add sign-in src/pages
und theme create forest --accent "#2f6f5e" --neutral sage
und doctor
```

Page templates start with a metadata line, `<!-- template: {"title","category","description","needs"} -->`.
`needs` is optional: `["charts"]` marks a page that draws `<und-chart>`, so it also needs
`import '@und-ui/charts/chart.js'` (from `@und-ui/charts`). `und template list --json` reports it and
`und template add` prints the import. Pages without it load nothing from the charts package.

## For coding agents

- `und docs` (no name) prints `llms.txt`: what UND UI is and how to work with it.
- `@und-ui/cli/llms-full.txt` adds the API of every component, for loading into context.
- `@und-ui/cli/data/components.json` is the same data as JSON.
- With `--json`, stdout is one JSON document: `{ "ok": true, ... }` or
  `{ "ok": false, "error": { "code", "message", "hint" } }`. Exit codes: 0 ok, 1 failed, 2 usage.
- The Claude Code plugin in the repository (`/plugin marketplace add mayank-urnextdoor/und-ui`)
  teaches agents to use these commands.

Full guide: [docs/cli.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/docs/cli.md).

## License

[MIT](LICENSE)
