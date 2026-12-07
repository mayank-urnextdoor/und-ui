import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/nav-icon.js';
import '../src/nav-item.js';
import '../src/nav-menu.js';
import type { UndNavIcon } from '../src/nav-icon.js';
import type { UndNavItem } from '../src/nav-item.js';
import type { UndNavMenu, UndNavMenuItem } from '../src/nav-menu.js';

const press = (key: string): Promise<void> => userEvent.keyboard(key.length > 1 ? `{${key}}` : key);

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const base = (el: Element): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>('[part="base"]')!;

describe('und-nav-icon', () => {
  it('is a round accent circle and decorative without a label', async () => {
    const el = await fixture<UndNavIcon>(
      html`<und-nav-icon
        ><svg viewBox="0 0 16 16"><path d="M2 2h12v12H2z" /></svg
      ></und-nav-icon>`,
    );
    const circle = base(el);
    expect(getComputedStyle(circle).borderRadius).toBe('50%');
    expect(circle.getBoundingClientRect().width).toBe(circle.getBoundingClientRect().height);
    expect(circle.getAttribute('aria-hidden')).toBe('true');
  });

  it('a label exposes it as an image', async () => {
    const el = await fixture<UndNavIcon>(
      html`<und-nav-icon label="Home"><svg></svg></und-nav-icon>`,
    );
    expect(base(el).getAttribute('role')).toBe('img');
    expect(base(el).hasAttribute('aria-hidden')).toBe(false);
  });

  it('draws a visible outline in forced colors', async () => {
    const el = await fixture<UndNavIcon>(html`<und-nav-icon><svg></svg></und-nav-icon>`);
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(base(el)).borderTopWidth).toBe('1px');
    }
  });
});

