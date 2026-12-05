---
title: Templates, more themes and a new site
description: The third round of UND UI work adds page templates, new themes, a theme builder, a CLI and this rebuilt documentation site.
date: 2026-12-06
author: Ur Next Door
---

This round of work was about everything around the components: ready-made pages, more themes, tools to make your own, and a better site to find it all.

## Where the design came from

We looked hard at Astryx, the open-source design system from Meta, and liked its calm look and its docs site. Astryx is MIT licensed, so we ported parts of its visual design (component styling, themes and page templates) into UND UI, rebuilt on our own web components and tokens. Every ported file says so, and the full licence text is in the repository's `THIRD_PARTY_NOTICES.md`. The code, the component APIs and the UND brand are our own; there is no Astryx code running on this site.

## Page templates

The [templates gallery](/templates) has dashboards, sign-in pages, settings screens, marketing pages and more. Every template is built only from UND UI elements plus a small CSS file scoped to the template, so you can paste it into a page without it touching your other styles. Open one to see it at phone, tablet or desktop width, in light or dark and in any theme, then copy the code.

## Themes and the theme builder

The [themes page](/themes) shows one sample shop page restyled live by each theme. If none fits, the [theme builder](/themes/builder) makes a theme from your brand colour: it generates the accent scale for light and dark, checks text contrast against WCAG AA and gives you one CSS file.

## The CLI

`npx @und-ui/cli init` detects your stack and writes the setup. Other commands add components, show docs offline, copy templates and create themes. Every command has `--json` output so coding agents can use it. See the [CLI guide](/docs/cli).

## This site

The site now lives in the UND UI repository and is built from the same commit as the library, so examples never drift from the release. It is still a static site with no cookies and no tracking, and every page has a plain Markdown twin for AI agents (add `.md` to the address).
