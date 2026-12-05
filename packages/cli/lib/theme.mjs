// @ts-check
/**
 * `und theme create`: builds a theme stylesheet from a brand colour.
 *
 * The theme generator lives in @und-ui/tokens as `@und-ui/tokens/generate`
 * (added in the same release wave as this CLI). The CLI calls it through the
 * small interface below and loads it from the user's project first, then from
 * the CLI's own dependencies. When an older @und-ui/tokens has no
 * `/generate` subpath, the CLI falls back to its built-in recipe on top of
 * `@und-ui/tokens/generator` (accent scale only; WCAG-checked on-solid text).
 *
 *   interface GenerateThemeInput {
 *     name: string;            // data-und-theme value, lower-case kebab
 *     accent: string;          // brand colour, #rrggbb
 *     neutral?: string;        // neutral scale name (gray, warm, sage, sand, midnight, neutral)
 *     radius?: number;         // radius factor, 1 = default
 *     font?: string;           // body and heading font-family stack
 *     headingFont?: string;
 *   }
 *   interface GenerateThemeResult {
 *     name: string;
 *     css: string;             // a stylesheet to load after tokens/css/base.css
 *     warnings?: string[];
 *     accent?: { hex: string; adjusted?: boolean };
 *   }
 *   export function generateTheme(input: GenerateThemeInput): GenerateThemeResult
 *     | Promise<GenerateThemeResult>;
 */
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { UndCliError, usageError } from './errors.mjs';

/**
 * @typedef {{ name: string, accent: string, neutral?: string, radius?: number, font?: string, headingFont?: string }} GenerateThemeInput
 * @typedef {{ name: string, css: string, warnings?: string[], accent?: { hex: string, adjusted?: boolean } }} GenerateThemeResult
 * @typedef {(input: GenerateThemeInput) => GenerateThemeResult | Promise<GenerateThemeResult>} GenerateTheme
 */

export const NEUTRALS = ['neutral', 'gray', 'warm', 'sage', 'sand', 'midnight'];

/** Hex tint seeds for the named neutral scales, used with @und-ui/tokens/generate. */
const NEUTRAL_SEEDS = /** @type {Record<string, string>} */ ({
  neutral: '#8b8d98',
  gray: '#8d8d8d',
  warm: '#8f8a83',
  sage: '#868e8b',
  sand: '#8d8d86',
  midnight: '#7e869c',
});
const BUILT_IN = new Set(['ujala', 'kesar', 'neem', 'mitti', 'raat', 'sutra']);

/**
 * Resolves a module specifier from the project first, then from this package.
 * @param {string} specifier
 * @param {string} cwd
 * @returns {Promise<any | undefined>}
 */
async function importFrom(specifier, cwd) {
  for (const base of [join(cwd, 'package.json'), import.meta.url]) {
    try {
      const require = createRequire(base);
      const path = require.resolve(specifier);
      return await import(pathToFileURL(path).href);
    } catch (error) {
      const code = /** @type {{ code?: string }} */ (error).code;
      if (code !== 'MODULE_NOT_FOUND' && code !== 'ERR_PACKAGE_PATH_NOT_EXPORTED') throw error;
    }
  }
  return undefined;
}

/**
 * @param {string} cwd
 * @returns {Promise<{ generate: GenerateTheme, engine: 'tokens-generate' | 'cli-fallback' }>}
 */
export async function loadGenerator(cwd) {
  const mod = await importFrom('@und-ui/tokens/generate', cwd);
  if (mod && typeof mod.generateTheme === 'function') {
    /** @type {GenerateTheme} */
    const generate = (input) =>
      mod.generateTheme({
        ...input,
        // The generator tints the neutral from a hex seed; map the named scales to one.
        neutral: input.neutral ? NEUTRAL_SEEDS[input.neutral] : undefined,
      });
    return { generate, engine: 'tokens-generate' };
  }
  const lib = await importFrom('@und-ui/tokens/generator', cwd);
  if (!lib) {
    throw new UndCliError('tokens-missing', '@und-ui/tokens is not installed.', {
      hint: 'Install it in your project (npm install @und-ui/tokens), then run the command again.',
    });
  }
  return { generate: (input) => fallbackTheme(lib, input), engine: 'cli-fallback' };
}

/**
 * Checks the options before any generator runs.
 * @param {GenerateThemeInput} input
 */
