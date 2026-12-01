# tools

Repository tooling (private workspace package `@und-ui/tools`).

| Script                 | What it does                                                                                                                                                                                                                                                                             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `codegen/wrappers.mjs` | Generates React, Vue, Angular, Svelte and Solid wrappers from `packages/core/custom-elements.json` into `packages/<framework>/src/generated/`. `--target <fw>` limits it, `--check` fails instead of writing. Run with `pnpm codegen`; each wrapper package also runs it in its `build`. |
| `check-cem-drift.mjs`  | `pnpm cem:check`: after a build, fails if the manifest has uncommitted changes, if generated wrappers are stale, or (in pull requests) if the manifest changed without a changeset.                                                                                                      |
| `validate-specs.mjs`   | `pnpm specs:check`: validates `specs/components/*.yaml` against the JSON Schema and cross-checks web props with the manifest.                                                                                                                                                            |

Tests: `pnpm --filter @und-ui/tools test`.
