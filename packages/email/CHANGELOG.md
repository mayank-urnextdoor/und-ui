# @und-ui/email

## 0.1.0

### Minor Changes

- f7f67c3: First release of the email-safe snippets: `button()` (a bulletproof table button) and `card()`, plus `emailTokens()` and per-theme class CSS for inliners. Tokens are resolved at build time to hex colours and px lengths for every theme and light or dark mode. Text is HTML-escaped, only `http(s):`, `mailto:` and `tel:` links are accepted, and button and card text meet WCAG AA contrast.

### Patch Changes

- fc18e73: Security hardening. Invoker commands (`command`/`commandfor`) now fall back to a small built-in implementation instead of `invokers-polyfill` (no `oncommand`, no `new Function`, no prototype patches). `und-progress` sets its fill through the CSSOM, so it works under a strict `style-src`. URLs on `href` and `src` go through a scheme allowlist (opt in to more with `setAllowedUrlSchemes()`), and `rel="noopener noreferrer"` is added for any target other than `_self`, `_parent` or `_top`. The toaster stays hidden while a modal dialog is open. `setFieldStrings()` reads only its known keys, and `@und-ui/email` looks themes up by own key only.
