/**
 * The CSS-only .und-side-nav must look like <und-side-nav>: same custom
 * property API and the same computed styles for links and sections.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndSideNavItem } from '@und-ui/core';
import sideNavCss from '../src/components/side-nav.css?raw';
import componentStyles from '../../core/src/components/side-nav/side-nav.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${sideNavCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const cssOnly = html`<nav class="und-side-nav" aria-label="Main CSS">
  <ul class="und-side-nav__list">
    <li class="und-side-nav__heading">Workspace</li>
    <li>
      <a class="und-side-nav__link" href="#home" aria-current="page"
        ><span class="und-side-nav__label">Home</span></a
      >
    </li>
    <li>
      <details class="und-side-nav__section">
        <summary class="und-side-nav__toggle">
          <span class="und-side-nav__label">Settings</span>
        </summary>
        <ul class="und-side-nav__list">
          <li>
            <a class="und-side-nav__link" href="#profile"
              ><span class="und-side-nav__label">Profile</span></a
            >
          </li>
        </ul>
      </details>
    </li>
  </ul>
</nav>`;

describe('@und-ui/css .und-side-nav', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(sideNavCss)).toEqual(publicProperties(componentStyles));
  });

  it('matches the component link (current and plain)', async () => {
    await import('@und-ui/core/side-nav.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-side-nav label="Main"
          ><und-side-nav-item href="#home" current>Home</und-side-nav-item
          ><und-side-nav-item href="#inbox">Inbox</und-side-nav-item></und-side-nav
        >
        ${cssOnly}
      </div>`,
    );
    const [home, inbox] = [...wrapper.querySelectorAll<UndSideNavItem>('und-side-nav-item')];
    await home!.updateComplete;
    await inbox!.updateComplete;
    const cssCurrent = wrapper.querySelector('.und-side-nav__link[aria-current]')!;
    const cssPlain = wrapper.querySelector('.und-side-nav__list a:not([aria-current])')!;
    const pairs: [Element, Element][] = [
      [home!.shadowRoot!.querySelector('a')!, cssCurrent],
      [inbox!.shadowRoot!.querySelector('a')!, cssPlain],
    ];
    for (const [a, b] of pairs) {
      const sa = getComputedStyle(a);
      const sb = getComputedStyle(b);
      for (const property of [
        'color',
        'min-height',
        'padding-left',
        'border-left-color',
        'border-left-width',
        'font-weight',
        'border-top-left-radius',
      ]) {
        expect.soft(sb.getPropertyValue(property), property).toBe(sa.getPropertyValue(property));
      }
    }
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">${cssOnly}</div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
