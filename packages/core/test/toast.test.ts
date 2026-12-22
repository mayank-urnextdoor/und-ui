import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';
import '../src/dialog.js';
import type { UndDialog } from '../src/dialog.js';
import { toast, type UndToast, type UndToaster } from '../src/toast.js';
import { containsComposed } from '../src/utils/ssr-safe.js';

beforeEach(instantMotion);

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

  it('keeps toasts hidden and paused behind an open modal, then shows them on top', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-dialog label="Confirm"><p>Body</p></und-dialog>
        <und-toaster></und-toaster>
      </div>`,
    );
    const dialog = wrapper.querySelector<UndDialog>('und-dialog')!;
    const toaster = wrapper.querySelector<UndToaster>('und-toaster')!;
    toast({ label: 'Before', duration: 0 }, toaster);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));

    // Opening a modal hides the region (it would be inert above the modal).
    dialog.open = true;
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(false));
    const queued = toast({ label: 'Saved', duration: 150 }, toaster);
    await new Promise((resolve) => setTimeout(resolve, 400));
    expect(queued.isConnected).toBe(true);
    expect(toaster.matches(':popover-open')).toBe(false);

    // Closing it re-shows the region at the top of the top layer. (Keep the
    // pointer off the region so hover does not pause the timer.)
    await userEvent.unhover(toaster);
    dialog.open = false;
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
    const rect = queued.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    expect(containsComposed(toaster, hit)).toBe(true);
    await gone(queued);
  });

  it('queues toasts raised while a light-DOM modal dialog is open', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <dialog aria-label="Native"><button type="button">OK</button></dialog>
        <und-toaster></und-toaster>
      </div>`,
    );
    const dialog = wrapper.querySelector('dialog')!;
    const toaster = wrapper.querySelector<UndToaster>('und-toaster')!;
    dialog.showModal();
    toast({ label: 'Queued', duration: 0 }, toaster);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(toaster.matches(':popover-open')).toBe(false);
    dialog.close();
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
  });

  describe('tones', () => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const channels = (color: string): number[] => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)];
    };
    const luminance = (color: string): number => {
      const [r, g, b] = channels(color).map((v) => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const contrast = (a: string, b: string): number => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi! + 0.05) / (lo! + 0.05);
    };

    /** The painted surface: the tint layer composited over the opaque base. */
    const surface = (style: CSSStyleDeclaration): string => {
      const base = channels(style.backgroundColor);
      const tint = (style.backgroundImage.match(/rgba?\([^)]*\)/) ?? [])[0];
      if (!tint) return style.backgroundColor;
      const [r, g, b, alpha = '1'] = tint.match(/[\d.]+/g)!;
      const mixed = [r, g, b].map((v, i) =>
        Math.round(Number(v) * Number(alpha) + base[i]! * (1 - Number(alpha))),
      );
      return `rgb(${mixed.join(', ')})`;
    };

    it('paints every tone with its own status colours that meet AA', async () => {
      const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
      const seen = new Set<string>();
      for (const tone of ['neutral', 'info', 'success', 'warning', 'danger'] as const) {
        const el = toast({ label: tone, tone, duration: 0 }, toaster);
        await el.updateComplete;
        const style = getComputedStyle(el);
        const bg = surface(style);
        seen.add(bg);
        expect(contrast(style.color, bg), tone).toBeGreaterThanOrEqual(4.5);
        // Danger paints a solid card (Astryx error-inverted); the other status tones are tinted and bordered.
        if (tone !== 'neutral' && tone !== 'danger') {
          expect(style.borderTopWidth, tone).toBe('1px');
          expect(style.borderTopColor, tone).toBe(style.color);
        }
      }
      expect(seen.size).toBe(5);
    });

    it('gives slotted controls the scheme of the card surface (inverted card: dark scheme)', async () => {
      const el = await fixture<UndToast>(
        html`<und-toast label="Item deleted" duration="0"
          ><button slot="action" class="probe">Undo</button></und-toast
        >`,
      );
      await el.updateComplete;
      expect(el.getAttribute('data-ink')).toBe('dark');
      const base = el.shadowRoot?.querySelector('.toast') as HTMLElement;
      expect(getComputedStyle(base).colorScheme).toBe('dark');
      el.variant = 'surface';
      await el.updateComplete;
      expect(el.getAttribute('data-ink')).toBe('light');
    });

    it('folds its row and takes back the toaster gap while it closes', async () => {
      const toaster = await fixture<UndToaster>(html`<und-toaster></und-toaster>`);
      const el = toast({ label: 'Saved', duration: 0 }, toaster);
      await el.updateComplete;
      el.toggleAttribute('data-closing', true);
      const style = getComputedStyle(el);
      expect(style.gridTemplateRows).toBe('0px');
      expect(style.marginBlockEnd).toBe('-8px');
    });
  });
});
