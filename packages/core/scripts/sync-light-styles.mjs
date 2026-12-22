#!/usr/bin/env node
// @ts-check
/**
 * Light-DOM form controls (ADR 0002) adopt the same CSS text as the CSS-only
 * layer. `@und-ui/css` holds the source; this script copies it into Lit `css`
 * modules so @und-ui/core stays a plain `tsc` build.
 *
 *   node scripts/sync-light-styles.mjs           # write
 *   node scripts/sync-light-styles.mjs --check   # fail if out of date
 *
 * The parity tests in @und-ui/css also compare the two texts.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';

const core = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cssSrc = resolve(core, '../css/src/components');

/** @typedef {{ marker: string; modulePath: string; exportName: string }} Split */

/**
 * CSS file in @und-ui/css → [module in core, exported name, split?]. With a
 * split, the text from the `marker` comment on goes to a second module, so a
 * component can bundle only the part it renders (und-select and
 * und-combobox need the field parts but not the error summary; a `css`
 * template is never dropped from a module that is imported).
 * @type {Record<string, [string, string, Split?]>}
 */
export const LIGHT_STYLES = {
  'form-field.css': [
    'src/components/form-field/form-field.styles.ts',
    'fieldStyles',
    {
      marker: '/* Error summary (GOV.UK pattern)',
      modulePath: 'src/components/form-field/error-summary.styles.ts',
      exportName: 'errorSummaryStyles',
    },
  ],
  'field-control.css': ['src/components/form-field/field-control.styles.ts', 'fieldControlStyles'],
  'text-field.css': ['src/components/text-field/text-field.styles.ts', 'textFieldStyles'],
  'textarea.css': ['src/components/textarea/textarea.styles.ts', 'textareaStyles'],
  'checkbox.css': ['src/components/checkbox/checkbox.styles.ts', 'checkboxStyles'],
  'radio.css': ['src/components/radio-group/radio.styles.ts', 'radioStyles'],
  'switch.css': ['src/components/switch/switch.styles.ts', 'switchStyles'],
  'slider.css': ['src/components/slider/slider.styles.ts', 'sliderStyles'],
  'checkbox-list.css': [
    'src/components/checkbox-list/checkbox-list.styles.ts',
    'checkboxListStyles',
  ],
  'file-input.css': ['src/components/file-input/file-input.styles.ts', 'fileInputStyles'],
  'input-group.css': ['src/components/input-group/input-group.styles.ts', 'inputGroupStyles'],
  'number-input.css': ['src/components/number-input/number-input.styles.ts', 'numberInputStyles'],
  'radio-list.css': ['src/components/radio-list/radio-list.styles.ts', 'radioListStyles'],
  'segmented-control.css': [
    'src/components/segmented-control/segmented-control.styles.ts',
    'segmentedControlStyles',
  ],
  'selectable-card.css': [
    'src/components/selectable-card/selectable-card.styles.ts',
    'selectableCardStyles',
  ],
  'selectable-card-group.css': [
    'src/components/selectable-card-group/selectable-card-group.styles.ts',
    'selectableCardGroupStyles',
  ],
  'list-input.css': ['src/components/list-input/list-input.styles.ts', 'listInputStyles'],
  'form-layout.css': ['src/components/form-layout/form-layout.styles.ts', 'formLayoutStyles'],
  'date-field.css': ['src/components/shared/date-field.styles.ts', 'dateFieldStyles'],
};

/**
 * @param {string} cssFile
 * @param {string} exportName
 * @param {string} body
 * @param {string} what
 */
function render(cssFile, exportName, body, what) {
  return `// GENERATED FILE. DO NOT EDIT.
// Source: packages/css/src/components/${cssFile}, via scripts/sync-light-styles.mjs.
import { css } from 'lit';

/** Light-DOM styles, identical to ${what}\`@und-ui/css\` (${cssFile}). */
export const ${exportName} = css\`
${body}
\`;
`;
}

/**
 * The generated modules for one CSS file: `[module path, source]` pairs.
 * @param {string} cssFile
 * @param {[string, string, Split?]} entry
 * @returns {[string, string][]}
 */
function modulesFor(cssFile, [modulePath, exportName, split]) {
  const text = readFileSync(join(cssSrc, cssFile), 'utf8').replace(/\r\n/g, '\n');
  // Drop the leading doc comment: the CSS file documents the markup.
  const body = text.replace(/^\/\*[\s\S]*?\*\/\n/, '').trim();
  if (/[`\\]|\$\{/.test(body)) {
    throw new Error(`${cssFile}: backticks, backslashes and \${ are not allowed in light styles`);
  }
  if (!split) return [[modulePath, render(cssFile, exportName, body, '')]];
  const at = body.indexOf(split.marker);
  if (at === -1) throw new Error(`${cssFile}: split marker not found`);
  return [
    [modulePath, render(cssFile, exportName, body.slice(0, at).trim(), 'the first part of ')],
    [split.modulePath, render(cssFile, split.exportName, body.slice(at).trim(), 'the rest of ')],
  ];
}

const check = process.argv.includes('--check');
const stale = [];
for (const [cssFile, entry] of Object.entries(LIGHT_STYLES)) {
  for (const [modulePath, source] of modulesFor(cssFile, entry)) {
    const target = join(core, modulePath);
    const options = (await prettier.resolveConfig(target)) ?? {};
    const next = await prettier.format(source, { ...options, filepath: target });
    let current = '';
    try {
      current = readFileSync(target, 'utf8');
    } catch {
      // New module.
    }
    if (current === next) continue;
    stale.push(modulePath);
    if (!check) writeFileSync(target, next);
  }
}
if (check && stale.length > 0) {
  console.error(
    `Light styles out of date; run \`pnpm --filter @und-ui/core styles:sync\`:\n  ${stale.join('\n  ')}`,
  );
  process.exit(1);
}
console.log(
  stale.length > 0 && !check
    ? `Synced ${stale.length} light style module(s).`
    : 'Light styles up to date.',
);
