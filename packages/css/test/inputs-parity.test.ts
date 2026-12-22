/**
 * Wave 2 input components: the light-DOM ones adopt the exact CSS text of
 * @und-ui/css (ADR 0002), and the shadow-DOM ones read the same custom
 * properties. These tests keep the texts identical and compare computed
 * styles of the CSS-only markup with the upgraded components.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, render, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '@und-ui/core/button.js';
import '@und-ui/core/button-group.js';
import '@und-ui/core/checkbox-list.js';
import '@und-ui/core/number-input.js';
import '@und-ui/core/radio-list.js';
import '@und-ui/core/segmented-control.js';
import '@und-ui/core/selectable-card.js';
import '@und-ui/core/stepper.js';
import '@und-ui/core/toolbar.js';
import type {
  UndNumberInput,
  UndRadioList,
  UndSegmentedControl,
  UndSelectableCard,
  UndStepper,
} from '@und-ui/core';
import buttonCss from '../src/components/button.css?raw';
import buttonGroupCss from '../src/components/button-group.css?raw';
import checkboxCss from '../src/components/checkbox.css?raw';
import checkboxListCss from '../src/components/checkbox-list.css?raw';
import clickableCardCss from '../src/components/clickable-card.css?raw';
import cardCss from '../src/components/card.css?raw';
import fieldCss from '../src/components/form-field.css?raw';
import fileInputCss from '../src/components/file-input.css?raw';
import inputGroupCss from '../src/components/input-group.css?raw';
import numberInputCss from '../src/components/number-input.css?raw';
import radioCss from '../src/components/radio.css?raw';
import radioListCss from '../src/components/radio-list.css?raw';
import segmentedCss from '../src/components/segmented-control.css?raw';
import selectableCardCss from '../src/components/selectable-card.css?raw';
import selectableCardGroupCss from '../src/components/selectable-card-group.css?raw';
import listInputCss from '../src/components/list-input.css?raw';
import stepperCss from '../src/components/stepper.css?raw';
import textFieldCss from '../src/components/text-field.css?raw';
import toolbarCss from '../src/components/toolbar.css?raw';
import checkboxListTs from '../../core/src/components/checkbox-list/checkbox-list.styles.ts?raw';
import fileInputTs from '../../core/src/components/file-input/file-input.styles.ts?raw';
import inputGroupTs from '../../core/src/components/input-group/input-group.styles.ts?raw';
import numberInputTs from '../../core/src/components/number-input/number-input.styles.ts?raw';
import radioListTs from '../../core/src/components/radio-list/radio-list.styles.ts?raw';
import segmentedTs from '../../core/src/components/segmented-control/segmented-control.styles.ts?raw';
import selectableCardTs from '../../core/src/components/selectable-card/selectable-card.styles.ts?raw';
import selectableCardGroupTs from '../../core/src/components/selectable-card-group/selectable-card-group.styles.ts?raw';
import listInputTs from '../../core/src/components/list-input/list-input.styles.ts?raw';
import stepperStylesTs from '../../core/src/components/stepper/stepper.styles.ts?raw';
import buttonGroupTs from '../../core/src/components/button-group/button-group.ts?raw';
import toolbarTs from '../../core/src/components/toolbar/toolbar.ts?raw';

afterEach(cleanupFixtures);

const fromModule = (ts: string): string => /= css`([\s\S]*)`;/.exec(ts)?.[1] ?? '';

const PAIRS = {
  'checkbox-list': [checkboxListCss, fromModule(checkboxListTs)],
  'file-input': [fileInputCss, fromModule(fileInputTs)],
  'input-group': [inputGroupCss, fromModule(inputGroupTs)],
  'number-input': [numberInputCss, fromModule(numberInputTs)],
  'radio-list': [radioListCss, fromModule(radioListTs)],
  'segmented-control': [segmentedCss, fromModule(segmentedTs)],
  'selectable-card': [selectableCardCss, fromModule(selectableCardTs)],
  'selectable-card-group': [selectableCardGroupCss, fromModule(selectableCardGroupTs)],
  'list-input': [listInputCss, fromModule(listInputTs)],
} as const;

const normalise = (css: string): string =>
  css
    .replace(/^\/\*[\s\S]*?\*\/\s*/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),:;{}])\s*/g, '$1')
    .trim();

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const ALL_CSS = [
  fieldCss,
  textFieldCss,
  buttonCss,
  checkboxCss,
  radioCss,
  cardCss,
  ...Object.values(PAIRS).map(([css]) => css),
  buttonGroupCss,
  stepperCss,
  toolbarCss,
  clickableCardCss,
].join('\n');

