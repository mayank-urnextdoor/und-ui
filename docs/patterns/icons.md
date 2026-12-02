# Icons with `und-icon`

`und-icon` draws an icon from data, never from an SVG string. An SVG string would be an HTML sink: markup from a string can carry a script or an event handler. Icons here are path data and `[tag, attributes]` nodes, and the element builds the SVG with DOM calls from an allowlist (`path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon`, and geometry and paint attributes only). Anything else is skipped.

## Register icons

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
<und-icon name="check"></und-icon> <und-icon name="check" label="Saved" size="lg"></und-icon>
```

## Lucide

Lucide's `lucide` package exports each icon as an array of `[tag, attributes]` nodes, which is exactly what `registerIcons` accepts. Import only the icons you use so the rest is tree-shaken:

```js
import { Check, ChevronRight, Search } from 'lucide';
import { registerIcons } from '@und-ui/core/icon.js';

registerIcons({ check: Check, 'chevron-right': ChevronRight, search: Search });
```

Lucide is ISC licensed; keep its notice if you copy the data into your own files.

## Accessibility

- Icons are decorative by default (`aria-hidden="true"`). Put the meaning in text next to the icon.
- Set `label` only for an icon that stands alone and carries meaning; it becomes `role="img"` with that name. For an icon-only button, name the button (`und-icon-button` takes a `label`), not the icon.
- Arrows and chevrons that point in a reading direction need `flip-rtl` so they mirror in right-to-left text.

## Notes

- Icons draw on the client after registration. The box has a fixed size (`1em` or `size`), so nothing shifts while it fills in. Server-rendered pages show the empty box until the script runs.
- Registering a name again replaces it, and every `und-icon` showing it redraws.
- `definition` (property only) draws an icon without registering it: `el.definition = 'M5 12h14'`.
