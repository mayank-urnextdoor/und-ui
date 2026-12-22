import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/transfer-list.js';
import type { UndTransferList } from '../src/transfer-list.js';

afterEach(() => cleanupFixtures());

async function mount(): Promise<{ form: HTMLFormElement; el: UndTransferList }> {
  const form = await fixture<HTMLFormElement>(
    html`<form @submit=${(e: Event) => e.preventDefault()}>
      <und-transfer-list label="Fields" name="field" select-all clearable reorderable search>
        <option value="name" selected>Name</option>
        <option value="status" selected>Status</option>
        <option value="owner">Owner</option>
        <option value="team" disabled>Team</option>
      </und-transfer-list>
    </form>`,
  );
  const el = form.querySelector<UndTransferList>('und-transfer-list')!;
  await el.updateComplete;
  return { form, el };
}

const root = (el: UndTransferList): ShadowRoot => el.shadowRoot!;
const rows = (el: UndTransferList, side: 'selected' | 'available'): string[] =>
  [...root(el).querySelectorAll(`[data-side="${side}"] .row`)].map((row) =>
    row.querySelector('.row-label')!.textContent!.trim(),
  );
const button = (el: UndTransferList, side: string, value: string): HTMLButtonElement =>
  root(el).querySelector(`[data-side="${side}"] [data-value="${value}"] .row-button`)!;

describe('und-transfer-list', () => {
  it('reads selected options in order and submits one entry each', async () => {
    const { form, el } = await mount();
    expect(el.value).toEqual(['name', 'status']);
    expect(rows(el, 'selected')).toEqual(['Name', 'Status']);
    expect(rows(el, 'available')).toEqual(['Owner', 'Team']);
    expect(new FormData(form).getAll('field')).toEqual(['name', 'status']);
  });

  it('moves rows with their buttons and fires change events', async () => {
    const { el } = await mount();
    const change = vi.fn();
    el.addEventListener('und-change', change);
    button(el, 'available', 'owner').click();
    await el.updateComplete;
    expect(el.value).toEqual(['name', 'status', 'owner']);
    expect(change.mock.lastCall?.[0].detail.action).toBe('add');
    button(el, 'selected', 'name').click();
    await el.updateComplete;
    expect(el.value).toEqual(['status', 'owner']);
  });

  it('keeps a transfer-disabled option on its side', async () => {
    const { el } = await mount();
    const team = button(el, 'available', 'team');
    expect(team.getAttribute('aria-disabled')).toBe('true');
    team.click();
    await el.updateComplete;
    expect(el.value).not.toContain('team');
  });

  it('adds all and clears only the options that can move', async () => {
    const { el } = await mount();
    root(el).querySelector<HTMLButtonElement>('[data-side="available"] .action')!.click();
    await el.updateComplete;
    expect(el.value).toEqual(['name', 'status', 'owner']);
    root(el).querySelector<HTMLButtonElement>('[data-side="selected"] .action')!.click();
    await el.updateComplete;
    expect(el.value).toEqual([]);
  });

  it('reorders a selected row with the arrow keys on its handle', async () => {
    const { el } = await mount();
    const handle = root(el).querySelector<HTMLButtonElement>('[data-value="status"] .handle')!;
    expect(handle.getAttribute('aria-label')).toBe('Reorder Status');
    handle.focus();
    await userEvent.keyboard('{ArrowUp}');
    await el.updateComplete;
    expect(el.value).toEqual(['status', 'name']);
    expect(root(el).activeElement?.closest('[data-value]')?.getAttribute('data-value')).toBe(
      'status',
    );
  });

  it('reorders a selected row by dragging its handle', async () => {
    const { el } = await mount();
    const handle = root(el).querySelector<HTMLElement>('[data-value="name"] .handle')!;
    const statusRow = root(el).querySelector<HTMLElement>(
      '[data-side="selected"] [data-value="status"]',
    )!;
    const start = handle.getBoundingClientRect();
    const target = statusRow.getBoundingClientRect();
    const pointer = (type: string, y: number): void => {
      handle.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          composed: true,
          pointerId: 7,
          button: 0,
          clientX: start.x,
          clientY: y,
        }),
      );
    };
    pointer('pointerdown', start.y + 2);
    pointer('pointermove', target.bottom - 2);
    expect(statusRow.getAttribute('data-drop')).toBe('after');
    pointer('pointerup', target.bottom - 2);
    await el.updateComplete;
    expect(el.value).toEqual(['status', 'name']);
    expect(root(el).querySelector('.drag-ghost')).toBeNull();
  });

  it('filters both lists with the search field', async () => {
    const { el } = await mount();
    const search = root(el).querySelector<HTMLInputElement>('.search')!;
    search.focus();
    await userEvent.keyboard('st');
    await el.updateComplete;
    expect(rows(el, 'selected')).toEqual(['Status']);
    expect(rows(el, 'available')).toEqual([]);
    expect(root(el).querySelector('[data-side="available"] .empty')!.textContent!.trim()).toBe(
      'No results',
    );
  });

  it('is accessible', async () => {
    const { el } = await mount();
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });
});
