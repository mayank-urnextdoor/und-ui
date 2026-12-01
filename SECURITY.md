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
- Anything that breaks under a strict Content Security Policy (no `unsafe-inline`, no `unsafe-eval`) or under Trusted Types (`require-trusted-types-for 'script'`).
- Unsafe URL handling (for example `javascript:` URLs reaching an `href`).
- Supply-chain issues in this repository: build scripts, GitHub Actions workflows, release artifacts, dependency confusion.

Out of scope: vulnerabilities in applications that use UND UI, unless caused by UND UI itself.

## Security design

- No `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` or `unsafeHTML` with user or consumer content. Lit templates (auto-escaped) only; lint rules enforce this.
- Works under Trusted Types with no policy required. Any future SVG loading parses through a sanitizer behind a Trusted Types policy named `und-ui`.
- CSP-safe: no `eval` or `new Function`. Styles use constructable stylesheets (`adoptedStyleSheets`); a `nonce` is supported where a `<style>` element is unavoidable (SSR).
- Links with `target=_blank` get `rel="noopener noreferrer"`; `javascript:` URLs are rejected.
- Supply chain: minimal runtime dependencies (Lit, plus lazily loaded fallbacks), GitHub Actions pinned to commit SHAs with read-only default permissions, Dependabot for npm and Actions. Provenance, signed tags and SBOMs are planned for releases.
