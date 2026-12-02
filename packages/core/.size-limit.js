// Size budgets (minified + gzip, ESM), measured with size-limit (rolldown).
// Research 03 §6.3: shared runtime ≤ 10 kB counted once; leaf components
// ≤ 2 kB; form-level components ≤ 4 kB; overlays ≤ 6 kB (each overlay is held
// below that, with headroom). und-select and und-combobox exceed the form
// target (two rendering modes, the shared listbox and the shared field parts). Per-component entries
// exclude the shared runtime (Lit + UndElement + controllers + utils), which is counted
// in the "core runtime" entry. The lazy fallbacks (Floating UI with the
// positioner's glue for it, the invoker commands fallback) load only in
// browsers or layouts that need them and are not counted.
// Light-DOM form controls (ADR 0002) also carry their adopted CSS (the same
// text as @und-ui/css, about 1-2 kB gzip each), so their budgets sit above
// the 4 kB JS-only target.

const lazy = ['@floating-ui/dom'];

/** Our own lazily imported fallback modules (dynamic import only). */
const LAZY_FILES = /(^|[\\/])(invoker-commands-fallback|positioner-floating)\.js$/;

const RUNTIME = /^lit($|\/)|^@lit\/|[\\/](base|controllers|utils)[\\/]/;

/** Marks Lit and the shared runtime modules as external for per-component entries. */
const excludeRuntime = (config) => {
  const previous = config.external;
  config.external = (id, ...rest) =>
    RUNTIME.test(id) ||
    LAZY_FILES.test(id) ||
    (previous instanceof RegExp
      ? previous.test(id)
      : typeof previous === 'function'
        ? previous(id, ...rest)
        : false);
  return config;
};

/** Marks our lazily imported fallback modules as external. */
const excludeLazyFiles = (config) => {
  const previous = config.external;
  config.external = (id, ...rest) =>
    LAZY_FILES.test(id) ||
    (previous instanceof RegExp
      ? previous.test(id)
      : typeof previous === 'function'
        ? previous(id, ...rest)
        : false);
  return config;
};

const entries = [
  {
    name: 'core runtime (Lit + UndElement + controllers + utils)',
    path: 'dist/runtime.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    // Research 03 asks for 10 kB. The security fixes (URL scheme allowlist,
    // invoker fallback loader) add about 0.6 kB; the positioner's Floating UI
    // glue loads lazily with Floating UI. Measured 10.45 kB (size pass), plus ~2%.
    limit: '10.65 kB',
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
    name: 'und-select (excl. runtime)',
    path: 'dist/select.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '7.65 kB',
  },
  {
    name: 'und-combobox (excl. runtime)',
    path: 'dist/combobox.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '7.15 kB',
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
    // Wave 2 data pass: selection, resize, expandable rows and the sort helper
    // (the budget was 3 kB). Measured 5.58 kB, plus ~3%.
    name: 'und-table (excl. runtime)',
    path: 'dist/table.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.75 kB',
  },
  {
    name: 'und-multi-select (excl. runtime; includes und-token and the und-select styles)',
    path: 'dist/multi-select.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '7.65 kB',
  },
  {
    name: 'und-token (excl. runtime)',
    path: 'dist/token.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.65 kB',
  },
  {
    name: 'und-tokenizer (excl. runtime; includes und-token)',
    path: 'dist/tokenizer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '7.6 kB',
  },
  {
    name: 'und-typeahead (excl. runtime; includes und-combobox)',
    path: 'dist/typeahead.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '7.5 kB',
  },
  {
    name: 'und-button-group (excl. runtime)',
    path: 'dist/button-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1 kB',
  },
  {
    name: 'und-checkbox-list + und-checkbox (excl. runtime)',
    path: 'dist/checkbox-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.7 kB',
  },
  {
    name: 'und-clickable-card + und-card (excl. runtime)',
    path: 'dist/clickable-card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.35 kB',
  },
  {
    name: 'und-file-input (excl. runtime)',
    path: 'dist/file-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '6 kB',
  },
  {
    name: 'und-input-group + und-text-field (excl. runtime)',
    path: 'dist/input-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.9 kB',
  },
  {
    name: 'und-number-input (excl. runtime)',
    path: 'dist/number-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '7.1 kB',
  },
  {
    name: 'und-radio-list + und-radio-group + und-radio (excl. runtime)',
    path: 'dist/radio-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.9 kB',
  },
  {
    name: 'und-segmented-control + item + und-radio-group (excl. runtime)',
    path: 'dist/segmented-control.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '5.8 kB',
  },
  {
    name: 'und-selectable-card (excl. runtime)',
    path: 'dist/selectable-card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '4.75 kB',
  },
  {
    name: 'und-stepper + und-step (excl. runtime)',
    path: 'dist/stepper.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.95 kB',
  },
  {
    name: 'und-toggle-button-group + und-button-group (excl. runtime)',
    path: 'dist/toggle-button-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.2 kB',
  },
  {
    name: 'und-toolbar (excl. runtime)',
    path: 'dist/toolbar.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.55 kB',
  },
  {
    name: 'all elements incl. runtime (CDN bundle)',
    path: 'dist/all.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    // Grows with every component; Phase B (button family + 9 primitives) lands at ~17.7 kB,
    // Phase D overlays near 32 kB, Phase C forms (with their light-DOM CSS) at ~41.3 kB,
    // Phase E/F (select, combobox, alert, accordion, tabs, breadcrumb, pagination,
    // table) at ~54.9 kB. The size pass (minified CSS templates, lazy positioner
    // glue, no field base class in select/combobox) measured 54.98 kB, plus ~2%.
    // Wave 2 inputs (button groups, toolbar, stepper, number/file inputs, lists, cards) measured
    // 67.82 kB, plus ~3%. After merging main (data and layout components too): 76.33 kB, plus ~3%.
    limit: '78.6 kB',
  },
];

export default entries.map((entry) =>
  entry.modifyRolldownConfig ? entry : { ...entry, modifyRolldownConfig: excludeLazyFiles },
);
