---
'@und-ui/svelte': patch
'@und-ui/solid': patch
---

Fix the published element typings: the `svelte/elements` and `@solidjs/web/jsx-runtime` imports were missing from the emitted `.d.ts`, so projects with `skipLibCheck: false` got "Cannot find name" errors and the rest lost the base attribute types.
