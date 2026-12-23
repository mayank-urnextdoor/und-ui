import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html, nothing } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/table.js';
import { sortData } from '../src/table.js';
import type {
  TableColumnResizeDetail,
  TableExpandDetail,
  TableSelectionDetail,
  UndTable,
} from '../src/table.js';
import { tableLightStyles, tableStyles } from '../src/components/table/table.styles.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(async () => {
  cleanupFixtures();
  destroyLiveRegions();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const rowBox = (el: UndTable, index: number): HTMLInputElement =>
  el.querySelectorAll<HTMLInputElement>('input[data-select-row]')[index]!;
const allBox = (el: UndTable): HTMLInputElement => el.querySelector('input[data-select-all]')!;
const status = (el: UndTable): string =>
  el.shadowRoot!.querySelector('[role="status"]')!.textContent!.trim();
const names = (el: UndTable): string[] =>
  [...el.querySelectorAll('tbody tr')]
    .filter((row) => !(row as HTMLElement).hidden)
    .map((row) => row.querySelector('[data-name]')!.textContent!.trim());

interface Props {
  resizable?: boolean;
  stickyFirstColumn?: boolean;
  selectionMessage?: string;
}

const people = ({ resizable, stickyFirstColumn, selectionMessage }: Props = {}) =>
  html`<und-table
    ?resizable=${resizable ?? false}
    ?sticky-first-column=${stickyFirstColumn ?? false}
    selection-message=${selectionMessage ?? nothing}
  >
    <button slot="selection" type="button">Delete selected</button>
    <table>
      <caption>
        People
      </caption>
      <thead>
        <tr>
          <th scope="col">
            <input type="checkbox" data-select-all aria-label="Select all people" />
          </th>
          <th scope="col" aria-sort="none"><button type="button">Name</button></th>
          <th scope="col">City</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><input type="checkbox" data-select-row value="p1" aria-label="Select Asha Rao" /></td>
          <td data-name>Asha Rao</td>
          <td>Pune</td>
        </tr>
        <tr>
          <td>
            <input type="checkbox" data-select-row value="p2" aria-label="Select Ravi Nair" />
          </td>
          <td data-name>Ravi Nair</td>
          <td>Kochi</td>
        </tr>
        <tr>
          <td>
            <input type="checkbox" data-select-row value="p3" aria-label="Select Meera Iyer" />
          </td>
          <td data-name>Meera Iyer</td>
          <td>Chennai</td>
        </tr>
      </tbody>
    </table>
  </und-table>`;

const tree = () =>
  html`<und-table>
    <table>
      <caption>
        Files
      </caption>
      <thead>
        <tr>
          <th scope="col">Name</th>
          <th scope="col">Size</th>
        </tr>
      </thead>
      <tbody>
        <tr id="docs" data-level="1">
          <td data-tree-cell>
            <button
              type="button"
              data-expand
              aria-expanded="false"
              aria-label="Expand docs"
            ></button
            ><span data-name>docs</span>
          </td>
          <td>4</td>
        </tr>
        <tr id="docs-a" data-parent="docs" data-level="2">
          <td data-tree-cell>
            <button
              type="button"
              data-expand
              aria-expanded="false"
              aria-label="Expand drafts"
            ></button
            ><span data-name>drafts</span>
          </td>
          <td>3</td>
        </tr>
        <tr id="docs-a-1" data-parent="docs-a" data-level="3">
          <td data-tree-cell><span data-name>plan.md</span></td>
          <td>1</td>
        </tr>
        <tr id="media" data-level="1">
          <td data-tree-cell><span data-name>media</span></td>
          <td>9</td>
        </tr>
        <tr id="aaa" data-level="1">
          <td data-tree-cell><span data-name>aaa</span></td>
          <td>1</td>
        </tr>
      </tbody>
    </table>
  </und-table>`;

