# Changesets

Every user-facing change needs a changeset: run `pnpm changeset` and describe the change for
consumers. The web packages (tokens, core, css, tailwind, charts, richtext, the framework wrappers
and the cli) are a fixed version group, so the Custom Elements Manifests and the generated wrappers
always ship together. Fonts, email and react-native version on their own.

A change to `packages/core/custom-elements.json` (the public API contract) without a changeset
fails CI.
