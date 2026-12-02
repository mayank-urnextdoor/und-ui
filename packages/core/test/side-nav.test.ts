import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import '../src/side-nav.js';
import type {
  UndSideNav,
  UndSideNavItem,
  UndSideNavSection,
} from '../src/components/side-nav/side-nav.js';
import {
  sideNavItemStyles,
  sideNavSectionStyles,
  sideNavStyles,
} from '../src/components/side-nav/side-nav.styles.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const icon = html`<svg slot="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
  <circle cx="8" cy="8" r="6" />
</svg>`;

const basic = (dir = 'ltr', extra = ''): TemplateResult =>
  html`<div dir=${dir} style="background:#fff;color:#111">
    <und-side-nav label="Main" collapsible ?collapsed=${extra === 'collapsed'}>
      <und-side-nav-heading>Workspace</und-side-nav-heading>
      <und-side-nav-item href="/home" current>${icon}Home</und-side-nav-item>
      <und-side-nav-item href="/inbox">${icon}Inbox</und-side-nav-item>
      <und-side-nav-section label="Settings">
        ${icon}
        <und-side-nav-item href="/profile">Profile</und-side-nav-item>
        <und-side-nav-item href="/billing">Billing</und-side-nav-item>
      </und-side-nav-section>
      <und-side-nav-item href="javascript:alert(1)">Unsafe</und-side-nav-item>
    </und-side-nav>
  </div>`;

async function mount(dir = 'ltr', extra = ''): Promise<UndSideNav> {
  const wrapper = await fixture<HTMLDivElement>(basic(dir, extra));
  const el = wrapper.querySelector<UndSideNav>('und-side-nav')!;
  await settled(el);
  return el;
}

async function settled(el: UndSideNav): Promise<void> {
  await el.updateComplete;
  const parts = [...el.querySelectorAll<HTMLElement & { updateComplete: Promise<unknown> }>('*')];
  await Promise.all(parts.map((p) => p.updateComplete));
  await el.updateComplete;
}

const items = (el: UndSideNav): UndSideNavItem[] => [
  ...el.querySelectorAll<UndSideNavItem>('und-side-nav-item'),
];
const section = (el: UndSideNav): UndSideNavSection =>
  el.querySelector<UndSideNavSection>('und-side-nav-section')!;

const tabSkipsLinks =
  /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent); // Safari's Tab skips links and buttons by default

describe('und-side-nav', () => {
  it('is a labelled navigation landmark with aria-current on the active link', async () => {
    const el = await mount();
    await expectRoleAndName(el, 'navigation', 'Main');
    const [home, inbox] = items(el);
    const link = home!.shadowRoot!.querySelector('a')!;
    expect(link.getAttribute('aria-current')).toBe('page');
    expect(link.getAttribute('href')).toBe('/home');
    expect(inbox!.shadowRoot!.querySelector('a')!.hasAttribute('aria-current')).toBe(false);
    expect(home!.getAttribute('role')).toBe('listitem');
    expectNoBrokenIdRefs(el);
  });

  it('renders no link for an unsafe href', async () => {
    const el = await mount();
    const unsafe = items(el).at(-1)!;
    expect(unsafe.shadowRoot!.querySelector('a')).toBeNull();
    expect(unsafe.shadowRoot!.querySelector('[aria-disabled="true"]')).not.toBeNull();
  });

  it('renders a button when there is no href and a link opts into noopener', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<und-side-nav
        ><und-side-nav-item>Action</und-side-nav-item
        ><und-side-nav-item href="https://example.com" target="_blank"
          >Out</und-side-nav-item
        ></und-side-nav
      >`,
    );
    const nav = wrapper as unknown as UndSideNav;
    await settled(nav);
    const [action, out] = items(nav);
    expect(action!.shadowRoot!.querySelector('button')).not.toBeNull();
    expect(out!.shadowRoot!.querySelector('a')!.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('uses a disclosure button for sections (aria-expanded, aria-controls)', async () => {
    const el = await mount();
    const sec = section(el);
    const button = sec.shadowRoot!.querySelector('button')!;
    const panel = sec.shadowRoot!.querySelector<HTMLElement>('.panel')!;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.hidden).toBe(true);
    expect(el.shadowRoot!.querySelector('[role="tree"], [role="menu"]')).toBeNull();
    button.click();
    await sec.updateComplete;
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBe(false);
    expectNoBrokenIdRefs(sec);
  });

  it('toggles a section with Enter and Space and emits und-toggle', async () => {
    const el = await mount();
    const sec = section(el);
    const seen: boolean[] = [];
    sec.addEventListener('und-toggle', (e) => seen.push((e as CustomEvent).detail.expanded));
    sec.shadowRoot!.querySelector('button')!.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(seen).toEqual([true, false]);
  });

  it('opens a section that holds the current page', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<und-side-nav
        ><und-side-nav-section label="Settings"
          ><und-side-nav-item href="/p" current>Profile</und-side-nav-item></und-side-nav-section
        ></und-side-nav
      >`,
    );
    const nav = wrapper as unknown as UndSideNav;
    await settled(nav);
    await settled(nav);
    expect(section(nav).expanded).toBe(true);
  });

  it.skipIf(tabSkipsLinks)('moves through links and buttons with Tab (no roving)', async () => {
    const el = await mount();
    const [home, inbox] = items(el);
    home!.shadowRoot!.querySelector('a')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(inbox!.shadowRoot!.activeElement?.localName).toBe('a');
    await userEvent.keyboard('{Tab}');
    expect(section(el).shadowRoot!.activeElement?.localName).toBe('button');
  });

  it('collapses to a rail with the collapse button and keeps names', async () => {
    const el = await mount();
    const events: boolean[] = [];
    el.addEventListener('und-collapse-change', (e) =>
      events.push((e as CustomEvent).detail.collapsed),
    );
    const toggle = el.shadowRoot!.querySelector<HTMLButtonElement>('.toggle')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Collapse sidebar');
    const expandedWidth = el.getBoundingClientRect().width;
    toggle.click();
    await settled(el);
    expect(el.collapsed).toBe(true);
    expect(events).toEqual([true]);
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-label')).toBe('Expand sidebar');
    const [home] = items(el);
    expect(home!.rail).toBe(true);
    const link = home!.shadowRoot!.querySelector('a')!;
    await expectRoleAndName(home!, 'link', 'Home');
    expect(home!.textContent).toContain('Home');
    expect(link.getAttribute('aria-label')).toBeNull();
    const label = home!.shadowRoot!.querySelector<HTMLElement>('.label')!;
    expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    await new Promise((r) => setTimeout(r, 250));
    expect(el.getBoundingClientRect().width).toBeLessThan(expandedWidth);
  });

  it.skipIf(tabSkipsLinks)(
    'shows a hint in the rail on focus and dismisses it with Escape',
    async () => {
      const el = await mount('ltr', 'collapsed');
      const [home] = items(el);
      const tip = home!.shadowRoot!.querySelector<HTMLElement>('.tip')!;
      expect(tip.textContent?.trim()).toBe('Home');
      expect(tip.getAttribute('aria-hidden')).toBe('true');
      expect(getComputedStyle(tip).display).toBe('none');
      const before = document.createElement('button');
      before.textContent = 'B';
      el.parentElement!.prepend(before);
      before.focus();
      await userEvent.keyboard('{Tab}');
      expect(getComputedStyle(tip).display).toBe('block');
      await userEvent.keyboard('{Escape}');
      expect(getComputedStyle(tip).display).toBe('none');
    },
  );

  it('opening a section from the rail widens the nav first', async () => {
    const el = await mount('ltr', 'collapsed');
    const sec = section(el);
    sec.shadowRoot!.querySelector('button')!.click();
    await settled(el);
    expect(el.collapsed).toBe(false);
    expect(sec.expanded).toBe(true);
  });

  it('has no axe violations (expanded, section open, collapsed)', async () => {
    const el = await mount();
    await expectNoAxeViolations(el);
    section(el).shadowRoot!.querySelector('button')!.click();
    await settled(el);
    await expectNoAxeViolations(el);
    el.collapsed = true;
    await settled(el);
    await expectNoAxeViolations(el);
  });

  it('mirrors the indicator side in RTL', async () => {
    const ltr = await mount('ltr');
    const rtl = await mount('rtl');
    const edge = (nav: UndSideNav): string => {
      const link = items(nav)[0]!.shadowRoot!.querySelector('a')!;
      const s = getComputedStyle(link);
      return s.borderLeftWidth !== '0px' ? 'left' : s.borderRightWidth !== '0px' ? 'right' : 'none';
    };
    expect(edge(ltr)).toBe('left');
    expect(edge(rtl)).toBe('right');
  });

  it('reads Hindi labels', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<und-side-nav label="मुख्य मेनू" collapse-label="साइडबार छोटा करें"
        ><und-side-nav-item href="/home">होम</und-side-nav-item></und-side-nav
      >`,
    );
    const nav = wrapper as unknown as UndSideNav;
    await settled(nav);
    await expectRoleAndName(nav, 'navigation', 'मुख्य मेनू');
    await expectRoleAndName(items(nav)[0]!, 'link', 'होम');
  });

  it('keeps a 320 px viewport usable (items wrap, no horizontal overflow)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px;overflow:hidden">
        <und-side-nav style="--und-side-nav-width:100%"
          ><und-side-nav-item href="/a"
            >A very long navigation label that has to wrap across several lines</und-side-nav-item
          ></und-side-nav
        >
      </div>`,
    );
    const nav = wrapper.querySelector<UndSideNav>('und-side-nav')!;
    await settled(nav);
    expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth + 1);
  });

  it('uses system colours in forced-colors mode', async () => {
    expect(sideNavItemStyles.cssText).toContain('@media (forced-colors: active)');
    expect(sideNavSectionStyles.cssText).toContain('@media (forced-colors: active)');
    expect(sideNavStyles.cssText).toContain('@media (forced-colors: active)');
    expect(sideNavItemStyles.cssText).toContain('@media (pointer: coarse)');
    if (server.browser !== 'chromium') return;
    const el = await mount();
    await commands.undEmulateMedia({ forcedColors: 'active' });
    expect(matchMedia('(forced-colors: active)').matches).toBe(true);
    const link = items(el)[0]!.shadowRoot!.querySelector('a')!;
    const probe = document.createElement('span');
    probe.style.color = 'LinkText';
    document.body.append(probe);
    expect(getComputedStyle(link).color).toBe(getComputedStyle(probe).color);
    probe.remove();
  });

  it('removes transitions with reduced motion', async () => {
    expect(sideNavStyles.cssText).toContain('prefers-reduced-motion: reduce');
    if (server.browser !== 'chromium') return;
    const el = await mount();
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const link = items(el)[0]!.shadowRoot!.querySelector('a')!;
    expect(getComputedStyle(link).transitionDuration).toBe('0s');
  });
});
