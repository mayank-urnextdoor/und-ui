/**
 * The CSS-only .und-select must look like <und-select>: the native select in
 * native mode and the custom trigger in custom mode read the same --und-*
 * custom properties and compute the same box in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import selectCss from '../src/components/select.css?raw';
import selectStyles from '../../core/src/components/select/select.styles.ts?raw';
import listboxStyles from '../../core/src/components/listbox/listbox.styles.ts?raw';
import type { UndSelect } from '@und-ui/core';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${selectCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const baseSelect = CSS.supports('appearance: base-select');

const COMPARED = [
  'background-color',
  'color',
  'border-top-color',
  'border-top-width',
  'border-top-left-radius',
  'min-height',
  'min-width',
  'padding-left',
  // The custom trigger keeps room for its chevron; base-select draws its own icon.
  ...(baseSelect ? [] : ['padding-right']),
  'font-size',
  'line-height',
];

const options = html`<option>Agra</option>
  <option>Bhopal</option>`;

describe('@und-ui/css .und-select', () => {
  it('styles <und-select> before upgrade and reads only the component custom properties', async () => {
    // Not registered yet in this file: the element stays undefined.
    const pending = document.createElement('und-select');
    const select = document.createElement('select');
    select.setAttribute('aria-label', 'City');
    select.append(new Option('Agra'));
    pending.append(select);
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(getComputedStyle(pending).display).toBe('inline-block');
      expect(getComputedStyle(select).minHeight).toBe('40px');
    } finally {
      pending.remove();
    }

    const component = publicProperties(selectStyles + listboxStyles);
    const twin = publicProperties(selectCss);
    expect(twin.filter((name) => !component.includes(name))).toEqual([]);
    const box = component.filter((name) => name.startsWith('--und-control-'));
    expect(box.filter((name) => !twin.includes(name))).toEqual([]);
  });

  for (const size of ['sm', 'md', 'lg']) {
    it(`matches <und-select size=${size}> in native and custom mode`, async () => {
      await import('@und-ui/core/select.js');
      const modifier = size === 'md' ? '' : `und-select--${size}`;
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="font: 16px/1.5 system-ui, sans-serif">
          <und-select id="native" mode="native" size=${size}>
            <select aria-label="Native">
              ${options}
            </select>
          </und-select>
          <und-select id="custom" mode="custom" size=${size} label="Custom">
            <select>
              ${options}
            </select>
          </und-select>
          <select class="und-select ${modifier}" aria-label="Plain">
            ${options}
          </select>
        </div>`,
      );
      const custom = wrapper.querySelector<UndSelect>('#custom')!;
      await custom.updateComplete;
      const native = wrapper.querySelector<UndSelect>('#native')!.querySelector('select')!;
      const trigger = custom.shadowRoot!.querySelector<HTMLElement>('#trigger')!;
      const plain = getComputedStyle(wrapper.querySelector('select.und-select')!);
      for (const [label, element] of [
        ['native', native],
        ['custom', trigger],
      ] as const) {
        const style = getComputedStyle(element);
        for (const property of COMPARED) {
          expect
            .soft(plain.getPropertyValue(property), `${label} ${property}`)
            .toBe(style.getPropertyValue(property));
        }
      }
    });
  }

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label for="plain-city">City</label>
        <select id="plain-city" class="und-select">
          ${options}
        </select>
        <select class="und-select und-select--sm" aria-label="Small" disabled>
          ${options}
        </select>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
