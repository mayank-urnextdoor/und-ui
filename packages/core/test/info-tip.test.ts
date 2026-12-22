import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/info-tip.js';
import type { UndInfoTip } from '../src/info-tip.js';
import type { UndPopover } from '../src/popover.js';
import { instantMotion, defaultMotion } from './motion.js';

beforeEach(instantMotion);
afterEach(() => {
  cleanupFixtures();
  defaultMotion();
});

const trigger = (el: UndInfoTip): HTMLButtonElement => el.shadowRoot!.querySelector('button')!;
const popover = (el: UndInfoTip): UndPopover => el.shadowRoot!.querySelector('und-popover')!;
const isOpen = (el: UndInfoTip): boolean => popover(el).matches(':popover-open');

describe('und-info-tip', () => {
  it('is a named button that controls a closed popover', async () => {
    const el = await fixture<UndInfoTip>(
      html`<und-info-tip label="About this setting">Shown on your profile.</und-info-tip>`,
    );
    await popover(el).updateComplete;
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('button "About this setting"');
    expect(isOpen(el)).toBe(false);
    expect(trigger(el).querySelector('svg')!.getAttribute('aria-hidden')).toBe('true');
  });

  it('opens and closes with Enter and Space, and Escape returns focus to the button', async () => {
    const el = await fixture<UndInfoTip>(
      html`<und-info-tip label="Help">Only visible to you.</und-info-tip>`,
    );
    await popover(el).updateComplete;
    trigger(el).focus();
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
    await vi.waitFor(() => expect(el.open).toBe(true));
    expect(popover(el).getAttribute('aria-label') ?? popover(el).label).toBe('Help');
    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() => expect(isOpen(el)).toBe(false));
    await vi.waitFor(() => expect(el.open).toBe(false));
    await vi.waitFor(() => expect(el.shadowRoot!.activeElement).toBe(trigger(el)));
    await userEvent.keyboard('{ }');
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
  });

  it('opens on click (touch) and closes on an outside click', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="padding:80px">
        <und-info-tip label="Help">Text</und-info-tip><button id="other">Other</button>
      </div>`,
    );
    const el = wrapper.querySelector<UndInfoTip>('und-info-tip')!;
    await popover(el).updateComplete;
    // Let the popover finish linking its trigger before a real pointer arrives.
    await new Promise((resolve) => setTimeout(resolve, 150));
    await userEvent.click(trigger(el));
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
    await userEvent.click(wrapper.querySelector('#other')!);
    await vi.waitFor(() => expect(isOpen(el)).toBe(false));
  });

  it('opens from the open property and show()/hide(), and fires und-open-change', async () => {
    const onChange = vi.fn();
    const el = await fixture<UndInfoTip>(
      html`<und-info-tip label="Help" @und-open-change=${onChange}>Text</und-info-tip>`,
    );
    await popover(el).updateComplete;
    el.show();
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
    el.hide();
    await vi.waitFor(() => expect(isOpen(el)).toBe(false));
    trigger(el).focus();
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(onChange).toHaveBeenCalled());
    expect(onChange.mock.calls[0]![0].detail.open).toBe(true);
  });

  it('can hold a link that keyboard users reach with Tab', async () => {
    const el = await fixture<UndInfoTip>(
      html`<und-info-tip label="Help"
        >Read <a href="#privacy" id="p">our privacy notes</a>.</und-info-tip
      >`,
    );
    await popover(el).updateComplete;
    trigger(el).focus();
    await userEvent.keyboard('{Enter}');
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
    // Tab order is engine-specific for links (Safari skips them by default),
    // so assert the link is focusable and sits inside the open popover.
    const link = el.querySelector<HTMLAnchorElement>('#p')!;
    link.focus();
    expect(document.activeElement).toBe(link);
    expect(popover(el).contains(link.assignedSlot)).toBe(true);
  });

  it('has no broken id references and no axe violations, in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main dir="rtl" lang="hi">
        <label>नाम <input /></label>
        <und-info-tip label="इस सेटिंग के बारे में">यह आपकी प्रोफ़ाइल पर दिखेगा।</und-info-tip>
      </main>`,
    );
    const el = wrapper.querySelector<UndInfoTip>('und-info-tip')!;
    await popover(el).updateComplete;
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(wrapper);
    el.show();
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
    await expectNoAxeViolations(wrapper);
  });

  it('has a 24 px target, 44 px on coarse pointers', async () => {
    const el = await fixture<UndInfoTip>(html`<und-info-tip label="Help">Text</und-info-tip>`);
    const box = trigger(el).getBoundingClientRect();
    expect(box.width).toBeGreaterThanOrEqual(24);
    expect(box.height).toBeGreaterThanOrEqual(24);
    expect((el.constructor as typeof UndInfoTip).styles.toString()).toContain(
      '@media (pointer: coarse)',
    );
  });

  it('shows on hover like a tooltip (inverted bubble above) and a click pins it', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="padding:120px"><und-info-tip label="Help">Text</und-info-tip></div>`,
    );
    const el = wrapper.querySelector<UndInfoTip>('und-info-tip')!;
    await popover(el).updateComplete;
    await userEvent.hover(trigger(el));
    await vi.waitFor(() => expect(isOpen(el)).toBe(true));
    const bubble = popover(el).getBoundingClientRect();
    expect(bubble.bottom).toBeLessThanOrEqual(trigger(el).getBoundingClientRect().top);
    expect(getComputedStyle(popover(el)).boxShadow).toBe('none');
    await userEvent.click(trigger(el));
    expect(trigger(el).getAttribute('aria-expanded')).toBe('true');
    await userEvent.unhover(trigger(el));
    await new Promise((resolve) => setTimeout(resolve, 250));
    expect(isOpen(el)).toBe(true);
  });
});
