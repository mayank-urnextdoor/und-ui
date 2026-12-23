import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/power-search.js';
import {
  formatPowerSearchQuery,
  parsePowerSearchQuery,
  setPowerSearchStrings,
  type PowerSearchField,
  type PowerSearchFilter,
  type UndPowerSearch,
} from '../src/power-search.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';
import { registerIcons } from '../src/icon.js';

afterEach(async () => {
  cleanupFixtures();
  destroyLiveRegions();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null, colorScheme: null });
});

const fields: PowerSearchField[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'enum',
    values: [
      { value: 'open', label: 'Open' },
      { value: 'closed', label: 'Closed' },
      { value: 'in-review', label: 'In review' },
    ],
  },
  { key: 'priority', label: 'Priority', type: 'number', aliases: ['p'] },
  { key: 'owner', label: 'Owner', group: 'People' },
  { key: 'due', label: 'Due', type: 'date' },
];

async function mount(
  filters: PowerSearchFilter[] = [],
): Promise<{ form: HTMLFormElement; el: UndPowerSearch }> {
  const form = await fixture<HTMLFormElement>(
    html`<form @submit=${(e: Event) => e.preventDefault()}>
      <und-power-search
        name="q"
        label="Search issues"
        .fields=${fields}
        .filters=${filters}
      ></und-power-search>
      <button type="button" id="after">After</button>
    </form>`,
  );
  const el = form.querySelector<UndPowerSearch>('und-power-search')!;
  await el.updateComplete;
  return { form, el };
}

const input = (el: UndPowerSearch): HTMLInputElement => el.shadowRoot!.querySelector('#input')!;
const tokenTexts = (el: UndPowerSearch): string[] =>
  [...el.shadowRoot!.querySelectorAll('.token-edit')].map((t) =>
    t.textContent!.replace(/\s+/g, ' ').trim(),
  );
const optionTexts = (el: UndPowerSearch): string[] =>
  [...el.shadowRoot!.querySelectorAll('[role="option"]')].map((o) => o.textContent!.trim());
const live = (): string =>
  document.querySelector('[data-und-live-region="polite"]')?.textContent ?? '';

async function keys(el: UndPowerSearch, text: string): Promise<void> {
  await userEvent.keyboard(text);
  await el.updateComplete;
}

describe('power search query syntax', () => {
  it('parses fields, operators, quoted values and free text', () => {
    const terms = parsePowerSearchQuery(
      'status:open p>=2 owner~"Asha Rao" due<2026-12-31 "road repair" ward',
      fields,
    );
    expect(terms.map((t) => t.filter)).toEqual([
      { field: 'status', operator: 'is', value: 'open' },
      { field: 'priority', operator: 'gte', value: '2' },
      { field: 'owner', operator: 'contains', value: 'Asha Rao' },
      { field: 'due', operator: 'lt', value: '2026-12-31' },
      { field: '', operator: 'contains', value: 'road repair' },
      { field: '', operator: 'contains', value: 'ward' },
    ]);
  });

  it('rejects invalid values and, in strict mode, free text', () => {
    expect(parsePowerSearchQuery('priority>high', fields)[0]!.error).toBe('invalid');
    expect(parsePowerSearchQuery('status:unknown', fields)[0]!.error).toBe('invalid');
    expect(parsePowerSearchQuery('due:2026-02-30', fields)[0]!.error).toBe('invalid');
    expect(parsePowerSearchQuery('hello', fields, { contentField: null })[0]!.error).toBe(
      'unknown',
    );
  });

  it('formats filters back to query text (round trip)', () => {
    const text = 'status:in-review priority!:3 owner~"Ravi \\"RM\\" Menon" "two words"';
    const filters = parsePowerSearchQuery(text, fields).map((t) => t.filter!);
    expect(filters[2]!.value).toBe('Ravi "RM" Menon');
    expect(formatPowerSearchQuery(filters, fields)).toBe(text);
  });
});

