import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/list-input.js';
import '../src/text-field.js';
import type { UndListInput } from '../src/list-input.js';

afterEach(() => cleanupFixtures());

const guests = (value = '[{"name":"Asha"},{"name":"Ravi"}]') =>
  fixture<UndListInput>(
    html`<und-list-input label="Guests" item-name="guest" max-items="3" reorderable value=${value}>
      <template>
        <und-text-field label="Name" name="name"></und-text-field>
      </template>
    </und-list-input>`,
  );

async function settle(list: UndListInput): Promise<void> {
  await list.updateComplete;
  await new Promise((resolve) => requestAnimationFrame(resolve));
  await list.updateComplete;
}

describe('und-list-input', () => {
  it('renders one row of template controls per record, named per record', async () => {
    const list = await guests();
    await settle(list);
    expect(list.items).toHaveLength(2);
    expect(list.value).toEqual([{ name: 'Asha' }, { name: 'Ravi' }]);
    await expectRoleAndName(list, 'group', 'Guests');
    await expectRoleAndName(list, 'textbox', 'Name, guest 2');
    await expectRoleAndName(list, 'button', 'Remove guest 1');
    await expectRoleAndName(list, 'button', 'Add guest');
    await expectNoAxeViolations(list);
  });

  it('adds and removes records and fires change', async () => {
    const list = await guests();
    await settle(list);
    let changes = 0;
    list.addEventListener('change', () => changes++);
    list.addItem({ name: 'Mei' });
    await settle(list);
    expect(list.value).toEqual([{ name: 'Asha' }, { name: 'Ravi' }, { name: 'Mei' }]);
    // At max-items the Add row hides.
    expect(list.querySelector<HTMLElement>('.und-list-input__add-row')!.hidden).toBe(true);
    list.removeItem(0);
    await settle(list);
    expect(list.value).toEqual([{ name: 'Ravi' }, { name: 'Mei' }]);
    expect(changes).toBe(2);
  });

  it('moves a record with Arrow Down on its reorder handle', async () => {
    const list = await guests();
    await settle(list);
    const handle = list.items[0]!.querySelector<HTMLButtonElement>('.und-list-input__handle')!;
    handle.focus();
    await userEvent.keyboard('{ArrowDown}');
    await settle(list);
    expect(list.value).toEqual([{ name: 'Ravi' }, { name: 'Asha' }]);
  });

  it('shows an empty state and record statuses', async () => {
    const list = await guests('[]');
    await settle(list);
    const empty = list.querySelector<HTMLElement>('.und-list-input__empty')!;
    expect(empty.hidden).toBe(false);
    expect(empty.textContent).toContain('No guest added yet');
    list.addItem();
    await settle(list);
    list.setItemStatus(0, { type: 'error', message: 'Enter a name.' });
    await settle(list);
    const status = list.items[0]!.querySelector<HTMLElement>(':scope > .und-field__error')!;
    expect(status.hidden).toBe(false);
    expect(status.textContent).toContain('Enter a name.');
    expect(list.items[0]!.getAttribute('aria-describedby')).toBe(status.id);
  });
});
