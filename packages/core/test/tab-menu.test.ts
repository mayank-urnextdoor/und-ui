import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import '../src/tab-menu.js';
import type { UndTabMenu } from '../src/tab-menu.js';
import { tabMenuStyles } from '../src/components/tab-menu/tab-menu.styles.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const menu = (attrs = ''): TemplateResult =>
  html`<div style="background:#fff;color:#111" dir=${attrs || 'ltr'}>
    <und-tab-menu label="Account">
      <a href="/profile" aria-current="page">Profile</a>
      <a href="/billing">Billing</a>
      <a href="/team">Team</a>
    </und-tab-menu>
  </div>`;

async function mount(dir = 'ltr'): Promise<UndTabMenu> {
  const wrapper = await fixture<HTMLDivElement>(menu(dir));
  const el = wrapper.querySelector<UndTabMenu>('und-tab-menu')!;
  await el.updateComplete;
  return el;
}

const links = (el: UndTabMenu): HTMLAnchorElement[] => [
  ...el.querySelectorAll<HTMLAnchorElement>('a'),
];

const tabSkipsLinks =
  /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);

describe('und-tab-menu', () => {
  it('is a navigation landmark, not ARIA tabs', async () => {
    const el = await mount();
    await expectRoleAndName(el, 'navigation', 'Account');
    expect(el.shadowRoot!.querySelector('[role="tablist"]')).toBeNull();
    expect(links(el).every((a) => !a.hasAttribute('role'))).toBe(true);
    expect(links(el)[0]!.getAttribute('aria-current')).toBe('page');
  });

  it('has no axe violations (horizontal and vertical)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-tab-menu label="Account"
          ><a href="/p" aria-current="page">Profile</a><a href="/b">Billing</a></und-tab-menu
        >
        <und-tab-menu label="Settings" orientation="vertical"
          ><a href="/g" aria-current="page">General</a><a href="/a">Advanced</a></und-tab-menu
        >
      </div>`,
    );
    await Promise.all(
      [...wrapper.querySelectorAll<UndTabMenu>('und-tab-menu')].map((m) => m.updateComplete),
    );
    await expectNoAxeViolations(wrapper);
  });

  it.skipIf(tabSkipsLinks)('moves through links with Tab, not arrow keys', async () => {
    const el = await mount();
    const before = document.createElement('button');
    before.textContent = 'Before';
    el.parentElement!.prepend(before);
    before.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(links(el)[0]);
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(links(el)[0]);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(links(el)[1]);
    expect(getComputedStyle(links(el)[1]!).outlineStyle).toBe('solid');
  });

  it('marks the current page with an indicator and a different colour', async () => {
    const el = await mount();
    const [current, other] = links(el);
    const a = getComputedStyle(current!);
    const b = getComputedStyle(other!);
    expect(a.borderBottomColor).not.toBe(b.borderBottomColor);
    expect(a.color).not.toBe(b.color);
    expect(parseFloat(a.borderBottomWidth)).toBeGreaterThan(0);
  });

  it('meets the 24 px target size', async () => {
    const el = await mount();
    for (const link of links(el)) {
      expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    }
  });

  it('puts the indicator on the inline-end side when vertical, mirrored in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-tab-menu label="S" orientation="vertical"
          ><a href="/g" aria-current="page">General</a></und-tab-menu
        >
      </div>`,
    );
    const el = wrapper.querySelector<UndTabMenu>('und-tab-menu')!;
    await el.updateComplete;
    const s = getComputedStyle(links(el)[0]!);
    expect(parseFloat(s.borderLeftWidth)).toBeGreaterThan(0);
    expect(parseFloat(s.borderRightWidth)).toBe(0);
  });

  it('scrolls instead of overflowing at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px">
        <und-tab-menu label="Many"
          ><a href="/1">Overview of everything</a><a href="/2">Another long page name</a
          ><a href="/3">Yet another long page</a><a href="/4">Final long page name</a></und-tab-menu
        >
      </div>`,
    );
    const el = wrapper.querySelector<UndTabMenu>('und-tab-menu')!;
    await el.updateComplete;
    const list = el.shadowRoot!.querySelector<HTMLElement>('.list')!;
    expect(getComputedStyle(list).overflowX).toBe('auto');
    expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth + 1);
  });

  it('reads Hindi text', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<und-tab-menu label="खाता"><a href="/p" aria-current="page">प्रोफ़ाइल</a></und-tab-menu>`,
    );
    const el = wrapper as unknown as UndTabMenu;
    await el.updateComplete;
    await expectRoleAndName(el, 'navigation', 'खाता');
    await expectRoleAndName(links(el)[0]!, 'link', 'प्रोफ़ाइल');
  });

  it('supports forced colours and reduced motion', async () => {
    expect(tabMenuStyles.cssText).toContain('@media (forced-colors: active)');
    expect(tabMenuStyles.cssText).toContain('@media (pointer: coarse)');
    expect(tabMenuStyles.cssText).toContain('prefers-reduced-motion: reduce');
    if (server.browser !== 'chromium') return;
    const el = await mount();
    await commands.undEmulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    expect(getComputedStyle(links(el)[1]!).transitionDuration).toBe('0s');
    const probe = document.createElement('span');
    probe.style.color = 'LinkText';
    document.body.append(probe);
    expect(getComputedStyle(links(el)[1]!).color).toBe(getComputedStyle(probe).color);
    probe.remove();
  });
});