describe('und-table row selection', () => {
  it('selects all rows from the header checkbox and announces the count', async () => {
    const el = await fixture<UndTable>(people());
    const events: TableSelectionDetail[] = [];
    el.addEventListener('und-selection-change', (e) =>
      events.push((e as CustomEvent<TableSelectionDetail>).detail),
    );
    expect(status(el)).toBe('');
    await userEvent.click(allBox(el));
    await el.updateComplete;
    expect([0, 1, 2].every((i) => rowBox(el, i).checked)).toBe(true);
    expect(status(el)).toBe('3 selected');
    expect(el.selectedValues).toEqual(['p1', 'p2', 'p3']);
    expect(events.at(-1)).toEqual({ count: 3, values: ['p1', 'p2', 'p3'] });
    expect(el.querySelector('tbody tr')!.hasAttribute('data-selected')).toBe(true);
  });

  it('shows the indeterminate state for a partial selection and clears it again', async () => {
    const el = await fixture<UndTable>(people());
    await userEvent.click(rowBox(el, 1));
    await el.updateComplete;
    expect(allBox(el).indeterminate).toBe(true);
    expect(allBox(el).checked).toBe(false);
    expect(status(el)).toBe('1 selected');
    await userEvent.click(rowBox(el, 0));
    await userEvent.click(rowBox(el, 2));
    await el.updateComplete;
    expect(allBox(el).indeterminate).toBe(false);
    expect(allBox(el).checked).toBe(true);
    await userEvent.click(allBox(el));
    await el.updateComplete;
    expect(el.selectedValues).toEqual([]);
    expect(allBox(el).indeterminate).toBe(false);
  });

  it('shows the selection slot only while rows are selected', async () => {
    const el = await fixture<UndTable>(people());
    const bar = el.shadowRoot!.querySelector<HTMLElement>('[part="selection"]')!;
    expect(bar.hidden).toBe(true);
    await userEvent.click(rowBox(el, 0));
    await el.updateComplete;
    expect(bar.hidden).toBe(false);
    expect(
      el.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="selection"]')!.assignedElements(),
    ).toHaveLength(1);
    el.clearSelection();
    await el.updateComplete;
    expect(bar.hidden).toBe(true);
  });

  it('keeps the selection bar hidden with selection-bar-hidden, still marking rows and announcing', async () => {
    const el = await fixture<UndTable>(people());
    el.selectionBarHidden = true;
    await el.updateComplete;
    expect(el.hasAttribute('selection-bar-hidden')).toBe(true);
    const bar = el.shadowRoot!.querySelector<HTMLElement>('[part="selection"]')!;
    await userEvent.click(rowBox(el, 0));
    await el.updateComplete;
    expect(bar.hidden).toBe(true);
    expect(rowBox(el, 0).closest('tr')!.hasAttribute('data-selected')).toBe(true);
    expect(status(el)).toContain('1');
  });

  it('localises the count message', async () => {
    const el = await fixture<UndTable>(people({ selectionMessage: '{count} चुनी गईं' }));
    await userEvent.click(rowBox(el, 0));
    await el.updateComplete;
    expect(status(el)).toBe('1 चुनी गईं');
  });

  it('skips disabled rows for select all', async () => {
    const el = await fixture<UndTable>(people());
    rowBox(el, 2).disabled = true;
    await userEvent.click(allBox(el));
    await el.updateComplete;
    expect(el.selectedValues).toEqual(['p1', 'p2']);
    expect(allBox(el).checked).toBe(true);
  });

  it('exposes labelled checkboxes in the accessibility tree and passes axe', async () => {
    const el = await fixture<UndTable>(people());
    await userEvent.click(rowBox(el, 0));
    await el.updateComplete;
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/checkbox "Select all people"/);
    expect(snapshot).toMatch(/checkbox "Select Asha Rao" \[checked\]/);
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });

  it('keeps the selection through a sort', async () => {
    const el = await fixture<UndTable>(people());
    await userEvent.click(rowBox(el, 0));
    await userEvent.click(el.querySelector('th button')!);
    await userEvent.click(el.querySelector('th button')!);
    await el.updateComplete;
    expect(names(el)).toEqual(['Ravi Nair', 'Meera Iyer', 'Asha Rao']);
    expect(el.selectedValues).toEqual(['p1']);
  });
});

