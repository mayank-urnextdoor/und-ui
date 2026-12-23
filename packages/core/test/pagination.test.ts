import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/pagination.js';
import { paginationItems, type UndPagination } from '../src/pagination.js';
import { paginationStyles } from '../src/components/pagination/pagination.styles.js';

afterEach(cleanupFixtures);

const root = (el: UndPagination): ShadowRoot => el.shadowRoot!;
const labels = (el: UndPagination): string[] =>
  [...root(el).querySelectorAll('[part="page"], [part="gap"]')].map((node) =>
    node.getAttribute('part') === 'gap' ? '…' : node.textContent!.trim(),
  );

describe('paginationItems()', () => {
  it('shows every page when there are few', () => {
    expect(paginationItems(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(paginationItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('keeps a constant item count and elides runs', () => {
    expect(paginationItems(1, 10)).toEqual([1, 2, 3, 4, 5, 'gap', 10]);
    expect(paginationItems(5, 10)).toEqual([1, 'gap', 4, 5, 6, 'gap', 10]);
    expect(paginationItems(10, 10)).toEqual([1, 'gap', 6, 7, 8, 9, 10]);
    expect(paginationItems(4, 10)).toEqual([1, 2, 3, 4, 5, 'gap', 10]);
    expect(paginationItems(50, 100, 2, 2)).toEqual([
      1,
      2,
      'gap',
      48,
      49,
      50,
      51,
      52,
      'gap',
      99,
      100,
    ]);
  });
});

describe('und-pagination', () => {
  it('is a navigation landmark with named pages and the current one marked', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination page="5" total="10"></und-pagination>`,
    );
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/- navigation "Pagination"/);
    expect(snapshot).toMatch(/- button "Previous page"/);
    expect(snapshot).toMatch(/- button "Next page"/);
    expect(snapshot).toMatch(/- button "Page 5"/);
    expect(snapshot).not.toContain('…');
    expect(labels(el)).toEqual(['1', '…', '4', '5', '6', '…', '10']);
    const current = root(el).querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0]!.textContent!.trim()).toBe('5');
  });

  it('hides the ellipsis items from the accessibility tree, leaving no empty list items', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination page="5" total="10"></und-pagination>`,
    );
    const snapshot = await ariaSnapshot(el);
    // Every remaining listitem has content: no bare "- listitem" lines.
    expect(snapshot).not.toMatch(/- listitem\s*$/m);
    // 7 slots minus 2 gaps, plus previous and next.
    expect(snapshot.match(/- listitem/g)).toHaveLength(7);
    for (const gap of root(el).querySelectorAll('[part="gap"]')) {
      expect(gap.closest('li')!.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('changes page on click and fires und-page-change', async () => {
    const onChange = vi.fn();
    const el = await fixture<UndPagination>(
      html`<und-pagination page="1" total="10" @und-page-change=${onChange}></und-pagination>`,
    );
    await userEvent.click(root(el).querySelector('[aria-label="Page 3"]')!);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]![0].detail).toEqual({ page: 3 });
    expect(el.page).toBe(3);
    expect(el.getAttribute('page')).toBe('3');
  });

  it('activates with Enter and Space and keeps focus on the current page', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination page="5" total="10"></und-pagination>`,
    );
    root(el).querySelector<HTMLButtonElement>('[part="next"]')!.focus();
    await userEvent.keyboard('{Enter}');
    await el.updateComplete;
    expect(el.page).toBe(6);
    expect(root(el).activeElement?.getAttribute('aria-current')).toBe('page');
    root(el).querySelector<HTMLButtonElement>('[part="previous"]')!.focus();
    await userEvent.keyboard('{ }');
    await el.updateComplete;
    expect(el.page).toBe(5);
  });

  it('disables previous on the first page and next on the last', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination page="1" total="3"></und-pagination>`,
    );
    const prev = root(el).querySelector<HTMLButtonElement>('[part="previous"]')!;
    expect(prev.disabled).toBe(true);
    el.page = 3;
    await el.updateComplete;
    expect(root(el).querySelector<HTMLButtonElement>('[part="next"]')!.disabled).toBe(true);
    expect(root(el).querySelector<HTMLButtonElement>('[part="previous"]')!.disabled).toBe(false);
  });

  it('does not change page when und-page-change is canceled', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination
        page="2"
        total="5"
        @und-page-change=${(e: Event) => e.preventDefault()}
      ></und-pagination>`,
    );
    await userEvent.click(root(el).querySelector('[part="next"]')!);
    expect(el.page).toBe(2);
  });

  it('renders links from href-template and lets routers cancel navigation', async () => {
    const onChange = vi.fn((e: Event) => e.preventDefault());
    const el = await fixture<UndPagination>(
      html`<und-pagination
        page="1"
        total="4"
        href-template="?page={page}"
        @und-page-change=${onChange}
      ></und-pagination>`,
    );
    await expectRoleAndName(el, 'link', 'Page 2');
    const link = root(el).querySelector<HTMLAnchorElement>('[aria-label="Page 2"]')!;
    expect(link.getAttribute('href')).toBe('?page=2');
    const prev = root(el).querySelector('[part="previous"]')!;
    expect(prev.hasAttribute('href')).toBe(false);
    expect(prev.getAttribute('aria-disabled')).toBe('true');
    const href = location.href;
    link.focus();
    await userEvent.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(location.href).toBe(href);
  });

  it('formats numbers for the locale and uses localised labels', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination
        lang="hi-IN-u-nu-deva"
        page="2"
        total="3"
        label="पृष्ठ"
        page-label="पृष्ठ {page}"
        previous-label="पिछला"
        next-label="अगला"
      ></und-pagination>`,
    );
    expect(labels(el)).toEqual(['१', '२', '३']);
    await expectRoleAndName(el, 'button', 'पृष्ठ २');
    expect(await ariaSnapshot(el)).toMatch(/- navigation "पृष्ठ"/);
  });

  it('mirrors arrows in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl"><und-pagination page="2" total="3"></und-pagination></div>`,
    );
    const svg = wrapper.querySelector('und-pagination')!.shadowRoot!.querySelector('svg')!;
    expect(getComputedStyle(svg).transform).not.toBe('none');
  });

  it('has no axe violations in button and link modes', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-pagination page="1" total="20"></und-pagination>
        <und-pagination
          page="20"
          total="20"
          label="Results pages"
          href-template="#p{page}"
        ></und-pagination>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('meets the 24px minimum target size', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination page="1" total="3"></und-pagination>`,
    );
    for (const item of root(el).querySelectorAll('button')) {
      const box = item.getBoundingClientRect();
      expect(box.width).toBeGreaterThanOrEqual(24);
      expect(box.height).toBeGreaterThanOrEqual(24);
    }
  });

  it('defines reduced-motion, forced-colors and coarse-pointer styles', () => {
    const text = paginationStyles.cssText;
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (pointer: coarse)');
  });

  it('keeps every ID reference inside its own tree', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination page="3" total="9"></und-pagination>`,
    );
    expectNoBrokenIdRefs(el);
  });
});

