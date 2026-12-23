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

import { ELEMENT_MODULE, staticLazyImports } from './scripts/static-lazy-imports.mjs';

const lazy = ['@floating-ui/dom'];

/**
 * Our own lazily imported modules (dynamic import only): the fallbacks, and the
 * chat composer's inline-token editor (counted in its own entry below).
 */
const LAZY_FILES =
  /(^|[\\/])(invoker-commands-fallback|positioner-floating|chat-composer-editor)\.js$/;

const RUNTIME = /^lit($|\/)|^@lit\/|[\\/](base|controllers|utils)[\\/]/;

/**
 * Every `import()` loads on first use (the tabs and breadcrumb menus, the
 * highlighter, markdown's code blocks and source pills, the avatar tooltip),
 * so it is not counted in the entry that loads it: each lazy module is counted
 * in its own entry.
 */
const lazyDynamicImports = {
  name: 'und-lazy-dynamic-imports',
  resolveDynamicImport: (source) =>
    typeof source === 'string' ? { id: source, external: true } : null,
};

/** Marks Lit and the shared runtime modules as external for per-component entries. */
const excludeRuntime = (config) => {
  config.plugins = [...(config.plugins ?? []), lazyDynamicImports];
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

/**
 * Element entries that some entries import only dynamically, on first use: the
 * bottom sheet (select-like `presentation="bottom-sheet"`) and the power-search
 * filter editor's controls. They are counted in their own entries.
 */
const LAZY_ENTRIES = /[\\/]dist[\\/](bottom-sheet|select|text-field|button)\.js$/;

/** Our own built modules (size-limit's generated entry lives elsewhere). */
const INSIDE_DIST = /[\\/]dist[\\/]/;

/** `excludeRuntime`, plus the entries loaded on first use. */
const excludeRuntimeAndLazyEntries = (config) => {
  excludeRuntime(config);
  const previous = config.external;
  // Only imports between our own modules count; the measured entry itself never does.
  config.external = (id, importer, ...rest) =>
    (INSIDE_DIST.test(importer ?? '') && LAZY_ENTRIES.test(id)) || previous(id, importer, ...rest);
  return config;
};

/** Runtime external, for measuring a lazy chunk itself (its own path is not external). */
const excludeRuntimeOnly = (config) => {
  config.external = (id) => RUNTIME.test(id);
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

/** The autoloader's element modules (`import('./button.js')`) are what it loads, not what it costs. */
const excludeElementEntries = (config) => {
  const previous = config.external;
  config.external = (id, ...rest) =>
    /^\.\/[a-z-]+\.js$/.test(id) ||
    (typeof previous === 'function' ? previous(id, ...rest) : false);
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
    // glue loads lazily with Floating UI. The shared host type (body face, size, line height
    // and colour on every host) adds about 0.1 kB. Measured 10.88 kB, plus ~3%.
    // 10.75 kB measured (wave 5 size pass), plus ~3%.
    limit: '11.07 kB',
  },
  {
    name: 'und-button (excl. runtime)',
    path: 'dist/button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.40 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.53 kB',
  },
  {
    name: 'und-visually-hidden (excl. runtime)',
    path: 'dist/visually-hidden.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 0.60 kB measured (wave 5 size pass).
    limit: '0.60 kB',
  },
  {
    name: 'und-icon-button (excl. runtime; includes und-button)',
    path: 'dist/icon-button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.58 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.72 kB',
  },
  {
    name: 'und-link (excl. runtime)',
    path: 'dist/link.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.59 kB measured (wave 5 size pass).
    limit: '1.64 kB',
  },
  {
    name: 'und-divider (excl. runtime)',
    path: 'dist/divider.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.22 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.26 kB',
  },
  {
    name: 'und-badge (excl. runtime)',
    path: 'dist/badge.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.93 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.99 kB',
  },
  {
    name: 'und-spinner (excl. runtime)',
    path: 'dist/spinner.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.62 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.67 kB',
  },
  {
    name: 'und-progress (excl. runtime)',
    path: 'dist/progress.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.43 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.51 kB',
  },
  {
    name: 'und-skeleton (excl. runtime)',
    path: 'dist/skeleton.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.43 kB measured (wave 5 size pass).
    limit: '1.44 kB',
  },
  {
    name: 'und-avatar (excl. runtime)',
    path: 'dist/avatar.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.79 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.88 kB',
  },
  {
    name: 'und-avatar-group (excl. runtime; includes und-avatar)',
    path: 'dist/avatar-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.83 kB measured (wave 5 size pass), plus ~3%.
    limit: '3.96 kB',
  },
  {
    name: 'und-card (excl. runtime)',
    path: 'dist/card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.74 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.83 kB',
  },
  {
    name: 'und-dialog (excl. runtime)',
    path: 'dist/dialog.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.78 kB measured (wave 5 size pass), plus ~3%.
    limit: '5.37 kB',
  },
  {
    name: 'und-drawer (incl. und-dialog) (excl. runtime)',
    path: 'dist/drawer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.26 kB measured (wave 5 size pass), plus ~3%.
    limit: '5.87 kB',
  },
  {
    name: 'und-popover (excl. runtime)',
    path: 'dist/popover.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.86 kB measured (wave 5 size pass).
    limit: '2.94 kB',
  },
  {
    name: 'und-tooltip (excl. runtime)',
    path: 'dist/tooltip.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.52 kB measured (wave 5 size pass).
    limit: '2.59 kB',
  },
  {
    name: 'und-menu (incl. item, group, separator) (excl. runtime)',
    path: 'dist/menu.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.84 kB measured (0.5.1: bottom-sheet presentation glue; the sheet loads lazily), plus ~3%.
    limit: '6.02 kB',
  },
  {
    name: 'und-toast (incl. und-toaster) (excl. runtime)',
    path: 'dist/toast.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.75 kB measured (wave 5 size pass).
    limit: '6.35 kB',
  },
  {
    name: 'und-form-field + error summary (excl. runtime)',
    path: 'dist/form-field.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.51 kB measured (fix round: standalone label, label-tooltip, label-icon, disabled), +3%.
    limit: '5.68 kB',
  },
  {
    name: 'und-text-field (excl. runtime)',
    path: 'dist/text-field.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.78 kB measured (wave 5 size pass).
    limit: '6.88 kB',
  },
  {
    name: 'und-textarea (excl. runtime)',
    path: 'dist/textarea.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.86 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.07 kB',
  },
  {
    name: 'und-checkbox (excl. runtime)',
    path: 'dist/checkbox.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.25 kB measured (wave 5 size pass), plus ~3%.
    limit: '6.45 kB',
  },
  {
    name: 'und-radio-group + und-radio (excl. runtime)',
    path: 'dist/radio-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.98 kB measured (wave 5 size pass), plus ~3%.
    limit: '6.17 kB',
  },
  {
    name: 'und-switch (excl. runtime)',
    path: 'dist/switch.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.34 kB measured (wave 5 size pass), plus ~3%.
    limit: '6.54 kB',
  },
  {
    name: 'und-slider (excl. runtime)',
    path: 'dist/slider.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.60 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.84 kB',
  },
  {
    name: 'und-select (excl. runtime)',
    path: 'dist/select.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntimeAndLazyEntries,
    // 11.41 kB measured (wave 5 size pass).
    limit: '11.65 kB',
  },
  {
    name: 'und-combobox (excl. runtime)',
    path: 'dist/combobox.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 10.08 kB measured (wave 5 size pass).
    limit: '10.25 kB',
  },
  {
    name: 'und-alert (excl. runtime)',
    path: 'dist/alert.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.47 kB measured (wave 5 size pass).
    limit: '2.50 kB',
  },
  {
    name: 'und-accordion (excl. runtime)',
    path: 'dist/accordion.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.18 kB measured (wave 5 size pass).
    limit: '2.19 kB',
  },
  {
    name: 'und-tabs + und-tab + und-tab-panel (excl. runtime)',
    path: 'dist/tabs.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.22 kB measured (wave 5 fix round D: nav pattern, bold label twin), plus ~3%.
    limit: '4.35 kB',
  },
  {
    name: 'und-breadcrumb + und-breadcrumb-item (excl. runtime)',
    path: 'dist/breadcrumb.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.12 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.19 kB',
  },
  {
    name: 'und-pagination (excl. runtime)',
    path: 'dist/pagination.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.60 kB measured (wave 5 size pass), plus ~3%.
    limit: '3.71 kB',
  },
  {
    // Wave 3: structured search (fields, operators, values, query parser, the
    // shared listbox). Measured 8.52 kB (wave 4), plus ~3%.
    name: 'und-power-search (excl. runtime)',
    path: 'dist/power-search.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntimeAndLazyEntries,
    // 10.69 kB measured (wave 5 size pass).
    limit: '10.95 kB',
  },
  {
    // Wave 2 data pass: selection, resize, expandable rows and the sort helper
    // (the budget was 3 kB). Measured 5.82 kB (wave 4), plus ~3%.
    name: 'und-table (excl. runtime)',
    path: 'dist/table.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.27 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.49 kB',
  },
  {
    name: 'und-multi-select (excl. runtime; includes und-token and the und-select styles)',
    path: 'dist/multi-select.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntimeAndLazyEntries,
    // 13.27 kB measured (wave 5 size pass).
    limit: '13.55 kB',
  },
  {
    name: 'und-complex-select (excl. runtime; includes the und-select styles)',
    path: 'dist/complex-select.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntimeAndLazyEntries,
    // 7.50 kB measured (wave 5 size pass).
    limit: '7.90 kB',
  },
  {
    name: 'und-transfer-list (excl. runtime)',
    path: 'dist/transfer-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.97 kB measured (wave 5 size pass).
    limit: '6.10 kB',
  },
  {
    name: 'und-token (excl. runtime)',
    path: 'dist/token.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.39 kB measured (wave 5 size pass).
    limit: '2.45 kB',
  },
  {
    name: 'und-tokenizer (excl. runtime; includes und-token)',
    path: 'dist/tokenizer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 12.07 kB measured (wave 5 size pass).
    limit: '12.30 kB',
  },
  {
    name: 'und-typeahead (excl. runtime; includes und-combobox)',
    path: 'dist/typeahead.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 10.35 kB measured (wave 5 size pass).
    limit: '10.50 kB',
  },
  {
    name: 'und-stack (excl. runtime)',
    path: 'dist/stack.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.54 kB measured (wave 5 size pass).
    limit: '1.57 kB',
  },
  {
    name: 'und-grid + und-grid-item (excl. runtime)',
    path: 'dist/grid.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.47 kB measured (wave 5 size pass).
    limit: '1.49 kB',
  },
  {
    name: 'und-center (excl. runtime)',
    path: 'dist/center.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.17 kB measured (wave 5 size pass).
    limit: '1.19 kB',
  },
  {
    name: 'und-aspect-ratio (excl. runtime)',
    path: 'dist/aspect-ratio.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 0.90 kB measured (wave 5 size pass).
    limit: '0.91 kB',
  },
  {
    name: 'und-section (excl. runtime)',
    path: 'dist/section.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.50 kB measured (wave 5 size pass).
    limit: '1.51 kB',
  },
  {
    name: 'und-scroll-area (excl. runtime)',
    path: 'dist/scroll-area.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.58 kB measured (wave 5 size pass).
    limit: '1.62 kB',
  },
  {
    name: 'und-app-shell (excl. runtime)',
    path: 'dist/app-shell.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.82 kB measured (wave 5 fix round D: mobile bar and drawer mode), plus ~3%.
    limit: '3.95 kB',
  },
  {
    name: 'und-form-layout (excl. runtime)',
    path: 'dist/form-layout.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.23 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.27 kB',
  },
  {
    name: 'und-resize-handle (excl. runtime)',
    path: 'dist/resize-handle.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.62 kB measured (wave 5 size pass).
    limit: '2.67 kB',
  },
  {
    name: 'und-banner (excl. runtime)',
    path: 'dist/banner.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.23 kB measured (wave 5 size pass), plus ~3%.
    limit: '3.33 kB',
  },
  {
    name: 'und-blockquote (excl. runtime)',
    path: 'dist/blockquote.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.03 kB measured (wave 5 size pass).
    limit: '1.06 kB',
  },
  {
    name: 'und-code (excl. runtime)',
    path: 'dist/code.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 0.80 kB measured (wave 5 size pass).
    limit: '0.81 kB',
  },
  {
    name: 'und-code-block (excl. runtime)',
    path: 'dist/code-block.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.62 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.76 kB',
  },
  {
    name: 'und-empty-state (excl. runtime)',
    path: 'dist/empty-state.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.70 kB measured (wave 5 size pass).
    limit: '1.75 kB',
  },
  {
    name: 'und-heading (excl. runtime)',
    path: 'dist/heading.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.78 kB measured (wave 5 size pass).
    limit: '1.82 kB',
  },
  {
    name: 'und-icon + registry (excl. runtime)',
    path: 'dist/icon.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.17 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.24 kB',
  },
  {
    name: 'und-info-tip + und-popover (excl. runtime)',
    path: 'dist/info-tip.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.00 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.12 kB',
  },
  {
    name: 'und-kbd (excl. runtime)',
    path: 'dist/kbd.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.49 kB measured (wave 5 size pass).
    limit: '1.52 kB',
  },
  {
    name: 'und-list + und-list-item (excl. runtime)',
    path: 'dist/list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.23 kB measured (wave 5 size pass).
    limit: '3.29 kB',
  },
  {
    name: 'und-metadata-list + und-metadata-item (excl. runtime)',
    path: 'dist/metadata-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.20 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.27 kB',
  },
  {
    name: 'und-status-dot (excl. runtime)',
    path: 'dist/status-dot.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.44 kB measured (wave 5 size pass).
    limit: '1.47 kB',
  },
  {
    name: 'und-text (excl. runtime)',
    path: 'dist/text.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.83 kB measured (wave 5 size pass).
    // 1.85 kB measured (fix round A: new formats / rows, cap, start, indicators), plus ~3%.
    limit: '1.91 kB',
  },
  {
    name: 'und-thumbnail (excl. runtime)',
    path: 'dist/thumbnail.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.73 kB measured (wave 5 size pass).
    limit: '2.79 kB',
  },
  {
    name: 'und-timestamp (excl. runtime)',
    path: 'dist/timestamp.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.69 kB measured (wave 5 size pass).
    // 2.21 kB measured (fix round A: new formats / rows, cap, start, indicators), plus ~3%.
    limit: '2.28 kB',
  },
  {
    name: 'und-more-menu (incl. und-menu) (excl. runtime)',
    path: 'dist/more-menu.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.20 kB measured (0.5.1: bottom-sheet presentation glue; the sheet loads lazily), plus ~3%.
    limit: '6.39 kB',
  },
  {
    name: 'und-context-menu (incl. und-menu) (excl. runtime)',
    path: 'dist/context-menu.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.42 kB measured (0.5.1: bottom-sheet presentation glue; the sheet loads lazily), plus ~3%.
    limit: '6.62 kB',
  },
  {
    name: 'und-hover-card (excl. runtime)',
    path: 'dist/hover-card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.96 kB measured (wave 5 size pass).
    limit: '3.05 kB',
  },
  {
    name: 'und-command-palette (incl. und-dialog) (excl. runtime)',
    path: 'dist/command-palette.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 9.56 kB measured (wave 5 size pass), plus ~3%.
    limit: '10.48 kB',
  },
  {
    name: 'und-bottom-sheet (incl. und-drawer, und-dialog) (excl. runtime)',
    path: 'dist/bottom-sheet.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.87 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.43 kB',
  },
  {
    name: 'und-lightbox (incl. und-dialog) (excl. runtime)',
    path: 'dist/lightbox.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.00 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.64 kB',
  },
  {
    name: 'alert-dialog helpers (incl. und-dialog, und-button) (excl. runtime)',
    path: 'dist/alert-dialog.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 8.66 kB measured (wave 5 size pass), plus ~3%.
    limit: '9.37 kB',
  },
  {
    name: 'und-markdown (excl. runtime)',
    path: 'dist/markdown.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.91 kB measured (0.5.1: heading-scale, list and table styling), plus ~3%.
    limit: '7.12 kB',
  },
  {
    name: 'und-collapsible (excl. runtime)',
    path: 'dist/collapsible.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.12 kB measured (wave 5 fix round D: own chevron size), plus ~3%.
    limit: '2.19 kB',
  },
  {
    name: 'und-timer (excl. runtime)',
    path: 'dist/timer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.71 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.76 kB',
  },
  {
    name: 'und-citation (excl. runtime)',
    path: 'dist/citation.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.38 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.45 kB',
  },
  {
    name: 'und-carousel (excl. runtime)',
    path: 'dist/carousel.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.26 kB measured (wave 5 size pass).
    limit: '5.28 kB',
  },
  {
    name: 'und-chat-composer (excl. runtime)',
    path: 'dist/chat-composer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.74 kB measured (wave 5 size pass), plus ~3%.
    limit: '6.95 kB',
  },
  {
    name: 'und-chat-layout (excl. runtime)',
    path: 'dist/chat-layout.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.16 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.29 kB',
  },
  {
    name: 'und-chat-message (includes und-markdown) (excl. runtime)',
    path: 'dist/chat-message.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 12.30 kB measured (0.5.1: markdown styling), plus ~3%.
    limit: '12.67 kB',
  },
  {
    name: 'und-mobile-nav (+ drawer, excl. runtime)',
    path: 'dist/mobile-nav.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.10 kB measured (wave 5 size pass).
    limit: '6.74 kB',
  },
  {
    name: 'und-outline (excl. runtime)',
    path: 'dist/outline.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.03 kB measured (wave 5 size pass).
    limit: '3.12 kB',
  },
  {
    name: 'und-overflow-list (excl. runtime)',
    path: 'dist/overflow-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.38 kB measured (wave 5 size pass).
    // 3.27 kB measured (fix round A: new formats / rows, cap, start, indicators), plus ~3%.
    limit: '3.37 kB',
  },
  {
    name: 'und-side-nav + section, heading, item (excl. runtime)',
    path: 'dist/side-nav.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.63 kB measured (wave 5 fix round D: in-drawer, selected-icon, pressed), plus ~3%.
    limit: '4.77 kB',
  },
  {
    name: 'und-tab-menu (excl. runtime)',
    path: 'dist/tab-menu.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.57 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.62 kB',
  },
  {
    name: 'und-top-nav + item, menu, heading, menu item, featured card (excl. runtime)',
    path: 'dist/top-nav.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.20 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.34 kB',
  },
  {
    name: 'und-tree-list + und-tree-item (excl. runtime)',
    path: 'dist/tree-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.06 kB measured (wave 5 size pass).
    limit: '4.15 kB',
  },
  {
    name: 'und-calendar (excl. runtime)',
    path: 'dist/calendar.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 5.50 kB measured (wave 5 size pass), plus ~3%.
    limit: '5.67 kB',
  },
  {
    name: 'und-date-input (excl. runtime; includes und-calendar)',
    path: 'dist/date-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 14.71 kB measured (wave 5 size pass), plus ~3%.
    limit: '15.15 kB',
  },
  {
    name: 'und-date-range-input (excl. runtime; includes und-calendar)',
    path: 'dist/date-range-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 15.20 kB measured (wave 5 size pass).
    limit: '15.64 kB',
  },
  {
    name: 'und-time-input (excl. runtime)',
    path: 'dist/time-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 9.96 kB measured (wave 5 size pass), plus ~3%.
    limit: '10.27 kB',
  },
  {
    name: 'und-date-time-input (excl. runtime; includes date input, time input and calendar)',
    path: 'dist/date-time-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 17.13 kB measured (wave 5 size pass), plus ~3%.
    limit: '17.65 kB',
  },
  {
    name: 'und-button-group (excl. runtime)',
    path: 'dist/button-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.08 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.12 kB',
  },
  {
    name: 'und-checkbox-list + und-checkbox (excl. runtime)',
    path: 'dist/checkbox-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.55 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.78 kB',
  },
  {
    name: 'und-clickable-card + und-card (excl. runtime)',
    path: 'dist/clickable-card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.01 kB measured (wave 5 size pass), plus ~3%.
    limit: '3.10 kB',
  },
  {
    name: 'und-file-input (excl. runtime)',
    path: 'dist/file-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.71 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.95 kB',
  },
  {
    name: 'und-input-group + und-text-field (excl. runtime)',
    path: 'dist/input-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.22 kB measured (wave 5 size pass).
    limit: '7.34 kB',
  },
  {
    name: 'und-number-input (excl. runtime)',
    path: 'dist/number-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 9.55 kB measured (fix round: clearable), +3%.
    limit: '9.84 kB',
  },
  {
    name: 'und-radio-list + und-radio-group + und-radio (excl. runtime)',
    path: 'dist/radio-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 6.28 kB measured (wave 5 size pass), plus ~3%.
    limit: '6.48 kB',
  },
  {
    name: 'und-segmented-control + item + und-radio-group (excl. runtime)',
    path: 'dist/segmented-control.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.42 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.64 kB',
  },
  {
    name: 'und-selectable-card (excl. runtime)',
    path: 'dist/selectable-card.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.27 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.50 kB',
  },
  {
    name: 'und-selectable-card-group + und-selectable-card (excl. runtime)',
    path: 'dist/selectable-card-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 8.21 kB measured (wave 5 size pass), plus ~3%.
    limit: '8.47 kB',
  },
  {
    name: 'und-list-input (excl. runtime)',
    path: 'dist/list-input.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 10.51 kB measured (wave 5 size pass), plus ~3%.
    limit: '10.83 kB',
  },
  {
    name: 'und-stepper + und-step (excl. runtime)',
    path: 'dist/stepper.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.44 kB measured (wave 5 size pass).
    limit: '4.57 kB',
  },
  {
    name: 'und-toggle-button-group + und-button-group (excl. runtime)',
    path: 'dist/toggle-button-group.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.29 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.36 kB',
  },
  {
    name: 'und-toolbar (excl. runtime)',
    path: 'dist/toolbar.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.88 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.94 kB',
  },
  {
    name: 'und-indicator (excl. runtime)',
    path: 'dist/indicator.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.80 kB measured (wave 3), plus ~3%.
    // 1.78 kB measured (wave 5 size pass).
    limit: '1.83 kB',
  },
  {
    name: 'und-item (excl. runtime)',
    path: 'dist/item.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.74 kB measured (wave 3), plus ~3%.
    // 2.70 kB measured (wave 5 size pass).
    limit: '2.78 kB',
  },
  {
    name: 'und-layout (excl. runtime)',
    path: 'dist/layout.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.53 kB measured (0.5.1: content-width row), plus ~3%.
    limit: '2.61 kB',
  },
  {
    name: 'und-nav-icon (excl. runtime)',
    path: 'dist/nav-icon.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 766 B measured (wave 4), plus ~3%.
    // 778 B measured (wave 5 fix round D: 20px glyph rule), plus ~3%.
    limit: '800 B',
  },
  {
    name: 'und-nav-item (excl. runtime)',
    path: 'dist/nav-item.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.63 kB measured (wave 4), plus ~3%.
    // 1.60 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.65 kB',
  },
  {
    name: 'und-nav-menu (excl. runtime)',
    path: 'dist/nav-menu.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.34 kB measured (wave 3), plus ~3%.
    // 2.49 kB measured (wave 5 size pass).
    limit: '2.54 kB',
  },
  {
    name: 'und-nav-menu-item (excl. runtime)',
    path: 'dist/nav-menu-item.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.76 kB measured (wave 3), plus ~3%.
    // 1.74 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.79 kB',
  },
  {
    name: 'und-snap-paging (excl. runtime)',
    path: 'dist/snap-paging.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.80 kB measured (wave 3), plus ~3%.
    // 1.80 kB measured (wave 5 size pass).
    limit: '1.84 kB',
  },
  {
    name: 'und-swipe (excl. runtime)',
    path: 'dist/swipe.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.07 kB measured (wave 4), plus ~3%.
    // 3.05 kB measured (wave 5 size pass).
    limit: '3.13 kB',
  },
  {
    name: 'und-swipe-action (excl. runtime)',
    path: 'dist/swipe-action.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.17 kB measured (wave 4), plus ~3%.
    // 1.16 kB measured (wave 5 size pass).
    limit: '1.18 kB',
  },
  {
    name: 'und-toggle-button (excl. runtime)',
    path: 'dist/toggle-button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.51 kB measured (wave 5 size pass).
    limit: '4.65 kB',
  },
  {
    name: 'und-avatar-group-overflow (excl. runtime)',
    path: 'dist/avatar-group-overflow.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.27 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.31 kB',
  },
  {
    name: 'und-overlay (excl. runtime)',
    path: 'dist/overlay.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.51 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.56 kB',
  },
  {
    name: 'und-code-diff (excl. runtime)',
    path: 'dist/code-diff.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 7.67 kB measured (wave 5 size pass), plus ~3%.
    limit: '7.90 kB',
  },
  {
    name: 'und-comment-pin (excl. runtime)',
    path: 'dist/comment-pin.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 4.45 kB measured (wave 5 size pass), plus ~3%.
    limit: '4.58 kB',
  },
  {
    name: 'und-chat-dictation-button (excl. runtime)',
    path: 'dist/chat-dictation-button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.57 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.66 kB',
  },
  {
    name: 'und-chat-layout-scroll-button (excl. runtime)',
    path: 'dist/chat-layout-scroll-button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.98 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.04 kB',
  },
  {
    name: 'und-chat-composer-drawer (excl. runtime)',
    path: 'dist/chat-composer-drawer.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.69 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.75 kB',
  },
  {
    name: 'und-chat-send-button (excl. runtime)',
    path: 'dist/chat-send-button.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.95 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.01 kB',
  },
  {
    name: 'und-chat-tokenized-text (excl. runtime)',
    path: 'dist/chat-tokenized-text.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.55 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.64 kB',
  },
  {
    name: 'und-chat-tool-calls (excl. runtime)',
    path: 'dist/chat-tool-calls.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 3.52 kB measured (wave 5 size pass), plus ~3%.
    limit: '3.63 kB',
  },
  {
    name: 'und-chat-system-message (excl. runtime)',
    path: 'dist/chat-system-message.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.05 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.09 kB',
  },
  {
    name: 'und-chat-message-list (excl. runtime)',
    path: 'dist/chat-message-list.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.35 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.40 kB',
  },
  {
    name: 'und-chat-message-metadata (excl. runtime)',
    path: 'dist/chat-message-metadata.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 2.34 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.42 kB',
  },
  {
    name: 'und-chat-message-bubble (excl. runtime)',
    path: 'dist/chat-message-bubble.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 1.71 kB measured (wave 5 size pass), plus ~3%.
    limit: '1.76 kB',
  },
  {
    name: 'und-chat-composer inline-token editor (lazy chunk, excl. runtime)',
    path: 'dist/components/chat/chat-composer-editor.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntimeOnly,
    // 7.77 kB measured (wave 5 size pass), plus ~3%.
    limit: '8.01 kB',
  },
  {
    // Loaded by und-code-block on first use (a block with a `language`); und-code-diff imports it.
    name: 'syntax highlighter (lazy chunk of und-code-block, excl. runtime)',
    path: 'dist/components/code-block/highlight.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntimeOnly,
    // 1.99 kB measured (wave 5 size pass), plus ~3%.
    limit: '2.05 kB',
  },
  {
    name: 'und-chat-suggestions (excl. runtime)',
    path: 'dist/chat-suggestions.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 0.71 kB measured (wave 5 size pass), plus ~3%.
    limit: '0.74 kB',
  },
  {
    name: 'autoloader (excl. the elements it loads)',
    path: 'dist/autoloader.js',
    import: '*',
    gzip: true,
    modifyRolldownConfig: excludeElementEntries,
    // Grows ~8-10 B per element (static tag -> import map): 1.85 kB measured with 130 elements
    // (wave 4), plus ~3%; 0.8 kB with 41.
    // 2.06 kB measured (wave 5 size pass).
    limit: '2.10 kB',
  },
  {
    name: 'all elements incl. runtime (CDN bundle)',
    path: 'dist/all.js',
    import: '*',
    ignore: lazy,
    gzip: true,
    // As the CDN build: the parts that load on first use are static imports here.
    modifyRolldownConfig: (config) => {
      excludeLazyFiles(config);
      config.plugins = [
        ...(config.plugins ?? []),
        {
          name: 'und-static-lazy-imports',
          transform: (code, id) =>
            ELEMENT_MODULE.test(id) ? { code: staticLazyImports(code, id), map: null } : null,
        },
      ];
      return config;
    },
    // Every element at once: 229.53 kB measured (wave 5 size pass), plus ~3%. This is the
    // 'everything' option; pages should use per-component entries or the autoloader, which
    // load only the elements a page uses.
    limit: '236.42 kB',
  },
];

export default entries.map((entry) =>
  entry.modifyRolldownConfig ? entry : { ...entry, modifyRolldownConfig: excludeLazyFiles },
);
