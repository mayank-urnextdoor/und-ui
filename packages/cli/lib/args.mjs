// @ts-check
/**
 * A small argument parser: positionals, `--flag`, `--flag value`,
 * `--flag=value`, `--no-flag` and `-h` / `-v`. Flags listed in `booleans`
 * never take the next word as their value.
 */

/** @typedef {{ _: string[], [flag: string]: string | boolean | string[] }} ParsedArgs */

const SHORT = /** @type {Record<string, string>} */ ({ h: 'help', v: 'version', f: 'force' });

/**
 * @param {readonly string[]} argv
 * @param {{ booleans?: readonly string[] }} [options]
 * @returns {ParsedArgs}
 */
export function parseArgs(argv, options = {}) {
  const booleans = new Set([
    'json',
    'help',
    'version',
    'force',
    'write',
    'install',
    'dry-run',
    'no-js',
    'all',
    ...(options.booleans ?? []),
  ]);
  /** @type {ParsedArgs} */
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = /** @type {string} */ (argv[i]);
    if (arg === '--') {
      out._.push(...argv.slice(i + 1));
      break;
    }
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=');
      const name = eq === -1 ? arg.slice(2) : arg.slice(2, eq);
      if (eq !== -1) {
        out[name] = arg.slice(eq + 1);
      } else if (name.startsWith('no-') && !booleans.has(name)) {
        out[name.slice(3)] = false;
      } else if (booleans.has(name)) {
        out[name] = true;
      } else {
        const next = argv[i + 1];
        if (next !== undefined && !next.startsWith('-')) {
          out[name] = next;
          i++;
        } else {
          out[name] = true;
        }
      }
      continue;
    }
    if (/^-[a-z]$/i.test(arg)) {
      const long = SHORT[arg.slice(1)];
      if (long) out[long] = true;
      else out[arg.slice(1)] = true;
      continue;
    }
    out._.push(arg);
  }
  return out;
}

/**
 * A comma or space separated list flag (`--components button,dialog`).
 * @param {ParsedArgs} args
 * @param {string} name
 * @returns {string[]}
 */
export function listFlag(args, name) {
  const value = args[name];
  if (typeof value !== 'string') return [];
  return value
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * @param {ParsedArgs} args
 * @param {string} name
 * @returns {string | undefined}
 */
export function stringFlag(args, name) {
  const value = args[name];
  return typeof value === 'string' ? value : undefined;
}
