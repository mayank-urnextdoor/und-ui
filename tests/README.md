# @und-ui/test-utils

Shared test utilities (private workspace package).

- `fixture()`, `cleanupFixtures()`, `settle()`: mount Lit templates and wait for every custom
  element to upgrade and render.
- `expectNoAxeViolations()`: axe-core at WCAG 2.2 A/AA plus best practice (page-level rules off).
- Cross-root helpers: `findBrokenIdRefs()` / `expectNoBrokenIdRefs()` report ID references
  (`aria-labelledby`, `for`, `commandfor`, ...) that do not resolve in their own tree and flag the
  ones that cross a shadow boundary. `ariaSnapshot()` / `expectRoleAndName()` read the engine's
  accessibility tree through Playwright.
- `@und-ui/test-utils/commands`: register `undCommands` in a Vitest browser config.
- `@und-ui/test-utils/setup`: `setupFiles` entry that fails a test on any console warning or
  error.
- `@und-ui/test-utils/static-server`: `startStaticServer()`, a small Node static server that sends
  fixed headers (Vitest browser mode cannot set a CSP on its pages).
- `autoload/run.mjs`: the autoloader suite. It serves the CDN build (`packages/core/dist/cdn`) under
  the same strict CSP and checks in Chromium, Firefox and WebKit that a page with only `<und-button>`
  requests only the button module, and that elements added later (document or a shadow root passed to
  `discover()`) load too.
- `csp/run.mjs` (`pnpm test` here): the strict CSP + Trusted Types suite. It bundles
  `@und-ui/core/all.js`, serves `csp/page` with
  `default-src 'self'; script-src 'self'; style-src 'self'; require-trusted-types-for 'script'; trusted-types lit-html`,
  exercises the overlays, progress, slider, toast, select and combobox in Chromium, Firefox and
  WebKit (plus a Chromium pass with native invoker commands stubbed out), and fails on any CSP
  violation or console error.
