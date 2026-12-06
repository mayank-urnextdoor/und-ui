# Changesets

Every user-facing change needs a changeset: run `pnpm changeset` and describe the change for
consumers. The JS packages (tokens, core, css, tailwind, charts, richtext, the framework wrappers,
the cli and react-native) are a fixed version group, so the Custom Elements Manifests, the
generated wrappers and the tokens always ship together. Fonts and email version on their own.

A change to `packages/core/custom-elements.json` (the public API contract) without a changeset
fails CI.
