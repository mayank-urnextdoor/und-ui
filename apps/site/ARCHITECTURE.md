# Architecture of ui.urnextdoor.com

The documentation, showcase and playground site for **UND UI**
(https://github.com/mayank-urnextdoor/und-ui). A static pre-render: `node build.mjs`
writes plain files into `dist/`, nginx serves `dist/`. No server code, no database,
no cookies. The site **dogfoods UND UI**: every live example and most of the site
chrome are real `<und-*>` elements, self-hosted from `dist/und/<version>/`.

Look and feel: modelled on the Astryx docsite (MIT; ported visual design is credited in
the repository's THIRD_PARTY_NOTICES.md; our own code, copy and UND branding only): a calm light canvas, a huge brand wordmark hero with floating live
component cards, rounded white sections, a solid accent CTA, a live themes showcase,
a sidebar + content + "On this page" docs layout. Brand: UND Indigo `#504fec`
(the Ujala theme accent), Inter (self-hosted from `@und-ui/fonts`).

## Layout

| Path | What | Owner |
|---|---|---|
| `build.mjs` | Orchestrator (see the header comment). | lead |
| `config/site.mjs` | Base URL, brand, org identity, nav, links. | lead |
| `src/lib/html.mjs` | `html`` ` auto-escaping template, `raw()`, `jsonScript()`, `cls()`. | lead |
| `src/lib/assets.mjs` | Hashed assets: `ctx.assets.css()`, `.js(name)`, `.publish(abs, sub)`. CSS bundle order `CSS_ORDER`. | lead |
| `src/lib/und-source.mjs` | Stages the built library + specs + docs from the workspace packages into `.cache/und-ui/` at build start, returns the manifest. | engine |
| `scripts/serve.mjs` | Local preview server emulating nginx (clean URLs, 301s, 404, headers). | engine |
| `src/lib/seo.mjs` | JSON-LD builders + `<head>` meta. | seo |
| `src/lib/markdown.mjs` | Markdown -> HTML (marked) with heading ids, TOC extraction, code blocks, safe links. | docs |
| `src/views/layout.mjs` | `renderPage(ctx, page)` -> full HTML document. | design |
| `src/views/partials/*.mjs` | header, footer, sidebar, toc, breadcrumbs, code block, search dialog. | design |
| `src/styles/*.css` | The CSS bundle (`CSS_ORDER` in assets.mjs). | design (home/base/layout/header/code/search/fonts), components builder (`components.css`), docs builder (`docs.css`, `themes.css`, `playground.css`) |
| `src/js/site.js` | Theme/mode switcher, search, copy buttons, mobile nav, TOC highlight. | design |
| `src/data/10-und.mjs` | `ctx.components` (specs + CEM merged), `ctx.categories`. | components |
| `src/data/20-docs.mjs` | `ctx.docs` (doc pages from `src/content/docs/*.md` + the repo docs/ folder). | docs |
| `src/pages/home.mjs` | `/` | design |
| `src/pages/components.mjs` | `/components` (file `components.html`) + `/components/<id>` | components |
| `src/content/demos/<id>.html` | The live example(s) for each component. | components |
| `src/pages/docs.mjs` | `/docs/<slug>` | docs |
| `src/pages/themes.mjs`, `playground.mjs`, `changelog.mjs` | `/themes` (explorer; uses the `theme-showcase` template when present), `/playground` (`?theme=&mode=&example=`), `/changelog` | docs |
| `src/data/05-themes.mjs` | `ctx.themes`: every theme in the built tokens package (`tokens/css/themes/*.css`), with colours; generates the swatch/tile CSS via `ctx.assets.addCss`. | site |
| `src/data/30-templates.mjs` | `ctx.templates` from `src/content/templates/<slug>.html` (first line `<!-- template: {"title","category","description"} -->`, optional `<slug>.css` scoped under `.tpl-<slug>`, optional `<slug>.js`; `_*.js` / `_*.css` are shared helpers loaded into every frame, never listed). | site |
| `src/pages/templates.mjs` | `/templates` (gallery, search, category chips), `/templates/<slug>` (viewer: widths, light/dark, theme, copy), `/templates/<slug>/frame` (bare, noindex; CSS/JS hashed under `/assets/tpl/`). | site |
| `src/pages/theme-builder.mjs` | `/themes/builder`: runs `generateTheme({ name, accent, neutral?, radius?, fonts? })` from `@und-ui/tokens/generate`, bundled by `und-source.mjs` (esbuild) into `/und/<v>/tokens/generate/index.js`. `@und-ui/charts` and `@und-ui/richtext` are bundled to `/und/<v>/extras/` and loaded only on pages that use their tags. | site |
| `src/pages/sandbox.mjs`, `blog.mjs`, `community.mjs` | `/sandbox` (every component, theme/mode/contrast/density/RTL switches), `/blog` + `/blog/<slug>` (`src/content/blog/*.md`), `/community` | site |
| `src/pages/errors.mjs` | `/404` (file `404.html`, noindex) | design |
| `src/hooks/*.mjs` | sitemap, robots, llms.txt, llms-full.txt, markdown twins, search index, OG images, IndexNow, manifest. | seo |
| `tests/run.mjs` | Conformance suite (exit 0 = green). | seo (+ each builder adds its checks in its own `tests/<area>.test.mjs`) |
| `deploy/nginx.conf`, `deploy/deploy.sh`, `DEPLOY.md` | Going live (any static host; nginx reference config). | seo |

## The page contract

Every `src/pages/*.mjs` exports `async function pages(ctx)` returning an array of:

```js
{
  path: '/components/button',        // clean URL, no trailing slash ('/' for home)
  file: 'components/button.html',    // relative to dist/; always <path>.html (nginx try_files $uri.html), e.g. /docs -> docs.html, never x/index.html
  title: 'Button',                   // <title> = `${title} | UND UI` (home: its own full title)
  fullTitle: undefined,              // optional: overrides the composed <title> exactly
  description: '...',                // meta description, 70-155 chars, unique per page
  section: 'components',             // 'home' | 'docs' | 'components' | 'themes' | 'playground' | 'changelog' | 'error'
  robots: undefined,                 // default site.robots; '404' uses 'noindex, follow'
  updated: '2026-12-02',             // ISO date: visible "Updated" + dateModified + sitemap lastmod
  breadcrumbs: [{ name: 'Components', path: '/components' }, { name: 'Button', path: '/components/button' }],
  jsonld: [ /* extra JSON-LD nodes; layout adds WebSite, Organization ref, BreadcrumbList */ ],
  og: { image: '/og/components/button.png', type: 'article' },  // the OG hook writes the PNG
  sidebar: 'components' | 'docs' | null, // which left nav to show (null = full-width page)
  toc: [{ id: 'usage', text: 'Usage', level: 2 }],  // right "On this page" (optional)
  body: SafeHtml,                    // main content (html`` result)
  markdown: '# Button\n...',         // plain-markdown twin for AI agents (written to dist/<path>.md by a hook)
  faq: [{ q, a }],                   // optional; rendered by the page, FAQPage JSON-LD added by layout
  scripts: ['/assets/js/x.js'],      // extra module scripts (published via ctx.assets.js)
  und: { autoload: true },           // load the UND UI autoloader on this page (default true)
}
```

`ctx` (build.mjs): `root`, `dist`, `site`, `und` (library manifest), `undUrl(rel)`,
`assets`, `write(rel, content)`, `pages` (all pages, filled before hooks run),
`components`, `categories`, `docs`, `buildDate`.

## Library manifest (`.cache/und-ui/manifest.json`, written by `stageUnd()`)

```json
{ "version": "0.2.0", "commit": "<sha>", "syncedAt": "2026-12-02",
  "counts": { "elements": 118, "specs": 105, "packages": 12, "themes": 6, "tokens": 754 },
  "packages": { "@und-ui/core": "0.2.0", ... },
  "files": { "autoloader": "core/cdn/autoloader.js", "allJs": "core/cdn/all.js",
             "tokensCss": "tokens/css/tokens.css", "baseCss": "tokens/css/base.css",
             "undCss": "css/und.css", "undefinedCss": "css/undefined.css", "fontsCss": "fonts/..." } }
```

Staged tree: `.cache/und-ui/core/cdn/*` (the CDN build), `css/*`, `tokens/css/*`,
`fonts/*` (WOFF2 + CSS), `specs/components/*.yaml`, `custom-elements.json`,
`docs/*.md`, `CHANGELOG.md`. Rebuilt from `packages/*/dist` on every build, so the site always
matches the library at the same commit (build the packages first).

## Rules

- Strict CSP: no inline `<script>` except JSON-LD and the tiny pre-paint theme
  snippet (hashed in the CSP); no inline `style=""` attributes; no `eval`.
- Every page works and reads well without JavaScript (content is server-rendered;
  live demos degrade to their text). No layout shift from late-loading elements:
  `undefined.css` from @und-ui/css reserves space.
- Performance budget per page: HTML < 60 kB gz (component pages), site CSS < 25 kB gz,
  site JS < 8 kB gz, only the `<und-*>` elements used on the page load (autoloader).
- WCAG 2.2 AA: landmarks, skip link, focus visible, colour contrast, reduced motion.
- Writing: plain, factual, answer-first. No em dashes. No claims the library does not
  make (e.g. no "screen reader tested" — there has been no manual SR pass yet).
- Every `<und-*>` tag used in a demo must exist in the CEM (a test checks it).
