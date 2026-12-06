# The `und` command line (`@und-ui/cli`)

`@und-ui/cli` gives you the `und` command. It sets up a project for any stack, prints the imports
for the components you use, shows component docs offline, copies page templates, creates themes
and checks an install. It needs Node 20 or newer and has no runtime dependencies.

```sh
npm install -D @und-ui/cli
npx und --help              # or, without installing: npx @und-ui/cli --help
```

The CLI carries its own copy of the component data (built from `custom-elements.json` and
`specs/components/*.yaml`), so `und docs` and `und list` work offline and describe the release
the CLI belongs to. Install the same version as your other `@und-ui/*` web packages; `und doctor`
warns when they differ.

## Commands

### `und init`

Detects the stack and sets the project up.

```sh
und init [--framework <name>] [--theme <name>] [--components a,b] [--install] [--dry-run] [--force] [--no-agents]
```

| Detected from                                 | Stack                    | Writes                                                    |
| --------------------------------------------- | ------------------------ | --------------------------------------------------------- |
| no `package.json` (`index.html`)              | Plain HTML (CDN)         | `und-ui-head.html`: the `<head>` links and the autoloader |
| `composer.json` or `.php` files               | PHP, Django, Rails (CDN) | `und-ui-head.php`                                         |
| `vite`, or a `package.json` with no framework | Vite or another bundler  | `src/und-ui.css` and `src/und-ui.ts` (or `.js`)           |
| `react`                                       | React 19                 | `src/und-ui.css`                                          |
| `next`                                        | Next.js                  | `app/und-ui.css`                                          |
| `vue`, `nuxt`                                 | Vue 3                    | `src/und-ui.css`                                          |
| `@angular/core`                               | Angular 21+              | `src/und-ui.css`                                          |
| `svelte`, `@sveltejs/kit`                     | Svelte 5                 | `src/und-ui.css` and `src/und-ui.ts`                      |
| `solid-js`                                    | Solid 2                  | `src/und-ui.css` and `src/und-ui.ts`                      |

Every setup loads only what is used: `@und-ui/tokens/css/base.css` (tokens and the default
theme), the one extra theme you pass with `--theme`, `@und-ui/css/undefined.css` (styles before
the elements upgrade), and one module per element you pass with `--components` (or the CDN
autoloader, which loads the elements a page uses).

It also adds a managed block to `AGENTS.md` (between `<!-- UND-UI:START -->` and
`<!-- UND-UI:END -->`) that tells coding agents how to use UND UI in this project. Running it
again updates the block and keeps the rest of the file. `--no-agents` skips it.

Existing setup files are kept unless you pass `--force`. `--dry-run` shows what would be
written. `--install` runs your package manager (detected from the lockfile or the
`packageManager` field: npm, pnpm, yarn, bun or deno).

### `und add <component...>`

Prints the import lines for components in this project's stack, and with `--install` adds the
missing packages. A component brings its family: `und add tab` gives `und-tabs`, `und-tab` and
`und-tab-panel`.

```sh
und add dialog tabs
# React:  import { UndDialog } from '@und-ui/react/dialog'; ...
# Vite:   import '@und-ui/core/dialog.js'; import '@und-ui/core/tabs.js';
und add dialog --framework html --no-js    # CSS-only links for server-rendered pages
```

### `und docs [component]`

The API of one component: summary, imports for your stack, attributes (with property names,
types and defaults), JavaScript-only properties, events, methods, slots, CSS parts, CSS custom
properties, keyboard and ARIA notes. Names are forgiving: `button`, `und-button`, `UndButton`,
`"text field"`. A typo gets suggestions. Without a name it prints the overview (`llms.txt`).

### `und list [query]`

Every element with its summary; a query filters by name or summary.

### `und template list | show | add`

```sh
und template list [query]
und template show <slug>
und template add <slug> [folder] [--force] [--dry-run]
```

