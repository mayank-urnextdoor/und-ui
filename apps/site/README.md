# ui.urnextdoor.com

The documentation, showcase and playground site for
[UND UI](https://github.com/mayank-urnextdoor/und-ui), the open-source design
system from Ur Next Door: web components, a CSS-only layer, framework wrappers
and native packages. Live at **https://ui.urnextdoor.com**.

The site is a static pre-render: `node build.mjs` writes plain files into
`dist/` and nginx serves them. No server code, no database, no cookies. It
dogfoods UND UI: live examples and most of the chrome are real `<und-*>`
elements, self-hosted from `/und/<version>/`.

Every indexable page also ships as Markdown (`<page>.md`), and the site
publishes `llms.txt`, `llms-full.txt` and `llms-components.txt` for AI agents
and answer engines. See `ARCHITECTURE.md` for the layout and the page contract.

## Commands

From the monorepo root (Node 22.12+, pnpm). The site reads the built library straight from the
workspace (`packages/core`, `css`, `tokens`, `fonts`, `specs/`, `docs/`), staged into
`.cache/und-ui/` at the start of each build and published under `/und/<version>/`.

```sh
pnpm install
pnpm turbo run build --filter @und-ui/site...   # build the library packages, then the site -> apps/site/dist
pnpm --filter @und-ui/site test                 # conformance suite on dist/: must end with "0 failing"
pnpm --filter @und-ui/site serve                # preview at http://127.0.0.1:8763 (nginx emulated, CSP on)
```

Inside `apps/site`: `node build.mjs` (build), `node tests/run.mjs` (build + test),
`node tests/run.mjs --no-build --quiet` (re-check dist/, failures only),
`UND_NO_CSP=1 node scripts/serve.mjs` (preview without the CSP header).

CI builds the site and runs its tests on every pull request (`.github/workflows/site.yml`).
Deploying is manual: see `DEPLOY.md`.

## Licence

MIT, like the rest of the repository. Geist fonts in `src/og/`: SIL Open Font License
(see `src/og/OFL-Geist.txt`).
