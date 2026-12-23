import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/top-nav.js';
import type { UndTopNav, UndTopNavItem, UndTopNavMenu } from '../src/top-nav.js';
import {
  topNavItemStyles,
  topNavMenuStyles,
  topNavStyles,
} from '../src/components/top-nav/top-nav.styles.js';

afterEach(cleanupFixtures);

const menus = (el: UndTopNav): UndTopNavMenu[] => [
  ...el.querySelectorAll<UndTopNavMenu>(':scope > und-top-nav-menu'),
];
const button = (menu: UndTopNavMenu): HTMLButtonElement =>
  menu.shadowRoot!.querySelector<HTMLButtonElement>('button')!;
const panel = (menu: UndTopNavMenu): HTMLElement =>
  menu.shadowRoot!.querySelector<HTMLElement>('.panel')!;

async function settled(el: UndTopNav): Promise<void> {
  await el.updateComplete;
  await Promise.all(
    [...el.children].map((c) => (c as { updateComplete?: Promise<unknown> }).updateComplete),
  );
}

const basic = (): TemplateResult =>
  html`<und-top-nav label="Primary">
    <und-top-nav-item href="/" current>Home</und-top-nav-item>
    <und-top-nav-menu label="Products">
      <a href="/a">Alpha</a>
      <a href="/b">Beta</a>
    </und-top-nav-menu>
    <und-top-nav-menu label="Company" variant="mega">
      <div><a href="/about">About</a><a href="/team">Team</a></div>
      <div><a href="/jobs">Jobs</a></div>
      <div slot="featured"><strong>New</strong> <a href="/news">Read the news</a></div>
    </und-top-nav-menu>
    <und-top-nav-item href="javascript:alert(1)">Bad</und-top-nav-item>
  </und-top-nav>`;