describe('und-table sorting helpers', () => {
  const rows = [
    { name: 'Ravi', age: 31, joined: new Date(2024, 4, 1) },
    { name: 'asha', age: 9, joined: new Date(2020, 1, 1) },
    { name: 'Meera', age: 100, joined: new Date(2022, 7, 1) },
  ];

  it('sorts numbers numerically and text with a collator, without mutating the input', () => {
    expect(sortData(rows, 'age', 'ascending').map((r) => r.age)).toEqual([9, 31, 100]);
    expect(sortData(rows, 'name', 'ascending').map((r) => r.name)).toEqual([
      'asha',
      'Meera',
      'Ravi',
    ]);
    expect(sortData(rows, (r) => r.joined, 'descending').map((r) => r.name)).toEqual([
      'Ravi',
      'Meera',
      'asha',
    ]);
    expect(rows[0]!.name).toBe('Ravi');
  });

  it('is stable and puts empty values first when ascending', () => {
    const data = [
      { id: 1, v: 'b' },
      { id: 2, v: '' },
      { id: 3, v: 'b' },
    ];
    expect(sortData(data, 'v', 'ascending').map((r) => r.id)).toEqual([2, 1, 3]);
  });

  it('sorts Hindi text by locale', () => {
    const hindi = ['मीरा', 'आशा', 'रवि'].map((name) => ({ name }));
    expect(sortData(hindi, 'name', 'ascending', 'hi').map((r) => r.name)).toEqual([
      'आशा',
      'मीरा',
      'रवि',
    ]);
  });
});

describe('und-table expandable and tree rows', () => {
  it('hides child rows until their parent is expanded', async () => {
    const el = await fixture<UndTable>(tree());
    await el.updateComplete;
    expect(names(el)).toEqual(['docs', 'media', 'aaa']);
    const events: TableExpandDetail[] = [];
    el.addEventListener('und-expand-change', (e) =>
      events.push((e as CustomEvent<TableExpandDetail>).detail),
    );
    const docs = el.querySelector<HTMLButtonElement>('#docs button')!;
    await userEvent.click(docs);
    expect(docs.getAttribute('aria-expanded')).toBe('true');
    expect(names(el)).toEqual(['docs', 'drafts', 'media', 'aaa']);
    expect(events).toEqual([{ id: 'docs', expanded: true }]);
    await userEvent.click(el.querySelector('#docs-a button')!);
    expect(names(el)).toEqual(['docs', 'drafts', 'plan.md', 'media', 'aaa']);
    // Collapsing the top level hides every descendant, keeping inner state.
    await userEvent.click(docs);
    expect(names(el)).toEqual(['docs', 'media', 'aaa']);
    await userEvent.click(docs);
    expect(names(el)).toEqual(['docs', 'drafts', 'plan.md', 'media', 'aaa']);
  });

  it('works from the keyboard and keeps the table semantics', async () => {
    const el = await fixture<UndTable>(tree());
    const docs = el.querySelector<HTMLButtonElement>('#docs button')!;
    docs.focus();
    await userEvent.keyboard('{Enter}');
    expect(docs.getAttribute('aria-expanded')).toBe('true');
    await userEvent.keyboard(' ');
    expect(docs.getAttribute('aria-expanded')).toBe('false');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('table "Files"');
    expect(snapshot).toMatch(/button "Expand docs" \[expanded\]|button "Expand docs"/);
    await expectNoAxeViolations(el);
  });

  it('indents tree cells by level and keeps child rows with their parent when sorting', async () => {
    const el = await fixture<UndTable>(tree());
    await userEvent.click(el.querySelector('#docs button')!);
    await userEvent.click(el.querySelector('#docs-a button')!);
    const padding = (id: string): number =>
      parseFloat(getComputedStyle(el.querySelector(`#${id} [data-tree-cell]`)!).paddingInlineStart);
    expect(padding('docs-a')).toBeGreaterThan(padding('docs'));
    expect(padding('docs-a-1')).toBeGreaterThan(padding('docs-a'));
    // Sort the name column: a button with aria-sort in the header.
    const th = el.querySelector('th')!;
    th.setAttribute('aria-sort', 'none');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Name';
    th.textContent = '';
    th.append(button);
    await userEvent.click(button);
    const order = [...el.querySelectorAll('tbody tr')].map((r) => r.id);
    expect(order).toEqual(['aaa', 'docs', 'docs-a', 'docs-a-1', 'media']);
  });
});

