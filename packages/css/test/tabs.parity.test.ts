/**
 * The CSS-only .und-tabs must look like <und-tabs>: same custom property API
 * and the same computed styles for the tab list, tabs (selected, unselected,
 * disabled, vertical) and panels, in every engine.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/tabs.js';
import type { UndTab, UndTabs } from '@und-ui/core';
import tabsCss from '../src/components/tabs.css?raw';
import componentStyles from '../../core/src/components/tabs/tabs.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${tabsCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const TAB_PROPERTIES = [
  'color',
  'background-color',
  'background-image',
  'background-size',
  'background-position-x',
  'background-position-y',
  'border-bottom-width',
  'border-radius',
  'min-height',
  'padding-left',
  'padding-right',
  'margin-bottom',
  'margin-right',
  'font-size',
  'font-weight',
  'line-height',
  'opacity',
  'justify-content',
] as const;

const LIST_PROPERTIES = [
  'display',
  'flex-direction',
  'column-gap',
  'border-bottom-width',
  'border-bottom-color',
  'border-right-width',
] as const;

function compare(a: Element, b: Element, properties: readonly string[]): void {
  const x = getComputedStyle(a);
  const y = getComputedStyle(b);
  for (const property of properties) {
    expect.soft(y.getPropertyValue(property), property).toBe(x.getPropertyValue(property));
  }
}

describe('@und-ui/css .und-tabs', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(tabsCss)).toEqual(publicProperties(componentStyles));
  });

  it.each(['horizontal', 'vertical'])('matches <und-tabs orientation=%s>', async (orientation) => {
    const vertical = orientation === 'vertical';
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-tabs label="Component" orientation=${orientation}>
          <und-tab>One</und-tab>
          <und-tab>Two</und-tab>
          <und-tab disabled>Three</und-tab>
          <und-tab-panel>Panel one</und-tab-panel>
          <und-tab-panel>Panel two</und-tab-panel>
          <und-tab-panel>Panel three</und-tab-panel>
        </und-tabs>
        <div class="und-tabs ${vertical ? 'und-tabs--vertical' : ''}">
          <div
            class="und-tabs__list"
            role="tablist"
            aria-label="Plain"
            aria-orientation=${orientation}
          >
            <button type="button" class="und-tabs__tab" role="tab" aria-selected="true">One</button>
            <button type="button" class="und-tabs__tab" role="tab" aria-selected="false">
              Two
            </button>
            <button type="button" class="und-tabs__tab" role="tab" aria-selected="false" disabled>
              Three
            </button>
          </div>
          <div class="und-tabs__panel" role="tabpanel" tabindex="0">Panel one</div>
        </div>
      </div>`,
    );
    const el = wrapper.querySelector<UndTabs>('und-tabs')!;
    await el.updateComplete;
    const tabs = [...el.querySelectorAll<UndTab>('und-tab')];
    await Promise.all(tabs.map((tab) => tab.updateComplete));
    const plainTabs = [...wrapper.querySelectorAll('.und-tabs__tab')];
    tabs.forEach((tab, index) => compare(tab, plainTabs[index]!, TAB_PROPERTIES));
    compare(el, wrapper.querySelector('.und-tabs')!, ['display', 'flex-direction']);
    compare(
      el.shadowRoot!.querySelector('[part="tablist"]')!,
      wrapper.querySelector('.und-tabs__list')!,
      LIST_PROPERTIES,
    );
    if (!vertical) {
      compare(el.querySelector('und-tab-panel')!, wrapper.querySelector('.und-tabs__panel')!, [
        'padding-top',
        'padding-bottom',
      ]);
    }
  });

  it('ships styles for elements before upgrade (:not(:defined))', () => {
    // The elements are registered in this file, so check the rule itself.
    const rule = [...sheet.cssRules]
      .flatMap((r) => [...((r as CSSLayerBlockRule).cssRules ?? [])])
      .find((r) => (r as CSSStyleRule).selectorText === 'und-tab:not(:defined)');
    expect(rule).toBeDefined();
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div class="und-tabs" style="background:#fff">
        <div class="und-tabs__list" role="tablist" aria-label="Account">
          <button
            type="button"
            class="und-tabs__tab"
            role="tab"
            id="ct1"
            aria-selected="true"
            aria-controls="cp1"
          >
            Profile
          </button>
          <button
            type="button"
            class="und-tabs__tab"
            role="tab"
            id="ct2"
            aria-selected="false"
            aria-controls="cp2"
            tabindex="-1"
          >
            Billing
          </button>
        </div>
        <div class="und-tabs__panel" role="tabpanel" id="cp1" aria-labelledby="ct1" tabindex="0">
          Profile panel
        </div>
        <div
          class="und-tabs__panel"
          role="tabpanel"
          id="cp2"
          aria-labelledby="ct2"
          tabindex="0"
          hidden
        >
          Billing panel
        </div>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
    expect(getComputedStyle(wrapper.querySelector('#cp2')!).display).toBe('none');
  });
});
