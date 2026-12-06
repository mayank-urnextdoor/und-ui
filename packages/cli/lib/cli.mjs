// @ts-check
/**
 * Entry point of the `und` binary: parses argv, runs a command and prints
 * its text, or with `--json` one JSON document on stdout:
 *
 *   { "ok": true,  "command": "docs", "version": "0.2.0", ...data }
 *   { "ok": false, "command": "docs", "version": "0.2.0", "error": { code, message, hint } }
 */
import { parseArgs } from './args.mjs';
import * as commands from './commands.mjs';
import { EXIT, UndCliError } from './errors.mjs';

const HELP = {
  main: `und: the UND UI command line (offline docs, setup, templates, themes)

Usage: und <command> [options]

Commands:
  init                    Detect the stack, write the setup files and an AGENTS.md block
  add <component...>      Print (or --install) the imports for components
  docs [component]        A component's API offline; no name prints the overview (llms.txt)
  list [query]            List the components
  template list|show|add  Page templates: list them, show one, copy one into a folder
  theme list|create       Built-in themes; create your own from a brand colour
  doctor                  Check an install and report problems

Options:
  --json                  One JSON document on stdout (for agents and scripts)
  --framework <name>      html, php, vite, react, next, vue, angular, svelte, solid
  -h, --help              Help for a command (und <command> --help)
  -v, --version           Print the version

Start: und init, then und docs <component>.`,
  init: `und init [--framework <name>] [--theme <name>] [--components a,b] [--install] [--dry-run] [--force] [--no-agents] [--no-js]

Detects the stack (package.json, lockfiles, composer.json, index.html) and writes:
  bundlers:  und-ui.css (tokens + pre-upgrade styles) and, for Vite/Svelte/Solid, und-ui.(ts|js)
  CDN:       und-ui-head.html (or .php for PHP) with the <head> links and the autoloader
  AGENTS.md: a managed UND UI block telling coding agents how to use UND UI here
Existing files are kept unless --force. --install runs your package manager.`,
  add: `und add <component...> [--framework <name>] [--install] [--no-js]

Prints the import lines for the components (and their families: tabs brings tab and tab-panel).
--install adds missing packages with your package manager. --no-js prints CSS-only links (CDN stacks).`,
  docs: `und docs [component] [--framework <name>]

Prints a component's API from the bundled manifest and spec: attributes, properties, events,
slots, CSS parts and custom properties, keyboard and ARIA. Names: button, und-button,
UndButton, "text field". Without a name, prints the overview (llms.txt).`,
  list: `und list [query]

Lists every element with its summary. A query filters by name or summary.`,
  template: `und template list [query] [--from <dir>]
und template show <slug>
und template add <slug> [folder] [--force] [--dry-run]

Templates are <slug>.html plus <slug>.css and <slug>.js when present (and _icons.js when the
template names icons). Read from --from, then UND_UI_TEMPLATES, then the copy in this package.`,
  theme: `und theme list
und theme create <name> --accent <#hex> [--neutral <scale>] [--radius <factor>] [--font "<stack>"]
                 [--heading-font "<stack>"] [--out <file.css>] [--stdout] [--force] [--dry-run]

Creates a theme stylesheet with @und-ui/tokens/generate (from your project, or this CLI's).
Neutral scales: neutral, gray, warm, sage, sand, midnight. Radius factor: 0 to 3 (1 = default).`,
  doctor: `und doctor [--json]

Checks Node, the detected stack, package versions (the web packages share one version),
CDN pinning, the tokens stylesheet, all.js or all-themes imports, unknown <und-*> tags,
elements used but not imported, and the AGENTS.md block. Exits 1 when a check fails.`,
};

/** @type {Record<string, (ctx: import('./commands.mjs').Context) => Promise<import('./commands.mjs').Result>>} */
const COMMANDS = {
  init: commands.init,
  add: commands.add,
  docs: commands.docs,
  doc: commands.docs,
  list: commands.list,
  ls: commands.list,
  template: commands.template,
  templates: commands.template,
  theme: commands.theme,
  themes: commands.theme,
  doctor: commands.doctor,
};

/**
 * @typedef {{ stdout: (s: string) => void, stderr: (s: string) => void }} Io
 */

/**
 * Runs the CLI. Returns the exit code; never calls process.exit.
 * @param {string[]} argv  without the node and script paths
 * @param {{ cwd?: string, env?: Record<string, string | undefined>, io?: Io }} [o]
 * @returns {Promise<number>}
 */
export async function run(argv, o = {}) {
  const io = o.io ?? {
    stdout: (s) => process.stdout.write(s),
    stderr: (s) => process.stderr.write(s),
  };
  const args = parseArgs(argv);
  const json = args.json === true;
  const name = args._[0];
  const version = commands.version();

  if (args.version === true && !name) {
    io.stdout(json ? `${JSON.stringify({ ok: true, version })}\n` : `${version}\n`);
    return EXIT.OK;
  }
  if (!name || name === 'help' || (args.help === true && !COMMANDS[name])) {
    const topic = name === 'help' ? args._[1] : undefined;
    const text = HELP[/** @type {keyof typeof HELP} */ (topic && topic in HELP ? topic : 'main')];
    io.stdout(
      json
        ? `${JSON.stringify({ ok: true, command: 'help', version, text, commands: Object.keys(HELP).filter((k) => k !== 'main') })}\n`
        : `${text}\n`,
    );
    return EXIT.OK;
  }
  const command = COMMANDS[name];
  if (!command) {
    const err = new UndCliError('unknown-command', `Unknown command "${name}".`, {
      exit: EXIT.USAGE,
      hint: `Commands: ${Object.keys(HELP)
        .filter((k) => k !== 'main')
        .join(', ')}. Run und --help.`,
    });
    return fail(io, json, name, version, err);
  }
  if (args.help === true) {
    const key = { doc: 'docs', ls: 'list', templates: 'template', themes: 'theme' }[name] ?? name;
    const text = HELP[/** @type {keyof typeof HELP} */ (key in HELP ? key : 'main')];
    io.stdout(
      json ? `${JSON.stringify({ ok: true, command: 'help', version, text })}\n` : `${text}\n`,
    );
    return EXIT.OK;
  }
  try {
    const result = await command({ cwd: o.cwd ?? process.cwd(), env: o.env ?? process.env, args });
    const exit = result.exit ?? EXIT.OK;
    if (json)
      io.stdout(
        `${JSON.stringify({ ok: exit === EXIT.OK, command: name, version, ...result.data })}\n`,
      );
    else io.stdout(`${result.text}\n`);
    return exit;
  } catch (error) {
    return fail(io, json, name, version, error);
  }
}

/**
 * @param {Io} io
 * @param {boolean} json
 * @param {string} command
 * @param {string} version
 * @param {unknown} error
 */
function fail(io, json, command, version, error) {
  const known = error instanceof UndCliError;
  const code = known ? error.code : 'internal';
  const message = error instanceof Error ? error.message : String(error);
  const hint = known
    ? error.hint
    : 'This is a bug in @und-ui/cli; please report it with the command you ran.';
  const exit = known ? error.exit : EXIT.FAIL;
  if (json) {
    io.stdout(
      `${JSON.stringify({ ok: false, command, version, error: { code, message, ...(hint ? { hint } : {}), ...(known && error.details ? { details: error.details } : {}) } })}\n`,
    );
  } else {
    io.stderr(`und ${command}: ${message}\n${hint ? `${hint}\n` : ''}`);
    if (!known && error instanceof Error && error.stack) io.stderr(`${error.stack}\n`);
  }
  return exit;
}
