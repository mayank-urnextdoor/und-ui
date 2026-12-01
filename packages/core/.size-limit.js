// Size budgets (minified + gzip, ESM), measured with size-limit (rolldown).
// Research 03 §6.3: shared runtime ≤ 10 kB counted once; leaf components
// ≤ 2 kB; form-level components ≤ 4 kB; overlays ≤ 6 kB (each overlay is held
// below that, with headroom). Per-component entries exclude the
// shared runtime (Lit + UndElement + controllers + utils), which is counted
// in the "core runtime" entry. Lazy fallbacks (Floating UI, the invokers
// polyfill) load only in browsers that need them and are not counted.
// Light-DOM form controls (ADR 0002) also carry their adopted CSS (the same
// text as @und-ui/css, about 1-2 kB gzip each), so their budgets sit above
// the 4 kB JS-only target.

const lazy = ['@floating-ui/dom', 'invokers-polyfill', 'invokers-polyfill/fn'];

const RUNTIME = /^lit($|\/)|^@lit\/|[\\/](base|controllers|utils)[\\/]/;

/** Marks Lit and the shared runtime modules as external for per-component entries. */
const excludeRuntime = (config) => {
  const previous = config.external;
  config.external = (id, ...rest) =>
    RUNTIME.test(id) ||
    (previous instanceof RegExp
      ? previous.test(id)
      : typeof previous === 'function'
        ? previous(id, ...rest)
        : false);
  return config;
};

export default [
  {
    name: 'core runtime (Lit + UndElement + controllers + utils)',
    path: 'dist/runtime.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    limit: '10 kB',
  },
  {
    name: 'und-button (excl. runtime)',
    path: 'dist/button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4 kB',
  },
  {
    name: 'und-visually-hidden (excl. runtime)',
    path: 'dist/visually-hidden.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1 kB',
  },
  {
    name: 'und-icon-button (excl. runtime; includes und-button)',
    path: 'dist/icon-button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.5 kB',
  },
  {
    name: 'und-link (excl. runtime)',
    path: 'dist/link.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-divider (excl. runtime)',
    path: 'dist/divider.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-badge (excl. runtime)',
    path: 'dist/badge.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-spinner (excl. runtime)',
    path: 'dist/spinner.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-progress (excl. runtime)',
    path: 'dist/progress.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.5 kB',
  },
  {
    name: 'und-skeleton (excl. runtime)',
    path: 'dist/skeleton.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-avatar (excl. runtime)',
    path: 'dist/avatar.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.5 kB',
  },
  {
    name: 'und-avatar-group (excl. runtime; includes und-avatar)',
    path: 'dist/avatar-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'und-card (excl. runtime)',
    path: 'dist/card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.5 kB',
  },
  {
    name: 'und-dialog (excl. runtime)',
    path: 'dist/dialog.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.5 kB',
  },
  {
    name: 'und-drawer (incl. und-dialog) (excl. runtime)',
    path: 'dist/drawer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5 kB',
  },
  {
    name: 'und-popover (excl. runtime)',
    path: 'dist/popover.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'und-tooltip (excl. runtime)',
    path: 'dist/tooltip.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'und-menu (incl. item, group, separator) (excl. runtime)',
    path: 'dist/menu.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.5 kB',
  },
  {
    name: 'und-toast (incl. und-toaster) (excl. runtime)',
    path: 'dist/toast.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.5 kB',
  },
  {
    name: 'und-form-field + error summary (excl. runtime)',
    path: 'dist/form-field.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.5 kB',
  },
  {
    name: 'und-text-field (excl. runtime)',
    path: 'dist/text-field.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.75 kB',
  },
  {
    name: 'und-textarea (excl. runtime)',
    path: 'dist/textarea.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.5 kB',
  },
  {
    name: 'und-checkbox (excl. runtime)',
    path: 'dist/checkbox.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.75 kB',
  },
  {
    name: 'und-radio-group + und-radio (excl. runtime)',
    path: 'dist/radio-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.5 kB',
  },
  {
    name: 'und-switch (excl. runtime)',
    path: 'dist/switch.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.75 kB',
  },
  {
    name: 'und-slider (excl. runtime)',
    path: 'dist/slider.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.75 kB',
  },
  {
    name: 'all elements incl. runtime (CDN bundle)',
    path: 'dist/all.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    // Grows with every component; Phase B (button family + 9 primitives) lands at ~17.7 kB,
    // Phase D overlays near 32 kB, Phase C forms (with their light-DOM CSS) at ~41.3 kB.
    limit: '42 kB',
  },
];
