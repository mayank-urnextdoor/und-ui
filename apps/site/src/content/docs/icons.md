---
title: Icons
description: und-icon draws icons from path data, never from SVG strings. Register your own icons or import only the Lucide icons you use.
group: Guides
order: 3
updated: 2026-12-02
---

UND UI ships no icon set. You register the icons you need with `registerIcons()`, and `und-icon` draws them from data, never from an SVG string. Lucide icons work directly, and you import only the ones you use.

## Why path data and not SVG strings?

An SVG string is an HTML sink: markup from a string can carry a script or an event handler. Icons here are path data and `[tag, attributes]` nodes. The element builds the SVG with DOM calls from an allowlist (`path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon`, and geometry and paint attributes only). Anything else is skipped. See [Security and CSP](/docs/security-and-csp).

## How do I register icons?

```js
import { registerIcons } from '@und-ui/core/icon.js';

registerIcons({
  // One path (24 grid, 2px stroke, like Lucide)
  check: 'M20 6 9 17l-5-5',
  // Several paths
  plus: ['M5 12h14', 'M12 5v14'],
  // [tag, attributes] nodes
  dot: [['circle', { cx: 12, cy: 12, r: 3 }]],
  // Another grid
  logo: { viewBox: '0 0 16 16', nodes: ['M2 2h12v12H2z'] },
});
```

```html
<und-icon name="check"></und-icon>
<und-icon name="check" label="Saved" size="lg"></und-icon>
```

## How do I use Lucide icons?

Lucide's `lucide` package exports each icon as an array of `[tag, attributes]` nodes, which is exactly what `registerIcons` accepts. Import only the icons you use so the rest is tree-shaken:

```js
import { Check, ChevronRight, Search } from 'lucide';
import { registerIcons } from '@und-ui/core/icon.js';

registerIcons({ check: Check, 'chevron-right': ChevronRight, search: Search });
```

Lucide is ISC licensed. Keep its notice if you copy the data into your own files.

## How do icons stay accessible?

- Icons are decorative by default (`aria-hidden="true"`). Put the meaning in text next to the icon.
- Set `label` only for an icon that stands alone and carries meaning. It becomes `role="img"` with that name.
- For an icon-only button, name the button, not the icon. [Icon button](/components/icon-button) takes a `label`.
- Arrows and chevrons that point in a reading direction need `flip-rtl` so they mirror in right-to-left text.

## Good to know

- Icons draw on the client after registration. The box has a fixed size (`1em` or `size`), so nothing shifts while it fills in. Server-rendered pages show the empty box until the script runs.
- Registering a name again replaces it, and every `und-icon` showing it redraws.
- The `definition` property draws an icon without registering it: `el.definition = 'M5 12h14'`.
