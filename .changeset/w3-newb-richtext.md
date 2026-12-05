---
'@und-ui/richtext': minor
---

New package `@und-ui/richtext` with `und-rich-text-editor`: a small rich text editor with a toolbar
(bold, italic, underline, strikethrough, code, link, headings, quote, lists), Markdown shortcuts,
autolinks and native undo. Security first: pasted, dropped and assigned HTML goes through an
allowlist sanitizer that rebuilds clean nodes (no HTML-string sinks, safe link URLs only, Trusted
Types friendly). Form-associated; submits sanitized HTML and, with `markdown-name`, Markdown.
