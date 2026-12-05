// Size budget (minified + gzip, ESM) of und-chart, excluding the shared
// @und-ui/core runtime (Lit + UndElement + controllers), which a page that
// uses any UND UI element already loads once.
const RUNTIME = /^lit($|\/)|^@lit\/|^@und-ui\/core\//;

/** Marks Lit and the shared core runtime as external. */
const excludeRuntime = (config) => {
  config.external = (id) => RUNTIME.test(id);
  return config;
};

export default [
  {
    name: 'und-chart (excl. runtime)',
    path: 'dist/chart.js',
    import: '*',
    gzip: true,
    modifyRolldownConfig: excludeRuntime,
    limit: '8 kB',
  },
];
