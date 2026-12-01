---
'@und-ui/core': patch
'@und-ui/email': patch
---

Security hardening. Invoker commands (`command`/`commandfor`) now fall back to a small built-in implementation instead of `invokers-polyfill` (no `oncommand`, no `new Function`, no prototype patches). `und-progress` sets its fill through the CSSOM, so it works under a strict `style-src`. URLs on `href` and `src` go through a scheme allowlist (opt in to more with `setAllowedUrlSchemes()`), and `rel="noopener noreferrer"` is added for any target other than `_self`, `_parent` or `_top`. The toaster stays hidden while a modal dialog is open. `setFieldStrings()` reads only its known keys, and `@und-ui/email` looks themes up by own key only.