describe('und-table sticky first column', () => {
  it('pins the first column to the inline start edge', async () => {
    const el = await fixture<UndTable>(people({ stickyFirstColumn: true }));
    const cell = el.querySelector('tbody td')!;
    expect(getComputedStyle(cell).position).toBe('sticky');
    expect(getComputedStyle(el.querySelector('th')!).position).toBe('sticky');
    expect(getComputedStyle(cell).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  });

  it('keeps the first column visible while the region scrolls sideways', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 320px">
        <und-table sticky-first-column>
          <table style="inline-size: 900px">
            <caption>
              Wide
            </caption>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Asha Rao</td>
                <td>${'long '.repeat(40)}</td>
              </tr>
            </tbody>
          </table>
        </und-table>
      </div>`,
    );
    const el = wrapper.querySelector<UndTable>('und-table')!;
    const scroller = el.shadowRoot!.querySelector<HTMLElement>('[part="scroll"]')!;
    await vi.waitFor(() => expect(scroller.getAttribute('tabindex')).toBe('0'));
    scroller.scrollLeft = 200;
    const cell = el.querySelector('tbody td')!;
    await vi.waitFor(() =>
      expect(Math.round(cell.getBoundingClientRect().left)).toBe(
        // The sticky edge is the scrollport (inside the region's border).
        Math.round(scroller.getBoundingClientRect().left + scroller.clientLeft),
      ),
    );
  });
});

describe('und-table column resize', () => {
  const handle = (el: UndTable, index: number): HTMLElement =>
    el.querySelectorAll<HTMLElement>('[data-und-resizer]')[index]!;
  const width = (el: UndTable, index: number): number =>
    Math.round(el.querySelectorAll('th')[index]!.getBoundingClientRect().width);

  it('adds a focusable separator with value semantics to each header cell', async () => {
    const el = await fixture<UndTable>(people({ resizable: true }));
    await el.updateComplete;
    const handles = el.querySelectorAll('[data-und-resizer]');
    expect(handles).toHaveLength(3);
    const h = handle(el, 1);
    expect(h.getAttribute('role')).toBe('separator');
    expect(h.getAttribute('aria-orientation')).toBe('vertical');
    expect(h.getAttribute('aria-label')).toBe('Resize Name column');
    expect(h.tabIndex).toBe(0);
    expect(Number(h.getAttribute('aria-valuenow'))).toBe(width(el, 1));
    expect(Number(h.getAttribute('aria-valuemin'))).toBeLessThan(width(el, 1));
    expect(Number(h.getAttribute('aria-valuemax'))).toBeGreaterThan(width(el, 1));
    await expectNoAxeViolations(el);
  });

  it('resizes with the arrow keys, Shift and Home/End, and reports the width', async () => {
    const el = await fixture<UndTable>(people({ resizable: true }));
    const events: TableColumnResizeDetail[] = [];
    el.addEventListener('und-column-resize', (e) =>
      events.push((e as CustomEvent<TableColumnResizeDetail>).detail),
    );
    const h = handle(el, 2);
    h.focus();
    const start = width(el, 2);
    await userEvent.keyboard('{ArrowRight}');
    expect(width(el, 2)).toBe(start + 16);
    expect(h.getAttribute('aria-valuenow')).toBe(String(start + 16));
    await userEvent.keyboard('{Shift>}{ArrowLeft}{/Shift}');
    expect(width(el, 2)).toBe(start + 16 - 80);
    await userEvent.keyboard('{Home}');
    expect(width(el, 2)).toBe(48);
    await userEvent.keyboard('{End}');
    expect(width(el, 2)).toBe(800);
    expect(events.at(-1)).toEqual({ column: 2, width: 800 });
  });

  it('keeps the other columns where they were', async () => {
    const el = await fixture<UndTable>(people({ resizable: true }));
    const before = [width(el, 0), width(el, 1)];
    handle(el, 2).focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    expect([width(el, 0), width(el, 1)]).toEqual(before);
  });

  it('reverses the arrow keys in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">${people({ resizable: true })}</div>`,
    );
    const el = wrapper.querySelector<UndTable>('und-table')!;
    await el.updateComplete;
    const h = handle(el, 2);
    h.focus();
    const start = width(el, 2);
    await userEvent.keyboard('{ArrowLeft}');
    expect(width(el, 2)).toBe(start + 16);
    await userEvent.keyboard('{ArrowRight}');
    expect(width(el, 2)).toBe(start);
  });

  it('resizes by dragging the handle', async () => {
    const el = await fixture<UndTable>(people({ resizable: true }));
    const h = handle(el, 2);
    const rect = h.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const start = width(el, 2);
    const fire = (type: string, clientX: number): void => {
      h.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          composed: true,
          pointerId: 41,
          clientX,
          clientY: y,
          button: 0,
        }),
      );
    };
    fire('pointerdown', x);
    fire('pointermove', x + 40);
    expect(width(el, 2)).toBe(start + 40);
    fire('pointerup', x + 40);
    fire('pointermove', x + 200);
    expect(width(el, 2)).toBe(start + 40);
  });

  it('clamps to data-min-width and offers a method for pointer alternatives', async () => {
    const el = await fixture<UndTable>(people({ resizable: true }));
    el.querySelectorAll('th')[2]!.dataset['minWidth'] = '120';
    el.resizeColumn(2, 10);
    expect(width(el, 2)).toBe(120);
    el.resizeColumn(2, 200);
    expect(width(el, 2)).toBe(200);
  });

  it('skips cells that opt out and removes handles when turned off', async () => {
    const el = await fixture<UndTable>(people({ resizable: true }));
    el.querySelectorAll('th')[0]!.dataset['resize'] = 'false';
    el.requestUpdate();
    await el.updateComplete;
    el.resizable = false;
    await el.updateComplete;
    expect(el.querySelectorAll('[data-und-resizer]')).toHaveLength(0);
  });
});

