# UND UI: guidance for coding agents

This `AGENTS.md` is the one instruction file for agents in this repository and for agents that
build with UND UI. Tool-specific files (`CLAUDE.md`) point here. The first part is for building an
app with UND UI; the second is for changing UND UI itself.

## Building UI with UND UI

UND UI is an accessible UI library for every stack: `<und-*>` web components (Lit 3), a CSS-only
layer for plain HTML, wrappers for React, Vue, Angular, Svelte and Solid, and native packages.
The `und` command (`@und-ui/cli`) answers questions about it offline. Ask it instead of reading
package files or guessing an API.

1. **Set up once.** In the app folder: `npx @und-ui/cli init` (or `und init` when installed). It
   detects the stack (plain HTML, PHP, Vite, React, Next, Vue, Angular, Svelte, Solid), writes the
   setup files and adds an UND UI block to the app's `AGENTS.md`. `und doctor` checks the result.
2. **Start pages from a template.** `und template list`, then `und template add <slug> <folder>`.
   Keep the template's frame, gaps and padding; replace the content.
3. **Read a component before using it.** `und docs <component>` prints its attributes, events,
   slots, parts, keyboard and ARIA contract. `und list [query]` finds components.
4. **Import only what the page uses.** `und add <component...>` prints the right lines for the
   stack (`@und-ui/core/<name>.js`, `@und-ui/react/<name>`, or nothing with the CDN autoloader).
   Never import `@und-ui/core/all.js` or every theme (`@und-ui/tokens/css`) in app code.
5. **Style with tokens.** Colours, radii, spacing, shadows, type and motion come from `--und-*`
   custom properties (`--und-bg-surface`, `--und-fg-muted`, `--und-accent-solid`, `--und-space-4`,
   `--und-shape-card`, `--und-shadow-1`). No raw hex, no hard-coded radii or spacing.
6. **Theme with attributes.** `data-und-theme` on `<html>` (nabh by default; neutral, stone, butter,
   chocolate, gothic, matcha, y2k, ujala, kesar, neem, mitti, raat, sutra) plus `data-und-mode`. A brand theme: `und theme create <name> --accent <#hex>`.
7. **Keep it accessible (WCAG 2.2 AA).** Every control has a visible label or `label`; icon-only
   buttons need `label`; dialogs and popovers open from real buttons (`commandfor` and `command`).
8. **Check, then deliver.** Run `und doctor`, build the project and check the page in a browser.

Every `und` command takes `--json` and prints one JSON document (`{ "ok": true, ... }` or
`{ "ok": false, "error": { "code", "message", "hint" } }`). `und docs` without a name prints
`llms.txt`; `@und-ui/cli/llms-full.txt` holds every component's API in one file.

For Claude Code, the `und-ui` plugin in this repository carries the same guidance as skills:
`/plugin marketplace add mayank-urnextdoor/und-ui`, then `/plugin install und-ui@und-ui`.

## Working in this repository

Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and the [ADRs](docs/adr) first.

- Layout: `specs/components/*.yaml` (contracts), `packages/tokens` (DTCG tokens and generators),
  `packages/core` (Lit components; `custom-elements.json` is the public API), `packages/css`
  (`@layer und.*`, `.und-*` classes), generated wrappers in `packages/{react,vue,angular,svelte,solid}`,
  `packages/cli` (the `und` command), `plugins/und-ui` (the agent plugin), `native/*`.
- Component styles use tokens only (`--und-*`), live in `@layer und.*`, and use the `und-` prefix.
- No HTML-string sinks (`innerHTML`, `unsafeHTML`), no `style` attribute bindings (use the CSSOM),
  URLs through `utils/safe-url.ts`, no `eval`.
- Never hand-edit `custom-elements.json` or `src/generated/**`; run `pnpm build`, then
  `pnpm cem:check`.
- Keep public APIs (element names, attributes, events, slots, parts, token names) working.
- Keep it light: per-element entries, size budgets in `.size-limit.js`.
- Checks: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm cem:check`, and the tests of the
  package you changed (`pnpm --filter <package> test`). Browser tests run with
  `--browser.name=chromium` (or firefox, webkit).
- Commits: Conventional Commits, small and focused, with a changeset (`pnpm changeset`) for any
  user-facing change. Use made-up names in examples ("Asha Rao", "Ravi Menon").
