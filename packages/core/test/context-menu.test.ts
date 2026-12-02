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
import '../src/context-menu.js';
import type { UndContextMenu, UndMenuItem } from '../src/index.js';

beforeEach(instantMotion);

afterEach(cleanupFixtures);

const surface = (menu: UndContextMenu): HTMLElement =>
  menu.shadowRoot!.querySelector('[part="menu"]')!;
const isOpen = (menu: UndContextMenu): boolean => surface(menu).matches(':popover-open');
const focused = (): string => (document.activeElement as UndMenuItem | null)?.labelText ?? '';

const make = () =>
  fixture<HTMLDivElement>(
    html`<div>
      <div id="area" tabindex="0" style="inline-size: 300px; block-size: 200px">File area</div>
      <button type="button" id="other">Elsewhere</button>
      <und-context-menu for="area">
        <und-menu-item value="open">Open</und-menu-item>
        <und-menu-item value="rename">Rename</und-menu-item>
        <und-menu-item>
          Move to
          <und-menu slot="submenu"><und-menu-item value="trash">Trash</und-menu-item></und-menu>
        </und-menu-item>
      </und-context-menu>
    </div>`,
  );

const contextMenuEvent = (x: number, y: number) =>
  new MouseEvent('contextmenu', {
    bubbles: true,
    composed: true,
    cancelable: true,
    clientX: x,
    clientY: y,
    button: 2,
  });

describe('und-context-menu', () => {
  it('opens at the pointer on contextmenu, cancelling the browser menu', async () => {
    const wrapper = await make();
    const menu = wrapper.querySelector<UndContextMenu>('und-context-menu')!;
    const event = contextMenuEvent(120, 90);
    wrapper.querySelector('#area')!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    await expect.poll(() => isOpen(menu)).toBe(true);
    expect(focused()).toBe('Open');
    await expect
      .poll(() => {
        const box = surface(menu).getBoundingClientRect();
        return Math.abs(box.left - 120) <= 2 && Math.abs(box.top - 90) <= 12;
      })
      .toBe(true);
    const snapshot = await ariaSnapshot(menu);
    expect(snapshot).toMatch(/- menu "Context menu"/);
    expect(snapshot).toContain('- menuitem "Open"');
    expectNoBrokenIdRefs(menu);
    await expectNoAxeViolations(menu);
  });

  it('opens from Shift+F10 and the Menu key at the focused element', async () => {
    const wrapper = await make();
    const menu = wrapper.querySelector<UndContextMenu>('und-context-menu')!;
    const area = wrapper.querySelector<HTMLElement>('#area')!;
    area.focus();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    await expect.poll(() => isOpen(menu)).toBe(true);
    expect(focused()).toBe('Open');
    await userEvent.keyboard('{Escape}');
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement).toBe(area);

    area.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ContextMenu', bubbles: true, cancelable: true }),
    );
    await expect.poll(() => isOpen(menu)).toBe(true);
  });

  it('navigates like a menu, opens submenus, chooses and returns focus', async () => {
    const wrapper = await make();
    const menu = wrapper.querySelector<UndContextMenu>('und-context-menu')!;
    const area = wrapper.querySelector<HTMLElement>('#area')!;
    area.focus();
    const chosen: string[] = [];
    menu.addEventListener('und-select', (event) =>
      chosen.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    area.dispatchEvent(contextMenuEvent(40, 40));
    await expect.poll(() => isOpen(menu)).toBe(true);
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowRight}');
    expect(focused()).toBe('Trash');
    await userEvent.keyboard('{Enter}');
    expect(chosen).toEqual(['trash']);
    expect(isOpen(menu)).toBe(false);
    expect(document.activeElement).toBe(area);
  });

  it('closes on an outside press and moves when another point is clicked', async () => {
    const wrapper = await make();
    const menu = wrapper.querySelector<UndContextMenu>('und-context-menu')!;
    const area = wrapper.querySelector<HTMLElement>('#area')!;
    area.dispatchEvent(contextMenuEvent(30, 30));
    await expect.poll(() => isOpen(menu)).toBe(true);
    await userEvent.click(wrapper.querySelector('#other')!);
    expect(isOpen(menu)).toBe(false);
    area.dispatchEvent(contextMenuEvent(60, 60));
    await expect.poll(() => isOpen(menu)).toBe(true);
    area.dispatchEvent(contextMenuEvent(150, 100));
    await expect
      .poll(() => Math.abs(surface(menu).getBoundingClientRect().left - 150) <= 2)
      .toBe(true);
  });

  it('leaves the browser menu alone when disabled', async () => {
    const wrapper = await make();
    const menu = wrapper.querySelector<UndContextMenu>('und-context-menu')!;
    menu.disabled = true;
    await menu.updateComplete;
    const event = contextMenuEvent(20, 20);
    wrapper.querySelector('#area')!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(isOpen(menu)).toBe(false);
  });

  it('works in a right-to-left page', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <div id="area" tabindex="0" style="inline-size: 300px; block-size: 120px">منطقة</div>
        <und-context-menu for="area" label="قائمة السياق">
          <und-menu-item value="a">فتح</und-menu-item>
        </und-context-menu>
      </div>`,
    );
    const menu = wrapper.querySelector<UndContextMenu>('und-context-menu')!;
    wrapper.querySelector('#area')!.dispatchEvent(contextMenuEvent(200, 40));
    await expect.poll(() => isOpen(menu)).toBe(true);
    await expect
      .poll(() => {
        const box = surface(menu).getBoundingClientRect();
        return box.left >= -1 && box.right <= document.documentElement.clientWidth + 1;
      })
      .toBe(true);
    expect(await ariaSnapshot(menu)).toMatch(/- menu "قائمة السياق"/);
  });
});
