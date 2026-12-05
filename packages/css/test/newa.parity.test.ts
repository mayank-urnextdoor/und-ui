/**
 * The CSS-only twins of the wave 3 components ported from Astryx must look
 * like the elements: the same custom property API and the same computed
 * styles.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import '@und-ui/core/all.js';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import indicator from '../src/components/indicator.css?raw';
import item from '../src/components/item.css?raw';
import layout from '../src/components/layout.css?raw';
import navIcon from '../src/components/nav-icon.css?raw';
import navItem from '../src/components/nav-item.css?raw';
import snapPaging from '../src/components/snap-paging.css?raw';
import toggleButton from '../src/components/toggle-button.css?raw';
import itemSrc from '../../core/src/components/item/item.ts?raw';
import layoutSrc from '../../core/src/components/layout/layout.ts?raw';
import navIconSrc from '../../core/src/components/nav-icon/nav-icon.ts?raw';
import navItemSrc from '../../core/src/components/nav-item/nav-item.ts?raw';
import snapPagingSrc from '../../core/src/components/snap-paging/snap-paging.ts?raw';
import toggleButtonSrc from '../../core/src/components/toggle-button/toggle-button.ts?raw';
import indicatorSrc from '../../core/src/components/indicator/indicator.ts?raw';

const ALL_CSS = [indicator, item, layout, navIcon, navItem, snapPaging, toggleButton];
const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${ALL_CSS.join('\n')}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const noComments = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, '');
const publicProperties = (css: string): string[] =>
  [...new Set(noComments(css).match(/--und-[a-z0-9-]+/g) ?? [])].sort();

describe('@und-ui/css wave 3 twins read the element custom property API', () => {
  const equal: [string, string, string[]][] = [
    ['indicator', indicator, [indicatorSrc]],
    ['item', item, [itemSrc]],
    ['nav-icon', navIcon, [navIconSrc]],
    ['nav-item', navItem, [navItemSrc]],
    ['snap-paging', snapPaging, [snapPagingSrc]],
  ];
  it.each(equal)('%s: exactly the same --und-* properties', (_name, twin, sources) => {
    expect(publicProperties(twin)).toEqual(publicProperties(sources.join('\n')));
  });

  it('layout: the twin reads only properties the element reads', () => {
    const element = publicProperties(layoutSrc);
    expect(publicProperties(layout).filter((name) => !element.includes(name))).toEqual([]);
  });

  it('toggle-button: the twin reads only properties the element reads', () => {
    const element = publicProperties(toggleButtonSrc);
    expect(publicProperties(toggleButton).filter((name) => !element.includes(name))).toEqual([]);
  });
});

/** Compares computed styles of the element's inner node and its twin. */
async function compare(
  component: TemplateResult,
  twin: TemplateResult,
  inner: string,
  properties: string[],
): Promise<void> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div
      style="font:16px/1.5 system-ui,sans-serif;--und-duration-fast:0s;--und-duration-fast-min:0s"
    >
      <div id="a">${component}</div>
      <div id="b">${twin}</div>
    </div>`,
  );
  const host = wrapper.querySelector('#a')!.firstElementChild as HTMLElement & {
    updateComplete?: Promise<unknown>;
  };
  await host.updateComplete;
  const a = getComputedStyle(inner ? host.shadowRoot!.querySelector(inner)! : host);
  const b = getComputedStyle(wrapper.querySelector('#b')!.firstElementChild!);
  for (const property of properties) {
    expect.soft(b.getPropertyValue(property), property).toBe(a.getPropertyValue(property));
  }
}

const BOX = [
  'width',
  'height',
  'border-top-color',
  'border-top-width',
  'border-top-left-radius',
  'background-color',
  'color',
  'opacity',
];

describe('@und-ui/css wave 3 twins match the elements', () => {
  it('indicator: unchecked checkbox', () =>
    compare(
      html`<und-indicator></und-indicator>`,
      html`<span class="und-indicator" aria-hidden="true"></span>`,
      '.base',
      BOX,
    ));

  it('indicator: checked small radio', () =>
    compare(
      html`<und-indicator type="radio" size="sm" state="checked"></und-indicator>`,
      html`<span
        class="und-indicator und-indicator--radio und-indicator--sm und-indicator--checked"
        aria-hidden="true"
        ><span class="und-indicator__dot"></span
      ></span>`,
      '.base',
      BOX,
    ));

  it('indicator: disabled indeterminate', () =>
    compare(
      html`<und-indicator state="indeterminate" disabled></und-indicator>`,
      html`<span
        class="und-indicator und-indicator--indeterminate und-indicator--disabled"
        aria-hidden="true"
        ><span class="und-indicator__dash"></span
      ></span>`,
      '.base',
      BOX,
    ));

  it('item: selected interactive row', () =>
    compare(
      html`<und-item interactive selected>Asha Rao</und-item>`,
      html`<div class="und-item und-item--interactive und-item--selected">
        <button class="und-item__action" type="button">
          <span class="und-item__content"><span class="und-item__label">Asha Rao</span></span>
        </button>
      </div>`,
      '.base',
      [...BOX, 'padding-top', 'padding-left', 'min-height', 'border-top-left-radius'],
    ));

  it('item: spacious row', () =>
    compare(
      html`<und-item density="spacious">Asha Rao</und-item>`,
      html`<div class="und-item und-item--spacious">
        <span class="und-item__content"><span class="und-item__label">Asha Rao</span></span>
      </div>`,
      '.base',
      ['padding-top', 'padding-left', 'height', 'gap'],
    ));

  it('nav-icon: the circle', () =>
    compare(
      html`<und-nav-icon></und-nav-icon>`,
      html`<span class="und-nav-icon" aria-hidden="true"></span>`,
      '.base',
      BOX,
    ));

  it('nav-item: current large link', () =>
    compare(
      html`<und-nav-item href="/a" current size="lg">Home</und-nav-item>`,
      html`<a class="und-nav-item und-nav-item--lg" href="/a" aria-current="page"
        ><span class="und-nav-item__label">Home</span></a
      >`,
      '.item',
      [...BOX, 'min-height', 'font-weight', 'padding-left', 'font-size'],
    ));

  it('the twins have no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label
          ><input type="checkbox" checked /><span
            class="und-indicator und-indicator--checked"
            aria-hidden="true"
          ></span
          >Subscribe</label
        >
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
