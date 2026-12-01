/**
 * The CSS-only .und-accordion must look like <und-accordion>: same custom
 * property API and the same computed styles for items, headers and the
 * chevron (closed and open), in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/accordion.js';
import type { UndAccordion } from '@und-ui/core';
import accordionCss from '../src/components/accordion.css?raw';
import componentStyles from '../../core/src/components/accordion/accordion.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${accordionCss}`);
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

describe('@und-ui/css .und-accordion', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(accordionCss)).toEqual(publicProperties(componentStyles));
  });

  it.each(['ltr', 'rtl'])('matches <und-accordion> (%s)', async (dir) => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir=${dir} style="font: 16px/1.5 system-ui, sans-serif">
        <und-accordion>
          <details open>
            <summary>Open</summary>
            <p>Body</p>
          </details>
          <details>
            <summary>Closed</summary>
            <p>Body</p>
          </details>
        </und-accordion>
        <div class="und-accordion">
          <details open>
            <summary>Open</summary>
            <p>Body</p>
          </details>
          <details>
            <summary>Closed</summary>
            <p>Body</p>
          </details>
        </div>
      </div>`,
    );
    await wrapper.querySelector<UndAccordion>('und-accordion')!.updateComplete;
    const component = [...wrapper.querySelectorAll('und-accordion > details')];
    const plain = [...wrapper.querySelectorAll('.und-accordion > details')];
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

  it('keeps the CSS-only markup accessible and exclusive by name', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div class="und-accordion" style="background:#fff;color:#111">
        <details name="faq" open>
          <summary>Shipping</summary>
          <p>Two days.</p>
        </details>
        <details name="faq">
          <summary>Returns</summary>
          <p>Thirty days.</p>
        </details>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
    const [first, second] = wrapper.querySelectorAll('details');
    second!.open = true;
    expect(first!.open).toBe(false);
  });
});
