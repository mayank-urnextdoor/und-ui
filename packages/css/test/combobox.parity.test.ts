/**
 * The CSS-only .und-combobox (a native input with a datalist) must look like
 * the field box of <und-combobox>: same --und-* custom properties, same
 * computed box in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import comboboxCss from '../src/components/combobox.css?raw';
import comboboxStyles from '../../core/src/components/combobox/combobox.styles.ts?raw';
import listboxStyles from '../../core/src/components/listbox/listbox.styles.ts?raw';
import type { UndCombobox } from '@und-ui/core';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${comboboxCss}`);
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
  'min-width',
  'padding-left',
  'padding-right',
  'font-size',
  'line-height',
];

describe('@und-ui/css .und-combobox', () => {
  it('reserves the field before upgrade and reads only the component custom properties', async () => {
    // Not registered yet in this file: the element stays undefined.
    const pending = document.createElement('und-combobox');
    const option = new Option('Agra');
    pending.append(option);
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(pending.getBoundingClientRect().height).toBeGreaterThanOrEqual(40);
      expect(getComputedStyle(option).display).toBe('none');
    } finally {
      pending.remove();
    }

    const component = publicProperties(comboboxStyles + listboxStyles);
    const twin = publicProperties(comboboxCss);
    expect(twin.filter((name) => !component.includes(name))).toEqual([]);
    const box = component.filter((name) => name.startsWith('--und-control-'));
    expect(box.filter((name) => !twin.includes(name))).toEqual([]);
  });

  for (const size of ['sm', 'md', 'lg']) {
    it(`matches <und-combobox size=${size}>`, async () => {
      await import('@und-ui/core/combobox.js');
      const modifier = size === 'md' ? '' : `und-combobox--${size}`;
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="font: 16px/1.5 system-ui, sans-serif">
          <und-combobox size=${size} label="City"><option>Agra</option></und-combobox>
          <input class="und-combobox ${modifier}" aria-label="Plain" list="parity-cities" />
          <datalist id="parity-cities"><option value="Agra"></option></datalist>
        </div>`,
      );
      const component = wrapper.querySelector<UndCombobox>('und-combobox')!;
      await component.updateComplete;
      const field = getComputedStyle(component.shadowRoot!.querySelector('.field')!);
      const plain = getComputedStyle(wrapper.querySelector('input.und-combobox')!);
      for (const property of COMPARED) {
        expect
          .soft(plain.getPropertyValue(property), property)
          .toBe(field.getPropertyValue(property));
      }
    });
  }

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label for="plain-cb">City</label>
        <input id="plain-cb" class="und-combobox" list="a11y-cities" autocomplete="off" />
        <datalist id="a11y-cities"><option value="Agra"></option></datalist>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
