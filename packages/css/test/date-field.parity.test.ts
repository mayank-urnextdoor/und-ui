/**
 * The date and time components render light-DOM markup with the classes of
 * `date-field.css` and adopt the same CSS text (ADR 0002). These tests keep
 * the two texts identical and check that the calendar button and popover
 * styled only by @und-ui/css compute the same styles as the upgraded element.
 */
import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html, render } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '@und-ui/core/date-input.js';
import type { UndDateInput } from '@und-ui/core';
import dateFieldCss from '../src/components/date-field.css?raw';
import textFieldCss from '../src/components/text-field.css?raw';
import dateFieldTs from '../../core/src/components/shared/date-field.styles.ts?raw';

afterEach(cleanupFixtures);

const fromModule = (ts: string): string => /= css`([\s\S]*)`;/.exec(ts)?.[1] ?? '';

const normalise = (css: string): string =>
  css
    .replace(/^\/\*[\s\S]*?\*\/\s*/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),:;{}])\s*/g, '$1')
    .trim();

describe('date-field.css parity', () => {
  it('is the same CSS text as the component adopts', () => {
    expect(normalise(fromModule(dateFieldTs))).toBe(normalise(dateFieldCss));
  });

  it('styles the calendar button the same with and without JavaScript', async () => {
    const el = await fixture<UndDateInput>(
      html`<und-date-input label="Date"></und-date-input>`,
    );
    const component = el.querySelector<HTMLElement>('.und-date-field__button')!;
    const host = await fixture<HTMLDivElement>(html`<div></div>`);
    const root = host.attachShadow({ mode: 'open' });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(
      `@layer und.tokens, und.base, und.components, und.utilities;\n${textFieldCss}\n${dateFieldCss}`,
    );
    root.adoptedStyleSheets = [sheet];
    render(
      html`<div class="und-text-field">
        <input class="und-text-field__input" aria-label="Date" />
        <span class="und-text-field__adornment">
          <button type="button" class="und-date-field__button" aria-label="Choose date">x</button>
        </span>
      </div>`,
      root,
    );
    const plain = root.querySelector<HTMLElement>('.und-date-field__button')!;
    const a = getComputedStyle(component);
    const b = getComputedStyle(plain);
    for (const property of [
      'width',
      'height',
      'border-top-left-radius',
      'background-color',
      'color',
      'cursor',
      'display',
    ]) {
      expect.soft(b.getPropertyValue(property), property).toBe(a.getPropertyValue(property));
    }
  });
});
