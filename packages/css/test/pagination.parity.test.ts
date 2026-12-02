/**
 * The CSS-only .und-pagination must look like <und-pagination>: same custom
 * property API and the same computed styles for page and current-page items.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndPagination } from '@und-ui/core';
import paginationCss from '../src/components/pagination.css?raw';
import componentStyles from '../../core/src/components/pagination/pagination.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${paginationCss}`,
  );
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
  'border-top-left-radius',
  'min-width',
  'min-height',
  'padding-left',
  'font-size',
  'font-weight',
  'line-height',
  'text-decoration-line',
] as const;

const cssMarkup = html`<nav class="und-pagination" aria-label="Pagination CSS">
  <ul class="und-pagination__list">
    <li>
      <a class="und-pagination__item" role="link" aria-disabled="true" aria-label="Previous page"
        >‹</a
      >
    </li>
    <li>
      <a class="und-pagination__item" href="#p1" aria-label="Page 1" aria-current="page">1</a>
    </li>
    <li><a class="und-pagination__item" href="#p2" aria-label="Page 2">2</a></li>
    <li aria-hidden="true"><span class="und-pagination__item und-pagination__gap">…</span></li>
    <li><a class="und-pagination__item" href="#p9" aria-label="Page 9">9</a></li>
    <li><a class="und-pagination__item" href="#p2" aria-label="Next page">›</a></li>
  </ul>
</nav>`;

describe('@und-ui/css .und-pagination', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(paginationCss)).toEqual(publicProperties(componentStyles));
  });

  // Runs first: the element is registered by the dynamic import below.
  it('reserves space for <und-pagination> before upgrade (:not(:defined))', () => {
    const pending = document.createElement('und-pagination');
    document.body.append(pending);
    try {
      expect(pending.matches(':not(:defined)')).toBe(true);
      expect(pending.getBoundingClientRect().height).toBeGreaterThan(30);
    } finally {
      pending.remove();
    }
  });

  it('matches the component page and current-page items', async () => {
    await import('@und-ui/core/pagination.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-pagination page="1" total="9" href-template="#p{page}"></und-pagination>
        ${cssMarkup}
      </div>`,
    );
    const root = wrapper.querySelector<UndPagination>('und-pagination')!.shadowRoot!;
    const pairs: [string, string][] = [
      ['[aria-label="Page 1"]', '.und-pagination [aria-label="Page 1"]'],
      ['[aria-label="Page 2"]', '.und-pagination [aria-label="Page 2"]'],
      ['[part="previous"]', '.und-pagination [aria-label="Previous page"]'],
    ];
    for (const [inner, plain] of pairs) {
      const a = getComputedStyle(root.querySelector(inner)!);
      const b = getComputedStyle(wrapper.querySelector(plain)!);
      for (const property of [...COMPARED, 'opacity']) {
        expect
          .soft(b.getPropertyValue(property), `${inner} ${property}`)
          .toBe(a.getPropertyValue(property));
      }
    }
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">${cssMarkup}</div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
