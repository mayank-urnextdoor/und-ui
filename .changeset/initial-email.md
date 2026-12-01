---
'@und-ui/email': minor
---

First release of the email-safe snippets: `button()` (a bulletproof table button) and `card()`, plus `emailTokens()` and per-theme class CSS for inliners. Tokens are resolved at build time to hex colours and px lengths for every theme and light or dark mode. Text is HTML-escaped, only `http(s):`, `mailto:` and `tel:` links are accepted, and button and card text meet WCAG AA contrast.
