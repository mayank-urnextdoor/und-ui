/**
 * The CSS-only .und-tab-menu must look like <und-tab-menu>: same custom
 * property API and the same computed link styles.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndTabMenu } from '@und-ui/core';
import tabMenuCss from '../src/components/tab-menu.css?raw';
import componentStyles from '../../core/src/components/tab-menu/tab-menu.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${tabMenuCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

describe('@und-ui/css .und-tab-menu', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(tabMenuCss)).toEqual(publicProperties(componentStyles));
  });

  it('styles <und-tab-menu> before upgrade (:not(:defined))', () => {
    const pending = document.createElement('und-tab-menu');
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(getComputedStyle(pending).display).toBe('flex');
    } finally {
      pending.remove();
    }
  });

  it('matches the component links (current and plain)', async () => {
    await import('@und-ui/core/tab-menu.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-tab-menu label="Account"
          ><a href="#p" aria-current="page">Profile</a><a href="#b">Billing</a></und-tab-menu
        >
        <nav class="und-tab-menu" aria-label="Account CSS">
          <a class="und-tab-menu__link" href="#p" aria-current="page">Profile</a>
          <a class="und-tab-menu__link" href="#b">Billing</a>
        </nav>
      </div>`,
    );
    await wrapper.querySelector<UndTabMenu>('und-tab-menu')!.updateComplete;
    const component = [...wrapper.querySelectorAll('und-tab-menu a')];
    const plain = [...wrapper.querySelectorAll('.und-tab-menu__link')];
    component.forEach((a, i) => {
      const sa = getComputedStyle(a);
      const sb = getComputedStyle(plain[i]!);
      for (const property of [
        'color',
        'min-height',
        'padding-left',
        'background-image',
        'background-size',
        'border-radius',
        'border-bottom-width',
        'font-weight',
        'margin-bottom',
      ]) {
        expect.soft(sb.getPropertyValue(property), property).toBe(sa.getPropertyValue(property));
      }
    });
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <nav class="und-tab-menu" aria-label="Account">
          <a class="und-tab-menu__link" href="#p" aria-current="page">Profile</a>
          <a class="und-tab-menu__link" href="#b">Billing</a>
        </nav>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
