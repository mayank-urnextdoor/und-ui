---
title: Contributing
description: "How to contribute to UND UI: set up the monorepo, run the checks, follow Conventional Commits and changesets, and meet the per-component quality gate."
group: Project
order: 2
updated: 2026-12-02
---

Contributions are welcome. Fork [the repository](https://github.com/mayank-urnextdoor/und-ui), set it up with Node 22.12 or newer and pnpm through Corepack, run `pnpm check` before you open a pull request, and add a changeset for any user-facing change. UND UI is pre-alpha, so expect APIs and tooling to change.

## How do I set up the repository?

You need Node 22.12 or newer, Git, and pnpm through Corepack. `package.json` pins the pnpm version, and `corepack enable` makes that version run.

```sh
corepack enable
pnpm install
pnpm --filter @und-ui/core exec playwright install chromium firefox webkit
pnpm build
```

On a normal laptop, `pnpm install` takes about 3 to 10 minutes and a cold `pnpm build` about 4 minutes. `pnpm install` ends with "Packages awaiting approval: @solidjs/web, solid-js". This is expected. You do not need to approve them for building or testing, so do not run `pnpm approve`.

## Which commands should I know?

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds every package through Turborepo |
| `pnpm lint` | ESLint, Stylelint and spec validation |
| `pnpm typecheck` | TypeScript strict across all packages |
| `pnpm test` | Vitest browser mode on Chromium, Firefox and WebKit, plus Node SSR and codegen tests |
| `pnpm test:chromium` | Browser tests on Chromium only (a fast local loop) |
| `pnpm size` | size-limit budgets |
| `pnpm cem:check` | Fails if `custom-elements.json` or generated wrappers differ from the committed files |
| `pnpm specs:check` | Validates `specs/components/*.yaml` against the JSON Schema |
| `pnpm changeset` | Adds a changeset describing your user-facing change |
| `pnpm check` | Runs all of the above. This is the local quality gate |

## What must I not edit by hand?

The Custom Elements Manifest (`packages/core/custom-elements.json`) is the public API contract. It is produced from JSDoc in `packages/core/src`, and the React, Vue, Angular, Svelte and Solid wrappers are generated from it into each package's `src/generated` folder. Change the component source or the generator, run `pnpm build` and commit the regenerated files. CI fails when they drift.

## How should commits and pull requests look?

- Use [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(button): ...`, `fix(core): ...` or `docs: ...`.
- Sign off your commits (`git commit -s`) to certify the [Developer Certificate of Origin](https://developercertificate.org/). It is recommended now and may become required.
- Add a changeset (`pnpm changeset`) for any user-facing change.
- New components, breaking changes and new platform targets need a proposal first: open a "New component proposal" issue.

## What is the per-component quality gate?

A component must pass a gate before it is marked stable, and every item needs evidence such as a link to a test or report. It covers the API and engineering (manifest entry, form association, generated wrappers, SSR without errors, size budget, strict CSP), automated accessibility (accessibility tree, keyboard tables, axe, labelling, contrast), manual accessibility (screen readers, forced colours, 320 px reflow, touch targets), internationalisation (RTL, Indic scripts, IME), visual and native parity, and documentation. The full checklist is in [CONTRIBUTING.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/CONTRIBUTING.md).

## Where do I report problems?

- **Bugs:** open a bug report [issue](https://github.com/mayank-urnextdoor/und-ui/issues) with a minimal reproduction.
- **Accessibility problems:** use the accessibility issue template and include the assistive technology, browser and OS.
- **Ideas and new components:** use the feature request or new component proposal templates.
- **Security issues:** report privately, never in a public issue. See [Security and CSP](/docs/security-and-csp).

By taking part you agree to the [Code of Conduct](https://github.com/mayank-urnextdoor/und-ui/blob/main/CODE_OF_CONDUCT.md). The project is maintained on a best-effort basis; see [GOVERNANCE.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/GOVERNANCE.md) and [SUPPORT.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/SUPPORT.md).