export function validateThemeInput(input) {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(input.name)) {
    throw usageError(`Theme name "${input.name}" must be lower-case letters, digits and "-".`);
  }
  if (BUILT_IN.has(input.name)) {
    throw usageError(`"${input.name}" is a built-in theme. Pick another name.`);
  }
  if (!/^#?[0-9a-f]{6}$/i.test(input.accent)) {
    throw usageError(`--accent must be a colour like #2f6f5e (got "${input.accent}").`);
  }
  if (input.neutral && !NEUTRALS.includes(input.neutral)) {
    throw usageError(`--neutral must be one of: ${NEUTRALS.join(', ')}.`);
  }
  if (input.radius !== undefined && !(input.radius >= 0 && input.radius <= 3)) {
    throw usageError('--radius is a factor from 0 (square) to 3 (very round); 1 is the default.');
  }
}

/**
 * The built-in recipe: an accent scale from `createCommunityAccent` (moves
 * the lightness until on-solid text reaches 4.5:1), the chosen neutral, and
 * optional radius and fonts.
 * @param {any} lib  @und-ui/tokens/generator
 * @param {GenerateThemeInput} input
 * @returns {GenerateThemeResult}
 */
export function fallbackTheme(lib, input) {
  const hex = input.accent.startsWith('#')
    ? input.accent.toLowerCase()
    : `#${input.accent.toLowerCase()}`;
  const { scale, adjusted } = lib.createCommunityAccent(input.name, hex, lib.hexToOklch);
  const sel = `[data-und-theme="${input.name}"]`;
  /** @param {'light' | 'dark'} mode */
  const accentVars = (mode) => {
    /** @type {string[]} */
    const lines = [];
    scale.steps.forEach((/** @type {any} */ s, /** @type {number} */ i) => {
      lines.push(`  --und-scale-accent-${i + 1}: ${s[mode].hex};`);
    });
    scale.alpha[mode].forEach((/** @type {any} */ a, /** @type {number} */ i) => {
      lines.push(`  --und-scale-accent-a${i + 1}: ${a.hex8};`);
    });
    const contrast = scale.onSolidByMode?.[mode]?.hex ?? scale.onSolid.hex;
    lines.push(`  --und-scale-accent-contrast: ${contrast};`);
    lines.push(`  --und-scale-accent-text-11: ${scale.steps[10][mode].hex};`);
    lines.push(`  --und-scale-accent-text-12: ${scale.steps[11][mode].hex};`);
    return lines;
  };
  /** @type {string[]} */
  const base = [...accentVars('light')];
  if (input.neutral) {
    for (let i = 1; i <= 12; i++)
      base.push(`  --und-scale-neutral-${i}: var(--und-color-${input.neutral}-${i});`);
    for (let i = 1; i <= 12; i++)
      base.push(`  --und-scale-neutral-a${i}: var(--und-color-${input.neutral}-a${i});`);
  }
  if (input.radius !== undefined) base.push(`  --und-radius-factor: ${input.radius};`);
  if (input.font) {
    base.push(`  --und-typeface-body: ${input.font};`);
    base.push(`  --und-typeface-heading: ${input.headingFont ?? input.font};`);
  } else if (input.headingFont) {
    base.push(`  --und-typeface-heading: ${input.headingFont};`);
  }
  const dark = accentVars('dark');
  const darkScope = `:where(${sel}[data-und-mode="dark"], [data-und-mode="dark"] ${sel}, ${sel} [data-und-mode="dark"])`;
  const css = [
    `/* ${input.name}: generated by \`und theme create\` from ${hex}. Load after @und-ui/tokens/css/base.css;`,
    ` * activate with data-und-theme="${input.name}". */`,
    '',
    `:where(${sel}) {`,
    ...base,
    '}',
    '',
    `${darkScope} {`,
    ...dark,
    '}',
    '',
    '@media (prefers-color-scheme: dark) {',
    `  :where(${sel}:not([data-und-mode="light"])) {`,
    ...dark.map((l) => `  ${l}`),
    '  }',
    '}',
    '',
  ].join('\n');
  /** @type {string[]} */
  const warnings = [];
  if (adjusted) {
    warnings.push(
      `The accent's lightness was adjusted so text on it reaches 4.5:1; step 9 is now ${scale.steps[8].light.hex}.`,
    );
  }
  return { name: input.name, css, warnings, accent: { hex: scale.steps[8].light.hex, adjusted } };
}
