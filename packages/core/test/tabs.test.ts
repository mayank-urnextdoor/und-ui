import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/tabs.js';
import type { UndTab, UndTabPanel, UndTabs } from '../src/tabs.js';
import { tabPanelStyles, tabStyles, tabsStyles } from '../src/components/tabs/tabs.styles.js';

afterEach(cleanupFixtures);

const tabsOf = (el: UndTabs): UndTab[] => [...el.querySelectorAll<UndTab>(':scope > und-tab')];
const panelsOf = (el: UndTabs): UndTabPanel[] => [
  ...el.querySelectorAll<UndTabPanel>(':scope > und-tab-panel'),
];

async function settled(el: UndTabs): Promise<void> {
  await el.updateComplete;
  await Promise.all(tabsOf(el).map((tab) => tab.updateComplete));
}

const basic = (): TemplateResult =>
  html`<und-tabs label="Account">
    <und-tab value="profile">Profile</und-tab>
    <und-tab value="billing">Billing</und-tab>
    <und-tab value="team">Team</und-tab>
    <und-tab-panel value="profile">Profile panel</und-tab-panel>
    <und-tab-panel value="billing">Billing panel</und-tab-panel>
    <und-tab-panel value="team">Team panel</und-tab-panel>
  </und-tabs>`;

