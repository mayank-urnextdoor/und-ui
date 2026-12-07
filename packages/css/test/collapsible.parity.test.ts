/**
 * The CSS-only .und-collapsible must look like <und-collapsible>: same custom
 * property API and the same computed styles for the item, the header and the
 * chevron (closed and open), in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/collapsible.js';
import type { UndCollapsible } from '@und-ui/core';
import collapsibleCss from '../src/components/collapsible.css?raw';
import accordionStyles from '../../core/src/components/accordion/accordion.styles.ts?raw';

/** The accordion styles without the accordion-only rules (divided rows, cards). */
const componentStyles = accordionStyles.replace(
  /\/\* Accordion only[\s\S]*?End accordion only\. \*\//,
  '',
);

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${collapsibleCss}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const ITEM = ['border-bottom-width', 'border-bottom-color', 'color', 'padding-bottom'] as const;
const SUMMARY = [
  'display',
  'justify-content',
  'min-height',
  'padding-top',
  'padding-left',
  'font-weight',
  'line-height',
  'list-style-type',
  'cursor',
] as const;
const CHEVRON = ['width', 'height', 'border-bottom-width', 'transform'] as const;

function compare(
  a: Element,
  b: Element,
  properties: readonly string[],
  pseudo: string | null = null,
): void {
  const x = getComputedStyle(a, pseudo);
  const y = getComputedStyle(b, pseudo);
  for (const property of properties) {
    expect.soft(y.getPropertyValue(property), property).toBe(x.getPropertyValue(property));
  }
}

describe('@und-ui/css .und-collapsible', () => {
  it('reads the same --und-* custom properties as the component (the accordion set)', () => {
    expect(publicProperties(collapsibleCss)).toEqual(publicProperties(componentStyles));
  });

  it.each(['ltr', 'rtl'])('matches <und-collapsible> (%s)', async (dir) => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir=${dir} style="font: 16px/1.5 system-ui, sans-serif">
        <und-collapsible open>
          <details>
            <summary>Open</summary>
            <p>Body</p>
          </details>
        </und-collapsible>
        <und-collapsible>
          <details>
            <summary>Closed</summary>
            <p>Body</p>
          </details>
        </und-collapsible>
        <div class="und-collapsible">
          <details open>
            <summary>Open</summary>
            <p>Body</p>
          </details>
        </div>
        <div class="und-collapsible">
          <details>
            <summary>Closed</summary>
            <p>Body</p>
          </details>
        </div>
      </div>`,
    );
    for (const el of wrapper.querySelectorAll<UndCollapsible>('und-collapsible')) {
      await el.updateComplete;
    }
    const component = [...wrapper.querySelectorAll('und-collapsible > details')];
    const plain = [...wrapper.querySelectorAll('.und-collapsible > details')];
    component.forEach((details, index) => {
      const other = plain[index]!;
      compare(details, other, ITEM);
      compare(details.querySelector('summary')!, other.querySelector('summary')!, SUMMARY);
      compare(
        details.querySelector('summary')!,
        other.querySelector('summary')!,
        CHEVRON,
        '::after',
      );
    });
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div class="und-collapsible" style="background:#fff;color:#111">
        <details open>
          <summary>Shipping</summary>
          <p>Two days.</p>
        </details>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
