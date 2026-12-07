/**
 * Form controls render light-DOM markup with the same `.und-*` classes as the
 * CSS-only layer and adopt the same CSS text (ADR 0002). These tests keep the
 * two texts identical and check that plain HTML styled only by @und-ui/css
 * computes the same styles as the upgraded component.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, render, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '@und-ui/core/text-field.js';
import '@und-ui/core/checkbox.js';
import '@und-ui/core/slider.js';
import type { UndCheckbox, UndSlider, UndTextField } from '@und-ui/core';
import checkboxCss from '../src/components/checkbox.css?raw';
import fieldControlCss from '../src/components/field-control.css?raw';
import fieldCss from '../src/components/form-field.css?raw';
import radioCss from '../src/components/radio.css?raw';
import sliderCss from '../src/components/slider.css?raw';
import switchCss from '../src/components/switch.css?raw';
import textareaCss from '../src/components/textarea.css?raw';
import textFieldCss from '../src/components/text-field.css?raw';
import checkboxTs from '../../core/src/components/checkbox/checkbox.styles.ts?raw';
import fieldControlTs from '../../core/src/components/form-field/field-control.styles.ts?raw';
import errorSummaryTs from '../../core/src/components/form-field/error-summary.styles.ts?raw';
import fieldPartsTs from '../../core/src/components/form-field/form-field.styles.ts?raw';
import radioTs from '../../core/src/components/radio-group/radio.styles.ts?raw';
import sliderTs from '../../core/src/components/slider/slider.styles.ts?raw';
import switchTs from '../../core/src/components/switch/switch.styles.ts?raw';
import textareaTs from '../../core/src/components/textarea/textarea.styles.ts?raw';
import textFieldTs from '../../core/src/components/text-field/text-field.styles.ts?raw';

afterEach(cleanupFixtures);

const fromModule = (ts: string): string => /= css`([\s\S]*)`;/.exec(ts)?.[1] ?? '';

/** [CSS file text, the CSS text the component adopts]. */
const PAIRS = {
  // form-field.css is generated into two modules (field parts, error summary).
  'form-field': [fieldCss, `${fromModule(fieldPartsTs)}\n${fromModule(errorSummaryTs)}`],
  'field-control': [fieldControlCss, fromModule(fieldControlTs)],
  'text-field': [textFieldCss, fromModule(textFieldTs)],
  textarea: [textareaCss, fromModule(textareaTs)],
  checkbox: [checkboxCss, fromModule(checkboxTs)],
  radio: [radioCss, fromModule(radioTs)],
  switch: [switchCss, fromModule(switchTs)],
  slider: [sliderCss, fromModule(sliderTs)],
} as const;

const normalise = (css: string): string =>
  css
    .replace(/^\/\*[\s\S]*?\*\/\s*/, '')
    .replace(/\s+/g, ' ')
    // Prettier wraps long values differently in .css and in css`` templates.
    .replace(/\s*([(),:;{}])\s*/g, '$1')
    .trim();

const ALL_CSS = Object.values(PAIRS)
  .map(([css]) => css)
  .join('\n');

