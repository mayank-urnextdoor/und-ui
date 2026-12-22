/**
 * Astryx 0.7.33 parity additions for the data group: table column widths,
 * alignment, sort icons, und-checkbox selection and tree controls, the
 * spinner's visible label, the metadata list heading and accordion density.
 */
import { axeViolations, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/table.js';
import '../src/checkbox.js';
import '../src/spinner.js';
import '../src/metadata-list.js';
import '../src/accordion.js';
import type { TableSelectionDetail, UndTable } from '../src/table.js';
import type { UndSpinner } from '../src/spinner.js';
import type { UndMetadataList } from '../src/metadata-list.js';
import type { UndCheckbox } from '../src/checkbox.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

const frame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));

describe('und-table parity additions', () => {
  it('sizes columns from data-width (fixed pixels and shares) and fills its container', async () => {
    const wrap = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 600px">
        <und-table label="People">
          <table>
            <colgroup>
              <col data-width="1fr" />
              <col data-width="2fr" />
              <col data-width="1fr" />
              <col data-width="80px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col" data-align="end">Age</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ada</td>
                <td>ada@example.com</td>
                <td>Eng</td>
                <td data-align="end">36</td>
              </tr>
            </tbody>
          </table>
        </und-table>
      </div>`,
    );
    const el = wrap.querySelector<UndTable>('und-table')!;
    await el.updateComplete;
    await frame();
    const widths = [...el.querySelectorAll('thead th')].map((th) =>
      Math.round(th.getBoundingClientRect().width),
    );
    expect(widths).toEqual([130, 260, 130, 80]);
    expect(getComputedStyle(el.querySelector('td[data-align="end"]')!).textAlign).toBe('end');
    expect(getComputedStyle(el.querySelector('table')!).tableLayout).toBe('fixed');
  });

  it('is unframed by default and draws the card with framed', async () => {
    const el = await fixture<UndTable>(
      html`<und-table label="T"
        ><table>
          <tbody>
            <tr>
              <td>a</td>
            </tr>
          </tbody>
        </table></und-table
      >`,
    );
    const scroll = el.shadowRoot!.querySelector<HTMLElement>('.scroll')!;
    expect(getComputedStyle(scroll).borderTopWidth).toBe('0px');
    el.framed = true;
    await el.updateComplete;
    expect(getComputedStyle(scroll).borderTopWidth).toBe('1px');
  });

  it('draws a decorative arrow in sortable headers that follows aria-sort', async () => {
    const el = await fixture<UndTable>(
      html`<und-table label="T">
        <table>
          <thead>
            <tr>
              <th scope="col" aria-sort="none"><button type="button">Name</button></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>b</td>
            </tr>
            <tr>
              <td>a</td>
            </tr>
          </tbody>
        </table>
      </und-table>`,
    );
    await el.updateComplete;
    const icon = (): HTMLElement => el.querySelector('th button [data-und-sort-icon]')!;
    expect(icon().dataset.undSortIcon).toBe('none');
    expect(icon().getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelector('th button')!.textContent!.trim()).toBe('Name');
    el.querySelector<HTMLButtonElement>('th button')!.click();
    expect(icon().dataset.undSortIcon).toBe('ascending');
    expect(icon().querySelectorAll('path')).toHaveLength(2);
  });

  it('selects rows with und-checkbox boxes and keeps select-all in step', async () => {
    const el = await fixture<UndTable>(
      html`<und-table label="Users">
        <table>
          <thead>
            <tr>
              <th scope="col">
                <und-checkbox data-select-all label="Select all" label-hidden></und-checkbox>
              </th>
              <th scope="col">Name</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <und-checkbox
                  data-select-row
                  value="1"
                  label="Select Ada"
                  label-hidden
                ></und-checkbox>
              </td>
              <td>Ada</td>
            </tr>
            <tr>
              <td>
                <und-checkbox
                  data-select-row
                  value="2"
                  label="Select Alan"
                  label-hidden
                ></und-checkbox>
              </td>
              <td>Alan</td>
            </tr>
          </tbody>
        </table>
      </und-table>`,
    );
    await el.updateComplete;
    const events: TableSelectionDetail[] = [];
    el.addEventListener('und-selection-change', (e) =>
      events.push((e as CustomEvent<TableSelectionDetail>).detail),
    );
    const rows = el.querySelectorAll<UndCheckbox>('und-checkbox[data-select-row]');
    await userEvent.click(rows[0]!.querySelector('input')!);
    const all = el.querySelector<UndCheckbox>('und-checkbox[data-select-all]')!;
    expect(all.indeterminate).toBe(true);
    expect(events.at(-1)).toEqual({ count: 1, values: ['1'] });
    await userEvent.click(all.querySelector('input')!);
    expect([...rows].every((box) => box.checked)).toBe(true);
    expect(el.selectedValues).toEqual(['1', '2']);
    // The 20px box keeps the row at the Astryx height (8 + 20 + 8 + 1).
    expect(Math.round(el.querySelector('tbody tr')!.getBoundingClientRect().height)).toBe(37);
    // A selection header holds only its (named) checkbox, as in Astryx; axe's
    // best-practice rule wants visible header text, which this column has none of.
    const violations = await axeViolations(el);
    expect(violations.filter((v) => v.id !== 'empty-table-header').map((v) => v.id)).toEqual([]);
  });

  it('expands and collapses every tree row from data-expand-all', async () => {
    const el = await fixture<UndTable>(
      html`<und-table label="Files">
        <table>
          <thead>
            <tr>
              <th scope="col">
                <button type="button" data-expand-all aria-label="Expand all rows"></button>Name
              </th>
            </tr>
          </thead>
          <tbody>
            <tr id="src">
              <td data-tree-cell>
                <button
                  type="button"
                  data-expand
                  aria-expanded="false"
                  aria-label="Expand src"
                ></button
                >src
              </td>
            </tr>
            <tr id="lib" data-parent="src" data-level="2">
              <td data-tree-cell>
                <button
                  type="button"
                  data-expand
                  aria-expanded="false"
                  aria-label="Expand lib"
                ></button
                >lib
              </td>
            </tr>
            <tr data-parent="lib" data-level="3">
              <td data-tree-cell><span data-tree-spacer></span>index.ts</td>
            </tr>
          </tbody>
        </table>
      </und-table>`,
    );
    await el.updateComplete;
    const all = el.querySelector<HTMLButtonElement>('[data-expand-all]')!;
    expect(all.querySelector('svg')).not.toBeNull();
    expect(all.getAttribute('aria-expanded')).toBe('false');
    all.click();
    expect([...el.querySelectorAll('tbody tr')].every((row) => !(row as HTMLElement).hidden)).toBe(
      true,
    );
    expect(all.getAttribute('aria-expanded')).toBe('true');
    all.click();
    expect((el.querySelectorAll('tbody tr')[1] as HTMLElement).hidden).toBe(true);
  });
});

describe('und-spinner visible label', () => {
  it('shows the label text under the ring with show-label, and slotted content instead', async () => {
    const el = await fixture<UndSpinner>(
      html`<und-spinner label="Loading..." show-label></und-spinner>`,
    );
    const label = el.shadowRoot!.querySelector<HTMLElement>('[part="label"]')!;
    expect(label.hidden).toBe(false);
    expect(label.textContent!.trim()).toBe('Loading...');
    expect(label.getAttribute('aria-hidden')).toBe('true');
    expect(el.shadowRoot!.querySelector('[role="status"]')!.getAttribute('aria-label')).toBe(
      'Loading...',
    );
    const rich = await fixture<UndSpinner>(
      html`<und-spinner label="Fetching data"><b>Fetching data</b></und-spinner>`,
    );
    await rich.updateComplete;
    await frame();
    await rich.updateComplete;
    expect(rich.shadowRoot!.querySelector<HTMLElement>('[part="label"]')!.hidden).toBe(false);
    const plain = await fixture<UndSpinner>(html`<und-spinner></und-spinner>`);
    expect(plain.shadowRoot!.querySelector<HTMLElement>('[part="label"]')!.hidden).toBe(true);
  });
});

describe('und-metadata-list heading', () => {
  it('renders the heading above the list and names the list with it', async () => {
    const el = await fixture<UndMetadataList>(
      html`<und-metadata-list heading="Deployment">
        <und-metadata-item label="Status">Healthy</und-metadata-item>
      </und-metadata-list>`,
    );
    await el.updateComplete;
    const heading = el.shadowRoot!.querySelector('[part="heading"]')!;
    expect(heading.textContent!.trim()).toBe('Deployment');
    expect(el.shadowRoot!.querySelector('dl')!.getAttribute('aria-labelledby')).toBe(heading.id);
    await expectNoAxeViolations(el);
  });
});

describe('und-accordion density', () => {
  it('pads divided headers 4, 8 or 12 px', async () => {
    const pad = async (density?: string): Promise<string> => {
      const el = await fixture<HTMLElement>(
        html`<und-accordion density=${density ?? 'balanced'}>
          <details>
            <summary>One</summary>
            <p>Body</p>
          </details>
        </und-accordion>`,
      );
      return getComputedStyle(el.querySelector('summary')!).paddingTop;
    };
    expect(await pad('compact')).toBe('4px');
    expect(await pad()).toBe('8px');
    expect(await pad('spacious')).toBe('12px');
  });
});
