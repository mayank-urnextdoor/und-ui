import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import '../src/button.js';
import '../src/menu.js';
import type { UndMenu, UndMenuItem } from '../src/index.js';

beforeEach(instantMotion);

afterEach(cleanupFixtures);

const surface = (menu: UndMenu): HTMLElement => menu.shadowRoot!.querySelector('[part="menu"]')!;
const isOpen = (menu: UndMenu): boolean => surface(menu).matches(':popover-open');
const focused = (): string => (document.activeElement as UndMenuItem | null)?.labelText ?? '';

const fileMenu = () =>
  fixture<UndMenu>(
    html`<und-menu>
      <button slot="trigger" type="button">File</button>
      <und-menu-item value="new">New</und-menu-item>
      <und-menu-item value="open">Open…</und-menu-item>
      <und-menu-item disabled>Save</und-menu-item>
      <und-menu-separator></und-menu-separator>
      <und-menu-item type="checkbox" checked>Autosave</und-menu-item>
      <und-menu-group label="Sort">
        <und-menu-item type="radio" value="name" checked>By name</und-menu-item>
        <und-menu-item type="radio" value="date">By date</und-menu-item>
      </und-menu-group>
      <und-menu-item>
        Share
        <und-menu slot="submenu">
          <und-menu-item value="email">Email</und-menu-item>
          <und-menu-item value="link">Copy link</und-menu-item>
        </und-menu>
      </und-menu-item>
      <und-menu-item value="quit">Quit</und-menu-item>
    </und-menu>`,
  );

const trigger = (menu: UndMenu): HTMLButtonElement => menu.querySelector('[slot="trigger"]')!;

