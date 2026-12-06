---
'@und-ui/tokens': patch
---

Dart output: shadow sets with named keys (`inset-hover`, ...) now emit valid identifiers, and `UndRadii.inner(outer, padding)` is renamed `concentricInner` so it no longer collides with the `inner` radius.
