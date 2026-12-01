---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
'@und-ui/svelte': minor
'@und-ui/solid': minor
---

First release of the web foundation.

- `@und-ui/core`: the `UndElement` base class on Lit 3, shared controllers (ids, roving tabindex, typeahead, focus scope, dismissable layers, positioning, live announcements, locale direction), `und-button` and `und-visually-hidden`, and the Custom Elements Manifest (`custom-elements.json`) as the public API contract. Each element has its own entry point (`@und-ui/core/button.js`), and `@und-ui/core/all.js` registers every element. Components render on the server through Lit SSR.
- `@und-ui/css`: the JavaScript-free layer in `@layer und.*` cascade layers, with `.und-*` classes for server-rendered HTML and `:not(:defined)` styles that keep the web components readable before they load.
- `@und-ui/react`, `@und-ui/vue`, `@und-ui/angular`, `@und-ui/svelte` and `@und-ui/solid`: wrappers and type declarations generated from the Custom Elements Manifest.
