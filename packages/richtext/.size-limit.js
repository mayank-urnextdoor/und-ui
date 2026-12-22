// Size budget (minified + gzip, ESM) of und-rich-text-editor, excluding the
// shared @und-ui/core runtime (Lit + UndElement + controllers), which a page
// that uses any UND UI element already loads once.
const RUNTIME = /^lit($|\/)|^@lit\/|^@und-ui\/core\//;

/** Marks Lit and the shared core runtime as external. */
const excludeRuntime = (config) => {
  config.external = (id) => RUNTIME.test(id);
  return config;
};

export default [
  {
    name: 'und-rich-text-editor (excl. runtime)',
    path: 'dist/rich-text-editor.js',
    import: '*',
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    // 11.10 kB measured (wave 5 integration, Astryx toolbar), plus ~3%.
    limit: '11.44 kB',
  },
  {
    name: 'sanitizer only',
    path: 'dist/sanitize.js',
    import: '*',
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '2.66 kB',
  },
];
