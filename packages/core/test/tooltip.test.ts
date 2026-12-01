import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/dialog.js';
import '../src/tooltip.js';
import type { UndDialog } from '../src/dialog.js';
import type { UndTooltip } from '../src/tooltip.js';

// Overlay tests run with reduced motion by default: zero durations, so no
// assertion waits on an animation timeline (which stalls in a loaded
// browser). Tests about motion switch to no-preference explicitly.
beforeEach(() => commands.undEmulateMedia({ reducedMotion: 'reduce' }));

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null });
});

const isOpen = (el: Element): boolean => el.matches(':popover-open');

const scene = () =>
  fixture<HTMLDivElement>(
    html`<div style="padding: 80px">
      <button type="button" id="before">Before</button>
      <button type="button" id="save" aria-label="Save">💾</button>
      <und-tooltip for="save" open-delay="50" close-delay="50">Saves a draft (Ctrl+S)</und-tooltip>
      <p id="away">Away</p>
    </div>`,
  );

describe('und-tooltip', () => {
  it('describes its trigger without naming it', async () => {
    const wrapper = await scene();
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    const trigger = wrapper.querySelector('#save')!;
    expect(tooltip.getAttribute('role')).toBe('tooltip');
    expect(tooltip.id).toMatch(/^und-tooltip-\d+$/);
    expect(trigger.getAttribute('aria-describedby')).toBe(tooltip.id);
    expect(trigger.getAttribute('aria-label')).toBe('Save');
    expectNoBrokenIdRefs(wrapper);
    await expectNoAxeViolations(wrapper);
  });

  it('shows on keyboard focus at once and hides on blur', async () => {
    const wrapper = await scene();
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(isOpen(tooltip)).toBe(true);
    // Check contrast after the fade-in, not mid-animation.
    await vi.waitFor(() => expect(tooltip.getAnimations()).toHaveLength(0));
    await expectNoAxeViolations(wrapper);
    await userEvent.keyboard('{Tab}');
    expect(isOpen(tooltip)).toBe(false);
  });

  it('closes on Escape without moving focus', async () => {
    const wrapper = await scene();
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(isOpen(tooltip)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(tooltip)).toBe(false);
    expect(document.activeElement?.id).toBe('save');
  });

  it('shows on hover after the delay, stays while hovered, hides after leaving', async () => {
    const wrapper = await scene();
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    // Long enough that a slow hover round-trip cannot outlast it.
    tooltip.openDelay = 1500;
    // Let the skip-delay window of earlier tooltips expire.
    await new Promise((resolve) => setTimeout(resolve, 350));
    await userEvent.hover(wrapper.querySelector('#save')!);
    expect(isOpen(tooltip)).toBe(false);
    await vi.waitFor(() => expect(isOpen(tooltip)).toBe(true), { timeout: 4000 });
    // The pointer can move onto the tooltip (WCAG 1.4.13 hoverable).
    await userEvent.hover(tooltip);
    await new Promise((resolve) => setTimeout(resolve, 120));
    expect(isOpen(tooltip)).toBe(true);
    await userEvent.hover(wrapper.querySelector('#away')!);
    await vi.waitFor(() => expect(isOpen(tooltip)).toBe(false));
  });

  it('closes the tooltip before a dialog on Escape', async () => {
    const dialog = await fixture<UndDialog>(
      html`<und-dialog label="Editor">
        <button type="button" id="bold" aria-label="Bold">B</button>
        <und-tooltip for="bold">Bold (Ctrl+B)</und-tooltip>
      </und-dialog>`,
    );
    const tooltip = dialog.querySelector<UndTooltip>('und-tooltip')!;
    dialog.open = true;
    await dialog.updateComplete;
    // Initial focus is programmatic; tab away and back to get keyboard focus.
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('bold');
    expect(isOpen(tooltip)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(tooltip)).toBe(false);
    expect(dialog.open).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(dialog.open).toBe(false);
  });

  it('describes an und-button trigger through element reflection', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-button id="share">Share</und-button>
        <und-tooltip for="share">Copies a link</und-tooltip>
      </div>`,
    );
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    const control = wrapper.querySelector('und-button')!.shadowRoot!.querySelector('button')!;
    expect(control.ariaDescribedByElements).toEqual([tooltip]);
    expectNoBrokenIdRefs(wrapper);
  });

  it('warns when the trigger has no name of its own', async () => {
    await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="icon"><svg aria-hidden="true" width="8" height="8"></svg></button>
        <und-tooltip for="icon">Settings</und-tooltip>
      </div>`,
    );
    const warn = vi.mocked(console.warn);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('does not name it'));
    warn.mockClear();
  });

  it('skips the delay when moving quickly from one tooltip to the next', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="padding: 80px">
        <button type="button" id="cut">Cut</button>
        <und-tooltip for="cut" open-delay="400" close-delay="0">Ctrl+X</und-tooltip>
        <button type="button" id="copy">Copy</button>
        <und-tooltip for="copy" open-delay="400">Ctrl+C</und-tooltip>
      </div>`,
    );
    const [cut, copy] = wrapper.querySelectorAll<UndTooltip>('und-tooltip');
    cut!.open = true;
    await cut!.updateComplete;
    await userEvent.hover(wrapper.querySelector('#copy')!);
    await vi.waitFor(() => expect(isOpen(cut!)).toBe(false));
    // Opens well before its 400 ms delay.
    await vi.waitFor(() => expect(isOpen(copy!)).toBe(true), { timeout: 250 });
  });

  it('does not show while disabled, and can be opened from code', async () => {
    const wrapper = await scene();
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    tooltip.open = true;
    await tooltip.updateComplete;
    expect(isOpen(tooltip)).toBe(true);
    tooltip.disabled = true;
    await tooltip.updateComplete;
    await tooltip.updateComplete;
    expect(isOpen(tooltip)).toBe(false);
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(isOpen(tooltip)).toBe(false);
  });

  it('fades in at the tooltip duration, instantly under reduced motion', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'no-preference' });
    const wrapper = await scene();
    const tooltip = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    tooltip.open = true;
    await tooltip.updateComplete;
    await vi.waitFor(() => expect(getComputedStyle(tooltip).animationDuration).toBe('0.175s'));
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(tooltip).animationDuration).toBe('0s'));
  });
});
