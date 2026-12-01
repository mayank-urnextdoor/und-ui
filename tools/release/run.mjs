import { spawnSync } from 'node:child_process';

/** @param {string} arg */
function quote(arg) {
  if (/^[\w@%+=:,./\\-]+$/.test(arg)) return arg;
  return process.platform === 'win32'
    ? `"${arg.replace(/"/g, '""')}"`
    : `'${arg.replace(/'/g, "'\\''")}'`;
}

/**
 * Runs a command through the shell (so `pnpm`, `npm`, `yarn` shims resolve on
 * Windows too) and throws on a non-zero exit code.
 * @param {string[]} argv
 * @param {{ cwd?: string, env?: NodeJS.ProcessEnv, capture?: boolean, allowFail?: boolean }} [opts]
 * @returns {{ status: number, stdout: string }}
 */
export function run(argv, opts = {}) {
  const command = argv.map(quote).join(' ');
  console.log(`$ ${command}${opts.cwd ? `   (in ${opts.cwd})` : ''}`);
  const result = spawnSync(command, {
    cwd: opts.cwd,
    env: opts.env ?? process.env,
    shell: true,
    stdio: opts.capture ? ['ignore', 'pipe', 'inherit'] : 'inherit',
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  });
  const status = result.status ?? 1;
  if (status !== 0 && !opts.allowFail) {
    if (opts.capture && result.stdout) console.log(result.stdout);
    throw new Error(`command failed (exit ${status}): ${command}`);
  }
  return { status, stdout: result.stdout ?? '' };
}

/**
 * Parses `--flag value` and `--flag` arguments.
 * @param {string[]} argv
 * @returns {Record<string, string | true>}
 */
export function parseArgs(argv) {
  /** @type {Record<string, string | true>} */
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i] ?? '';
    if (!arg.startsWith('--')) continue;
    const next = argv[i + 1];
    if (next !== undefined && !next.startsWith('--')) {
      out[arg.slice(2)] = next;
      i++;
    } else {
      out[arg.slice(2)] = true;
    }
  }
  return out;
}