describe('und-power-search', () => {
  it('shows a registered icon by field type before each field suggestion', async () => {
    registerIcons({ menu: 'M4 6h16M4 12h16M4 18h16', calendar: 'M3 4h18v18H3z' });
    const { el } = await mount();
    input(el).focus();
    await keys(el, '{ArrowDown}');
    const rows = [...el.shadowRoot!.querySelectorAll('[role="option"]')];
    const status = rows.find((r) => r.textContent!.includes('Status'))!;
    const due = rows.find((r) => r.textContent!.includes('Due'))!;
    const priority = rows.find((r) => r.textContent!.includes('Priority'))!;
    expect(status.querySelector('svg.icon')).not.toBeNull();
    expect(due.querySelector('svg.icon')).not.toBeNull();
    // `search` (text and number fields) is not registered here: no icon.
    expect(priority.querySelector('svg.icon')).toBeNull();
    expect(getComputedStyle(status.querySelector('svg.icon')!).display).not.toBe('none');
  });

  it('builds a filter field, then operator, then value', async () => {
    const { el } = await mount();
    const changes: string[] = [];
    el.addEventListener('und-change', (e) =>
      changes.push((e as CustomEvent<{ action: string }>).detail.action),
    );
    input(el).focus();
    await keys(el, 'stat');
    expect(optionTexts(el)).toContain('Status');
    expect(optionTexts(el)[0]).toBe('Search for “stat”');
    await keys(el, '{ArrowDown}{ArrowDown}{Enter}');
    expect(el.shadowRoot!.querySelector('.pending')!.textContent!.trim()).toBe('Status');
    expect(optionTexts(el)).toEqual(['is', 'is not']);
    await keys(el, '{ArrowDown}{Enter}');
    expect(el.shadowRoot!.querySelector('.pending')!.textContent!.trim()).toBe('Status is');
    expect(optionTexts(el)).toEqual(['Open', 'Closed', 'In review']);
    await keys(el, 'clo{ArrowDown}{Enter}');
    expect(el.filters).toEqual([{ field: 'status', operator: 'is', value: 'closed' }]);
    expect(tokenTexts(el)).toEqual(['Status is Closed']);
    expect(changes).toEqual(['add']);
    await vi.waitFor(() => expect(live()).toBe('Added filter: Status is Closed'));
  });

  it('parses typed query text on Enter and free text as a search term', async () => {
    const { el, form } = await mount();
    input(el).focus();
    await keys(el, 'priority>2 status:open pothole{Enter}');
    expect(tokenTexts(el)).toEqual(['Priority greater than 2', 'Status is Open', 'pothole']);
    expect(el.value).toBe('priority>2 status:open pothole');
    expect(new FormData(form).get('q')).toBe('priority>2 status:open pothole');
  });

  it('keeps invalid text in the input and marks it invalid', async () => {
    const { el } = await mount();
    input(el).focus();
    await keys(el, 'priority>lots{Enter}');
    expect(el.filters).toEqual([]);
    expect(input(el).value).toBe('priority>lots');
    expect(input(el).getAttribute('aria-invalid')).toBe('true');
  });

  it('validates numbers in the value step', async () => {
    const { el } = await mount();
    input(el).focus();
    await keys(el, 'Priority');
    // First option is the free-text search, then the field.
    await keys(el, '{ArrowDown}{ArrowDown}{Enter}');
    await keys(el, '{ArrowDown}{ArrowDown}{ArrowDown}{Enter}');
    expect(el.shadowRoot!.querySelector('.pending')!.textContent).toContain('greater than');
    await keys(el, 'abc{Enter}');
    expect(el.filters).toEqual([]);
    await keys(el, '{Control>}a{/Control}5{Enter}');
    expect(el.filters).toEqual([{ field: 'priority', operator: 'gt', value: '5' }]);
  });

  it('Backspace steps back through value, operator and field, then removes a token', async () => {
    const { el } = await mount([
      { field: 'status', operator: 'is', value: 'open' },
      { field: 'owner', operator: 'is', value: 'Asha Rao', readOnly: true },
      { field: '', operator: 'contains', value: 'drain' },
    ]);
    input(el).focus();
    await keys(el, 'status:');
    await keys(el, '{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}{Backspace}');
    expect(input(el).value).toBe('');
    await keys(el, '{Backspace}');
    expect(el.filters.map((f) => f.value)).toEqual(['open', 'Asha Rao']);
    // The read-only filter is skipped.
    await keys(el, '{Backspace}');
    expect(el.filters.map((f) => f.value)).toEqual(['Asha Rao']);
    await keys(el, '{Backspace}');
    expect(el.filters).toHaveLength(1);
  });

  it('edits a token in place and Escape cancels the edit', async () => {
    const { el } = await mount([
      { field: 'status', operator: 'is', value: 'open' },
      { field: 'priority', operator: 'gte', value: '3' },
    ]);
    el.editMode = 'inline';
    await el.updateComplete;
    const edit = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.token-edit')[0]!;
    expect(edit.getAttribute('aria-label')).toBe('Edit filter: Status is Open');
    await userEvent.click(edit);
    await el.updateComplete;
    expect(el.shadowRoot!.activeElement).toBe(input(el));
    expect(input(el).value).toBe('Open');
    await keys(el, '{Escape}{Escape}');
    expect(input(el).value).toBe('');
    expect(el.filters).toHaveLength(2);

    await userEvent.click(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.token-edit')[1]!);
    await el.updateComplete;
    let detail: unknown;
    el.addEventListener('und-change', (e) => (detail = (e as CustomEvent).detail));
    await keys(el, '{Control>}a{/Control}7{Enter}');
    expect(el.filters[1]).toEqual({ field: 'priority', operator: 'gte', value: '7' });
    expect(detail).toMatchObject({ action: 'edit', index: 1 });
  });

  it('removes a token with its named button and clears all editable filters', async () => {
    const { el } = await mount([
      { field: 'status', operator: 'is', value: 'open' },
      { field: 'owner', operator: 'contains', value: 'Ravi', readOnly: true },
      { field: 'priority', operator: 'lt', value: '2' },
    ]);
    const remove = el.shadowRoot!.querySelector<HTMLButtonElement>('.token-remove')!;
    expect(remove.getAttribute('aria-label')).toBe('Remove filter: Status is Open');
    await userEvent.click(remove);
    await el.updateComplete;
    expect(el.filters.map((f) => f.field)).toEqual(['owner', 'priority']);
    const clear = el.shadowRoot!.querySelector<HTMLButtonElement>('.clear')!;
    expect(clear.getAttribute('aria-label')).toBe('Clear all filters');
    await userEvent.click(clear);
    await el.updateComplete;
    expect(el.filters.map((f) => f.field)).toEqual(['owner']);
    await vi.waitFor(() => expect(live()).toBe('Cleared all filters'));
  });

  it('suggests enum values across fields', async () => {
    const { el } = await mount();
    input(el).focus();
    await keys(el, 'review');
    expect(optionTexts(el)).toContain('Status is In review');
  });

  it('strict mode rejects free text', async () => {
    const { el } = await mount();
    el.strict = true;
    input(el).focus();
    await keys(el, 'hello{Enter}');
    expect(el.filters).toEqual([]);
    expect(optionTexts(el)).not.toContain('Search for “hello”');
  });

  it('is a combobox with an accessible listbox, and resets with its form', async () => {
    const { el, form } = await mount([{ field: 'status', operator: 'is', value: 'open' }]);
    const box = input(el);
    expect(box.getAttribute('role')).toBe('combobox');
    expect(box.getAttribute('aria-label')).toBe('Search issues');
    box.focus();
    await keys(el, 'o{ArrowDown}');
    expect(box.getAttribute('aria-expanded')).toBe('true');
    expect(box.getAttribute('aria-activedescendant')).toBe('option-0');
    await expectNoBrokenIdRefs(el.shadowRoot!);
    await expectNoAxeViolations(form);
    await keys(el, '{Escape}{Escape}');
    await keys(el, 'x{Enter}');
    expect(el.filters).toHaveLength(2);
    form.reset();
    await el.updateComplete;
    expect(el.filters).toHaveLength(1);
  });

  it('read-only and disabled hide the edit and remove buttons', async () => {
    const { el } = await mount([{ field: 'status', operator: 'is', value: 'open' }]);
    el.readOnly = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('button')).toBeNull();
    el.readOnly = false;
    el.disabled = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('button')).toBeNull();
    expect(input(el).disabled).toBe(true);
  });

  it('takes overridden strings (Hindi)', async () => {
    setPowerSearchStrings({ clear: 'सभी फ़िल्टर हटाएँ', is: 'है' });
    try {
      const { el } = await mount([{ field: 'status', operator: 'is', value: 'open' }]);
      expect(tokenTexts(el)).toEqual(['Status है Open']);
      expect(el.shadowRoot!.querySelector('.clear')!.getAttribute('aria-label')).toBe(
        'सभी फ़िल्टर हटाएँ',
      );
    } finally {
      setPowerSearchStrings({ clear: 'Clear all filters', is: 'is' });
    }
  });

  it('works in RTL, forced colours and at 320 px', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    const wrap = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px">
        <und-power-search
          label="खोज"
          .fields=${fields}
          .filters=${[
            { field: 'status', operator: 'is', value: 'in-review' },
            { field: '', operator: 'contains', value: 'सड़क मरम्मत' },
          ]}
        ></und-power-search>
      </div>`,
    );
    const el = wrap.querySelector<UndPowerSearch>('und-power-search')!;
    await el.updateComplete;
    expect(el.scrollWidth).toBeLessThanOrEqual(320);
    expect(getComputedStyle(el.shadowRoot!.querySelector('.field')!).direction).toBe('rtl');
    await expectNoAxeViolations(wrap);
  });
});