describe('und-menu', () => {
  it('exposes a menu button and a labelled menu with item roles and states', async () => {
    const menu = await fileMenu();
    const button = trigger(menu);
    expect(button.getAttribute('aria-haspopup')).toBe('menu');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(isOpen(menu)).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(focused()).toBe('New');
    await expect.poll(() => surface(menu).getAnimations().length, { timeout: 4000 }).toBe(0);

    const snapshot = await ariaSnapshot(menu);
    expect(snapshot).toMatch(/- menu "File"/);
    expect(snapshot).toContain('- menuitem "New"');
    expect(snapshot).toMatch(/- menuitem "Save" \[disabled\]/);
    expect(snapshot).toMatch(/- menuitemcheckbox "Autosave" \[checked\]/);
    expect(snapshot).toMatch(/- group "Sort"/);
    expect(snapshot).toMatch(/- menuitemradio "By name" \[checked\]/);
    expect(snapshot).toContain('- separator');
    expect(snapshot).toMatch(/- menuitem "Share"/);
    expectNoBrokenIdRefs(menu);
    await expectNoAxeViolations(menu);
  });

  it('opens with ArrowDown (first) and ArrowUp (last); arrows, Home and End skip disabled items', async () => {
    const menu = await fileMenu();
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(focused()).toBe('Quit');
    await userEvent.keyboard('{Escape}');
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement).toBe(trigger(menu));

    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('New');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    expect(focused()).toBe('Autosave');
    await userEvent.keyboard('{End}');
    expect(focused()).toBe('Quit');
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('New');
    await userEvent.keyboard('{ArrowUp}');
    expect(focused()).toBe('Quit');
    await userEvent.keyboard('{Home}');
    expect(focused()).toBe('New');
  });

  it('jumps by typeahead', async () => {
    const menu = await fileMenu();
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('q');
    expect(focused()).toBe('Quit');
    await new Promise((resolve) => setTimeout(resolve, 600));
    // A multi-character search, typed faster than the 500 ms buffer reset
    // (dispatched synchronously so a busy machine cannot split it). The space
    // continues the search instead of choosing the item.
    for (const key of ['b', 'y', ' ', 'd']) {
      document.activeElement!.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, composed: true, cancelable: true }),
      );
    }
    expect(focused()).toBe('By date');
    expect(menu.querySelector<UndMenuItem>('[value="name"]')!.checked).toBe(true);
  });

  it('chooses an item with Enter, fires und-select and returns focus to the trigger', async () => {
    const menu = await fileMenu();
    const chosen: unknown[] = [];
    menu.addEventListener('und-select', (event) => chosen.push((event as CustomEvent).detail));
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
    expect(chosen).toEqual([{ value: 'open', checked: false }]);
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement).toBe(trigger(menu));
  });

  it('toggles checkbox items and picks radio items while staying open', async () => {
    const menu = await fileMenu();
    const [autosave, byName, byDate] = [
      ...menu.querySelectorAll<UndMenuItem>(
        'und-menu-item[type="checkbox"], und-menu-item[type="radio"]',
      ),
    ] as UndMenuItem[];
    await userEvent.click(trigger(menu));
    await userEvent.click(autosave!);
    await autosave!.updateComplete;
    expect(autosave!.checked).toBe(false);
    expect(autosave!.getAttribute('aria-checked')).toBe('false');
    expect(isOpen(menu)).toBe(true);
    byDate!.focus();
    await userEvent.keyboard('{ }');
    expect(byDate!.checked).toBe(true);
    expect(byName!.checked).toBe(false);
    expect(isOpen(menu)).toBe(true);
  });

  it('opens a submenu with ArrowRight and closes it with ArrowLeft and Escape', async () => {
    const menu = await fileMenu();
    const share = [...menu.querySelectorAll<UndMenuItem>('und-menu-item')].find(
      (item) => item.labelText === 'Share',
    )!;
    const submenu = share.submenu as UndMenu;
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    expect(focused()).toBe('Share');
    expect(share.getAttribute('aria-haspopup')).toBe('menu');
    expect(share.getAttribute('aria-expanded')).toBe('false');
    await userEvent.keyboard('{ArrowRight}');
    expect(isOpen(submenu)).toBe(true);
    expect(share.getAttribute('aria-expanded')).toBe('true');
    expect(focused()).toBe('Email');
    // Arrows inside the submenu stay inside it.
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Copy link');
    await userEvent.keyboard('{ArrowLeft}');
    expect(isOpen(submenu)).toBe(false);
    expect(document.activeElement).toBe(share);
    expect(isOpen(menu)).toBe(true);

    await userEvent.keyboard('{Enter}');
    expect(focused()).toBe('Email');
    await userEvent.keyboard('{Escape}');
    expect(isOpen(submenu)).toBe(false);
    expect(document.activeElement).toBe(share);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement).toBe(trigger(menu));
  });

  it('chooses a submenu item and closes the whole menu', async () => {
    const menu = await fileMenu();
    const chosen: string[] = [];
    menu.addEventListener('und-select', (event) =>
      chosen.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowUp}{ArrowUp}{ArrowRight}{ArrowDown}{Enter}');
    expect(chosen).toEqual(['link']);
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement).toBe(trigger(menu));
  });

  it('mirrors submenu arrows in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-menu>
          <button slot="trigger" type="button">ملف</button>
          <und-menu-item>
            مشاركة
            <und-menu slot="submenu"><und-menu-item>بريد</und-menu-item></und-menu>
          </und-menu-item>
        </und-menu>
      </div>`,
    );
    const menu = wrapper.querySelector<UndMenu>('und-menu')!;
    const submenu = menu.querySelector<UndMenu>('und-menu')!;
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowDown}{ArrowRight}');
    expect(isOpen(submenu)).toBe(false);
    await userEvent.keyboard('{ArrowLeft}');
    expect(isOpen(submenu)).toBe(true);
    expect(focused()).toBe('بريد');
    await userEvent.keyboard('{ArrowRight}');
    expect(isOpen(submenu)).toBe(false);
  });

  it('closes on outside click and when Tab moves focus away', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-menu>
          <button slot="trigger" type="button">Edit</button>
          <und-menu-item>Undo</und-menu-item>
          <und-menu-item>Redo</und-menu-item>
        </und-menu>
        <button type="button" id="next">Next</button>
      </div>`,
    );
    const menu = wrapper.querySelector<UndMenu>('und-menu')!;
    await userEvent.click(trigger(menu));
    expect(isOpen(menu)).toBe(true);
    // Clicking the trigger again closes it (no light-dismiss race).
    await userEvent.click(trigger(menu));
    expect(isOpen(menu)).toBe(false);

    await userEvent.click(trigger(menu));
    await userEvent.click(document.body, { position: { x: 300, y: 300 }, force: true });
    expect(isOpen(menu)).toBe(false);

    trigger(menu).focus();
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{Tab}');
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement?.id).toBe('next');
  });

  it('works with an und-button trigger', async () => {
    const menu = await fixture<UndMenu>(
      html`<und-menu label="Account">
        <und-button slot="trigger">Account</und-button>
        <und-menu-item>Profile</und-menu-item>
      </und-menu>`,
    );
    const control = menu.querySelector('und-button')!.shadowRoot!.querySelector('button')!;
    expect(control.getAttribute('aria-haspopup')).toBe('menu');
    menu.querySelector('und-button')!.focus();
    await userEvent.keyboard('{Enter}');
    expect(isOpen(menu)).toBe(true);
    expect(control.getAttribute('aria-expanded')).toBe('true');
    expect(focused()).toBe('Profile');
    await expect.poll(() => surface(menu).getAnimations().length, { timeout: 4000 }).toBe(0);
    await expectNoAxeViolations(menu);
  });

  it('keeps the menu open when und-select is prevented', async () => {
    const menu = await fileMenu();
    menu.addEventListener('und-select', (event) => event.preventDefault());
    await userEvent.click(trigger(menu));
    await userEvent.click(menu.querySelector('und-menu-item')!);
    expect(isOpen(menu)).toBe(true);
  });
  it('keeps a submenu open while the pointer travels toward it (safe triangle), then switches', async () => {
    const menu = await fileMenu();
    await userEvent.click(trigger(menu));
    const share = [...menu.querySelectorAll<UndMenuItem>(':scope > und-menu-item')].find(
      (item) => item.labelText === 'Share',
    )!;
    const quit = menu.querySelector<UndMenuItem>('[value="quit"]')!;
    const submenu = share.submenu as UndMenu;
    const move = (target: Element, x: number, y: number) =>
      target.dispatchEvent(
        new PointerEvent('pointermove', {
          bubbles: true,
          composed: true,
          clientX: x,
          clientY: y,
          pointerType: 'mouse',
        }),
      );
    const rect = share.getBoundingClientRect();
    const from = { x: rect.left + 20, y: rect.top + rect.height / 2 };
    move(share, from.x - 5, from.y);
    move(share, from.x, from.y);
    await expect.poll(() => isOpen(submenu)).toBe(true);
    const box = surface(submenu).getBoundingClientRect();
    const edge = box.left >= from.x ? box.left : box.right;
    // The centre of the triangle between the pointer and the submenu's near edge.
    const inside = { x: (from.x + 2 * edge) / 3, y: (from.y + box.top + box.bottom) / 3 };
    move(quit, inside.x, inside.y);
    expect(isOpen(submenu)).toBe(true);
    // Once the pointer settles there, hover wins and the submenu closes.
    await expect.poll(() => isOpen(submenu), { timeout: 3000 }).toBe(false);
    expect(focused()).toBe('Quit');
    // Moving away from the submenu (not toward it) switches at once.
    move(share, from.x, from.y);
    await expect.poll(() => isOpen(submenu)).toBe(true);
    move(quit, from.x - 10, from.y + 80);
    await expect.poll(() => isOpen(submenu), { timeout: 1000 }).toBe(false);
  });

  it('sizes a root menu to at least its trigger, with 2px between rows; items take a description and a destructive variant', async () => {
    const menu = await fixture<UndMenu>(
      html`<und-menu>
        <button slot="trigger" type="button" style="inline-size:240px">Actions</button>
        <und-menu-item description="Modify this item">Edit</und-menu-item>
        <und-menu-item variant="destructive">Delete</und-menu-item>
      </und-menu>`,
    );
    menu.open = true;
    await menu.updateComplete;
    expect(isOpen(menu)).toBe(true);
    expect(Math.round(surface(menu).getBoundingClientRect().width)).toBeGreaterThanOrEqual(240);
    const [edit, remove] = menu.querySelectorAll<UndMenuItem>('und-menu-item');
    expect(edit!.getAttribute('aria-description')).toBe('Modify this item');
    const description = edit!.shadowRoot!.querySelector<HTMLElement>('[part="description"]')!;
    expect(description.textContent).toBe('Modify this item');
    expect(remove!.getBoundingClientRect().top - edit!.getBoundingClientRect().bottom).toBeCloseTo(
      2,
      0,
    );
    expect(getComputedStyle(remove!).color).not.toBe(getComputedStyle(edit!).color);
  });
});
