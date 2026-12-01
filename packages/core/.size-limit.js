// Size budgets (minified + gzip, ESM), measured with size-limit (rolldown).
// Research 03 §6.3: shared runtime ≤ 10 kB counted once; leaf components
// ≤ 2 kB; form-level components ≤ 4 kB; overlays ≤ 6 kB (each overlay is held
// below that, with headroom). und-select and und-combobox exceed the form
// target (two rendering modes plus the shared listbox). Per-component entries exclude the
// shared runtime (Lit + UndElement + controllers + utils), which is counted
// in the "core runtime" entry. Lazy fallbacks (Floating UI, the invokers
// polyfill) load only in browsers that need them and are not counted.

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
    name: 'und-select (excl. runtime)',
    path: 'dist/select.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '6.5 kB',
  },
  {
    name: 'und-combobox (excl. runtime)',
    path: 'dist/combobox.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '6 kB',
  },
  {
    name: 'und-alert (excl. runtime)',
    path: 'dist/alert.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.5 kB',
  },
  {
    name: 'und-accordion (excl. runtime)',
    path: 'dist/accordion.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-tabs + und-tab + und-tab-panel (excl. runtime)',
    path: 'dist/tabs.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'und-breadcrumb + und-breadcrumb-item (excl. runtime)',
    path: 'dist/breadcrumb.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2 kB',
  },
  {
    name: 'und-pagination (excl. runtime)',
    path: 'dist/pagination.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'und-table (excl. runtime)',
    path: 'dist/table.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'all elements incl. runtime (CDN bundle)',
    path: 'dist/all.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    // Grows with every component; Phase B (button family + 9 primitives) lands at ~17.7 kB.
    limit: '32 kB',
  },
];