async function mount(dir = 'ltr'): Promise<UndTopNav> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${dir}>
      <button type="button" id="before">Before</button>
      ${basic()}
      <button type="button" id="outside">Outside</button>
    </div>`,
  );
  const el = wrapper.querySelector<UndTopNav>('und-top-nav')!;
  await settled(el);
  return el;
}

const tabSkipsLinks =
  /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent); // Safari's Tab skips links and buttons by default

describe('und-top-nav', () => {
  it('is a labelled navigation landmark with list items', async () => {
    const el = await mount();
    await expectRoleAndName(el, 'navigation', 'Primary');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('link "Home"');
    expect(snapshot).toContain('button "Products"');
    for (const item of el.children) expect(item.getAttribute('role')).toBe('listitem');
  });

  it('marks the current page and sanitises hrefs', async () => {
    const el = await mount();
    const [home, bad] = [...el.querySelectorAll<UndTopNavItem>(':scope > und-top-nav-item')];
    const link = home!.shadowRoot!.querySelector('a')!;
    expect(link.getAttribute('aria-current')).toBe('page');
    expect(link.getAttribute('href')).toBe('/');
    expect(bad!.shadowRoot!.querySelector('a')!.hasAttribute('href')).toBe(false);
    expect(bad!.shadowRoot!.querySelector('a')!.hasAttribute('aria-current')).toBe(false);
  });

  it('uses a disclosure button, not role=menu', async () => {
    const el = await mount();
    const [products] = menus(el);
    const btn = button(products!);
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect(btn.getAttribute('aria-controls')).toBe(panel(products!).id);
    expect(panel(products!).hidden).toBe(true);
    expect(el.querySelector('[role="menu"]')).toBeNull();
    expect(products!.shadowRoot!.querySelector('[role="menu"]')).toBeNull();
    await userEvent.click(btn);
    expect(products!.open).toBe(true);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    await products!.updateComplete;
    expect(panel(products!).hidden).toBe(false);
    expectNoBrokenIdRefs(products!);
  });

  it('toggles with Enter and Space and fires und-open-change', async () => {
    const el = await mount();
    const [products] = menus(el);
    const events: boolean[] = [];
    products!.addEventListener('und-open-change', (e) =>
      events.push((e as CustomEvent<{ open: boolean }>).detail.open),
    );
    button(products!).focus();
    await userEvent.keyboard('{Enter}');
    expect(products!.open).toBe(true);
    await userEvent.keyboard(' ');
    expect(products!.open).toBe(false);
    expect(events).toEqual([true, false]);
  });

  it.skipIf(tabSkipsLinks)('Tab moves from the button into the open panel links', async () => {
    const el = await mount();
    const [products] = menus(el);
    button(products!).focus();
    await userEvent.keyboard('{Enter}');
    await products!.updateComplete;
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(products!.querySelector('a'));
  });

  it.skipIf(tabSkipsLinks)('Escape closes the panel and returns focus to the button', async () => {
    const el = await mount();
    const [products] = menus(el);
    button(products!).focus();
    await userEvent.keyboard('{Enter}');
    await products!.updateComplete;
    await userEvent.keyboard('{Tab}');
    await userEvent.keyboard('{Escape}');
    expect(products!.open).toBe(false);
    expect(products!.shadowRoot!.activeElement).toBe(button(products!));
  });

  it.skipIf(tabSkipsLinks)('closes when focus leaves and when another menu opens', async () => {
    const el = await mount();
    const [products, company] = menus(el);
    button(products!).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(button(company!));
    expect(company!.open).toBe(true);
    expect(products!.open).toBe(false);
    el.parentElement!.querySelector<HTMLButtonElement>('#outside')!.focus();
    await new Promise((r) => setTimeout(r, 0));
    expect(company!.open).toBe(false);
  });

  it('closes on an outside pointer press', async () => {
    const el = await mount();
    const [products] = menus(el);
    await userEvent.click(button(products!));
    expect(products!.open).toBe(true);
    await userEvent.click(el.parentElement!.querySelector('#outside')!);
    expect(products!.open).toBe(false);
  });

  it('lays out a mega panel with columns and a featured card', async () => {
    const el = await mount();
    const mega = menus(el)[1]!;
    await userEvent.click(button(mega));
    await mega.updateComplete;
    const layout = mega.shadowRoot!.querySelector('.layout')!;
    expect(layout.classList.contains('has-featured')).toBe(true);
    const featured = mega.shadowRoot!.querySelector('.featured')!;
    // As Astryx: items and the featured card share one wrapping flex row.
    expect(getComputedStyle(layout).display).toBe('flex');
    expect(getComputedStyle(featured).display).toBe('flex');
    expect(getComputedStyle(mega.shadowRoot!.querySelector('.body')!).display).toBe('flex');
    expect(mega.getAttribute('variant')).toBe('mega');
  });

  it('has no axe violations (closed and open)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">${basic()}</div>`,
    );
    const el = wrapper.querySelector<UndTopNav>('und-top-nav')!;
    await settled(el);
    await expectNoAxeViolations(wrapper);
    await userEvent.click(button(menus(el)[1]!));
    await settled(el);
    await expectNoAxeViolations(wrapper);
  });

  it('keeps the dropdown start-aligned in RTL', async () => {
    const el = await mount('rtl');
    const [products] = menus(el);
    await userEvent.click(button(products!));
    await products!.updateComplete;
    const host = products!.getBoundingClientRect();
    const rect = panel(products!).getBoundingClientRect();
    expect(Math.round(rect.right)).toBe(Math.round(host.right));
  });

  it('keeps a mega panel under its button and inside the viewport', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px">${basic()}</div>`,
    );
    const el = wrapper.querySelector<UndTopNav>('und-top-nav')!;
    await settled(el);
    const mega = menus(el)[1]!;
    await userEvent.click(button(mega));
    await mega.updateComplete;
    const rect = panel(mega).getBoundingClientRect();
    const viewport = document.documentElement.clientWidth;
    expect(rect.width).toBeLessThanOrEqual(Math.min(960, viewport - 16) + 1);
    expect(rect.left).toBeGreaterThanOrEqual(0);
    expect(rect.right).toBeLessThanOrEqual(viewport);
    const layout = mega.shadowRoot!.querySelector<HTMLElement>('.layout')!;
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth + 1);
  });

  it('ships forced-colors, reduced-motion and coarse-pointer styles', () => {
    const text = `${topNavStyles.cssText}${topNavItemStyles.cssText}${topNavMenuStyles.cssText}`;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (pointer: coarse)');
  });

  it.skipIf(tabSkipsLinks)('shows a 2px focus ring on the disclosure button', async () => {
    const el = await mount();
    el.parentElement!.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}{Tab}');
    const btn = button(menus(el)[0]!);
    expect(btn.matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(btn).outlineWidth).toBe('2px');
  });

  it('localises the landmark and button labels', async () => {
    const el = await fixture<UndTopNav>(
      html`<und-top-nav label="मुख्य नेविगेशन">
        <und-top-nav-menu label="उत्पाद"><a href="/a">अल्फा</a></und-top-nav-menu>
      </und-top-nav>`,
    );
    await settled(el);
    await expectRoleAndName(el, 'navigation', 'मुख्य नेविगेशन');
    expect(button(menus(el)[0]!).textContent).toContain('उत्पाद');
  });
});
