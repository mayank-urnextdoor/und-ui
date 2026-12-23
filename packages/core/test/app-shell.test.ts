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
import '../src/app-shell.js';
import '../src/side-nav.js';
import type { UndAppShell } from '../src/app-shell.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const part = (el: UndAppShell, name: string): HTMLElement =>
  el.shadowRoot!.querySelector(`[part="${name}"]`)!;

const shell = (width: number, mobileNav = 'drawer') =>
  fixture<HTMLElement>(
    html`<div style="inline-size:${width}px">
      <und-app-shell mobile-nav=${mobileNav} style="--und-app-shell-min-size: 400px">
        <span slot="header">Neighbourhood</span>
        <ul slot="panel">
          <li><a href="/events" style="display:inline-block;min-block-size:24px">Events</a></li>
          <li><a href="/people" style="display:inline-block;min-block-size:24px">People</a></li>
        </ul>
        <h1>Welcome, Asha</h1>
        <p slot="footer">2026 Ur Next Door</p>
      </und-app-shell>
    </div>`,
  ).then(async (wrapper) => {
    const el = wrapper.querySelector<UndAppShell>('und-app-shell')!;
    await el.updateComplete;
    await el.updateComplete;
    return wrapper;
  });
const get = (wrapper: HTMLElement): UndAppShell => wrapper.querySelector('und-app-shell')!;

describe('und-app-shell', () => {
  it('exposes each landmark once', async () => {
    const wrapper = await shell(1000);
    const tree = await ariaSnapshot(get(wrapper));
    for (const role of ['banner', 'navigation "Side panel"', 'main', 'contentinfo']) {
      expect(tree.split('\n').filter((line) => line.startsWith(`- ${role}`)).length, role).toBe(1);
    }
    await expectNoAxeViolations(wrapper);
  });

  it('uses the complementary role and a custom name for the panel', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="inline-size:1000px">
        <und-app-shell panel-role="complementary" panel-label="Filters">
          <ul slot="panel">
            <li>Tags</li>
          </ul>
          <p>Content</p>
        </und-app-shell>
      </div>`,
    );
    await wrapper.querySelector<UndAppShell>('und-app-shell')!.updateComplete;
    const tree = await ariaSnapshot(wrapper);
    expect(tree).toContain('complementary "Filters"');
    expect(tree).not.toContain('navigation');
  });

  it('renders no landmark for an empty slot', async () => {
    const el = await fixture<UndAppShell>(html`<und-app-shell><p>Only content</p></und-app-shell>`);
    await el.updateComplete;
    await el.updateComplete;
    const tree = await ariaSnapshot(el);
    expect(tree).toContain('main');
    for (const role of ['banner', 'navigation', 'complementary', 'contentinfo']) {
      expect(tree, role).not.toContain(role);
    }
    await expectNoAxeViolations(el);
  });

  it('puts the skip link first and moves focus to main', async () => {
    const wrapper = await shell(1000);
    const el = get(wrapper);
    const skip = part(el, 'skip-link');
    // First in the tab order. (Safari skips links when Tab is pressed, so focus it directly.)
    expect(el.shadowRoot!.querySelector('a, button, [tabindex="0"]')).toBe(skip);
    skip.focus();
    expect(el.shadowRoot!.activeElement).toBe(skip);
    expect(skip.textContent?.trim()).toBe('Skip to main content');
    await userEvent.keyboard('{Enter}');
    expect(el.shadowRoot!.activeElement).toBe(part(el, 'main'));
  });

  it('shows the panel as a column on wide layouts without a toggle', async () => {
    const wrapper = await shell(1000);
    const el = get(wrapper);
    expect(getComputedStyle(part(el, 'toggle')).display).toBe('none');
    const panel = part(el, 'panel').getBoundingClientRect();
    const main = part(el, 'main').getBoundingClientRect();
    expect(panel.right).toBeLessThanOrEqual(main.left + 1);
    expect(panel.width).toBe(256);
  });

  it('inline mode: collapses the panel behind a text toggle on narrow layouts', async () => {
    const wrapper = await shell(320, 'inline');
    const el = get(wrapper);
    const toggle = part(el, 'toggle') as HTMLButtonElement;
    expect(getComputedStyle(toggle).display).not.toBe('none');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(getComputedStyle(part(el, 'panel')).display).toBe('none');
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);

    const onToggle = vi.fn();
    el.addEventListener('und-panel-toggle', onToggle);
    toggle.click();
    await el.updateComplete;
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(getComputedStyle(part(el, 'panel')).display).toBe('block');
    expect(onToggle).toHaveBeenCalledOnce();
    expect(onToggle.mock.calls[0]![0].detail).toEqual({ open: true });
    expect(await ariaSnapshot(el)).toContain('navigation');
    await expectNoAxeViolations(wrapper);
  });

  it('closes the open panel with Escape and returns focus to the toggle', async () => {
    const wrapper = await shell(320, 'inline');
    const el = get(wrapper);
    const toggle = part(el, 'toggle') as HTMLButtonElement;
    toggle.focus();
    await userEvent.keyboard('{Enter}');
    await el.updateComplete;
    expect(el.open).toBe(true);
    el.shadowRoot!.querySelector<HTMLElement>('.panel a, [part="panel"]')?.focus();
    await userEvent.keyboard('{Escape}');
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(el.shadowRoot!.activeElement).toBe(toggle);
  });

  it('hides a closed panel from the accessibility tree', async () => {
    const wrapper = await shell(320, 'inline');
    expect(await ariaSnapshot(get(wrapper))).not.toContain('navigation');
  });

  it('takes its strings from properties', async () => {
    const wrapper = await shell(320, 'inline');
    const el = get(wrapper);
    el.skipLabel = 'मुख्य सामग्री पर जाएँ';
    el.toggleLabel = 'मेनू';
    await el.updateComplete;
    expect(part(el, 'skip-link').textContent?.trim()).toBe('मुख्य सामग्री पर जाएँ');
    expect(part(el, 'toggle').textContent?.trim()).toBe('मेनू');
  });

  it('puts the panel at the inline start in right-to-left', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div dir="rtl" style="inline-size:1000px">
        <und-app-shell>
          <ul slot="panel">
            <li>Events</li>
          </ul>
          <p>Content</p>
        </und-app-shell>
      </div>`,
    );
    const el = get(wrapper);
    await el.updateComplete;
    await el.updateComplete;
    expect(part(el, 'panel').getBoundingClientRect().left).toBeGreaterThan(
      part(el, 'main').getBoundingClientRect().left,
    );
  });

  it('honours forced colors for the focus ring', async () => {
    const wrapper = await shell(320, 'inline');
    const el = get(wrapper);
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      // A key press first, so the engine treats the next focus as keyboard focus.
      await userEvent.keyboard('{Shift}');
      (part(el, 'toggle') as HTMLElement).focus();
      expect(getComputedStyle(part(el, 'toggle')).outlineColor).toBe(systemColor('Highlight'));
    }
  });
});

