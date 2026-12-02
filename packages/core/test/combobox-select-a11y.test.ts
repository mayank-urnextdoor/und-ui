/**
 * Name, description and invalid state of und-combobox and und-select, as the
 * accessibility tree of each engine reports them: with aria-labelledby, inside
 * und-form-field, and with their own label/description/error properties.
 */
import {
  accessibleDescription,
  ariaSnapshot,
  cleanupFixtures,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/combobox.js';
import '../src/form-field.js';
import '../src/select.js';
import type { UndCombobox } from '../src/combobox.js';
import type { UndSelect } from '../src/select.js';

afterEach(cleanupFixtures);

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

async function settle(root: Element): Promise<void> {
  const all = (): (UndCombobox | UndSelect)[] => [
    ...root.querySelectorAll<UndCombobox | UndSelect>('und-combobox, und-select'),
  ];
  for (const el of all()) await el.updateComplete;
  await wait(30);
  for (const el of all()) await el.updateComplete;
}

const cmb = html`<option>One</option>
  <option>Two</option>`;
const sel = html`<select>
  <option value="">Choose</option>
  <option value="a">Agra</option>
  <option value="b">Bhopal</option>
</select>`;

async function mountIn(template: TemplateResult): Promise<HTMLElement> {
  const root = await fixture<HTMLElement>(template);
  await settle(root);
  return root;
}

/** The element that carries the combobox role inside the host's shadow root. */
const inner = (el: UndCombobox | UndSelect): Element =>
  el.shadowRoot!.querySelector('#input, #trigger')!;

const invalid = async (el: Element): Promise<boolean> =>
  /combobox[^\n]*\[invalid\]/.test(await ariaSnapshot(el));

describe('und-combobox name, description and invalid', () => {
  it('is named by aria-labelledby on the host', async () => {
    const root = await mountIn(
      html`<div>
        <span id="lbx">District</span><und-combobox aria-labelledby="lbx">${cmb}</und-combobox>
      </div>`,
    );
    await expectRoleAndName(root, 'combobox', 'District');
  });

  it('keeps the name, description and error inside und-form-field', async () => {
    const root = await mountIn(
      html`<div>
        <und-form-field label="Pin" description="Six digits" error="Bad pin"
          ><und-combobox data-und-control>${cmb}</und-combobox></und-form-field
        >
      </div>`,
    );
    await expectRoleAndName(root, 'combobox', 'Pin');
    const description = await accessibleDescription(inner(root.querySelector('und-combobox')!));
    expect(description).toContain('Six digits');
    expect(description).toContain('Bad pin');
    expect(await invalid(root)).toBe(true);
  });

  it('is found by und-form-field without data-und-control', async () => {
    const root = await mountIn(
      html`<div>
        <und-form-field label="Pin" description="Six digits"
          ><und-combobox>${cmb}</und-combobox></und-form-field
        >
      </div>`,
    );
    await expectRoleAndName(root, 'combobox', 'Pin');
    expect(await accessibleDescription(inner(root.querySelector('und-combobox')!))).toBe(
      'Six digits',
    );
  });

  it('follows edits to the referenced description', async () => {
    const root = await mountIn(
      html`<div>
        <p id="h">First</p>
        <und-combobox label="Town" aria-describedby="h">${cmb}</und-combobox>
      </div>`,
    );
    const el = root.querySelector('und-combobox')!;
    expect(await accessibleDescription(inner(el))).toBe('First');
    root.querySelector('#h')!.textContent = 'Second';
    await settle(root);
    expect(await accessibleDescription(inner(el))).toBe('Second');
  });

  it('shows the label property and exposes description and error properties', async () => {
    const root = await mountIn(
      html`<div>
        <und-combobox label="Town" description="Nearest town" error="Pick a town"
          >${cmb}</und-combobox
        >
      </div>`,
    );
    const el = root.querySelector('und-combobox')!;
    const label = el.querySelector<HTMLElement>('label')!;
    expect(label.textContent).toBe('Town');
    expect(label.getBoundingClientRect().width).toBeGreaterThan(0);
    await expectRoleAndName(root, 'combobox', 'Town');
    const description = await accessibleDescription(inner(el));
    expect(description).toContain('Nearest town');
    expect(description).toContain('Pick a town');
    expect(await invalid(root)).toBe(true);
    expect(el.checkValidity()).toBe(false);
    el.error = undefined;
    await settle(root);
    expect(await invalid(root)).toBe(false);
    expect(el.checkValidity()).toBe(true);
  });

  it('reports invalid after a failed validity report of a required empty field', async () => {
    const root = await mountIn(
      html`<form novalidate><und-combobox label="Town" required>${cmb}</und-combobox></form>`,
    );
    const el = root.querySelector('und-combobox')!;
    expect(await invalid(root)).toBe(false);
    el.reportValidity();
    await settle(root);
    expect(await invalid(root)).toBe(true);
  });
});

describe('und-select (custom) name, description and invalid', () => {
  it('exposes the author description and the invalid state after a failed check', async () => {
    const root = await mountIn(
      html`<form novalidate>
        <label for="c2">City</label>
        <p id="hint">Where we deliver</p>
        <und-select mode="custom" required
          ><select id="c2" required aria-describedby="hint">
            <option value="">Choose</option>
            <option value="a">Agra</option>
          </select></und-select
        >
      </form>`,
    );
    const el = root.querySelector('und-select')!;
    await expectRoleAndName(root, 'combobox', 'City');
    expect(await accessibleDescription(inner(el))).toBe('Where we deliver');
    expect(await invalid(root)).toBe(false);
    el.reportValidity();
    await settle(root);
    expect(await invalid(root)).toBe(true);
  });

  it('keeps name, description and error inside und-form-field', async () => {
    const root = await mountIn(
      html`<div>
        <und-form-field label="Town" description="Nearest town" error="Pick a town"
          ><und-select mode="custom">${sel}</und-select></und-form-field
        >
      </div>`,
    );
    await expectRoleAndName(root, 'combobox', 'Town');
    const description = await accessibleDescription(inner(root.querySelector('und-select')!));
    expect(description).toContain('Nearest town');
    expect(description).toContain('Pick a town');
    expect(await invalid(root)).toBe(true);
  });

  it('keeps its name with data-und-control inside und-form-field', async () => {
    const root = await mountIn(
      html`<div>
        <und-form-field label="Town" error="Pick a town"
          ><und-select mode="custom" data-und-control>${sel}</und-select></und-form-field
        >
      </div>`,
    );
    await expectRoleAndName(root, 'combobox', 'Town');
    expect(await invalid(root)).toBe(true);
  });

  it('is named by aria-labelledby on the host', async () => {
    const root = await mountIn(
      html`<div>
        <span id="lbx">State</span
        ><und-select mode="custom" aria-labelledby="lbx">${sel}</und-select>
      </div>`,
    );
    await expectRoleAndName(root, 'combobox', 'State');
  });

  for (const mode of ['custom', 'native']) {
    it(`shows the label property and takes description and error properties (${mode})`, async () => {
      const root = await mountIn(
        html`<div>
          <und-select mode=${mode} label="State" description="Where you live" error="Pick one"
            >${sel}</und-select
          >
        </div>`,
      );
      const el = root.querySelector('und-select')!;
      const label = el.querySelector<HTMLElement>('label')!;
      expect(label.textContent).toBe('State');
      expect(label.getBoundingClientRect().width).toBeGreaterThan(0);
      await expectRoleAndName(root, 'combobox', 'State');
      const target = mode === 'custom' ? inner(el) : el.querySelector('select')!;
      const description = await accessibleDescription(target);
      expect(description).toContain('Where you live');
      expect(description).toContain('Pick one');
      expect(await invalid(root)).toBe(true);
    });
  }

  it('caps the listbox at the viewport height', async () => {
    const root = await mountIn(
      html`<div>
        <und-select mode="custom" style="--und-listbox-max-height: 5000px">${sel}</und-select>
      </div>`,
    );
    const listbox = root.querySelector('und-select')!.shadowRoot!.querySelector('#listbox')!;
    const max = parseFloat(getComputedStyle(listbox).maxBlockSize);
    expect(max).toBeLessThanOrEqual(window.innerHeight);
  });
});

function nativeSelect(): HTMLSelectElement {
  const select = document.createElement('select');
  for (const [value, text] of [
    ['a', 'Agra'],
    ['b', 'Bhopal'],
  ] as const) {
    select.append(new Option(text, value));
  }
  return select;
}

describe('und-select value set before its <select> exists', () => {
  for (const mode of ['custom', 'native'] as const) {
    it(`keeps the early value (${mode})`, async () => {
      const el = document.createElement('und-select');
      el.mode = mode;
      el.value = 'b';
      const host = await fixture<HTMLElement>(html`<div></div>`);
      host.append(el);
      el.append(nativeSelect());
      await el.updateComplete;
      await wait(30);
      expect(el.value).toBe('b');
      expect(el.selectedIndex).toBe(1);
    });
  }

  it('applies the early value once the matching option arrives', async () => {
    const host = await fixture<HTMLElement>(
      html`<div><und-select mode="custom"></und-select></div>`,
    );
    const el = host.querySelector('und-select')!;
    el.value = 'b';
    const select = document.createElement('select');
    el.append(select);
    await wait(20);
    select.append(...nativeSelect().options);
    await wait(30);
    expect(el.value).toBe('b');
  });
});
