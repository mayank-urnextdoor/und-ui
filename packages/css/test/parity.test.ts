/**
 * The CSS-only .und-button must look like <und-button>: same custom property
 * API, same computed styles for every variant, tone and size, in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/button.js';
import type { UndButton } from '@und-ui/core';
import buttonCss from '../src/components/button.css?raw';
import visuallyHiddenCss from '../src/components/visually-hidden.css?raw';
import undefinedCss from '../src/undefined.css?raw';
import componentStyles from '../../core/src/components/button/button.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${undefinedCss}\n${buttonCss}\n${visuallyHiddenCss}`,
  );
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
  'border-top-color',
  'border-top-width',
  'border-top-left-radius',
  'min-height',
  'padding-left',
  'padding-right',
  'font-size',
  'font-weight',
  'line-height',
  'text-decoration-line',
] as const;

describe('@und-ui/css .und-button', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(buttonCss)).toEqual(publicProperties(componentStyles));
  });

  const cases: { variant: string; tone: string; size: string }[] = [];
  for (const variant of ['solid', 'soft', 'outline', 'ghost', 'link']) {
    for (const tone of ['neutral', 'primary', 'danger', 'success', 'warning']) {
      cases.push({ variant, tone, size: 'md' });
    }
  }
  cases.push(
    { variant: 'solid', tone: 'primary', size: 'sm' },
    { variant: 'solid', tone: 'primary', size: 'lg' },
  );

  it.each(cases)(
    'matches <und-button variant=$variant tone=$tone size=$size>',
    async ({ variant, tone, size }) => {
      const modifiers = [variant, tone, size]
        .filter((value) => !['solid', 'primary', 'md'].includes(value))
        .map((value) => `und-button--${value}`)
        .join(' ');
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="font: 16px/1.5 system-ui, sans-serif">
          <und-button variant=${variant} tone=${tone} size=${size}>Label</und-button>
          <button type="button" class="und-button ${modifiers}">Label</button>
        </div>`,
      );
      const component = wrapper.querySelector<UndButton>('und-button')!;
      const inner = component.shadowRoot!.querySelector('button')!;
      const plain = wrapper.querySelector<HTMLButtonElement>('button.und-button')!;
      const a = getComputedStyle(inner);
      const b = getComputedStyle(plain);
      for (const property of COMPARED) {
        expect.soft(b.getPropertyValue(property), property).toBe(a.getPropertyValue(property));
      }
    },
  );

  it('styles elements before upgrade (:not(:defined))', () => {
    // <und-visually-hidden> is not registered in this test file, so it stays undefined.
    const pending = document.createElement('und-visually-hidden');
    pending.textContent = 'Read by screen readers';
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(pending.getBoundingClientRect().width).toBeLessThanOrEqual(1);
      expect(getComputedStyle(pending).clipPath).toBe('inset(50%)');
    } finally {
      pending.remove();
    }
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" class="und-button und-button--outline">
          <span class="und-visually-hidden">Delete item</span><span aria-hidden="true">×</span>
        </button>
        <button type="button" class="und-button" aria-busy="true" aria-disabled="true">
          Saving <span class="und-button__spinner" aria-hidden="true"></span>
        </button>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
    const hidden = wrapper.querySelector('.und-visually-hidden')!;
    expect(hidden.getBoundingClientRect().width).toBeLessThanOrEqual(1);
  });
});
