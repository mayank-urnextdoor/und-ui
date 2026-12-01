/**
 * The CSS-only .und-breadcrumb must look like <und-breadcrumb>: same custom
 * property API and the same computed styles for list, link and current page.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndBreadcrumb, UndBreadcrumbItem } from '@und-ui/core';
import breadcrumbCss from '../src/components/breadcrumb.css?raw';
import componentStyles from '../../core/src/components/breadcrumb/breadcrumb.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${breadcrumbCss}`,
  );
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

describe('@und-ui/css .und-breadcrumb', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(breadcrumbCss)).toEqual(publicProperties(componentStyles));
  });

  // Runs first: the elements are registered by the dynamic import below.
  it('styles <und-breadcrumb> before upgrade (:not(:defined))', () => {
    const pending = document.createElement('und-breadcrumb');
    pending.innerText = 'Home';
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(getComputedStyle(pending).display).toBe('flex');
    } finally {
      pending.remove();
    }
  });

  it('matches the component list, link and current page', async () => {
    await import('@und-ui/core/breadcrumb.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-breadcrumb>
          <und-breadcrumb-item href="#a">Home</und-breadcrumb-item>
          <und-breadcrumb-item>Docs</und-breadcrumb-item>
        </und-breadcrumb>
        <nav class="und-breadcrumb" aria-label="Breadcrumb CSS">
          <ol class="und-breadcrumb__list">
            <li class="und-breadcrumb__item"><a class="und-breadcrumb__link" href="#a">Home</a></li>
            <li class="und-breadcrumb__item">
              <span class="und-breadcrumb__current" aria-current="page">Docs</span>
            </li>
          </ol>
        </nav>
      </div>`,
    );
    const component = wrapper.querySelector<UndBreadcrumb>('und-breadcrumb')!;
    const [home, docs] = [...component.querySelectorAll<UndBreadcrumbItem>('und-breadcrumb-item')];
    await home!.updateComplete;
    compare(
      component.shadowRoot!.querySelector('.list')!,
      wrapper.querySelector('.und-breadcrumb__list')!,
      ['display', 'column-gap', 'color', 'font-size', 'line-height', 'padding-left', 'margin-top'],
    );
    compare(
      home!.shadowRoot!.querySelector('.link')!,
      wrapper.querySelector('.und-breadcrumb__link')!,
      ['color', 'text-decoration-line', 'min-height', 'font-size'],
    );
    compare(
      docs!.shadowRoot!.querySelector('.current')!,
      wrapper.querySelector('.und-breadcrumb__current')!,
      ['color', 'font-weight'],
    );
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">
        <nav class="und-breadcrumb" aria-label="Breadcrumb">
          <ol class="und-breadcrumb__list">
            <li class="und-breadcrumb__item"><a class="und-breadcrumb__link" href="#a">Home</a></li>
            <li class="und-breadcrumb__item">
              <span class="und-breadcrumb__current" aria-current="page">Docs</span>
            </li>
          </ol>
        </nav>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
