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
import '../src/more-menu.js';
import type { UndMenuItem, UndMoreMenu } from '../src/index.js';

beforeEach(instantMotion);

afterEach(cleanupFixtures);

const surface = (menu: UndMoreMenu): HTMLElement =>
  menu.shadowRoot!.querySelector('[part="menu"]')!;
const trigger = (menu: UndMoreMenu): HTMLButtonElement =>
  menu.shadowRoot!.querySelector('[part="trigger"]')!;
const isOpen = (menu: UndMoreMenu): boolean => surface(menu).matches(':popover-open');
const focused = (): string => (document.activeElement as UndMenuItem | null)?.labelText ?? '';

const make = () =>
  fixture<UndMoreMenu>(
    html`<und-more-menu trigger-label="More actions for Asha Rao">
      <und-menu-item value="rename">Rename</und-menu-item>
      <und-menu-item value="share">
        Share
        <und-menu slot="submenu"><und-menu-item value="link">Copy link</und-menu-item></und-menu>
      </und-menu-item>
      <und-menu-separator></und-menu-separator>
      <und-menu-item type="checkbox" value="pin" checked>Pinned</und-menu-item>
      <und-menu-item value="delete">Delete</und-menu-item>
    </und-more-menu>`,
  );

describe('und-more-menu', () => {
  it('has a named icon button that exposes the menu button pattern', async () => {
    const menu = await make();
    const button = trigger(menu);
    expect(button.getAttribute('aria-label')).toBe('More actions for Asha Rao');
    expect(button.getAttribute('aria-haspopup')).toBe('menu');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(isOpen(menu)).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(focused()).toBe('Rename');
    const snapshot = await ariaSnapshot(menu);
    expect(snapshot).toMatch(/- button "More actions for Asha Rao"/);
    expect(snapshot).toMatch(/- menu "More actions for Asha Rao"/);
    expect(snapshot).toMatch(/- menuitemcheckbox "Pinned" \[checked\]/);
    expectNoBrokenIdRefs(menu);
    await expectNoAxeViolations(menu);
  });

  it('defaults the name to "More actions" and opens from a click', async () => {
    const menu = await fixture<UndMoreMenu>(
      html`<und-more-menu><und-menu-item>One</und-menu-item></und-more-menu>`,
    );
    expect(trigger(menu).getAttribute('aria-label')).toBe('More actions');
    await userEvent.click(trigger(menu));
    expect(isOpen(menu)).toBe(true);
    await userEvent.click(trigger(menu));
    expect(isOpen(menu)).toBe(false);
  });

  it('chooses an item, fires und-select and returns focus to the button', async () => {
    const menu = await make();
    const chosen: string[] = [];
    menu.addEventListener('und-select', (event) =>
      chosen.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    // Share has a submenu; Enter opens it and focuses its first item.
    await userEvent.keyboard('{Enter}');
    expect(focused()).toBe('Copy link');
    await userEvent.keyboard('{Enter}');
    expect(chosen).toEqual(['link']);
    expect(isOpen(menu)).toBe(false);
    expect(menu.shadowRoot!.activeElement).toBe(trigger(menu));
  });

  it('closes with Escape and returns focus; checkbox items keep it open', async () => {
    const menu = await make();
    trigger(menu).focus();
    await userEvent.keyboard('{ArrowUp}');
    expect(focused()).toBe('Delete');
    await userEvent.keyboard('{ArrowUp}{Space}');
    const pinned = menu.querySelector<UndMenuItem>('[value="pin"]')!;
    expect(pinned.checked).toBe(false);
    expect(isOpen(menu)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(menu)).toBe(false);
    expect(menu.shadowRoot!.activeElement).toBe(trigger(menu));
  });

  it('opens inside the viewport in a right-to-left page', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-more-menu trigger-label="المزيد"><und-menu-item>خيار</und-menu-item></und-more-menu>
      </div>`,
    );
    const menu = wrapper.querySelector<UndMoreMenu>('und-more-menu')!;
    await userEvent.click(trigger(menu));
    expect(isOpen(menu)).toBe(true);
    await expect
      .poll(() => {
        const box = surface(menu).getBoundingClientRect();
        return box.left >= -1 && box.right <= document.documentElement.clientWidth + 1;
      })
      .toBe(true);
  });

  it('variant="secondary" fills the trigger', async () => {
    const menu = await fixture<UndMoreMenu>(
      html`<und-more-menu variant="secondary"><und-menu-item>One</und-menu-item></und-more-menu>`,
    );
    expect(getComputedStyle(trigger(menu)).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  });
});