describe('und-pagination variants', () => {
  it('compact and count show text between the arrows', async () => {
    const compact = await fixture<UndPagination>(
      html`<und-pagination variant="compact" page="5" total="10"></und-pagination>`,
    );
    await compact.updateComplete;
    expect(compact.shadowRoot!.querySelector('.status')!.textContent).toBe('Page 5 of 10');
    expect(compact.shadowRoot!.querySelectorAll('button').length).toBe(2);
    const count = await fixture<UndPagination>(
      html`<und-pagination
        variant="count"
        page="2"
        total="10"
        page-size="20"
        item-count="200"
      ></und-pagination>`,
    );
    await count.updateComplete;
    expect(count.shadowRoot!.querySelector('.status')!.textContent).toBe('21–40 of 200');
  });

  it('places its controls with justify-content on the element', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:400px">
        <und-pagination total="3" style="justify-content:center"></und-pagination>
      </div>`,
    );
    const el = wrapper.querySelector<UndPagination>('und-pagination')!;
    await el.updateComplete;
    const list = root(el).querySelector<HTMLElement>('[part="list"]')!.getBoundingClientRect();
    const host = el.getBoundingClientRect();
    expect(Math.abs(list.left - host.left - (host.right - list.right))).toBeLessThan(1);
    expect(getComputedStyle(root(el).querySelector('[part="nav"]')!).justifyContent).toBe('center');
  });

  it('dots has one named control per page and marks the current one', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination variant="dots" page="3" total="5"></und-pagination>`,
    );
    await el.updateComplete;
    const dots = el.shadowRoot!.querySelectorAll<HTMLElement>('[part="dot"]');
    expect(dots.length).toBe(5);
    expect(dots[2]!.getAttribute('aria-current')).toBe('page');
    expect(dots[0]!.getAttribute('aria-label')).toBe('Page 1');
    dots[3]!.click();
    await el.updateComplete;
    expect(el.page).toBe(4);
  });
});

describe('und-pagination page size', () => {
  it('derives the page count and fires und-page-size-change', async () => {
    const el = await fixture<UndPagination>(
      html`<und-pagination
        variant="count"
        item-count="350"
        page-size="10"
        page-size-options="10,25,50"
      ></und-pagination>`,
    );
    await el.updateComplete;
    expect(root(el).querySelector('.status')!.textContent).toContain('1–10 of 350');
    const onChange = vi.fn();
    el.addEventListener('und-page-size-change', onChange);
    const select = root(el).querySelector<HTMLSelectElement>('select')!;
    select.value = '25';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    await el.updateComplete;
    expect(onChange).toHaveBeenCalledOnce();
    expect(el.pageSize).toBe(25);
    expect(el.page).toBe(1);
  });
});
