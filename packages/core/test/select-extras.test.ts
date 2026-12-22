import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/select.js';
import '../src/multi-select.js';
import '../src/tokenizer.js';
import '../src/token.js';
import '../src/command-palette.js';
import '../src/complex-select.js';
import '../src/typeahead.js';
import type { UndSelect } from '../src/select.js';
import type { UndMultiSelect } from '../src/multi-select.js';
import type { UndTokenizer } from '../src/tokenizer.js';
import type { UndToken } from '../src/token.js';
import type { UndCommandPalette } from '../src/command-palette.js';
import type { UndComplexSelect } from '../src/complex-select.js';
import type { UndTypeahead } from '../src/typeahead.js';

afterEach(() => cleanupFixtures());

const frame = (): Promise<void> => new Promise((resolve) => requestAnimationFrame(() => resolve()));

describe('und-select extras', () => {
  it('settles with an error (no endless re-sync) and shows the status icon', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select label="Role" mode="custom" error="Pick one"
        ><select>
          <option value="">Choose</option>
          <option value="a">A</option>
        </select></und-select
      >`,
    );
    await el.updateComplete;
    await frame();
    const icon = el.shadowRoot!.querySelector('.status-icon')!;
    expect(icon.getAttribute('data-status')).toBe('error');
    expect(el.querySelector('.und-field__error')!.textContent).toContain('Pick one');
  });

  it('clears to the empty option with the clear button', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select label="Dept" mode="custom" clearable
        ><select>
          <option value="">None</option>
          <option value="eng" selected>Engineering</option>
        </select></und-select
      >`,
    );
    await el.updateComplete;
    const clear = el.shadowRoot!.querySelector<HTMLButtonElement>('.clear')!;
    expect(clear.getAttribute('aria-label')).toBe('Clear');
    clear.click();
    await el.updateComplete;
    expect(el.value).toBe('');
    expect(el.shadowRoot!.querySelector('.clear')).toBeNull();
  });

  it('shows a warning status message attached and hides the label visually', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select
        label="Role"
        label-hidden
        mode="custom"
        status="warning"
        status-message="Limited"
        ><select>
          <option>Viewer</option>
        </select></und-select
      >`,
    );
    await el.updateComplete;
    const error = el.querySelector<HTMLElement>('.und-field__error')!;
    expect(error.dataset['status']).toBe('warning');
    expect(error.classList.contains('und-field__error--attached')).toBe(true);
    expect(el.shadowRoot!.querySelector('#trigger')!.getAttribute('aria-label')).toBe('Role');
  });
});

describe('und-multi-select extras', () => {
  async function mount(): Promise<UndMultiSelect> {
    const el = await fixture<UndMultiSelect>(
      html`<und-multi-select label="Countries" select-all search>
        <option value="in">India</option>
        <option value="jp">Japan</option>
        <option value="br">Brazil</option>
      </und-multi-select>`,
    );
    await el.updateComplete;
    return el;
  }

  it('selects all from the Select all option and marks it mixed', async () => {
    const el = await mount();
    el.open = true;
    await el.updateComplete;
    const all = el.shadowRoot!.querySelector<HTMLElement>('#option-all')!;
    expect(all.getAttribute('role')).toBe('option');
    all.click();
    await el.updateComplete;
    expect(el.value).toEqual(['in', 'jp', 'br']);
    expect(all.getAttribute('aria-selected')).toBe('true');
    el.shadowRoot!.querySelector<HTMLElement>('[data-index="1"]')!.click();
    await el.updateComplete;
    expect(all.hasAttribute('data-mixed')).toBe(true);
  });

  it('filters the options from the search field, which takes focus', async () => {
    const el = await mount();
    el.open = true;
    await el.updateComplete;
    const search = el.shadowRoot!.querySelector<HTMLInputElement>('#search')!;
    expect(el.shadowRoot!.activeElement).toBe(search);
    await userEvent.keyboard('ja');
    await el.updateComplete;
    const visible = [...el.shadowRoot!.querySelectorAll('[role="option"]')].map((o) =>
      o.textContent!.trim(),
    );
    expect(visible).toEqual(['Japan']);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await el.updateComplete;
    expect(el.value).toEqual(['jp']);
  });

  it('shows the count with trigger-display="count"', async () => {
    const el = await fixture<UndMultiSelect>(
      html`<und-multi-select label="Cols" trigger-display="count">
        <option selected>A</option>
      </und-multi-select>`,
    );
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[part="value"]')!.textContent!.trim()).toBe('1 selected');
  });

  it('is accessible while open', async () => {
    const el = await mount();
    el.open = true;
    await el.updateComplete;
    await expectNoAxeViolations(el);
  });
});

describe('und-tokenizer extras', () => {
  it('clears every token with the clear button', async () => {
    const el = await fixture<UndTokenizer>(
      html`<und-tokenizer label="Tags" clearable>
        <option value="a" selected>A</option>
        <option value="b" selected>B</option>
      </und-tokenizer>`,
    );
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('.clear')!.click();
    await el.updateComplete;
    expect(el.value).toEqual([]);
  });

  it('collapses overflowing tokens to one line with a count while unfocused', async () => {
    const el = await fixture<UndTokenizer>(
      html`<und-tokenizer label="People" overflow="inline" style="width:240px">
        <option value="1" selected>Alice Johnson</option>
        <option value="2" selected>Bob Smith</option>
        <option value="3" selected>Charlie Brown</option>
        <option value="4" selected>Diana Prince</option>
      </und-tokenizer>`,
    );
    await el.updateComplete;
    await frame();
    const more = el.shadowRoot!.querySelector<HTMLElement>('.more')!;
    expect(more.hidden).toBe(false);
    expect(more.textContent).toMatch(/^\+\d more$/);
  });
});

describe('und-token extras', () => {
  it('renders a button with clickable', async () => {
    const el = await fixture<UndToken>(html`<und-token clickable color="red">Bug</und-token>`);
    await el.updateComplete;
    const action = el.shadowRoot!.querySelector('button.action')!;
    expect(action.textContent!.trim()).toBe('');
    expect(action.querySelector('slot:not([name])')).not.toBeNull();
  });
});

describe('und-command-palette inline', () => {
  it('renders open in the flow and keeps open after a choice', async () => {
    const el = await fixture<UndCommandPalette>(
      html`<und-command-palette inline label="Theme" value="light">
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </und-command-palette>`,
    );
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('dialog')).toBeNull();
    expect(el.shadowRoot!.querySelector('[aria-current="true"]')!.textContent).toContain('Light');
    el.shadowRoot!.querySelector<HTMLElement>('[data-index="1"]')!.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(el.value).toBe('dark');
  });
});

describe('und-complex-select', () => {
  it('opens a dialog popup, focuses the content and closes on Escape', async () => {
    const el = await fixture<UndComplexSelect>(
      html`<und-complex-select label="Blend" trigger-label="Apple"
        ><button id="inner">Pick</button></und-complex-select
      >`,
    );
    await el.updateComplete;
    const trigger = el.shadowRoot!.querySelector<HTMLElement>('#trigger')!;
    expect(trigger.getAttribute('aria-haspopup')).toBe('dialog');
    trigger.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(document.activeElement?.id).toBe('inner');
    await userEvent.keyboard('{Escape}');
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(el.shadowRoot!.activeElement).toBe(trigger);
  });
});

describe('und-typeahead open-on-focus', () => {
  it('lists the options on click before typing, up to max-results', async () => {
    const el = await fixture<UndTypeahead>(
      html`<und-typeahead label="Country" filter="contains" open-on-focus max-results="2">
        <option>India</option>
        <option>Japan</option>
        <option>Brazil</option>
      </und-typeahead>`,
    );
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLInputElement>('#input')!.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(el.shadowRoot!.querySelectorAll('[role="option"]').length).toBe(2);
  });
});
