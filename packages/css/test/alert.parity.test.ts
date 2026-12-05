/**
 * The CSS-only .und-alert must look like <und-alert>: same custom property
 * API and the same computed styles for every tone, in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndAlert } from '@und-ui/core';
import alertCss from '../src/components/alert.css?raw';
import componentStyles from '../../core/src/components/alert/alert.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${alertCss}`);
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
  'border-left-width',
  'border-top-left-radius',
  'padding-top',
  'padding-left',
  'padding-right',
  'font-size',
  'line-height',
  'column-gap',
] as const;

describe('@und-ui/css .und-alert', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(alertCss)).toEqual(publicProperties(componentStyles));
  });

  // Runs first: the element is registered by the dynamic import below.
  it('styles <und-alert> before upgrade (:not(:defined))', () => {
    const pending = document.createElement('und-alert');
    pending.textContent = 'Saved';
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      const style = getComputedStyle(pending);
      expect(style.display).toBe('block');
      expect(style.borderTopLeftRadius).toBe('12px');
    } finally {
      pending.remove();
    }
  });

  it.each(['info', 'success', 'warning', 'danger', 'neutral'])(
    'matches <und-alert tone=%s>',
    async (tone) => {
      await import('@und-ui/core/alert.js');
      const modifier = tone === 'info' ? '' : `und-alert--${tone}`;
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="font: 16px/1.5 system-ui, sans-serif">
          <und-alert tone=${tone}>Message</und-alert>
          <div class="und-alert ${modifier}">Message</div>
        </div>`,
      );
      const component = wrapper.querySelector<UndAlert>('und-alert')!;
      const a = getComputedStyle(component.shadowRoot!.querySelector('.alert')!);
      const b = getComputedStyle(wrapper.querySelector('div.und-alert')!);
      for (const property of COMPARED) {
        expect.soft(b.getPropertyValue(property), property).toBe(a.getPropertyValue(property));
      }
    },
  );

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">
        <div class="und-alert und-alert--danger" role="alert">
          <span class="und-alert__icon"
            ><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /></svg
          ></span>
          <div class="und-alert__content">
            <strong class="und-alert__title">Payment failed</strong>
            Try another card.
            <div class="und-alert__actions"><a href="#retry">Retry</a></div>
          </div>
          <button type="button" class="und-alert__dismiss" aria-label="Dismiss">×</button>
        </div>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
    const dismiss = wrapper.querySelector('.und-alert__dismiss')!.getBoundingClientRect();
    expect(dismiss.width).toBeGreaterThanOrEqual(24);
    expect(dismiss.height).toBeGreaterThanOrEqual(24);
  });
});
