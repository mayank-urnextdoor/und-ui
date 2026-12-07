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
        ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg
      ></a>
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

  it('matches the component dots and status (compact/count) variants', async () => {
    await import('@und-ui/core/pagination.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-pagination variant="dots" page="2" total="5"></und-pagination>
        <und-pagination variant="compact" page="2" total="5"></und-pagination>
        <nav class="und-pagination und-pagination--dots" aria-label="Dots CSS">
          <ul class="und-pagination__list">
            <li>
              <a class="und-pagination__item" href="#p2" aria-label="Page 2" aria-current="page"
                ><span class="und-pagination__dot"></span
              ></a>
            </li>
          </ul>
        </nav>
        <nav class="und-pagination" aria-label="Compact CSS">
          <ul class="und-pagination__list">
            <li class="und-pagination__status">Page 2 of 5</li>
          </ul>
        </nav>
      </div>`,
    );
    const [dotsEl, compactEl] = [...wrapper.querySelectorAll<UndPagination>('und-pagination')];
    const cmp = (a: Element, b: Element, props: readonly string[], label: string): void => {
      const x = getComputedStyle(a);
      const y = getComputedStyle(b);
      for (const p of props)
        expect.soft(y.getPropertyValue(p), `${label} ${p}`).toBe(x.getPropertyValue(p));
    };
    cmp(
      dotsEl!.shadowRoot!.querySelector('[aria-current="page"] .dot')!,
      wrapper.querySelector('.und-pagination__dot')!,
      ['width', 'height', 'background-color', 'border-top-left-radius'],
      'dot',
    );
    cmp(
      dotsEl!.shadowRoot!.querySelector('[aria-current="page"]')!,
      wrapper.querySelector('.und-pagination--dots [aria-current="page"]')!,
      ['min-width', 'min-height', 'padding-left', 'background-color'],
      'dots item',
    );
    cmp(
      compactEl!.shadowRoot!.querySelector('.status')!,
      wrapper.querySelector('.und-pagination__status')!,
      ['color', 'font-size', 'padding-left', 'white-space'],
      'status',
    );
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">${cssMarkup}</div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
