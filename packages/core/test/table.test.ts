import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
  nextFrame,
} from '@und-ui/test-utils';
import { html, nothing } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/table.js';
import type { TableSortDetail, UndTable } from '../src/table.js';
import { tableLightStyles, tableStyles } from '../src/components/table/table.styles.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

const scroll = (el: UndTable): HTMLElement => el.shadowRoot!.querySelector('[part="scroll"]')!;
const column = (el: UndTable, index: number): string[] =>
  [...el.querySelectorAll('tbody tr')].map((row) => row.children[index]!.textContent!.trim());
const header = (el: UndTable, index: number): HTMLTableCellElement =>
  el.querySelectorAll('th')[index]!;

interface Options {
  sticky?: boolean;
  sortMessage?: string;
  ascendingLabel?: string;
}

const orders = ({ sticky = false, sortMessage, ascendingLabel }: Options = {}) =>
  html`<und-table
    ?sticky-header=${sticky}
    sort-message=${sortMessage ?? nothing}
    ascending-label=${ascendingLabel ?? nothing}
  >
    <table>
      <caption>
        Orders
      </caption>
      <thead>
        <tr>
          <th scope="col" aria-sort="none">
            <button type="button" data-sort-key="city">City</button>
          </th>
          <th scope="col" aria-sort="none"><button type="button">Amount</button></th>
          <th scope="col">Note</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Pune</td>
          <td>100</td>
          <td>b</td>
        </tr>
        <tr>
          <td>agra</td>
          <td>9</td>
          <td>a</td>
        </tr>
        <tr>
          <td>Delhi</td>
          <td>25</td>
          <td>c</td>
        </tr>
      </tbody>
    </table>
  </und-table>`;