Page templates are `<slug>.html` plus `<slug>.css` and `<slug>.js` when present (and the shared
`_icons.js` when the template names icons). `add` copies them (never outside the target
folder, never over existing files without `--force`) and prints the imports for the elements
the template uses. Templates are read from the first of: `--from <dir>`, the `UND_UI_TEMPLATES`
environment variable, then the templates shipped in the package (`packages/cli/templates` in
the repository).

The first line of a template's HTML is its metadata:
`<!-- template: {"title":"...","category":"...","description":"...","needs":["charts"]} -->`.
`needs` is optional and names extra packages the page imports beyond the core elements. The one
value today is `charts` (`@und-ui/charts`, the `<und-chart>` element): `template list --json`
and `show` report it, and `add` prints the extra `import '@und-ui/charts/chart.js'` line.
Pages without charts load nothing from that package.

### `und theme list | create`

```sh
und theme list
und theme create <name> --accent <#hex> [--neutral <scale>] [--radius <factor>] [--font "<stack>"]
                 [--heading-font "<stack>"] [--out <file.css>] [--stdout] [--force] [--dry-run]
```

`create` writes a stylesheet that defines `data-und-theme="<name>"`: an OKLCH accent scale
generated from your colour, with text on the accent checked to 4.5:1 (the lightness moves when
needed, and the command says so), plus the neutral scale (`neutral`, `gray`, `warm`, `sage`,
`sand`, `midnight`), the radius factor (0 to 3) and fonts. Load it after
`@und-ui/tokens/css/base.css`.

The generator comes from `@und-ui/tokens/generate` (in your project, or the CLI's own copy).
With an older `@und-ui/tokens` that has no `generate` subpath, the CLI uses its built-in recipe
on `@und-ui/tokens/generator` and says so.

### `und doctor`

Checks the project and exits 1 when something is broken:

- Node version; the detected stack
- the stack's packages are in `package.json` and installed, and the web packages share one version
- CDN links are pinned to one version
- the tokens stylesheet is loaded
- warnings for `all.js` or every theme being loaded
- unknown `<und-*>` tags, and elements used but never imported
- the UND UI block in `AGENTS.md`; the CLI's version against `@und-ui/core`

## For agents and scripts

Every command takes `--json` and then prints one JSON document on stdout:

```json
{
  "ok": true,
  "command": "add",
  "version": "0.3.1",
  "imports": ["import '@und-ui/core/dialog.js';"]
}
```

```json
{
  "ok": false,
  "command": "docs",
  "version": "0.3.1",
  "error": {
    "code": "unknown-component",
    "message": "No UND UI component is called \"buton\".",
    "hint": "Did you mean: button? Run `und list` for all of them.",
    "details": { "query": "buton", "suggestions": ["button"] }
  }
}
```

Exit codes: 0 success, 1 failure (not found, a failed doctor check, a file conflict), 2 usage
error. Error codes are stable: `usage`, `unknown-command`, `unknown-component`,
`unknown-template`, `file-exists`, `unsafe-path`, `templates-missing`, `tokens-missing`,
`catalog-missing`, `no-package-json`, `install-failed`.

The package also exports:

- `@und-ui/cli/llms.txt`: what UND UI is and how an agent should work with it
- `@und-ui/cli/llms-full.txt`: the same plus the API of every component
- `@und-ui/cli/data/components.json`: the component data as JSON
- `@und-ui/cli`: the library behind the command (`run`, `loadCatalog`, `detectProject`,
  `componentImports`, `listTemplates`, `loadGenerator` and more, typed)

## The agent plugin

The repository ships a plugin with skills that teach coding agents this workflow (set up, start
from a template, read docs, import only what is used, theme with tokens):

```sh
/plugin marketplace add mayank-urnextdoor/und-ui
/plugin install und-ui@und-ui
```

Codex reads the same plugin through `.agents/plugins/marketplace.json`. Other agents read the
repository's [`AGENTS.md`](../AGENTS.md), or the block `und init` writes into your app's
`AGENTS.md`. See [`plugins/und-ui`](../plugins/und-ui).
