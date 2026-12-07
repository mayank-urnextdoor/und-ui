---
name: und-ui
description: 'UND UI, an accessible UI library of <und-*> web components with wrappers for React, Vue, Angular, Svelte and Solid, a CSS-only layer and design tokens, is available through the und command (@und-ui/cli). Use it when building or changing UI, choosing components, laying out or styling a page, theming an app, or in any project that depends on @und-ui packages, has <und-*> tags, or mentions UND UI.'
---

# Build UI with UND UI

UND UI is an accessible (WCAG 2.2 AA) UI library for every stack: `<und-*>` web components, a
CSS-only layer for plain HTML and server-rendered pages, generated wrappers for React, Vue,
Angular, Svelte and Solid, and `--und-*` design tokens with 14 themes (Neutral by default). The `und` command
(`@und-ui/cli`) answers every question about it offline. Ask it; do not read package files or
guess APIs.

If `und` is not found, use `npx @und-ui/cli <command>` or install it: `npm i -D @und-ui/cli`.
If the project has its own UND UI block in `AGENTS.md` (written by `und init`), follow it: it
knows the project's stack and theme.

## Workflow

1. **Set up** (once per project, in the project folder): `und init`. It detects the stack
   (plain HTML, PHP, Vite, React, Next, Vue, Angular, Svelte, Solid; override with
   `--framework`), writes the setup files and the `AGENTS.md` block, and prints the install
   command (`--install` runs it). Pass `--theme <name>` and `--components a,b` when you know
   them. In an existing app that does not use UND UI, keep its UI stack unless the user asks for
   UND UI.
2. **Start every page from a template**: `und template list [query]`, then
   `und template add <slug> <folder>`. Keep its frame, gaps and padding; replace the content.
   See the `und-ui-templates` skill.
3. **Pick components** with `und list [query]` (see the `und-ui-components` skill) and read each
   one before use: `und docs <component>` (attributes, events, slots, parts, keyboard, ARIA).
4. **Import only what is used**: `und add <component...>` prints the lines for this stack.
   Never `@und-ui/core/all.js` or all themes in app code.
5. **Style with tokens**, never raw values: `--und-bg-surface`, `--und-fg-muted`,
   `--und-accent-solid`, `--und-border-subtle`, `--und-space-4`, `--und-shape-card`,
   `--und-shadow-1`. Use the layout components (`und-stack`, `und-grid`, `und-section`,
   `und-card`) before writing layout CSS.
6. **Theme** with `data-und-theme` on `<html>` (see the `und-ui-theming` skill).
7. **Check**: `und doctor`, then build the project and look at the page in a browser. Deliver the
   working build, not a description of it.

## API conventions

- Tags are `und-<name>`; React, Vue and Angular components are `Und<Name>`
  (`import { UndButton } from '@und-ui/react/button'`).
- Visual intent: `variant` (solid, soft, outline, ghost, link) and `tone` (neutral, primary,
  danger, success, warning); `size` (sm, md, lg).
- Form controls are form-associated: `name`, `value`, `required`, `disabled`, and they fire native
  `input` and `change`. Other events are `und-*` (`und-open-change`, `und-select`); some are
  cancelable.
- Families go together: `und-tabs` with `und-tab` and `und-tab-panel`; `und-menu` with
  `und-menu-item`; `und add` brings the whole family.
- Overlays open from real buttons: `<und-button commandfor="edit" command="--und-open">` with
  `<und-dialog id="edit" label="Edit profile">`.
- Icon-only controls need `label`. Every input needs a `label`.
- Without JavaScript (PHP, email-like pages), use the CSS classes on native elements:
  `<button class="und-button">`. `und docs <component>` names the class; `und add --no-js`
  prints the links.

## Before you deliver

Re-read each file you wrote. Replace raw `<div>` layout scaffolding with `und-stack`/`und-grid`
where it fits, raw colours and pixel radii or spacing with tokens, and missing labels with
`label`. Run `und doctor` and fix every FAIL.

Every command takes `--json` for a machine-readable answer. `und docs` with no name prints the
overview (`llms.txt`).