describe('und-table', () => {
  it('keeps native table semantics and names the region from the caption', async () => {
    const el = await fixture<UndTable>(orders());
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('table "Orders"');
    expect(snapshot).toMatch(/columnheader "City"/);
    expect(snapshot).toMatch(/cell "Pune"/);
    expect(scroll(el).getAttribute('role')).toBe('region');
    expect(scroll(el).getAttribute('aria-label')).toBe('Orders');
    expect(el.getAttribute('density')).toBe('comfortable');
  });

  it('prefers the label attribute and follows caption changes', async () => {
    const el = await fixture<UndTable>(orders());
    el.querySelector('caption')!.textContent = 'Recent orders';
    await vi.waitFor(() => expect(scroll(el).getAttribute('aria-label')).toBe('Recent orders'));
    el.label = 'All orders';
    await el.updateComplete;
    expect(scroll(el).getAttribute('aria-label')).toBe('All orders');
  });

  it('has no axe violations (default, striped, compact, sticky, overflowing)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 12rem; background: #fff; color: #111">
        ${orders()} ${orders()}
      </div>`,
    );
    const [first, second] = wrapper.querySelectorAll<UndTable>('und-table');
    first!.striped = true;
    second!.density = 'compact';
    second!.stickyHeader = true;
    second!.label = 'Second orders';
    first!.querySelector('td')!.textContent = 'A very long city name that overflows the region';
    await vi.waitFor(() => expect(scroll(first!).getAttribute('tabindex')).toBe('0'));
    await expectNoAxeViolations(wrapper);
  });

  it('makes the region a tab stop only when it overflows', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <div id="box" style="inline-size: 40rem">${orders()}</div>
      </div>`,
    );
    const el = wrapper.querySelector<UndTable>('und-table')!;
    await nextFrame();
    expect(scroll(el).hasAttribute('tabindex')).toBe(false);

    wrapper.querySelector<HTMLElement>('#box')!.style.inlineSize = '6rem';
    await vi.waitFor(() => expect(scroll(el).getAttribute('tabindex')).toBe('0'));
    expect(el.matches(':state(scrollable)')).toBe(true);
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(el.shadowRoot!.activeElement).toBe(scroll(el));
    expect(scroll(el).matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(scroll(el)).outlineStyle).toBe('solid');
  });

  it('sorts with the keyboard (Enter, then Space) and updates aria-sort', async () => {
    const el = await fixture<UndTable>(orders());
    const city = header(el, 0).querySelector('button')!;
    city.focus();
    await userEvent.keyboard('{Enter}');
    expect(header(el, 0).getAttribute('aria-sort')).toBe('ascending');
    expect(column(el, 0)).toEqual(['agra', 'Delhi', 'Pune']);
    await userEvent.keyboard('{ }');
    expect(header(el, 0).getAttribute('aria-sort')).toBe('descending');
    expect(column(el, 0)).toEqual(['Pune', 'Delhi', 'agra']);
    expect(document.activeElement).toBe(city);
  });

  it('sorts numbers numerically on click and resets the other header', async () => {
    const el = await fixture<UndTable>(orders());
    await userEvent.click(header(el, 0).querySelector('button')!);
    await userEvent.click(header(el, 1).querySelector('button')!);
    expect(header(el, 0).getAttribute('aria-sort')).toBe('none');
    expect(header(el, 1).getAttribute('aria-sort')).toBe('ascending');
    expect(column(el, 1)).toEqual(['9', '25', '100']);
  });

  it('uses data-sort-value when present', async () => {
    const el = await fixture<UndTable>(orders());
    const cells = el.querySelectorAll('tbody tr > td:nth-child(3)');
    ['3', '1', '2'].forEach((value, i) => cells[i]!.setAttribute('data-sort-value', value));
    const note = document.createElement('button');
    note.type = 'button';
    note.textContent = 'Note';
    const th = header(el, 2);
    th.textContent = '';
    th.setAttribute('aria-sort', 'none');
    th.append(note);
    await userEvent.click(note);
    expect(column(el, 2)).toEqual(['a', 'c', 'b']);
  });

  it('fires a cancelable und-sort and leaves the rows when cancelled', async () => {
    const details: TableSortDetail[] = [];
    const el = await fixture<UndTable>(orders());
    el.addEventListener('und-sort', (event) => {
      details.push((event as CustomEvent<TableSortDetail>).detail);
      event.preventDefault();
    });
    await userEvent.click(header(el, 0).querySelector('button')!);
    expect(details).toEqual([{ key: 'city', direction: 'ascending', column: 0 }]);
    expect(header(el, 0).getAttribute('aria-sort')).toBe('ascending');
    expect(column(el, 0)).toEqual(['Pune', 'agra', 'Delhi']);
  });

  it('ignores header buttons without aria-sort', async () => {
    const onSort = vi.fn();
    const el = await fixture<UndTable>(orders());
    el.addEventListener('und-sort', onSort);
    const th = header(el, 2);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Menu';
    th.append(button);
    await userEvent.click(button);
    expect(onSort).not.toHaveBeenCalled();
  });

  it('announces the sort politely with localisable strings', async () => {
    const el = await fixture<UndTable>(
      orders({ sortMessage: '{column} क्रम: {direction}', ascendingLabel: 'आरोही' }),
    );
    await userEvent.click(header(el, 0).querySelector('button')!);
    await vi.waitFor(() => {
      const region = document.querySelector('[data-und-live-region="polite"]');
      expect(region?.textContent).toBe('City क्रम: आरोही');
    });
  });

  it('keeps the header sticky inside the region', async () => {
    const el = await fixture<UndTable>(orders({ sticky: true }));
    el.style.setProperty('--und-table-max-height', '5rem');
    const th = header(el, 0);
    expect(getComputedStyle(th).position).toBe('sticky');
    await vi.waitFor(() => expect(scroll(el).getAttribute('tabindex')).toBe('0'));
    scroll(el).scrollTop = 40;
    await nextFrame();
    // The caption scrolls away; the header row stays pinned to the region's top edge
    // (inside the card border).
    expect(Math.round(th.getBoundingClientRect().top)).toBe(
      Math.round(scroll(el).getBoundingClientRect().top + scroll(el).clientTop),
    );
    expect(Math.round(el.querySelector('caption')!.getBoundingClientRect().bottom)).toBeLessThan(
      Math.round(scroll(el).getBoundingClientRect().top) + 1,
    );
  });

  it('aligns cells to the start edge in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(html`<div dir="rtl">${orders()}</div>`);
    const td = wrapper.querySelector('td')!;
    expect(getComputedStyle(td).textAlign).toBe('start');
    const cell = td.getBoundingClientRect();
    const row = td.parentElement!.getBoundingClientRect();
    expect(Math.round(cell.right)).toBe(Math.round(row.right));
  });

  it('keeps every ID reference inside its own tree', async () => {
    const el = await fixture<UndTable>(orders());
    expectNoBrokenIdRefs(el);
  });

  it('has forced-colors and reduced-motion styles', () => {
    const text = `${tableStyles.cssText}${tableLightStyles.cssText}`;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it('warns once in dev mode when the region has no name', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    await fixture<UndTable>(
      html`<und-table
        ><table>
          <tr>
            <td>x</td>
          </tr>
        </table></und-table
      >`,
    );
    expect(warn.mock.calls.some((args) => String(args[0]).includes('und-table'))).toBe(true);
    warn.mockClear();
  });
});

describe('und-table column visibility', () => {
  it('hides columns by index, lists them for a picker and reports changes', async () => {
    const el = await fixture<UndTable>(
      html`<und-table label="People">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>City</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Asha</td>
              <td>Lead</td>
              <td>Pune</td>
            </tr>
          </tbody>
        </table>
      </und-table>`,
    );
    await el.updateComplete;
    expect(el.columns.map((c) => c.label)).toEqual(['Name', 'Role', 'City']);
    const changed = vi.fn();
    el.addEventListener('und-columns-change', changed);
    el.setColumnHidden(1, true);
    await el.updateComplete;
    const cells = el.querySelectorAll<HTMLElement>('tbody td');
    expect(getComputedStyle(cells[1]!).display).toBe('none');
    expect(getComputedStyle(cells[0]!).display).not.toBe('none');
    expect(changed).toHaveBeenCalledTimes(1);
    expect(el.columns[1]!.hidden).toBe(true);
    el.setColumnHidden(1, false);
    await el.updateComplete;
    expect(getComputedStyle(cells[1]!).display).not.toBe('none');
  });
});
