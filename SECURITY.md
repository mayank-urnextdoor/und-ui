# Security Policy

## Supported versions

UND UI is pre-alpha. Only the latest published 0.x release receives security fixes.

| Version    | Supported |
| ---------- | --------- |
| Latest 0.x | Yes       |
| Older 0.x  | No        |

After 1.0, the latest major receives fixes, and the previous major receives security and critical accessibility fixes for 12 months.

## Reporting a vulnerability

Do not open a public issue. Report privately through GitHub Security Advisories:

https://github.com/mayank-urnextdoor/und-ui/security/advisories/new

- Acknowledgement target: within 72 hours.
- We aim to ship a fix or mitigation within 90 days of the report and coordinate disclosure with you. Credit is given unless you prefer otherwise.

## Scope

In scope:

- Cross-site scripting or HTML injection through any component, attribute, slot or the CSS-only layer.
- Anything that breaks under a strict Content Security Policy (no `unsafe-inline`, no `unsafe-eval`) or under Trusted Types (`require-trusted-types-for 'script'` with `trusted-types lit-html`), in client-rendered pages.
- Unsafe URL handling (for example `javascript:` URLs reaching an `href`).
- Supply-chain issues in this repository: build scripts, GitHub Actions workflows, release artifacts, dependency confusion.

Out of scope: vulnerabilities in applications that use UND UI, unless caused by UND UI itself.

## Security design

- No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` or `unsafeHTML` with user or consumer content. Lit templates (auto-escaped) only; lint rules enforce this.
- No `eval`, `new Function` or other code-from-string paths, in the components or in the invoker commands fallback (which deliberately does not support the `oncommand` attribute). Lint rules enforce this.
- No `style` attributes: components set dynamic values (progress width, slider fill, positions) through the CSSOM (`element.style.setProperty`), which `style-src` does not restrict. Component styles use constructable stylesheets (`adoptedStyleSheets`).
- URLs are checked against an allowlist before they reach an `href` or `src`. Links accept `http:`, `https:`, `mailto:`, `tel:`, relative URLs and fragments; `und-avatar` images accept `http:`, `https:`, `blob:`, `data:image/...` and relative URLs. Other schemes need an explicit opt-in with `setAllowedUrlSchemes()` (exported from `@und-ui/core/runtime.js`); `javascript:` and `vbscript:` can never be allowed.
- Links with any `target` other than `_self`, `_parent` or `_top` (compared case-insensitively) get `rel="noopener noreferrer"`.
- Supply chain: minimal runtime dependencies (Lit, plus Floating UI loaded lazily only where CSS anchor positioning is missing), GitHub Actions pinned to commit SHAs with read-only default permissions, Dependabot with a 7-day cooldown for npm, GitHub Actions, Gradle, pub, Swift and pip, hash-pinned Python tooling and a checksum-pinned Gradle wrapper in every Gradle project. Provenance, signed tags and SBOMs are planned for releases.

### Content Security Policy and Trusted Types

Every component is loaded and exercised in Chromium, Firefox and WebKit under this policy (`tests/csp`, part of `pnpm test`); any `securitypolicyviolation` fails the run:

```
default-src 'self'; script-src 'self'; style-src 'self';
require-trusted-types-for 'script'; trusted-types lit-html
```

What a page needs:

- **Trusted Types:** Lit creates a Trusted Types policy named `lit-html`. If your CSP has a `trusted-types` directive, it must list `lit-html`; add `'allow-duplicates'` if two copies of Lit can load on the page (for example two bundles, or UND UI next to another Lit-based library). UND UI creates no policy of its own.
- **Scripts:** load UND UI from your own origin (or list its CDN in `script-src`). Neither `'unsafe-eval'` nor `'unsafe-inline'` is needed. The lazily loaded Floating UI fallback is a separate chunk from the same origin.
- **Styles, client-rendered:** no `'unsafe-inline'` is needed in browsers with constructable stylesheets (all Baseline browsers). The CSS-only layer (`@und-ui/css`) is a normal stylesheet.
- **No nonce support:** UND UI has no `nonce` option. Lit reads `window.litNonce` only on its fallback path for browsers without `adoptedStyleSheets`, where it writes `<style>` elements; set it to your page nonce if you support such browsers.
- **Server-side rendering:** Lit SSR emits each component's styles as `<style>` elements inside the declarative shadow DOM. A strict `style-src` blocks them until the components hydrate and adopt their stylesheets, so SSR pages need `style-src 'unsafe-inline'` (or the hashes of those `<style>` blocks) to avoid unstyled content before hydration.
