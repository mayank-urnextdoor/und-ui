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
    name: 'und-table (excl. runtime)',
    path: 'dist/table.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3 kB',
  },
  {
    name: 'und-banner (excl. runtime)',
    path: 'dist/banner.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.33 kB',
  },
  {
    name: 'und-blockquote (excl. runtime)',
    path: 'dist/blockquote.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.09 kB',
  },
  {
    name: 'und-code (excl. runtime)',
    path: 'dist/code.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '0.65 kB',
  },
  {
    name: 'und-code-block (excl. runtime)',
    path: 'dist/code-block.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3.11 kB',
  },
  {
    name: 'und-empty-state (excl. runtime)',
    path: 'dist/empty-state.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.58 kB',
  },
  {
    name: 'und-heading (excl. runtime)',
    path: 'dist/heading.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.18 kB',
  },
  {
    name: 'und-icon + registry (excl. runtime)',
    path: 'dist/icon.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.76 kB',
  },
  {
    name: 'und-info-tip + und-popover (excl. runtime)',
    path: 'dist/info-tip.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '3.46 kB',
  },
  {
    name: 'und-kbd (excl. runtime)',
    path: 'dist/kbd.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '0.75 kB',
  },
  {
    name: 'und-list + und-list-item (excl. runtime)',
    path: 'dist/list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.68 kB',
  },
  {
    name: 'und-metadata-list + und-metadata-item (excl. runtime)',
    path: 'dist/metadata-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.58 kB',
  },
  {
    name: 'und-status-dot (excl. runtime)',
    path: 'dist/status-dot.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.3 kB',
  },
  {
    name: 'und-text (excl. runtime)',
    path: 'dist/text.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.34 kB',
  },
  {
    name: 'und-thumbnail (excl. runtime)',
    path: 'dist/thumbnail.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.63 kB',
  },
  {
    name: 'und-timestamp (excl. runtime)',
    path: 'dist/timestamp.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '1.49 kB',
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
    // Wave 2 content and typography (15 elements) added ~8 kB: 63.97 kB measured, plus ~3%.
    limit: '66 kB',
  },
];

export default entries.map((entry) =>
  entry.modifyRolldownConfig ? entry : { ...entry, modifyRolldownConfig: excludeLazyFiles },
);
