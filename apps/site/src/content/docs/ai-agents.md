---
title: UND UI for AI agents
navTitle: AI agents
description: "Machine-readable UND UI docs for AI agents: llms.txt, llms-full.txt, a compact element API file, a Markdown twin of every page, the CEM and YAML specs."
group: For AI agents
order: 1
updated: 2026-12-02
---

This site is built to be read by AI coding agents as well as people. Point an agent at `/llms.txt` for an index, at `/llms-components.txt` for the API of every `<und-*>` element, or at the Markdown twin of any page by adding `.md` to its URL. In the repository, `packages/core/custom-elements.json` and the YAML specs are the source of truth.

## What files does this site serve for agents?

| URL | What it contains |
| --- | --- |
| [`/llms.txt`](https://ui.urnextdoor.com/llms.txt) | A short summary, key facts and a linked list of every docs page and component page ([llmstxt.org](https://llmstxt.org) format). |
| [`/llms-full.txt`](https://ui.urnextdoor.com/llms-full.txt) | The Markdown of every page in one file, for agents that prefer a single fetch. |
| [`/llms-components.txt`](https://ui.urnextdoor.com/llms-components.txt) | A compact API reference of every `<und-*>` element: attributes, events, slots, parts and CSS custom properties. |
| `<page URL>.md` | A Markdown twin of every page, for example [`/components/button.md`](https://ui.urnextdoor.com/components/button.md) or [`/docs/theming.md`](https://ui.urnextdoor.com/docs/theming.md). |

Each Markdown twin opens with a small YAML front matter block (title, description, canonical URL, updated date), so a copied file still says where it came from and how fresh it is. Every HTML page also links its twin with `<link rel="alternate" type="text/markdown">`.

## What does the repository offer?

- **[`packages/core/custom-elements.json`](https://github.com/mayank-urnextdoor/und-ui/blob/main/packages/core/custom-elements.json)**: the Custom Elements Manifest, the public API contract for all 118 elements. The framework wrappers are generated from it, and CI fails if it drifts from the source. Editors and tools that read the CEM format can use it directly.
- **[`specs/components/*.yaml`](https://github.com/mayank-urnextdoor/und-ui/tree/main/specs/components)**: one platform-neutral spec per component: anatomy, props, states, the accessibility contract (role, name, keyboard table, minimum target, announcements) and the mapping to each platform. The specs are validated against a JSON Schema and cross-checked with the CEM.
- **[`docs/`](https://github.com/mayank-urnextdoor/und-ui/tree/main/docs)**: install, theming, accessibility, performance and no-JS guides, plus architecture decision records.

## Which facts should an agent get right?

- Tags are `und-*`, for example `<und-button>`. CSS-only classes are `.und-*`, for example `.und-button`.
- Load only what you use: one import per element (`import '@und-ui/core/button.js'`), or the CDN autoloader. Do not import `@und-ui/core/all.js` in an app.
- Themes, modes, contrast and density are `data-und-*` attributes (`data-und-theme="kesar"`, `data-und-mode="dark"`). Design tokens are `--und-*` CSS custom properties.
- Never pass SVG strings to `und-icon`. Register path data with `registerIcons()`.
- Do not write a `<label>` inside `und-text-field`. Use its `label` attribute.
- Pin the exact version in CDN URLs (currently 0.2.0).
- Do not claim the components are screen reader tested. They are not yet.

## A sample prompt for an agent

Paste this into your coding agent and edit the task line:

```text
You are building UI with UND UI (https://ui.urnextdoor.com), an open-source web
component design system. Before writing code, fetch:
- https://ui.urnextdoor.com/llms.txt (index and key facts)
- https://ui.urnextdoor.com/llms-components.txt (attributes, events, slots of every element)
- https://ui.urnextdoor.com/docs/getting-started.md
Rules:
- Use only <und-*> elements and attributes that appear in llms-components.txt.
- Import only the elements you use (import '@und-ui/core/<name>.js'), never all.js.
- Theme with data-und-theme / data-und-mode on <html>; style with --und-* tokens.
- Forms: use the label attribute, native constraint validation and validateForm().
- No inline style attributes, no innerHTML, no SVG strings.
Task: build a sign-up form with email, password and a submit button.
```

## Is there an MCP server or an API?

No. This site is static files: HTML, Markdown and text. There is no API, no MCP server and no login. Agents fetch the files above like any other URL.

Read next: [Getting started](/docs/getting-started), [Components](/components).
