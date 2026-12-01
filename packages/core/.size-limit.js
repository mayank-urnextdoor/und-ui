// Size budgets (minified + gzip, ESM), measured with size-limit (rolldown).
// Research 03 §6.3: shared runtime ≤ 10 kB counted once; leaf components
// ≤ 2 kB; form-level components ≤ 4 kB. und-select and und-combobox exceed
// that (two rendering modes, the shared listbox and light-DOM select styles).
// Per-component entries exclude the shared runtime (Lit + UndElement +
// controllers + utils), which is counted in the "core runtime" entry. Lazy fallbacks (Floating UI, the invokers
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
    limit: '26 kB',
  },
];
