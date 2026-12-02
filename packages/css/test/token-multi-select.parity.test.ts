/**
 * The CSS-only .und-token and .und-multi-select must read the same --und-*
 * custom properties as their components, and .und-token must look like
 * <und-token> in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/token.js';
import tokenCss from '../src/components/token.css?raw';
import multiSelectCss from '../src/components/multi-select.css?raw';
import tokenStyles from '../../core/src/components/token/token.styles.ts?raw';
import selectStyles from '../../core/src/components/select/select.styles.ts?raw';
import listboxStyles from '../../core/src/components/listbox/listbox.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${tokenCss}\n${multiSelectCss}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

describe('@und-ui/css .und-token', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(tokenCss)).toEqual(publicProperties(tokenStyles));
  });

  it('matches <und-token> in box, colours and remove target', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-token removable>Asha Rao</und-token>
        <span class="und-token und-token--removable"
          ><span class="und-token__label">Asha Rao</span
          ><button type="button" class="und-token__remove" aria-label="Remove Asha Rao"></button
        ></span>
      </div>`,
    );
    const component = wrapper.querySelector('und-token')!;
    const base = component.shadowRoot!.querySelector('.token')!;
    const plain = wrapper.querySelector('.und-token')!;
    const compared = [
      'background-color',
      'color',
      'border-top-color',
      'border-top-width',
      'border-top-left-radius',
      'min-height',
      'padding-left',
      'padding-right',
      'font-size',
      'line-height',
    ];
    for (const property of compared) {
      expect
        .soft(getComputedStyle(plain).getPropertyValue(property), property)
        .toBe(getComputedStyle(base).getPropertyValue(property));
    }
    const a = component.shadowRoot!.querySelector('button')!.getBoundingClientRect();
    const b = wrapper.querySelector('button')!.getBoundingClientRect();
    expect([b.width, b.height]).toEqual([a.width, a.height]);
    await expectNoAxeViolations(wrapper);
  });
});

describe('@und-ui/css .und-multi-select', () => {
  it('reads only custom properties the component also reads', () => {
    const component = publicProperties(selectStyles + listboxStyles);
    const twin = publicProperties(multiSelectCss);
    expect(twin.filter((name) => !component.includes(name))).toEqual([]);
  });

  it('is a styled native multiple select that submits one entry per option', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <label for="cities">Cities</label>
        <select id="cities" name="city" class="und-multi-select" multiple size="3">
          <option value="agra" selected>Agra</option>
          <option value="delhi" selected>Delhi</option>
          <option value="pune">Pune</option>
        </select>
      </form>`,
    );
    const select = form.querySelector('select')!;
    const style = getComputedStyle(select);
    expect(style.borderTopWidth).toBe('1px');
    expect(style.borderTopLeftRadius).not.toBe('0px');
    expect(new FormData(form).getAll('city')).toEqual(['agra', 'delhi']);
    await expectNoAxeViolations(form);
  });

  it('reserves the trigger before upgrade', async () => {
    const pending = document.createElement('und-multi-select');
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
  });
});