/** Renders plain HTML into a shadow root that only has @und-ui/css. */
async function cssOnly(template: TemplateResult): Promise<ShadowRoot> {
  const host = await fixture<HTMLDivElement>(html`<div></div>`);
  const root = host.attachShadow({ mode: 'open' });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${ALL_CSS}`);
  root.adoptedStyleSheets = [sheet];
  render(template, root);
  return root;
}

const same = (a: Element, b: Element, properties: readonly string[]): void => {
  const sa = getComputedStyle(a);
  const sb = getComputedStyle(b);
  for (const property of properties) {
    expect.soft(sb.getPropertyValue(property), property).toBe(sa.getPropertyValue(property));
  }
};

const BOX = [
  'background-color',
  'color',
  'border-top-color',
  'border-top-width',
  'border-top-left-radius',
  'min-height',
  'padding-left',
  'font-size',
  'line-height',
] as const;

describe('@und-ui/css form controls', () => {
  it.each(Object.entries(PAIRS))('%s.css is the exact CSS the component adopts', (_name, pair) => {
    const [css, adopted] = pair;
    expect(normalise(adopted)).toBe(normalise(css));
  });

  it('.und-text-field matches <und-text-field>', async () => {
    const component = await fixture<UndTextField>(
      html`<und-text-field label="Email" error="Required" size="lg"></und-text-field>`,
    );
    const root = await cssOnly(
      html`<div class="und-field">
        <label class="und-field__label" for="e">Email</label>
        <div class="und-text-field und-text-field--lg">
          <input
            class="und-text-field__input"
            id="e"
            aria-invalid="true"
            aria-describedby="e-err"
          />
        </div>
        <p class="und-field__error" id="e-err">
          <span class="und-field__error-prefix">Error:</span> Required
        </p>
      </div>`,
    );
    same(component.querySelector('.und-text-field')!, root.querySelector('.und-text-field')!, [
      ...BOX,
      'box-shadow',
    ]);
    same(component.querySelector('input')!, root.querySelector('input')!, BOX);
    same(component.querySelector('label')!, root.querySelector('label')!, BOX);
    same(component.querySelector('.und-field__error')!, root.querySelector('.und-field__error')!, [
      'color',
      'font-weight',
    ]);
    await expectNoAxeViolations(root.host);
  });

  it('.und-checkbox matches <und-checkbox> (checked)', async () => {
    const component = await fixture<UndCheckbox>(
      html`<und-checkbox label="Accept" checked></und-checkbox>`,
    );
    const root = await cssOnly(
      html`<div class="und-checkbox">
        <span class="und-checkbox__control">
          <input class="und-checkbox__input" type="checkbox" id="c" checked />
          <svg class="und-checkbox__icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path class="und-checkbox__check" d="M2.4 8l4 4 7.2-8" />
            <path class="und-checkbox__dash" d="M2.3 8h11.4" />
          </svg>
        </span>
        <label class="und-checkbox__label" for="c">Accept</label>
      </div>`,
    );
    same(component.querySelector('input')!, root.querySelector('input')!, [
      ...BOX,
      'width',
      'height',
    ]);
    same(
      component.querySelector('.und-checkbox__check')!,
      root.querySelector('.und-checkbox__check')!,
      ['visibility'],
    );
    await expectNoAxeViolations(root.host);
  });

  it('.und-slider matches <und-slider>', async () => {
    const component = await fixture<UndSlider>(
      html`<und-slider label="Volume" value="40" style="inline-size: 300px"></und-slider>`,
    );
    const root = await cssOnly(
      html`<div class="und-field" style="inline-size: 300px">
        <label class="und-field__label" for="v">Volume</label>
        <div class="und-slider" style="--und-slider-end: 0.4">
          <input class="und-slider__input" type="range" id="v" value="40" />
        </div>
      </div>`,
    );
    const a = component.querySelector('.und-slider')!;
    const b = root.querySelector('.und-slider')!;
    same(a, b, ['min-height']);
    for (const pseudo of ['::before', '::after']) {
      const sa = getComputedStyle(a, pseudo);
      const sb = getComputedStyle(b, pseudo);
      for (const property of ['width', 'height', 'background-color', 'left']) {
        expect
          .soft(sb.getPropertyValue(property), `${pseudo} ${property}`)
          .toBe(sa.getPropertyValue(property));
      }
    }
    await expectNoAxeViolations(root.host);
  });

  it('switch, radio and textarea markup is accessible with CSS only', async () => {
    const root = await cssOnly(
      html`<div>
        <div class="und-switch">
          <span class="und-switch__control">
            <input class="und-switch__input" type="checkbox" role="switch" id="s" />
            <span class="und-switch__thumb" aria-hidden="true"></span>
          </span>
          <label class="und-switch__label" for="s">Wi-Fi</label>
        </div>
        <fieldset class="und-radio-group">
          <legend class="und-field__label">Delivery</legend>
          <div class="und-radio">
            <span class="und-radio__control">
              <input class="und-radio__input" type="radio" id="r1" name="d" checked />
            </span>
            <label class="und-radio__label" for="r1">Standard</label>
          </div>
        </fieldset>
        <div class="und-field">
          <label class="und-field__label" for="t">Bio</label>
          <textarea class="und-textarea und-textarea--auto-resize" id="t"></textarea>
        </div>
      </div>`,
    );
    await expectNoAxeViolations(root.host);
    const radio = root.querySelector<HTMLInputElement>('.und-radio__input')!;
    expect(getComputedStyle(radio).appearance).toBe('none');
  });
});
