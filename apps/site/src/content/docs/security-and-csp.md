---
title: Security and CSP
description: "UND UI runs under a strict CSP with Trusted Types and no unsafe-inline or unsafe-eval. What your page needs, the security design and how to report."
group: Guides
order: 6
updated: 2026-12-02
---

UND UI works under a strict Content Security Policy with Trusted Types: no `'unsafe-inline'`, no `'unsafe-eval'`. Your policy only has to allow your script origin and list the `lit-html` Trusted Types policy. Every component is exercised under that policy in three browser engines on every test run.

## Which policy is tested?

Every component is loaded and exercised in Chromium, Firefox and WebKit under this policy (`tests/csp`, part of `pnpm test`). Any `securitypolicyviolation` fails the run:

```text
default-src 'self'; script-src 'self'; style-src 'self';
require-trusted-types-for 'script'; trusted-types lit-html
```

## What does my page need?

- **Trusted Types:** Lit creates a Trusted Types policy named `lit-html`. If your CSP has a `trusted-types` directive, it must list `lit-html`. Add `'allow-duplicates'` if two copies of Lit can load on the page (for example two bundles, or UND UI next to another Lit-based library). UND UI creates no policy of its own.
- **Scripts:** load UND UI from your own origin, or list its CDN in `script-src`. Neither `'unsafe-eval'` nor `'unsafe-inline'` is needed. The lazily loaded Floating UI fallback is a separate chunk from the same origin.
- **Styles, client-rendered:** no `'unsafe-inline'` is needed in browsers with constructable stylesheets (all Baseline browsers). The CSS-only layer is a normal stylesheet.
- **No nonce option:** Lit reads `window.litNonce` only on its fallback path for browsers without `adoptedStyleSheets`, where it writes `<style>` elements. Set it to your page nonce if you support such browsers.
- **Server rendering:** Lit SSR emits each component's styles as `<style>` elements inside the declarative shadow DOM. A strict `style-src` blocks them until the components hydrate, so SSR pages need `style-src 'unsafe-inline'` (or the hashes of those `<style>` blocks) to avoid unstyled content before hydration. See [Server rendering](/docs/server-rendering).

The CDN autoloader also works under a strict policy: it has a fixed map from tag name to module, made at build time, and never builds a URL from page content ([Performance](/docs/performance)).

## How is UND UI built to be safe?

- No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` or `unsafeHTML` with user or consumer content. Lit templates (auto-escaped) only, enforced by lint rules.
- No `eval`, `new Function` or other code-from-string paths, including in the invoker commands fallback, which deliberately does not support the `oncommand` attribute.
- No `style` attributes. Dynamic values such as progress width and positions go through the CSSOM (`element.style.setProperty`), which `style-src` does not restrict. Component styles use constructable stylesheets.
- URLs are checked against an allowlist before they reach an `href` or `src`. Links accept `http:`, `https:`, `mailto:`, `tel:`, relative URLs and fragments. `und-avatar` images accept `http:`, `https:`, `blob:`, `data:image/...` and relative URLs. Other schemes need an explicit opt-in with `setAllowedUrlSchemes()` from `@und-ui/core/runtime.js`. `javascript:` and `vbscript:` can never be allowed.
- Links with any `target` other than `_self`, `_parent` or `_top` get `rel="noopener noreferrer"`.
- Icons are drawn from path data through an allowlist of SVG elements, never from SVG strings ([Icons](/docs/icons)).
- Supply chain: minimal runtime dependencies (Lit, plus Floating UI loaded lazily only where CSS anchor positioning is missing), GitHub Actions pinned to commit SHAs with read-only default permissions, and dependency updates made by maintainers, not automated bots. Provenance, signed tags and SBOMs are planned for releases.

## Which versions get security fixes?

UND UI is pre-alpha. Only the latest published 0.x release receives security fixes. After 1.0, the latest major receives fixes, and the previous major receives security and critical accessibility fixes for 12 months.

## How do I report a vulnerability?

Do not open a public issue. Report privately through [GitHub Security Advisories](https://github.com/mayank-urnextdoor/und-ui/security/advisories/new). The acknowledgement target is 72 hours, and the aim is a fix or mitigation within 90 days, with coordinated disclosure and credit unless you prefer otherwise.

In scope: cross-site scripting or HTML injection through any component, attribute, slot or the CSS-only layer; anything that breaks under a strict CSP or Trusted Types in client-rendered pages; unsafe URL handling; and supply-chain issues in the repository. Vulnerabilities in applications that use UND UI are out of scope unless UND UI causes them.

The full policy is [SECURITY.md](https://github.com/mayank-urnextdoor/und-ui/blob/main/SECURITY.md).