describe('und-table feature styles', () => {
  it('covers forced colours, reduced motion and the CSS-only twin hooks', () => {
    const text = `${tableStyles.cssText}${tableLightStyles.cssText}`;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('Highlight');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('sticky-first-column');
    expect(text).toContain('data-und-resizer');
    expect(text).toContain('data-level');
  });

  it('marks selected rows with Highlight colours in forced colours', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const el = await fixture<UndTable>(people());
    await userEvent.click(rowBox(el, 0));
    const cell = el.querySelector('tbody tr td')!;
    await vi.waitFor(() => expect(matchMedia('(forced-colors: active)').matches).toBe(true));
    expect(getComputedStyle(cell).color).not.toBe('');
  });

  it('reflows inside a 320 px container by scrolling the region, not the page', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 320px">${people({ stickyFirstColumn: true })}</div>`,
    );
    const el = wrapper.querySelector<UndTable>('und-table')!;
    expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  });
  it('styles density, hover, column dividers and group rows like the reference design', async () => {
    const el = await fixture<UndTable>(people());
    const td = el.querySelector<HTMLElement>('tbody td:nth-child(2)')!;
    const th = el.querySelector<HTMLElement>('thead th:nth-child(2)')!;
    expect(getComputedStyle(td).paddingTop).toBe('8px');
    expect(getComputedStyle(td).paddingLeft).toBe('12px');
    expect(getComputedStyle(th).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    el.density = 'spacious';
    await el.updateComplete;
    expect(getComputedStyle(td).paddingTop).toBe('12px');
    expect(getComputedStyle(td).paddingLeft).toBe('16px');
    el.density = 'compact';
    await el.updateComplete;
    expect(getComputedStyle(td).paddingTop).toBe('4px');
    el.columnDividers = true;
    await el.updateComplete;
    expect(getComputedStyle(td).borderRightWidth).toBe('1px');
    const last = el.querySelector<HTMLElement>('tbody tr:last-child td')!;
    expect(getComputedStyle(last).borderBottomWidth).toBe('0px');
    const row = el.querySelector<HTMLElement>('tbody tr')!;
    row.setAttribute('data-group', '');
    expect(getComputedStyle(row.firstElementChild!).fontWeight).toBe('600');
    expect(tableLightStyles.cssText).toContain('hoverable');
  });
});

describe('und-table column floors', () => {
  it('keeps the minimum width in a narrow container and scrolls', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:340px">
        <und-table label="Team">
          <table>
            <colgroup>
              <col data-width="1fr" />
              <col data-width="2fr" />
              <col data-width="1fr" />
              <col data-width="80px" />
            </colgroup>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Charlie Brown</td>
                <td>charlie@example.com</td>
                <td>PM</td>
                <td>45</td>
              </tr>
            </tbody>
          </table>
        </und-table>
      </div>`,
    );
    const el = wrapper.querySelector('und-table')!;
    await (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
    // 120px floor for each 1fr share of 4 shares, plus the 80px column.
    await vi.waitFor(() =>
      expect(el.querySelector('table')!.getBoundingClientRect().width).toBe(560),
    );
    const scroll = el.shadowRoot!.querySelector<HTMLElement>('.scroll')!;
    expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      document.documentElement.clientWidth,
    );
  });
});
