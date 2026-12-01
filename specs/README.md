# Component specs

One YAML file per component in `components/`, validated against
[`schema/component.schema.json`](schema/component.schema.json) (JSON Schema 2020-12).

A spec is the platform-neutral contract: anatomy, props, states, the accessibility contract
(role, name, keyboard table, minimum target, announcements) and the mapping to each platform
(web element and CSS class, Flutter, SwiftUI, Compose, React Native). Native implementations are
written against it, and later it will drive generated token accessors, docs pages and the
parity matrix.

`pnpm specs:check` (part of `pnpm lint`) validates every spec and cross-checks the web props
against `packages/core/custom-elements.json`. Every web prop in the spec must exist in the
manifest with the same attribute name, and every manifest attribute must appear in the spec.
