# @und-ui/tailwind

**Status: placeholder.** A Tailwind CSS v4 preset that maps UND UI tokens into `@theme`, so
utilities such as `bg-und-accent` and `rounded-und-control` use the same `--und-*` custom
properties as the web components and `@und-ui/css`.

```css
@import 'tailwindcss';
@import '@und-ui/tailwind';
```

The mapping is generated from `@und-ui/tokens` once tokens exist. An optional `@plugin` for the
`.und-*` component classes may follow. The package is `private` until then.
