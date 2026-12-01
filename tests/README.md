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
