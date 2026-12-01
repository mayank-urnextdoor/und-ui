/**
 * The CSS-only .und-table must look like <und-table>: same custom property
 * API and the same computed styles for cells, headers, density and stripes.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/table.js';
import tableCss from '../src/components/table.css?raw';
import componentStyles from '../../core/src/components/table/table.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${tableCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const COMPARED = [
  'background-color',
  'color',
  'border-bottom-color',
  'border-bottom-width',
  'padding-top',
  'padding-bottom',
  'padding-left',
  'padding-right',
  'font-size',
  'font-weight',
  'line-height',
  'text-align',
  'vertical-align',
  'position',
] as const;

const body = html`<caption>
    Orders
  </caption>
  <thead>
    <tr>
      <th scope="col" aria-sort="none"><button type="button">City</button></th>
      <th scope="col">Amount</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Pune</td>
      <td>100</td>
    </tr>
    <tr>
      <td>Delhi</td>
      <td>25</td>
    </tr>
  </tbody>`;

describe('@und-ui/css .und-table', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(tableCss)).toEqual(publicProperties(componentStyles));
  });

  const cases = [
    { attrs: {}, classes: '' },
    { attrs: { striped: true }, classes: 'und-table--striped' },
    { attrs: { density: 'compact' }, classes: 'und-table--compact' },
    { attrs: { sticky: true }, classes: 'und-table--sticky-header' },
  ];

  it.each(cases)('matches <und-table> with $classes', async ({ attrs, classes }) => {
    const a = attrs as { striped?: boolean; density?: string; sticky?: boolean };
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-table
          ?striped=${a.striped ?? false}
          ?sticky-header=${a.sticky ?? false}
          density=${a.density ?? 'comfortable'}
          ><table>
            ${body}
          </table></und-table
        >
        <div class="und-table-scroll" role="region" aria-label="Orders twin" tabindex="0">
          <table class="und-table ${classes}">
            ${body}
          </table>
        </div>
      </div>`,
    );
    const [component, plain] = wrapper.querySelectorAll('table');
    for (const selector of [
      'caption',
      'thead th',
      'thead th button',
      'tbody tr:nth-child(1) td',
      'tbody tr:nth-child(2) td',
    ]) {
      const x = getComputedStyle(component!.querySelector(selector)!);
      const y = getComputedStyle(plain!.querySelector(selector)!);
      for (const property of COMPARED) {
        expect
          .soft(y.getPropertyValue(property), `${selector} ${property}`)
          .toBe(x.getPropertyValue(property));
      }
    }
    const tableA = getComputedStyle(component!);
    const tableB = getComputedStyle(plain!);
    for (const property of ['background-color', 'color', 'font-size', 'border-collapse']) {
      expect
        .soft(tableB.getPropertyValue(property), property)
        .toBe(tableA.getPropertyValue(property));
    }
  });

  it('styles <und-table> before upgrade (:not(:defined))', () => {
    const rules = [...sheet.cssRules].flatMap((rule) =>
      rule instanceof CSSLayerBlockRule ? [...rule.cssRules] : [rule],
    );
    const pending = rules.find(
      (rule) => rule instanceof CSSStyleRule && rule.selectorText === 'und-table:not(:defined)',
    ) as CSSStyleRule | undefined;
    expect(pending?.style.overflowX).toBe('auto');
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 6rem; background: #fff; color: #111">
        <div class="und-table-scroll" role="region" aria-label="Orders" tabindex="0">
          <table class="und-table und-table--striped">
            ${body}
          </table>
        </div>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
