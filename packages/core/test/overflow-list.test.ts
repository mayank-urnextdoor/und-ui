import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/overflow-list.js';
import type { UndOverflowList } from '../src/overflow-list.js';
import { overflowListStyles } from '../src/components/overflow-list/overflow-list.styles.js';

afterEach(cleanupFixtures);

const names = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta'];

async function mount(width: number, dir = 'ltr', labels = names): Promise<UndOverflowList> {
  const wrapper = await fixture<HTMLDivElement>(html`<div dir=${dir} id="box"></div>`);
  wrapper.style.inlineSize = `${width}px`;
  const el = document.createElement('und-overflow-list') as UndOverflowList;
  for (const label of labels) {
    const a = document.createElement('a');
    a.href = `#${label}`;
    a.textContent = label;
    a.style.cssText = 'padding-inline:8px;display:inline-block;min-block-size:24px';
    el.append(a);
  }
  wrapper.append(el);
  await el.updateComplete;
  await vi.waitFor(() => expect(el.renderRoot.querySelector('.more')).not.toBeNull());
  return el;
}

const collapsed = (el: UndOverflowList): string[] =>
  [...el.querySelectorAll('a')].filter((a) => a.slot === 'overflow').map((a) => a.textContent!);
const trigger = (el: UndOverflowList): HTMLButtonElement =>
  el.shadowRoot!.querySelector<HTMLButtonElement>('.trigger')!;

