import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/mobile-nav.js';
import type { UndDrawer } from '../src/drawer.js';
import type { UndMobileNav } from '../src/mobile-nav.js';
import { mobileNavStyles } from '../src/components/mobile-nav/mobile-nav.styles.js';
import { deepActiveElement } from '../src/utils/ssr-safe.js';
import { instantMotion } from './motion.js';

beforeEach(instantMotion);
afterEach(cleanupFixtures);

const toggle = (el: UndMobileNav): HTMLButtonElement =>
  el.shadowRoot!.querySelector<HTMLButtonElement>('.toggle')!;
const drawer = (el: UndMobileNav): UndDrawer =>
  el.shadowRoot!.querySelector<UndDrawer>('und-drawer')!;

async function mount(dir = 'ltr'): Promise<UndMobileNav> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${dir}>
      <und-mobile-nav>
        <nav aria-label="Site">
          <a href="#home" id="home">Home</a>
          <a href="https://example.com/" target="_blank" rel="noopener" id="ext">External</a>
        </nav>
      </und-mobile-nav>
    </div>`,
  );
  const el = wrapper.querySelector<UndMobileNav>('und-mobile-nav')!;
  await el.updateComplete;
  await drawer(el).updateComplete;
  return el;
}

describe('und-mobile-nav', () => {
  it('has a named toggle that reports its state', async () => {
    const el = await mount();
    await expectRoleAndName(el, 'button', 'Open menu');
    expect(toggle(el).getAttribute('aria-expanded')).toBe('false');
    expect(toggle(el).getAttribute('aria-controls')).toBe(drawer(el).id);
    expectNoBrokenIdRefs(el);
  });

  it('opens the drawer, moves focus inside and keeps it there', async () => {
    const el = await mount();
    await userEvent.click(toggle(el));
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(toggle(el).getAttribute('aria-expanded')).toBe('true');
    const native = drawer(el).shadowRoot!.querySelector('dialog')!;
    await vi.waitFor(() => expect(native.open).toBe(true));
    // Like every dialog, the drawer focuses its title on open (screen readers start at the name).
    await vi.waitFor(() =>
      expect(deepActiveElement()).toBe(drawer(el).shadowRoot!.querySelector('[part="title"]')),
    );
    expect(drawer(el).getAttribute('placement')).toBe('end');
  });

  it('Escape closes it and returns focus to the toggle', async () => {
    const el = await mount();
    toggle(el).focus();
    await userEvent.keyboard('{Enter}');
    const native = drawer(el).shadowRoot!.querySelector('dialog')!;
    await vi.waitFor(() => expect(native.open).toBe(true));
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(el.open).toBe(false));
    await vi.waitFor(() => expect(native.open).toBe(false));
    await vi.waitFor(() => expect(el.shadowRoot!.activeElement).toBe(toggle(el)));
    expect(toggle(el).getAttribute('aria-expanded')).toBe('false');
  });

  it('closes when a link inside is chosen, but not for new-window links', async () => {
    const el = await mount();
    el.open = true;
    await el.updateComplete;
    const native = drawer(el).shadowRoot!.querySelector('dialog')!;
    await vi.waitFor(() => expect(native.open).toBe(true));
    const ext = el.querySelector<HTMLAnchorElement>('#ext')!;
    ext.addEventListener('click', (e) => e.preventDefault(), { once: true });
    ext.click();
    await el.updateComplete;
    expect(el.open).toBe(true);
    const events: string[] = [];
    el.addEventListener('und-open-change', (e) =>
      events.push((e as CustomEvent<{ reason: string }>).detail.reason),
    );
    el.querySelector<HTMLAnchorElement>('#home')!.click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(events).toEqual(['navigation']);
    await vi.waitFor(() => expect(native.open).toBe(false));
  });

  it('lets the page cancel an open request', async () => {
    const el = await mount();
    el.addEventListener('und-open-change', (e) => e.preventDefault());
    await userEvent.click(toggle(el));
    expect(el.open).toBe(false);
  });

  it('uses overridable labels', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<und-mobile-nav toggle-label="मेनू खोलें" label="मेनू" close-label="बंद करें">
        <nav aria-label="साइट"><a href="#a">घर</a></nav>
      </und-mobile-nav>`,
    );
    const el = wrapper as unknown as UndMobileNav;
    await el.updateComplete;
    await expectRoleAndName(el, 'button', 'मेनू खोलें');
    expect(drawer(el).getAttribute('label')).toBe('मेनू');
    expect(drawer(el).getAttribute('close-label')).toBe('बंद करें');
  });

  it('mirrors its edges in RTL (end: left, start: right)', async () => {
    const el = await mount('rtl');
    el.open = true;
    await el.updateComplete;
    const native = drawer(el).shadowRoot!.querySelector('dialog')!;
    await vi.waitFor(() => expect(native.open).toBe(true));
    expect(Math.round(native.getBoundingClientRect().left)).toBe(0);
    el.open = false;
    el.placement = 'start';
    await el.updateComplete;
    el.open = true;
    await el.updateComplete;
    await vi.waitFor(() => expect(native.open).toBe(true));
    await vi.waitFor(() =>
      expect(Math.round(native.getBoundingClientRect().right)).toBe(
        document.documentElement.clientWidth,
      ),
    );
  });

  it('has no axe violations (closed and open)', async () => {
    const el = await mount();
    await expectNoAxeViolations(el.parentElement!);
    el.open = true;
    await el.updateComplete;
    await vi.waitFor(() => expect(drawer(el).shadowRoot!.querySelector('dialog')!.open).toBe(true));
    await expectNoAxeViolations(el.parentElement!);
  });

  it('ships forced-colors and coarse-pointer styles and a 2px focus ring', async () => {
    expect(mobileNavStyles.cssText).toContain('@media (forced-colors: active)');
    expect(mobileNavStyles.cssText).toContain('@media (pointer: coarse)');
    const el = await mount();
    await userEvent.tab();
    expect(toggle(el).matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(toggle(el)).outlineWidth).toBe('2px');
  });
});