describe('und-nav-item', () => {
  it('is a native link with href and marks the current page', async () => {
    const el = await fixture<UndNavItem>(
      html`<und-nav-item href="/home" current><span slot="start">H</span>Home</und-nav-item>`,
    );
    const link = el.shadowRoot!.querySelector('a')!;
    expect(link.getAttribute('href')).toBe('/home');
    expect(link.getAttribute('aria-current')).toBe('page');
    expect(getComputedStyle(link).fontWeight).toBe('500');
    expect(await ariaSnapshot(el)).toContain('link "H Home"');
  });

  it('is a native button without href and focuses through the host', async () => {
    const onClick = vi.fn();
    const el = await fixture<UndNavItem>(
      html`<und-nav-item @click=${onClick}>Settings</und-nav-item>`,
    );
    el.focus();
    expect(el.shadowRoot!.activeElement?.localName).toBe('button');
    await press('Enter');
    expect(onClick).toHaveBeenCalled();
  });

  it('sizes set the minimum height 28, 32, 36 (the element sizes)', async () => {
    const el = await fixture<UndNavItem>(html`<und-nav-item size="sm">A</und-nav-item>`);
    expect(base(el).getBoundingClientRect().height).toBe(28);
    el.size = 'md';
    await el.updateComplete;
    expect(base(el).getBoundingClientRect().height).toBe(32);
    el.size = 'lg';
    await el.updateComplete;
    expect(base(el).getBoundingClientRect().height).toBe(36);
  });

  it('a disabled link has no destination; a disabled button is disabled', async () => {
    const link = await fixture<UndNavItem>(html`<und-nav-item href="/x" disabled>A</und-nav-item>`);
    const a = link.shadowRoot!.querySelector('a')!;
    expect(a.hasAttribute('href')).toBe(false);
    expect(a.getAttribute('aria-disabled')).toBe('true');
    const button = await fixture<UndNavItem>(html`<und-nav-item disabled>A</und-nav-item>`);
    expect(button.shadowRoot!.querySelector('button')!.disabled).toBe(true);
  });

  it('the current page keeps its fill in forced colors', async () => {
    const el = await fixture<UndNavItem>(html`<und-nav-item href="/a" current>A</und-nav-item>`);
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(base(el)).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    }
  });

  it('has no axe violations in a nav, in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<nav dir="rtl" lang="hi" aria-label="मुख्य" style="inline-size:320px">
        <und-nav-item href="/home" current>होम</und-nav-item>
        <und-nav-item href="/a">सेटिंग</und-nav-item>
        <und-nav-item disabled>बंद</und-nav-item>
      </nav>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-nav-menu', () => {
  const menu = (): ReturnType<typeof html> =>
    html`<und-nav-menu label="Products">
      <und-nav-menu-item>Dashboard<span slot="description">Overview</span></und-nav-menu-item>
      <und-nav-menu-item disabled>Billing</und-nav-menu-item>
      <und-nav-menu-item href="/analytics">Analytics</und-nav-menu-item>
    </und-nav-menu>`;

  it('is a menu of menuitems with one tab stop; disabled rows stay reachable and announced', async () => {
    const el = await fixture<UndNavMenu>(menu());
    await el.updateComplete;
    expect(el.getAttribute('role')).toBe('menu');
    const items = el.items as UndNavMenuItem[];
    expect(items.map((i) => i.getAttribute('role'))).toEqual(['menuitem', 'menuitem', 'menuitem']);
    expect(items.filter((i) => i.tabIndex === 0)).toHaveLength(1);
    expect(items[1]!.getAttribute('aria-disabled')).toBe('true');
    const tree = await ariaSnapshot(el);
    expect(tree).toContain('menuitem "Dashboard Overview"');
  });

  it('arrow keys, Home and End move focus; typeahead jumps by first letter', async () => {
    const el = await fixture<UndNavMenu>(menu());
    await el.updateComplete;
    const items = el.items;
    items[0]!.focus();
    await press('ArrowDown');
    expect(document.activeElement).toBe(items[1]);
    await press('End');
    expect(document.activeElement).toBe(items[2]);
    await press('Home');
    expect(document.activeElement).toBe(items[0]);
    await press('a');
    expect(document.activeElement).toBe(items[2]);
  });

  it('Enter and Space choose an item and close; Escape closes', async () => {
    const el = await fixture<UndNavMenu>(menu());
    await el.updateComplete;
    const onClose = vi.fn();
    const onClick = vi.fn();
    el.addEventListener('und-close', (event) => onClose((event as CustomEvent).detail));
    el.items[0]!.addEventListener('click', onClick);
    el.items[0]!.focus();
    await press('Enter');
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenLastCalledWith({ reason: 'select' });
    await press('Escape');
    expect(onClose).toHaveBeenLastCalledWith({ reason: 'escape' });
  });

  it('a disabled item does nothing when chosen', async () => {
    const el = await fixture<UndNavMenu>(menu());
    await el.updateComplete;
    const onClose = vi.fn();
    el.addEventListener('und-close', onClose);
    (el.items[1] as HTMLElement).click();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('an unsafe href is not followed', async () => {
    const el = await fixture<UndNavMenu>(
      html`<und-nav-menu label="m"
        ><und-nav-menu-item href="javascript:alert(1)">Bad</und-nav-menu-item></und-nav-menu
      >`,
    );
    const open = vi.spyOn(window, 'open');
    (el.items[0] as HTMLElement).click();
    expect(open).not.toHaveBeenCalled();
    expect(location.href).not.toContain('javascript');
  });

  it('size sets the minimum width 160, 200, 240', async () => {
    const el = await fixture<UndNavMenu>(
      html`<und-nav-menu size="sm" label="m"
        ><und-nav-menu-item>A</und-nav-menu-item></und-nav-menu
      >`,
    );
    const min = (): string => getComputedStyle(el).minWidth;
    expect(min()).toBe('160px');
    el.size = 'md';
    await el.updateComplete;
    expect(min()).toBe('200px');
    el.size = 'lg';
    await el.updateComplete;
    expect(min()).toBe('240px');
  });

  it('has no axe violations in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi">
        <und-nav-menu label="उत्पाद">
          <und-nav-menu-item>डैशबोर्ड<span slot="description">अवलोकन</span></und-nav-menu-item>
          <und-nav-menu-item disabled>बिलिंग</und-nav-menu-item>
        </und-nav-menu>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-nav-menu heading', () => {
  it('shows the heading and names the menu with it', async () => {
    const menu = await fixture<HTMLElement>(
      html`<und-nav-menu heading="Products"
        ><und-nav-menu-item>Dashboard</und-nav-menu-item></und-nav-menu
      >`,
    );
    await (menu as unknown as { updateComplete: Promise<boolean> }).updateComplete;
    expect(menu.getAttribute('aria-label')).toBe('Products');
    const heading = menu.shadowRoot!.querySelector<HTMLElement>('.heading')!;
    expect(heading.hidden).toBe(false);
    expect(heading.textContent!.trim()).toBe('Products');
  });
});
