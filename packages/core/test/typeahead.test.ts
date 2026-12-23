import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/typeahead.js';
import type { TypeaheadSearchDetail, UndTypeahead } from '../src/typeahead.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

const input = (el: UndTypeahead): HTMLInputElement => el.shadowRoot!.querySelector('#input')!;
const listbox = (el: UndTypeahead): HTMLElement => el.shadowRoot!.querySelector('#listbox')!;
const message = (el: UndTypeahead): string =>
  el.shadowRoot!.querySelector('[part="message"]')?.textContent?.trim() ?? '';
const live = (): string =>
  document.querySelector('[data-und-live-region="polite"]')?.textContent ?? '';

async function mount(): Promise<UndTypeahead> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div>
      <und-typeahead label="City" name="city" debounce="300"></und-typeahead>
    </div>`,
  );
  const el = wrapper.querySelector<UndTypeahead>('und-typeahead')!;
  await el.updateComplete;
  return el;
}

describe('und-typeahead', () => {
  it('is a combobox with no client-side filtering and a debounce by default', async () => {
    const el = await fixture<UndTypeahead>(html`<und-typeahead label="City"></und-typeahead>`);
    expect(el.filter).toBe('none');
    expect(el.debounce).toBe(250);
    expect(el.minLength).toBe(1);
    expect(input(el).getAttribute('role')).toBe('combobox');
    await expectRoleAndName(el, 'combobox', 'City');
    expectNoBrokenIdRefs(el);
  });

  it('fires one debounced und-search for a burst of typing', async () => {
    const el = await mount();
    const queries: string[] = [];
    el.addEventListener('und-search', (e) =>
      queries.push((e as CustomEvent<TypeaheadSearchDetail>).detail.query),
    );
    input(el).focus();
    await userEvent.keyboard('del');
    expect(queries).toEqual([]);
    await vi.waitFor(() => expect(queries).toEqual(['del']));
  });

  it('shows the loading state with aria-busy and announces it', async () => {
    const el = await mount();
    input(el).focus();
    await userEvent.keyboard('d');
    el.loading = true;
    await el.updateComplete;
    expect(listbox(el).getAttribute('aria-busy')).toBe('true');
    expect(message(el)).toBe('Loading…');
    await vi.waitFor(() => expect(live()).toBe('Loading…'));
    el.options = [{ value: 'delhi', label: 'Delhi' }];
    el.loading = false;
    await el.updateComplete;
    expect(listbox(el).hasAttribute('aria-busy')).toBe(false);
    expect(message(el)).toBe('');
    await vi.waitFor(() => expect(live()).toBe('1 result available'));
  });

  it('shows and announces the empty state', async () => {
    const el = await mount();
    input(el).focus();
    await userEvent.keyboard('zz');
    el.options = [];
    await el.updateComplete;
    expect(message(el)).toBe('No results');
    el.loading = true;
    await el.updateComplete;
    el.loading = false;
    await el.updateComplete;
    await vi.waitFor(() => expect(live()).toBe('No results'));
  });

  it('lists results as options, never filters them, and picks one', async () => {
    const el = await mount();
    input(el).focus();
    await userEvent.keyboard('x');
    el.options = [
      { value: 'delhi', label: 'Delhi' },
      { value: 'agra', label: 'Agra' },
    ];
    await el.updateComplete;
    const options = [...el.shadowRoot!.querySelectorAll('[role="option"]')];
    expect(options.map((o) => o.textContent!.trim())).toEqual(['Delhi', 'Agra']);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await el.updateComplete;
    expect(el.value).toBe('delhi');
    expect(input(el).value).toBe('Delhi');
    await expectNoAxeViolations(el);
  });

  it('gives each search an AbortSignal that aborts when superseded', async () => {
    const el = await mount();
    const signals: AbortSignal[] = [];
    el.addEventListener('und-search', (e) =>
      signals.push((e as CustomEvent<TypeaheadSearchDetail>).detail.signal),
    );
    input(el).focus();
    await userEvent.keyboard('a');
    await vi.waitFor(() => expect(signals).toHaveLength(1));
    expect(signals[0]!.aborted).toBe(false);
    await userEvent.keyboard('b');
    await vi.waitFor(() => expect(signals).toHaveLength(2));
    expect(signals[0]!.aborted).toBe(true);
    expect(signals[1]!.aborted).toBe(false);
    el.remove();
    expect(signals[1]!.aborted).toBe(true);
  });

  it('waits for min-length before searching or opening', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-typeahead label="City" debounce="0" min-length="3"></und-typeahead>
      </div>`,
    );
    const el = wrapper.querySelector<UndTypeahead>('und-typeahead')!;
    const queries: string[] = [];
    el.addEventListener('und-search', (e) =>
      queries.push((e as CustomEvent<TypeaheadSearchDetail>).detail.query),
    );
    input(el).focus();
    await userEvent.keyboard('de');
    await el.updateComplete;
    expect(queries).toEqual([]);
    expect(el.open).toBe(false);
    await userEvent.keyboard('l');
    await el.updateComplete;
    expect(queries).toEqual(['del']);
    expect(el.open).toBe(true);
  });

  it('supports Hindi queries and RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-typeahead label="शहर" debounce="0"></und-typeahead>
      </div>`,
    );
    const el = wrapper.querySelector<UndTypeahead>('und-typeahead')!;
    const queries: string[] = [];
    el.addEventListener('und-search', (e) =>
      queries.push((e as CustomEvent<TypeaheadSearchDetail>).detail.query),
    );
    input(el).value = 'दिल्ली';
    input(el).dispatchEvent(new InputEvent('input', { bubbles: true }));
    await el.updateComplete;
    expect(queries).toEqual(['दिल्ली']);
  });

  it('shows popup-header and popup-footer notes around the list, outside the listbox', async () => {
    const el = await fixture<UndTypeahead>(
      html`<und-typeahead aria-label="Add a filter" filter="contains" open-on-focus>
        <span slot="popup-header">Filter by</span>
        <option value="status">Status</option>
        <option value="owner">Owner</option>
        <span slot="popup-footer">Arrow keys move, Enter picks</span>
      </und-typeahead>`,
    );
    input(el).focus();
    await userEvent.keyboard('{ArrowDown}');
    await el.updateComplete;
    expect(el.open).toBe(true);
    const popup = el.shadowRoot!.querySelector<HTMLElement>('[part="popup"]')!;
    const header = el.querySelector<HTMLElement>('[slot="popup-header"]')!;
    const footer = el.querySelector<HTMLElement>('[slot="popup-footer"]')!;
    const slots = [...popup.querySelectorAll('slot')].map((slot) => slot.name);
    expect(slots).toEqual(['popup-header', 'popup-footer']);
    const box = listbox(el).getBoundingClientRect();
    expect(header.getBoundingClientRect().bottom).toBeLessThanOrEqual(box.top + 0.5);
    expect(footer.getBoundingClientRect().top).toBeGreaterThanOrEqual(box.bottom - 0.5);
    expect(header.getBoundingClientRect().height).toBeGreaterThan(0);
    // The notes are not options.
    expect(listbox(el).querySelectorAll('[role="option"]')).toHaveLength(2);
    await expectNoAxeViolations(el);
  });
});