/** Renders plain HTML into a shadow root that only has @und-ui/css. */
async function cssOnly(template: TemplateResult): Promise<ShadowRoot> {
  const host = await fixture<HTMLDivElement>(
    html`<div style="background:#fff;color:#111;font:16px/1.5 system-ui, sans-serif"></div>`,
  );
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
  'padding-left',
  'padding-top',
  'font-size',
  'font-weight',
  'line-height',
] as const;

describe('@und-ui/css wave 2 inputs', () => {
  it.each(Object.entries(PAIRS))('%s.css is the exact CSS the component adopts', (_name, pair) => {
    const [css, adopted] = pair;
    expect(normalise(adopted)).toBe(normalise(css));
  });

  it('shadow-DOM components read the same custom properties as their CSS twins', () => {
    expect(publicProperties(buttonGroupCss)).toEqual(
      publicProperties(fromModuleOrSource(buttonGroupTs)),
    );
    expect(publicProperties(toolbarCss)).toEqual(publicProperties(fromModuleOrSource(toolbarTs)));
    const steps = publicProperties(fromModule(stepperStylesTs));
    expect(publicProperties(stepperCss).filter((name) => steps.includes(name))).toEqual(steps);
  });

  it('.und-segmented-control matches <und-segmented-control>', async () => {
    const component = await fixture<UndSegmentedControl>(
      html`<und-segmented-control label="View" value="a">
        <und-segmented-control-item value="a">List</und-segmented-control-item>
        <und-segmented-control-item value="b">Grid</und-segmented-control-item>
      </und-segmented-control>`,
    );
    await component.updateComplete;
    await Promise.all(component.radios.map((radio) => radio.updateComplete));
    const root = await cssOnly(
      html`<div class="und-segmented-control" role="radiogroup" aria-label="View">
        <div class="und-segmented-item">
          <span class="und-segmented-item__control"
            ><input class="und-segmented-item__input" type="radio" id="a" name="v" checked
          /></span>
          <label class="und-segmented-item__label" for="a">List</label>
        </div>
        <div class="und-segmented-item">
          <span class="und-segmented-item__control"
            ><input class="und-segmented-item__input" type="radio" id="b" name="v"
          /></span>
          <label class="und-segmented-item__label" for="b">Grid</label>
        </div>
      </div>`,
    );
    const label = component.querySelector('.und-segmented-item__label')!;
    same(label, root.querySelector('.und-segmented-item__label')!, [
      'color',
      'padding-left',
      'min-height',
      'font-size',
      'font-weight',
      'justify-content',
    ]);
    same(
      component.shadowRoot!.querySelector('.items')!,
      root.querySelector('.und-segmented-control')!,
      ['border-top-width', 'border-top-left-radius', 'padding-top'],
    );
    await expectNoAxeViolations(root.host);
  });

  it('.und-radio-list rows match <und-radio-list>', async () => {
    const component = await fixture<UndRadioList>(
      html`<und-radio-list label="Plan" value="a">
        <und-radio value="a" label="Free" description="Up to 3 projects."></und-radio>
        <und-radio value="b" label="Team"></und-radio>
      </und-radio-list>`,
    );
    await component.updateComplete;
    await Promise.all(component.radios.map((radio) => radio.updateComplete));
    const root = await cssOnly(
      html`<fieldset class="und-radio-group und-radio-list">
        <legend class="und-field__label">Plan</legend>
        <div class="und-radio-group__items">
          <div class="und-radio">
            <span class="und-radio__control"
              ><input class="und-radio__input" type="radio" id="r1" name="p" checked
            /></span>
            <label class="und-radio__label" for="r1">Free</label>
            <p class="und-field__description">Up to 3 projects.</p>
          </div>
        </div>
      </fieldset>`,
    );
    same(component.querySelector('.und-radio')!, root.querySelector('.und-radio')!, [
      'background-color',
      'border-top-width',
      'border-top-left-radius',
      'padding-left',
      'padding-top',
      'box-shadow',
    ]);
    await expectNoAxeViolations(root.host);
  });

  it('.und-selectable-card matches <und-selectable-card>', async () => {
    const component = await fixture<UndSelectableCard>(
      html`<und-selectable-card
        type="radio"
        label="Medium"
        description="Fits most"
        checked
      ></und-selectable-card>`,
    );
    await component.updateComplete;
    const root = await cssOnly(
      html`<div class="und-selectable-card">
        <span class="und-selectable-card__control"
          ><input class="und-selectable-card__input" type="radio" id="s" name="s" checked
        /></span>
        <label class="und-selectable-card__label" for="s">Medium</label>
        <p class="und-field__description">Fits most</p>
      </div>`,
    );
    same(
      component.querySelector('.und-selectable-card')!,
      root.querySelector('.und-selectable-card')!,
      [...BOX, 'box-shadow'],
    );
    same(
      component.querySelector('.und-selectable-card__input')!,
      root.querySelector('.und-selectable-card__input')!,
      ['border-top-color', 'width', 'height', 'box-shadow'],
    );
    await expectNoAxeViolations(root.host);
  });

  it('.und-number-input matches <und-number-input>', async () => {
    const component = await fixture<UndNumberInput>(
      html`<und-number-input label="Quantity" value="2"></und-number-input>`,
    );
    await component.updateComplete;
    const root = await cssOnly(
      html`<div class="und-field">
        <label class="und-field__label" for="q">Quantity</label>
        <div class="und-text-field und-number-input">
          <input
            class="und-text-field__input und-number-input__input"
            id="q"
            type="text"
            inputmode="decimal"
            role="spinbutton"
            aria-valuenow="2"
            value="2"
          />
          <span class="und-number-input__steppers"
            ><button
              class="und-number-input__button"
              type="button"
              tabindex="-1"
              aria-label="Decrease Quantity"
            ></button
            ><button
              class="und-number-input__button"
              type="button"
              tabindex="-1"
              aria-label="Increase Quantity"
            ></button
          ></span>
        </div>
      </div>`,
    );
    same(component.querySelector('.und-number-input')!, root.querySelector('.und-number-input')!, [
      ...BOX,
      'overflow-x',
    ]);
    same(
      component.querySelector('.und-number-input__button')!,
      root.querySelector('.und-number-input__button')!,
      ['width', 'height', 'color', 'background-color', 'cursor'],
    );
    same(
      component.querySelector('.und-number-input__input')!,
      root.querySelector('.und-number-input__input')!,
      ['text-align', 'padding-left', 'font-variant-numeric'],
    );
    await expectNoAxeViolations(root.host);
  });

  it('.und-input-group, .und-file-input and .und-checkbox-list render accessible plain HTML', async () => {
    const root = await cssOnly(
      html`<div>
        <div class="und-field">
          <label class="und-field__label" for="site">Website</label>
          <div class="und-input-group">
            <span class="und-input-group__addon" id="pre">https://</span>
            <div class="und-text-field">
              <input class="und-text-field__input" id="site" aria-describedby="pre post" />
            </div>
            <span class="und-input-group__addon" id="post">.in</span>
          </div>
        </div>
        <div class="und-field">
          <label class="und-field__label" for="cv">CV</label>
          <div class="und-file-input">
            <input class="und-file-input__input" type="file" id="cv" />
            <p class="und-file-input__prompt" aria-hidden="true">
              Drag a file here or click to browse
            </p>
          </div>
          <ul class="und-file-input__list">
            <li class="und-file-input__item">
              <span class="und-file-input__name">cv.pdf</span>
              <span class="und-file-input__size">120 kB</span>
              <button class="und-file-input__remove" type="button" aria-label="Remove cv.pdf">
                Remove
              </button>
            </li>
          </ul>
        </div>
        <fieldset class="und-checkbox-list">
          <legend class="und-field__label">Notify me</legend>
          <div class="und-checkbox-list__items">
            <div class="und-checkbox">
              <span class="und-checkbox__control"
                ><input class="und-checkbox__input" type="checkbox" id="n1" checked
              /></span>
              <label class="und-checkbox__label" for="n1">Email</label>
              <p class="und-field__description">Weekly summary.</p>
            </div>
          </div>
        </fieldset>
      </div>`,
    );
    const prefix = root.querySelector<HTMLElement>('.und-input-group__addon')!;
    expect(getComputedStyle(prefix).borderStartStartRadius).not.toBe('0px');
    expect(getComputedStyle(prefix).borderStartEndRadius).toBe('0px');
    expect(getComputedStyle(root.querySelector('.und-file-input')!).borderTopStyle).toBe('solid');
    expect(getComputedStyle(root.querySelector('.und-checkbox')!).borderTopWidth).toBe('0px');
    await expectNoAxeViolations(root.host);
  });

  it('.und-stepper matches <und-stepper>', async () => {
    const component = await fixture<UndStepper>(
      html`<und-stepper label="Progress" current="1">
        <und-step label="Cart"></und-step>
        <und-step label="Address"></und-step>
        <und-step label="Pay"></und-step>
      </und-stepper>`,
    );
    await component.updateComplete;
    await Promise.all(component.steps.map((step) => step.updateComplete));
    const root = await cssOnly(
      html`<ol class="und-stepper" aria-label="Progress">
        <li class="und-step und-step--complete">
          <div class="und-step__control">
            <span class="und-step__marker" aria-hidden="true">✓</span>
            <span class="und-step__text"
              ><span class="und-step__label">Cart</span
              ><span class="und-step__status">, completed</span></span
            >
          </div>
        </li>
        <li class="und-step und-step--current" aria-current="step">
          <div class="und-step__control">
            <span class="und-step__marker" aria-hidden="true">2</span>
            <span class="und-step__text"
              ><span class="und-step__label">Address</span
              ><span class="und-step__status">, current step</span></span
            >
          </div>
        </li>
        <li class="und-step">
          <div class="und-step__control">
            <span class="und-step__marker" aria-hidden="true">3</span>
            <span class="und-step__text"
              ><span class="und-step__label">Pay</span
              ><span class="und-step__status">, not started</span></span
            >
          </div>
        </li>
      </ol>`,
    );
    const stepProps = ['border-top-color', 'border-top-width', 'color', 'padding-top', 'display'];
    const markerProps = [
      'width',
      'height',
      'border-top-color',
      'background-color',
      'color',
      'border-top-left-radius',
    ];
    const components = component.steps;
    const twins = [...root.querySelectorAll('.und-step')];
    components.forEach((step, index) => {
      same(step, twins[index]!, stepProps);
      same(
        step.shadowRoot!.querySelector('.marker')!,
        twins[index]!.querySelector('.und-step__marker')!,
        markerProps,
      );
    });
    await expectNoAxeViolations(root.host);
  });

  it('.und-button-group and .und-toolbar match their components', async () => {
    const component = await fixture<HTMLElement>(
      html`<div>
        <und-button-group label="Style">
          <und-button variant="outline">A</und-button>
          <und-button variant="outline">B</und-button>
        </und-button-group>
        <und-toolbar label="Tools"><und-button>X</und-button></und-toolbar>
      </div>`,
    );
    await Promise.all(
      [...component.children].map(
        (el) => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete,
      ),
    );
    const root = await cssOnly(
      html`<div>
        <div class="und-button-group" role="group" aria-label="Style">
          <button class="und-button und-button--outline" type="button">A</button>
          <button class="und-button und-button--outline" type="button">B</button>
        </div>
        <div class="und-toolbar" role="toolbar" aria-label="Tools">
          <button class="und-button" type="button">X</button>
        </div>
      </div>`,
    );
    const buttons = [...component.querySelectorAll('und-button')];
    const twins = [...root.querySelectorAll('.und-button-group .und-button')];
    buttons.slice(0, 2).forEach((button, index) => {
      same(button.shadowRoot!.querySelector('button')!, twins[index]!, [
        'border-top-left-radius',
        'border-top-right-radius',
        'border-bottom-left-radius',
        'border-bottom-right-radius',
      ]);
    });
    same(component.querySelector('und-toolbar')!, root.querySelector('.und-toolbar')!, [
      'border-top-width',
      'border-top-left-radius',
      'padding-top',
      'display',
      'column-gap',
    ]);
    await expectNoAxeViolations(root.host);
  });
});

/** The styles of a shadow component that lives in a `.ts` file with other code. */
function fromModuleOrSource(source: string): string {
  return (/css`([\s\S]*?)`;/.exec(source)?.[1] ?? '').trim();
}