describe('und-app-shell narrow drawer (Astryx mobile bar)', () => {
  const drawerOf = (el: UndAppShell) =>
    el.shadowRoot!.querySelector<HTMLElement & { open: boolean }>('und-drawer');

  const sideNavShell = () =>
    fixture<HTMLElement>(
      html`<div style="inline-size:390px">
        <und-app-shell style="--und-app-shell-min-size: 400px">
          <und-side-nav slot="panel" label="Main">
            <und-side-nav-heading variant="title">App Shell</und-side-nav-heading>
            <und-side-nav-item href="#home" current>Home</und-side-nav-item>
            <und-side-nav-item href="#reports">Reports</und-side-nav-item>
          </und-side-nav>
          <p>Content</p>
        </und-app-shell>
      </div>`,
    ).then(async (wrapper) => {
      const el = get(wrapper);
      await vi.waitFor(() => expect(drawerOf(el)).not.toBeNull());
      await customElements.whenDefined('und-drawer');
      await customElements.whenDefined('und-drawer');
      await (drawerOf(el) as unknown as { updateComplete: Promise<unknown> }).updateComplete;
      await el.updateComplete;
      return wrapper;
    });

  it('shows the title and a hamburger in a top bar, the nav in an end drawer', async () => {
    const wrapper = await sideNavShell();
    const el = get(wrapper);
    const toggle = part(el, 'toggle') as HTMLButtonElement;
    expect(toggle.getAttribute('aria-label')).toBe('Menu');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(part(el, 'bar-title').textContent?.trim()).toBe('App Shell');
    const nav = el.querySelector('und-side-nav')!;
    expect(nav.hasAttribute('in-drawer')).toBe(true);
    expect(drawerOf(el)!.getAttribute('placement')).toBe('end');

    const onToggle = vi.fn();
    el.addEventListener('und-panel-toggle', onToggle);
    toggle.click();
    await el.updateComplete;
    const dialog = drawerOf(el)!.shadowRoot!.querySelector('dialog')!;
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(onToggle.mock.calls[0]![0].detail).toEqual({ open: true });
    // Once the slide-in settles the panel sits at the end edge.
    await vi.waitFor(
      () =>
        expect(Math.round(dialog.getBoundingClientRect().right)).toBe(
          document.documentElement.clientWidth,
        ),
      { timeout: 3000 },
    );
    expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(321);
    await expectNoAxeViolations(wrapper);
  });

  it('does not nest the side nav landmark in another one', async () => {
    const wrapper = await sideNavShell();
    const el = get(wrapper);
    expect(part(el, 'panel').hasAttribute('role')).toBe(false);
  });

  it('closes on Escape and when a link is chosen, returning focus to the hamburger', async () => {
    const wrapper = await sideNavShell();
    const el = get(wrapper);
    const toggle = part(el, 'toggle') as HTMLButtonElement;
    toggle.focus();
    await userEvent.keyboard('{Enter}');
    const dialog = drawerOf(el)!.shadowRoot!.querySelector('dialog')!;
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(el.open).toBe(false));
    await vi.waitFor(() => expect(el.shadowRoot!.activeElement).toBe(toggle));

    toggle.click();
    await vi.waitFor(() => expect(dialog.open).toBe(true));
    const link = el
      .querySelector('und-side-nav-item[href="#reports"]')!
      .shadowRoot!.querySelector('a')!;
    link.click();
    await vi.waitFor(() => expect(el.open).toBe(false));
  });

  it('returns the nav inline on a wide layout', async () => {
    const wrapper = await sideNavShell();
    const el = get(wrapper);
    wrapper.style.inlineSize = '1000px';
    await vi.waitFor(() => expect(drawerOf(el)).toBeNull());
    expect(el.querySelector('und-side-nav')!.hasAttribute('in-drawer')).toBe(false);
    expect(part(el, 'panel').getBoundingClientRect().width).toBeGreaterThan(0);
  });
});
