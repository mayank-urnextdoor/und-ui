// @ts-check
/**
 * Plain-text formatting. Output is Markdown-flavoured plain text with no
 * colours or box drawing: it reads the same in a terminal and in an agent's
 * context window, and stays short.
 */

/**
 * A pipe table. Cells are flattened to one line.
 * @param {string[]} head
 * @param {Array<Array<string | undefined>>} rows
 * @returns {string}
 */
export function table(head, rows) {
  const cell = (/** @type {string | undefined} */ v) =>
    String(v ?? '')
      .replace(/\s+/g, ' ')
      .replace(/\|/g, '\\|')
      .trim();
  const lines = [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`];
  for (const row of rows) lines.push(`| ${row.map(cell).join(' | ')} |`);
  return lines.join('\n');
}

/**
 * Aligned two-column list (for `und list`).
 * @param {Array<[string, string]>} rows
 * @returns {string}
 */
export function columns(rows) {
  const width = Math.min(28, Math.max(0, ...rows.map(([a]) => a.length)));
  return rows.map(([a, b]) => (b ? `${a.padEnd(width)}  ${b}` : a)).join('\n');
}

/**
 * The reference for one element, in Markdown. Used by `und docs` and for
 * llms-full.txt.
 * @param {any} c          a catalog component
 * @param {{ version: string, imports?: string[], heading?: string }} o
 * @returns {string}
 */
export function componentMarkdown(c, o) {
  /** @type {string[]} */
  const out = [];
  out.push(`${o.heading ?? '##'} ${c.name} (\`<${c.tag}>\`)`, '');
  if (c.summary) out.push(c.summary, '');
  if (c.description && c.description !== c.summary) out.push(c.description, '');
  if (c.parent) out.push(`Part of \`<${c.parent}>\`; place it inside that element.`, '');
  if (c.family?.length && !c.parent) {
    out.push(
      `Used with: ${c.family.map((/** @type {string} */ t) => `\`<${t}>\``).join(', ')}.`,
      '',
    );
  }
  const imports = o.imports ?? [
    `import '@und-ui/core/${c.parent ? c.parent.replace(/^und-/, '') : c.entry}.js';`,
    `import { ${c.className} } from '@und-ui/react/${c.entry}'; // or @und-ui/vue, @und-ui/angular`,
  ];
  out.push('```js', ...imports, '```', '');
  if (c.cssClass || c.cssFile) {
    out.push(
      `Without JavaScript: ${c.cssClass ? `class \`${c.cssClass.replace(/^\./, '')}\`` : 'CSS twin'}${c.cssFile ? ` from \`@und-ui/css/${c.cssFile}\`` : ''}.`,
      '',
    );
  }
  if (c.attributes?.length) {
    out.push(
      '### Attributes',
      '',
      table(
        ['Attribute', 'Property', 'Type', 'Default', 'Description'],
        c.attributes.map((/** @type {any} */ a) => [
          a.name,
          a.property,
          a.type,
          a.default,
          a.description,
        ]),
      ),
      '',
    );
  }
  if (c.properties?.length) {
    out.push(
      '### Properties (JavaScript only)',
      '',
      table(
        ['Property', 'Type', 'Description'],
        c.properties.map((/** @type {any} */ p) => [p.name, p.type, p.description]),
      ),
      '',
    );
  }
  if (c.events?.length) {
    out.push(
      '### Events',
      '',
      table(
        ['Event', 'Detail', 'Description'],
        c.events.map((/** @type {any} */ e) => [
          e.name,
          e.detail,
          `${e.description}${e.cancelable && !/cancelable/i.test(e.description) ? ' Cancelable.' : ''}`,
        ]),
      ),
      '',
    );
  }
  if (c.methods?.length) {
    out.push(
      '### Methods',
      '',
      table(
        ['Method', 'Description'],
        c.methods.map((/** @type {any} */ m) => [`${m.name}()`, m.description]),
      ),
      '',
    );
  }
  if (c.slots?.length) {
    out.push(
      '### Slots',
      '',
      table(
        ['Slot', 'Description'],
        c.slots.map((/** @type {any} */ s) => [s.name, s.description]),
      ),
      '',
    );
  }
  if (c.parts?.length) {
    out.push(
      '### CSS parts',
      '',
      table(
        ['Part', 'Description'],
        c.parts.map((/** @type {any} */ p) => [p.name, p.description]),
      ),
      '',
    );
  }
  if (c.cssProperties?.length) {
    out.push(
      '### CSS custom properties',
      '',
      table(
        ['Property', 'Description'],
        c.cssProperties.map((/** @type {any} */ p) => [p.name, p.description]),
      ),
      '',
    );
  }
  if (c.keyboard?.length || c.a11y) {
    out.push('### Accessibility', '');
    if (c.a11y?.role) out.push(`Role: ${c.a11y.role}.`);
    if (c.a11y?.name) out.push(`Accessible name: ${c.a11y.name}`);
    for (const k of c.keyboard ?? []) out.push(`- ${k.key}: ${k.action}`);
    for (const n of c.a11y?.notes ?? []) out.push(`- ${n}`);
    if (c.apg) out.push(`APG pattern: ${c.apg}`);
    out.push('');
  }
  return out.join('\n');
}
