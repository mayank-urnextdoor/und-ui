import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import '../src/menu.js';
import '../src/more-menu.js';
import type { UndMenu, UndMenuItem, UndMoreMenu } from '../src/index.js';

beforeEach(instantMotion);

afterEach(cleanupFixtures);

const sheetOf = (
  menu: UndMenu,
): HTMLElement & { open: boolean; updateComplete: Promise<unknown> } =>
  menu.shadowRoot!.querySelector('und-bottom-sheet')!;
const dialogOf = (menu: UndMenu): HTMLDialogElement | null =>
  sheetOf(menu)?.shadowRoot?.querySelector('dialog') ?? null;
const focused = (): string => (document.activeElement as UndMenuItem | null)?.labelText ?? '';
const frame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));

/** Waits until the sheet has opened and the first item took focus. */
async function settled(menu: UndMenu): Promise<void> {
  for (let i = 0; i < 40; i++) {
    await frame();
    const sheet = sheetOf(menu);
    if (!menu.open || (sheet && dialogOf(menu)?.open && focused() !== '')) return;
  }
}

/** Waits until the sheet has closed and focus settled. */
async function closed(menu: UndMenu): Promise<void> {
  for (let i = 0; i < 40; i++) {
    await frame();
    if (!dialogOf(menu)?.open) {
      await frame();
      return;
    }
  }
}

const makeMore = () =>
  fixture<UndMoreMenu>(
    html`<und-more-menu label="Project actions" presentation="bottom-sheet">
      <und-menu-item value="rename" description="Update the project title."
        >Rename project</und-menu-item
      >
      <und-menu-item value="duplicate">Duplicate project</und-menu-item>
      <und-menu-item value="delete" variant="destructive">Delete project</und-menu-item>
    </und-more-menu>`,
  );

describe('menu bottom-sheet presentation', () => {
  it('opens a titled modal sheet with the menu inside and focuses the first item', async () => {
    const menu = await makeMore();
    const button = menu.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!;
    button.focus();
    await userEvent.keyboard('{Enter}');
    await settled(menu);
    expect(menu.open).toBe(true);
    const sheet = sheetOf(menu);
    expect(sheet).not.toBeNull();
    expect(dialogOf(menu)?.open).toBe(true);
    expect(sheet.getAttribute('label')).toBe('Project actions');
    expect(sheet.hasAttribute('label-hidden')).toBe(true);
    const title = menu.shadowRoot!.querySelector('[part="sheet-title"]')!;
    expect(title.textContent).toBe('Project actions');
    const list = menu.shadowRoot!.querySelector('[part="menu"]')!;
    expect(list.getAttribute('role')).toBe('menu');
    expect(list.hasAttribute('popover')).toBe(false);
    expect(focused()).toBe('Rename project');
    expect(button.getAttribute('aria-expanded')).toBe('true');
    await expectNoAxeViolations(menu);
  });

  it('keeps the arrow keys, typeahead and Enter of the menu', async () => {
    const menu = await makeMore();
    const chosen: string[] = [];
    menu.addEventListener('und-select', (e) => chosen.push((e as CustomEvent).detail.value));
    const button = menu.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!;
    button.focus();
    await userEvent.keyboard('{Enter}');
    await settled(menu);
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Duplicate project');
    await userEvent.keyboard('{End}');
    expect(focused()).toBe('Delete project');
    await userEvent.keyboard('r');
    expect(focused()).toBe('Rename project');
    await userEvent.keyboard('{Enter}');
    await closed(menu);
    expect(chosen).toEqual(['rename']);
    expect(menu.open).toBe(false);
    expect(menu.shadowRoot!.activeElement).toBe(button);
  });

  it('closes on Escape, fires one open-change and returns focus to the trigger', async () => {
    const menu = await makeMore();
    const changes: boolean[] = [];
    menu.addEventListener('und-open-change', (e) =>
      changes.push((e as CustomEvent<{ open: boolean }>).detail.open),
    );
    const button = menu.shadowRoot!.querySelector<HTMLButtonElement>('[part="trigger"]')!;
    button.focus();
    await userEvent.keyboard('{Enter}');
    await settled(menu);
    await userEvent.keyboard('{Escape}');
    await closed(menu);
    expect(menu.open).toBe(false);
    expect(dialogOf(menu)?.open).toBe(false);
    expect(changes).toEqual([true, false]);
    expect(menu.shadowRoot!.activeElement).toBe(button);
  });

  it('stays a popover by default and for adaptive on a fine pointer', async () => {
    const menu = await fixture<UndMenu>(
      html`<und-menu presentation="adaptive">
        <button slot="trigger">Actions</button>
        <und-menu-item>Edit</und-menu-item>
      </und-menu>`,
    );
    menu.show();
    await menu.updateComplete;
    expect(sheetOf(menu)).toBeNull();
    expect(menu.shadowRoot!.querySelector('[part="menu"]')!.matches(':popover-open')).toBe(true);
  });

  it('names the sheet after the trigger when the menu has no label', async () => {
    const menu = await fixture<UndMenu>(
      html`<und-menu presentation="bottom-sheet">
        <button slot="trigger">Project actions</button>
        <und-menu-item>Edit</und-menu-item>
      </und-menu>`,
    );
    menu.show();
    await settled(menu);
    expect(sheetOf(menu).getAttribute('label')).toBe('Project actions');
    expect(focused()).toBe('Edit');
  });
});