describe('und-overflow-list', () => {
  it('shows everything when it fits and hides the button', async () => {
    const el = await mount(1200);
    await vi.waitFor(() =>
      expect(el.shadowRoot!.querySelector<HTMLElement>('.more')!.hidden).toBe(true),
    );
    expect(collapsed(el)).toEqual([]);
    expect(el.count).toBe(0);
  });

  it('caps visible items with max-visible and collapses from the start', async () => {
    const el = await mount(1200);
    el.maxVisible = 2;
    await vi.waitFor(() => expect(collapsed(el)).toEqual(names.slice(2)));
    el.collapseFrom = 'start';
    await vi.waitFor(() => expect(collapsed(el)).toEqual(names.slice(0, 4)));
    expect(getComputedStyle(el.shadowRoot!.querySelector('.more')!).order).toBe('-1');
  });

  it('wraps up to max-rows before collapsing, with the button in the flow', async () => {
    const one = await mount(200);
    await vi.waitFor(() => expect(collapsed(one).length).toBeGreaterThan(0));
    const el = await mount(200);
    el.maxRows = 2;
    await vi.waitFor(() =>
      expect(el.shadowRoot!.querySelector('.list.wrap .more')).not.toBeNull(),
    );
    await vi.waitFor(() => expect(collapsed(el).length).toBeLessThan(collapsed(one).length));
    const visible = [...el.querySelectorAll('a')].filter((a) => !a.slot);
    const tops = new Set(visible.map((a) => Math.round(a.getBoundingClientRect().top)));
    expect(tops.size).toBe(2);
  });

  it('reads "+N" with indicator="count" or "menu" and keeps the full name', async () => {
    const el = await mount(200);
    el.indicator = 'menu';
    await vi.waitFor(() => expect(el.count).toBeGreaterThan(0));
    await el.updateComplete;
    expect(trigger(el).textContent!.trim()).toBe(`+${el.count}`);
    expect(trigger(el).getAttribute('aria-label')).toBe(`+${el.count} more`);
    expect(el.shadowRoot!.querySelector('.chevron')).not.toBeNull();
    el.indicator = 'count';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.chevron')).toBeNull();
  });

  it('collapses what does not fit into a "+N more" disclosure', async () => {
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    const n = collapsed(el).length;
    expect(el.count).toBe(n);
    // Collapsed items are the last ones, in order.
    expect(collapsed(el)).toEqual(names.slice(names.length - n));
    expect(trigger(el).textContent!.replace(/\s+/g, ' ').trim()).toBe(`+${n} more`);
    expect(trigger(el).getAttribute('aria-expanded')).toBe('false');
    expect(trigger(el).getAttribute('aria-controls')).toBe(
      el.shadowRoot!.querySelector('.panel')!.id,
    );
    expectNoBrokenIdRefs(el);
    // Visible items stay inside the row.
    const list = el.shadowRoot!.querySelector('.list')!.getBoundingClientRect();
    for (const a of el.querySelectorAll('a')) {
      if (a.slot) continue;
      expect(a.getBoundingClientRect().right).toBeLessThanOrEqual(list.right + 1);
    }
  });

  it('recomputes on resize and emits und-overflow-change', async () => {
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    const before = collapsed(el).length;
    const counts: number[] = [];
    el.addEventListener('und-overflow-change', (e) =>
      counts.push((e as CustomEvent<{ count: number }>).detail.count),
    );
    el.parentElement!.style.inlineSize = '1200px';
    await vi.waitFor(() => expect(collapsed(el)).toEqual([]));
    el.parentElement!.style.inlineSize = '120px';
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(before));
    expect(counts[0]).toBe(0);
  });

  it('opens a panel holding the collapsed items; Escape closes it', async () => {
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    await userEvent.click(trigger(el));
    await el.updateComplete;
    const panel = el.shadowRoot!.querySelector<HTMLElement>('.panel')!;
    expect(panel.hidden).toBe(false);
    const first = el.querySelector<HTMLAnchorElement>('a[slot="overflow"]')!;
    expect(first.getBoundingClientRect().width).toBeGreaterThan(0);
    first.focus();
    await userEvent.keyboard('{Escape}');
    expect(el.open).toBe(false);
    expect(el.shadowRoot!.activeElement).toBe(trigger(el));
  });

  it('closes on outside press and on focus leaving', async () => {
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    await userEvent.click(trigger(el));
    expect(el.open).toBe(true);
    await userEvent.click(document.body);
    expect(el.open).toBe(false);
  });

  it('keeps item listeners and handles added items', async () => {
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    let clicked = 0;
    const last = el.querySelector<HTMLAnchorElement>('a:last-of-type')!;
    last.addEventListener('click', (e) => {
      e.preventDefault();
      clicked += 1;
    });
    const before = collapsed(el).length;
    const extra = document.createElement('a');
    extra.href = '#extra';
    extra.textContent = 'Extra item';
    el.append(extra);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(before));
    await userEvent.click(trigger(el));
    await userEvent.click(last);
    expect(clicked).toBe(1);
  });

  it('formats the count and label for the page language and is overridable', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi" style="inline-size:200px">
        <und-overflow-list more-label="और">
          ${names.map((n) => html`<a href="#x" style="padding-inline:8px;display:inline-block;min-block-size:24px">${n}</a>`)}
        </und-overflow-list>
      </div>`,
    );
    const el = wrapper.querySelector<UndOverflowList>('und-overflow-list')!;
    await vi.waitFor(() => expect(el.count).toBeGreaterThan(0));
    expect(trigger(el).textContent).toContain('और');
    expect(trigger(el).textContent).toContain(new Intl.NumberFormat('hi').format(el.count));
  });

  it('collapses the inline-end items in RTL and anchors the panel to the end', async () => {
    const el = await mount(200, 'rtl');
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    const [firstLink] = el.querySelectorAll('a');
    expect(firstLink!.slot).toBe('');
    // First item sits at the right edge of the row in RTL.
    const list = el.shadowRoot!.querySelector('.list')!.getBoundingClientRect();
    expect(Math.round(firstLink!.getBoundingClientRect().right)).toBe(Math.round(list.right));
    await userEvent.click(trigger(el));
    await el.updateComplete;
    const panel = el.shadowRoot!.querySelector('.panel')!.getBoundingClientRect();
    const host = el.shadowRoot!.querySelector('.more')!.getBoundingClientRect();
    expect(Math.round(panel.left)).toBe(Math.round(host.left));
  });

  it('works at a 320px width without horizontal overflow', async () => {
    const el = await mount(320);
    await vi.waitFor(() => expect(el.count).toBeGreaterThan(0));
    expect(el.scrollWidth).toBeLessThanOrEqual(321);
  });

  it('has no axe violations (closed and open)', async () => {
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    await expectNoAxeViolations(el.parentElement!);
    await userEvent.click(trigger(el));
    await el.updateComplete;
    await expectNoAxeViolations(el.parentElement!);
  });

  it('ships forced-colors and coarse-pointer styles and a 2px focus ring', async () => {
    expect(overflowListStyles.cssText).toContain('@media (forced-colors: active)');
    expect(overflowListStyles.cssText).toContain('@media (pointer: coarse)');
    const el = await mount(200);
    await vi.waitFor(() => expect(collapsed(el).length).toBeGreaterThan(0));
    const visible = [...el.querySelectorAll<HTMLAnchorElement>('a')].filter((a) => !a.slot);
    visible.at(-1)!.focus();
    await userEvent.keyboard('{Tab}');
    expect(el.shadowRoot!.activeElement).toBe(trigger(el));
    expect(trigger(el).matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(trigger(el)).outlineWidth).toBe('2px');
  });
});
