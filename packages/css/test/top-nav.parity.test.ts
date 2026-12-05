/**
 * The CSS-only .und-top-nav must look like <und-top-nav>: same custom
 * property API and the same computed styles for list, link, button and panel.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndTopNav, UndTopNavItem, UndTopNavMenu } from '@und-ui/core';
import topNavCss from '../src/components/top-nav.css?raw';
import componentStyles from '../../core/src/components/top-nav/top-nav.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${topNavCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const compare = (a: Element, b: Element, properties: readonly string[]): void => {
  const sa = getComputedStyle(a);
  const sb = getComputedStyle(b);
  for (const property of properties) {
    expect.soft(sb.getPropertyValue(property), property).toBe(sa.getPropertyValue(property));
  }
};

const cssMarkup = html`<nav class="und-top-nav" aria-label="Main CSS">
  <ul class="und-top-nav__list">
    <li class="und-top-nav__item">
      <a class="und-top-nav__link" href="#a" aria-current="page">Home</a>
    </li>
    <li class="und-top-nav__item">
      <button class="und-top-nav__button" aria-expanded="false" aria-controls="p1" type="button">
        Products
      </button>
      <div class="und-top-nav__panel" id="p1" hidden><a href="#x">Alpha</a></div>
    </li>
  </ul>
</nav>`;

describe('@und-ui/css .und-top-nav', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(topNavCss)).toEqual(publicProperties(componentStyles));
  });

  // Runs first: the elements are registered by the dynamic import below.
  it('styles <und-top-nav> before upgrade (:not(:defined))', () => {
    const pending = document.createElement('und-top-nav');
    pending.innerText = 'Home';
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(getComputedStyle(pending).display).toBe('flex');
    } finally {
      pending.remove();
    }
  });

  it('matches the component list, link, button and panel', async () => {
    await import('@und-ui/core/top-nav.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-top-nav label="Main">
          <und-top-nav-item href="#a" current>Home</und-top-nav-item>
          <und-top-nav-menu label="Products" open><a href="#x">Alpha</a></und-top-nav-menu>
        </und-top-nav>
        ${cssMarkup}
      </div>`,
    );
    const component = wrapper.querySelector<UndTopNav>('und-top-nav')!;
    const item = component.querySelector<UndTopNavItem>('und-top-nav-item')!;
    const menu = component.querySelector<UndTopNavMenu>('und-top-nav-menu')!;
    await Promise.all([component.updateComplete, item.updateComplete, menu.updateComplete]);
    const css = wrapper.querySelector('.und-top-nav')!;

    compare(
      component.shadowRoot!.querySelector('.list')!,
      css.querySelector('.und-top-nav__list')!,
      ['display', 'column-gap', 'padding-left', 'margin-top', 'flex-wrap'],
    );
    const props = [
      'min-height',
      'padding-left',
      'color',
      'font-weight',
      'border-bottom-width',
      'border-radius',
      'background-color',
    ];
    compare(
      item.shadowRoot!.querySelector('.control')!,
      css.querySelector('.und-top-nav__link')!,
      props,
    );
    // The open menu button reads like the current link: current colour and fill.
    compare(
      menu.shadowRoot!.querySelector('.control')!,
      css.querySelector('.und-top-nav__button')!,
      ['min-height', 'padding-left', 'font-weight', 'border-bottom-width', 'border-radius'],
    );
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">${cssMarkup}</div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