async function mount(
  options: {
    orientation?: string;
    activation?: string;
    dir?: string;
    disabledSecond?: boolean;
    value?: string;
  } = {},
): Promise<UndTabs> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${options.dir ?? 'ltr'}>
      <button type="button" id="before">Before</button>
      <und-tabs
        label="Account"
        orientation=${options.orientation ?? 'horizontal'}
        activation=${options.activation ?? 'automatic'}
        value=${options.value ?? ''}
      >
        <und-tab value="profile">Profile</und-tab>
        <und-tab value="billing" ?disabled=${options.disabledSecond ?? false}>Billing</und-tab>
        <und-tab value="team">Team</und-tab>
        <und-tab-panel value="profile">Profile panel</und-tab-panel>
        <und-tab-panel value="billing">Billing panel</und-tab-panel>
        <und-tab-panel value="team">Team panel <a href="#x">Link</a></und-tab-panel>
      </und-tabs>
    </div>`,
  );
  const el = wrapper.querySelector<UndTabs>('und-tabs')!;
  await settled(el);
  return el;
}

const focused = (): string => (document.activeElement as HTMLElement | null)?.textContent ?? '';

describe('und-tabs', () => {
  it('exposes tablist, tabs and the selected panel', async () => {
    const el = await fixture<UndTabs>(basic());
    await settled(el);
    expect(el.value).toBe('profile');
    const [first, second] = tabsOf(el);
    const [panel, other] = panelsOf(el);
    expect(first!.slot).toBe('tab');
    expect(first!.selected).toBe(true);
    expect(first!.getAttribute('aria-controls')).toBe(panel!.id);
    expect(panel!.getAttribute('aria-labelledby')).toBe(first!.id);
    expect(panel!.hidden).toBe(false);
    expect(other!.hidden).toBe(true);
    expect(first!.tabIndex).toBe(0);
    expect(second!.tabIndex).toBe(-1);
    expect(panel!.tabIndex).toBe(0);

    const tablist = el.shadowRoot!.querySelector('[role="tablist"]')!;
    expect(tablist.getAttribute('aria-orientation')).toBe('horizontal');
    await expectRoleAndName(el, 'tablist', 'Account');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/tab "Profile" \[selected\]/);
    expect(snapshot).toContain('tab "Billing"');
    expect(snapshot).toMatch(/tabpanel "Profile"/);
    expectNoBrokenIdRefs(el);
  });

  it('has no axe violations (horizontal, vertical, disabled)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        ${basic()}
        <und-tabs label="Settings" orientation="vertical">
          <und-tab>General</und-tab>
          <und-tab disabled>Advanced</und-tab>
          <und-tab-panel>General panel</und-tab-panel>
          <und-tab-panel>Advanced panel</und-tab-panel>
        </und-tabs>
      </div>`,
    );
    for (const el of wrapper.querySelectorAll<UndTabs>('und-tabs')) await settled(el);
    await expectNoAxeViolations(wrapper);
  });

  it('Tab enters the selected tab, then moves into the panel', async () => {
    const el = await mount({ value: 'billing' });
    el.parentElement!.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(tabsOf(el)[1]);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(panelsOf(el)[1]);
  });

  it('automatic activation: arrows move focus and select, wrapping', async () => {
    const onChange = vi.fn();
    const el = await mount();
    el.addEventListener('und-change', (e) => onChange((e as CustomEvent).detail));
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    await settled(el);
    expect(focused()).toBe('Billing');
    expect(el.value).toBe('billing');
    expect(panelsOf(el)[1]!.hidden).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith({ value: 'billing' });

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await settled(el);
    expect(focused()).toBe('Profile');
    await userEvent.keyboard('{ArrowLeft}');
    await settled(el);
    expect(focused()).toBe('Team');
    expect(el.value).toBe('team');
    // Vertical arrows do nothing in a horizontal list.
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Team');
  });

  it('Home and End jump to the first and last tab', async () => {
    const el = await mount();
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{End}');
    await settled(el);
    expect(focused()).toBe('Team');
    expect(el.value).toBe('team');
    await userEvent.keyboard('{Home}');
    await settled(el);
    expect(focused()).toBe('Profile');
    expect(el.value).toBe('profile');
  });

  it('mirrors horizontal arrows in RTL', async () => {
    const el = await mount({ dir: 'rtl' });
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await settled(el);
    expect(focused()).toBe('Billing');
    await userEvent.keyboard('{ArrowRight}');
    await settled(el);
    expect(focused()).toBe('Profile');
  });

  it('vertical orientation uses Up and Down', async () => {
    const el = await mount({ orientation: 'vertical' });
    expect(el.shadowRoot!.querySelector('[role="tablist"]')!.getAttribute('aria-orientation')).toBe(
      'vertical',
    );
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{ArrowDown}');
    await settled(el);
    expect(focused()).toBe('Billing');
    await userEvent.keyboard('{ArrowRight}');
    expect(focused()).toBe('Billing');
    await userEvent.keyboard('{ArrowUp}');
    await settled(el);
    expect(focused()).toBe('Profile');
    expect(el.value).toBe('profile');
  });

  it('manual activation: arrows only move focus; Enter and Space select', async () => {
    const onChange = vi.fn();
    const el = await mount({ activation: 'manual' });
    el.addEventListener('und-change', onChange);
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    await settled(el);
    expect(focused()).toBe('Billing');
    expect(el.value).toBe('profile');
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Enter}');
    await settled(el);
    expect(el.value).toBe('billing');
    await userEvent.keyboard('{ArrowRight}{ }');
    await settled(el);
    expect(el.value).toBe('team');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('manual activation: the tab stop returns to the selected tab when focus leaves', async () => {
    const el = await mount({ activation: 'manual' });
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(tabsOf(el)[1]!.tabIndex).toBe(0);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(panelsOf(el)[0]);
    expect(tabsOf(el)[0]!.tabIndex).toBe(0);
    expect(tabsOf(el)[1]!.tabIndex).toBe(-1);
  });

  it('skips disabled tabs and ignores clicks on them', async () => {
    const el = await mount({ disabledSecond: true });
    const [first, second] = tabsOf(el);
    expect(second!.matches('[disabled]')).toBe(true);
    first!.focus();
    await userEvent.keyboard('{ArrowRight}');
    await settled(el);
    expect(focused()).toBe('Team');
    await userEvent.click(second!, { force: true });
    await settled(el);
    expect(el.value).toBe('team');
    expect((await ariaSnapshot(el)).includes('tab "Billing" [disabled]')).toBe(true);
  });

  it('selects on click and when value is set', async () => {
    const el = await mount();
    await userEvent.click(tabsOf(el)[2]!);
    await settled(el);
    expect(el.value).toBe('team');
    expect(panelsOf(el)[2]!.hidden).toBe(false);
    el.value = 'billing';
    await settled(el);
    expect(tabsOf(el)[1]!.selected).toBe(true);
    expect(tabsOf(el)[1]!.tabIndex).toBe(0);
    expect(panelsOf(el)[0]!.hidden).toBe(true);
  });

  it('does not move between tabs on arrow keys pressed inside a panel', async () => {
    const el = await fixture<UndTabs>(
      html`<und-tabs label="Search">
        <und-tab>One</und-tab>
        <und-tab>Two</und-tab>
        <und-tab-panel><input aria-label="Query" /></und-tab-panel>
        <und-tab-panel>Two panel</und-tab-panel>
      </und-tabs>`,
    );
    await settled(el);
    expect(el.value).toBe('0');
    const input = el.querySelector('input')!;
    input.focus();
    await userEvent.keyboard('{ArrowRight}{End}');
    await settled(el);
    expect(document.activeElement).toBe(input);
    expect(el.value).toBe('0');
  });

  it('pairs tabs and panels by position when values are missing, and picks up new tabs', async () => {
    const el = await fixture<UndTabs>(
      html`<und-tabs label="Pairs">
        <und-tab>A</und-tab>
        <und-tab-panel>Panel A</und-tab-panel>
      </und-tabs>`,
    );
    await settled(el);
    const tab = document.createElement('und-tab');
    tab.textContent = 'B';
    const panel = document.createElement('und-tab-panel');
    panel.textContent = 'Panel B';
    el.append(tab, panel);
    await vi.waitFor(() => expect(tab.getAttribute('aria-controls')).toBe(panel.id));
    expect(panel.hidden).toBe(true);
    expectNoBrokenIdRefs(el);
  });

  it('ships forced-colors, reduced-motion and coarse-pointer styles', () => {
    const text = `${tabsStyles.cssText}${tabStyles.cssText}${tabPanelStyles.cssText}`;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (pointer: coarse)');
  });

  it('shows a 2px focus ring on keyboard focus', async () => {
    const el = await mount();
    el.parentElement!.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    const tab = tabsOf(el)[0]!;
    expect(tab.matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(tab).outlineStyle).toBe('solid');
    expect(getComputedStyle(tab).outlineWidth).toBe('2px');
  });
});

