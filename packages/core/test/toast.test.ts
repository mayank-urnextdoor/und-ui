import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';
import { toast, type UndToast, type UndToaster } from '../src/toast.js';

// Overlay tests run with reduced motion by default: zero durations, so no
// assertion waits on an animation timeline (which stalls in a loaded
// browser). Tests about motion switch to no-preference explicitly.
beforeEach(() => commands.undEmulateMedia({ reducedMotion: 'reduce' }));

afterEach(async () => {
  cleanupFixtures();
  for (const region of document.querySelectorAll('und-toaster')) region.remove();
  destroyLiveRegions();
  await commands.undEmulateMedia({ reducedMotion: null });
});

const region = (politeness = 'polite') =>
  document.querySelector(`[data-und-live-region="${politeness}"]`);

const gone = (el: Element) => vi.waitFor(() => expect(el.isConnected).toBe(false));

describe('und-toaster and und-toast', () => {
  it('is a labelled region whose toasts are announced once through the live region', async () => {
    const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
    expect(toaster.getAttribute('role')).toBe('region');
    expect(toaster.getAttribute('aria-label')).toBe('Notifications');
    expect(toaster.getAttribute('aria-keyshortcuts')).toBe('F8');
    expect(toaster.matches(':popover-open')).toBe(false);

    const el = toast({ label: 'Saved', description: 'Your draft is safe.' }, toaster);
    await el.updateComplete;
    expect(toaster.matches(':popover-open')).toBe(true);
    await vi.waitFor(() => expect(region()?.textContent).toBe('Saved. Your draft is safe.'));

    toast({ label: 'Upload failed', tone: 'danger', priority: 'assertive' }, toaster);
    await vi.waitFor(() => expect(region('assertive')?.textContent).toBe('Upload failed'));
    // Contrast is checked once every toast has finished fading in.
    await vi.waitFor(() => expect(toaster.getAnimations({ subtree: true })).toHaveLength(0), {
      timeout: 4000,
    });
    await expectNoAxeViolations(toaster);
  });

  it('auto-dismisses after its duration and pauses while hovered', async () => {
    const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
    const el = toast({ label: 'Copied', duration: 300 }, toaster);
    await el.updateComplete;
    const pointer = (type: string): boolean =>
      el.dispatchEvent(
        new PointerEvent(type, { bubbles: true, composed: true, pointerType: 'mouse' }),
      );
    pointer('pointerover');
    await new Promise((resolve) => setTimeout(resolve, 500));
    expect(el.isConnected).toBe(true);
    pointer('pointerout');
    await gone(el);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(false));
  });

  it('keeps toasts with an action until closed, and runs the action', async () => {
    const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
    const onAction = vi.fn();
    const el = toast({ label: 'Message archived', action: { label: 'Undo', onAction } }, toaster);
    await el.updateComplete;
    expect(el.effectiveDuration).toBe(0);
    await userEvent.click(el.querySelector('button')!);
    expect(onAction).toHaveBeenCalledTimes(1);
    await gone(el);
  });

  it('moves focus to the newest toast with F8; Escape dismisses and focus returns', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="work">Work</button>
        <und-toaster></und-toaster>
      </div>`,
    );
    const toaster = wrapper.querySelector<UndToaster>('und-toaster')!;
    const first = toast({ label: 'One', duration: 0 }, toaster);
    const second = toast({ label: 'Two', duration: 0 }, toaster);
    await second.updateComplete;
    const work = wrapper.querySelector<HTMLButtonElement>('#work')!;
    work.focus();
    await userEvent.keyboard('{F8}');
    expect(document.activeElement).toBe(second);
    await userEvent.keyboard('{Escape}');
    // Focus moves to the remaining toast, then back to where it was.
    expect(document.activeElement).toBe(first);
    await userEvent.keyboard('{Escape}');
    expect(document.activeElement).toBe(work);
    await gone(first);
  });

  it('closes with its close button', async () => {
    const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
    const el = toast({ label: 'Done', duration: 0 }, toaster);
    await el.updateComplete;
    const reasons: string[] = [];
    el.addEventListener('und-dismiss', (event) =>
      reasons.push((event as CustomEvent<{ reason: string }>).detail.reason),
    );
    const close = el.shadowRoot!.querySelector<HTMLButtonElement>('[part="close-button"]')!;
    expect(close.getAttribute('aria-label')).toBe('Close');
    await userEvent.click(close);
    await gone(el);
    expect(reasons).toEqual(['close-button']);
  });

  it('dismisses on a horizontal swipe but not on a short drag', async () => {
    const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
    const el = toast({ label: 'Swipe me', duration: 0 }, toaster);
    await el.updateComplete;
    await vi.waitFor(() => expect(Number(getComputedStyle(el).opacity)).toBeGreaterThan(0.99));
    const rect = el.getBoundingClientRect();
    const y = rect.top + rect.height / 2;
    const drag = (dx: number): void => {
      const init = { bubbles: true, pointerId: 7, pointerType: 'touch', button: 0, clientY: y };
      el.dispatchEvent(new PointerEvent('pointerdown', { ...init, clientX: rect.left + 10 }));
      el.dispatchEvent(
        new PointerEvent('pointermove', { ...init, clientX: rect.left + 10 + dx / 2 }),
      );
      el.dispatchEvent(new PointerEvent('pointermove', { ...init, clientX: rect.left + 10 + dx }));
      el.dispatchEvent(new PointerEvent('pointerup', { ...init, clientX: rect.left + 10 + dx }));
    };
    drag(30);
    expect(el.hasAttribute('data-closing')).toBe(false);
    drag(rect.width * 0.6);
    expect(el.hasAttribute('data-closing')).toBe(true);
    await gone(el);
  });

  it('declares toasts in markup, with tones and no movement under reduced motion', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const toaster = await fixture<UndToaster>(
      html`<und-toaster placement="top-center" label="Alerts">
        <und-toast tone="success" label="Published" duration="0">Your post is live.</und-toast>
      </und-toaster>`,
    );
    const el = toaster.querySelector<UndToast>('und-toast')!;
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
    expect(toaster.getAttribute('aria-label')).toBe('Alerts');
    await vi.waitFor(() => expect(getComputedStyle(el).transitionDuration).toMatch(/^0s(, 0s)*$/));
    expect(toaster.getBoundingClientRect().top).toBe(0);
    await expectNoAxeViolations(toaster);
  });
});
