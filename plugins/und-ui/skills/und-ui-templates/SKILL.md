---
name: und-ui-templates
description: 'Start pages from UND UI page templates (dashboards, settings, sign-in, pricing, lists, detail pages and more) with und template list and und template add, then adapt them. Use when creating a new page or screen in an UND UI project, or when asked for a layout like a dashboard, form, landing or settings page.'
---

# Start pages from UND UI templates

Templates are complete, accessible pages (`<slug>.html` plus `<slug>.css`) built from UND UI
components and tokens. Starting from one gives the page the right frame, spacing and hierarchy;
starting from scratch rarely does.

```sh
und template list                   # every template: slug and what it is for
und template list settings          # filter
und template show settings-page     # the markup and the elements it uses
und template add settings-page src/pages
```

`und template add` copies the files (it never overwrites without `--force`) and prints the import
lines for the elements the template uses, for this project's stack. Add `--dry-run` to preview.

## Adapting a template

1. Keep the frame: the app shell or page container, the grid, gaps and padding.
2. Replace the content: headings, copy, data, form fields. Use realistic but made-up data
   (names like "Asha Rao" or "Ravi Menon"), never real personal data.
3. Swap components through `und docs <component>`, not by restyling them.
4. In a framework project, move the markup into the framework's component file and use the
   wrappers (`und add <component>` prints them); keep the template's CSS file next to it.
5. Keep the CSS on tokens (`--und-*`); remove styles for sections you deleted.
6. Run `und doctor`, then build and look at the page.

## Where templates come from

From the first that exists: `--from <dir>`, the `UND_UI_TEMPLATES` environment variable, the UND
UI repository checkout (`apps/site/src/content/templates`), then the copy inside `@und-ui/cli`.
