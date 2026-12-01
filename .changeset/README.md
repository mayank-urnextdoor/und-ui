# Changesets

Every user-facing change needs a changeset: run `pnpm changeset` and describe the change for
consumers. The web packages (tokens, core, css, tailwind and the framework wrappers) are a fixed
version group, so the Custom Elements Manifest and the generated wrappers always ship together.

A change to `packages/core/custom-elements.json` (the public API contract) without a changeset
fails CI.