describe('und-tabs parity features', () => {
  it('fills the width with layout="fill"', async () => {
    const el = await fixture<UndTabs>(
      html`<und-tabs layout="fill" style="inline-size: 400px">
        <und-tab value="a">A</und-tab>
        <und-tab value="b">B</und-tab>
      </und-tabs>`,
    );
    await settled(el);
    const [a, b] = tabsOf(el) as [UndTab, UndTab];
    expect(
      Math.abs(a.getBoundingClientRect().width - b.getBoundingClientRect().width),
    ).toBeLessThan(1);
    expect(a.getBoundingClientRect().width).toBeGreaterThan(150);
  });

  it('selects through a menu tab and shows the chosen label', async () => {
    const el = await fixture<UndTabs>(
      html`<und-tabs value="home">
        <und-tab value="home">Home</und-tab>
        <und-tab menu label="More">
          <und-menu-item slot="menu" value="billing">Billing</und-menu-item>
        </und-tab>
      </und-tabs>`,
    );
    await settled(el);
    const menuTab = tabsOf(el)[1]!;
    expect(menuTab.selected).toBe(false);
    menuTab.dispatchEvent(
      new CustomEvent('und-tab-menu-select', { bubbles: true, detail: { value: 'billing' } }),
    );
    await settled(el);
    expect(el.value).toBe('billing');
    expect(menuTab.selected).toBe(true);
    expect(menuTab.shadowRoot!.querySelector('.label')!.textContent).toBe('Billing');
  });
});

describe('und-tabs navigation pattern (Astryx default)', () => {
  const strip = (): TemplateResult =>
    html`<und-tabs value="home">
      <und-tab value="home">Home</und-tab>
      <und-tab value="projects">Projects</und-tab>
      <und-tab value="settings">Settings</und-tab>
    </und-tabs>`;

  it('is a nav landmark of buttons marked aria-current, without axe violations', async () => {
    const el = await fixture<UndTabs>(strip());
    await settled(el);
    const nav = el.shadowRoot!.querySelector('nav')!;
    expect(nav.getAttribute('aria-label')).toBe('Tabs');
    expect(nav.hasAttribute('aria-orientation')).toBe(false);
    expect(el.shadowRoot!.querySelector('[role="tablist"]')).toBeNull();
    const [home, projects] = tabsOf(el);
    expect(home!.getAttribute('role')).toBe('button');
    expect(home!.getAttribute('aria-current')).toBe('true');
    expect(home!.hasAttribute('aria-selected')).toBe(false);
    expect(projects!.hasAttribute('aria-current')).toBe(false);
    await expectNoAxeViolations(el);
  });

  it('activates manually: arrows (both axes) move focus; Enter selects', async () => {
    const el = await fixture<UndTabs>(strip());
    await settled(el);
    tabsOf(el)[0]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    await settled(el);
    expect(focused()).toBe('Projects');
    expect(el.value).toBe('home');
    expect(tabsOf(el)[1]!.tabIndex).toBe(0);
    await userEvent.keyboard('{ArrowDown}');
    expect(focused()).toBe('Settings');
    await userEvent.keyboard('{Enter}');
    await settled(el);
    expect(el.value).toBe('settings');
    expect(tabsOf(el)[2]!.getAttribute('aria-current')).toBe('true');
  });

  it('uses the tabs pattern with pattern="tabs" even without panels', async () => {
    const el = await fixture<UndTabs>(
      html`<und-tabs pattern="tabs" label="Views"
        ><und-tab>A</und-tab><und-tab>B</und-tab></und-tabs
      >`,
    );
    await settled(el);
    await expectRoleAndName(el, 'tablist', 'Views');
    expect(tabsOf(el)[0]!.getAttribute('aria-selected')).toBe('true');
  });

  it('keeps tab widths when the selection moves (bold label reserved)', async () => {
    const el = await fixture<UndTabs>(strip());
    await settled(el);
    const widths = (): number[] => tabsOf(el).map((t) => t.getBoundingClientRect().width);
    const before = widths();
    el.value = 'projects';
    await settled(el);
    const after = widths();
    after.forEach((w, i) => expect(Math.abs(w - before[i]!)).toBeLessThan(0.5));
  });
});
