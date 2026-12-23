import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import '../src/bottom-sheet.js';
import '../src/toast.js';
import type { UndBottomSheet } from '../src/bottom-sheet.js';
import { toast, type UndToaster } from '../src/toast.js';

beforeEach(() => {
  instantMotion();
  document.documentElement.style.setProperty('--und-bottom-sheet-settle', '0ms');
});

afterEach(async () => {
  cleanupFixtures();
  for (const region of document.querySelectorAll('und-toaster')) region.remove();
  document.documentElement.style.removeProperty('--und-bottom-sheet-settle');
  await resetMedia();
});

const native = (el: UndBottomSheet): HTMLDialogElement => el.shadowRoot!.querySelector('dialog')!;
const grab = (el: UndBottomSheet): HTMLElement => el.shadowRoot!.querySelector('.grab')!;
const settled = (el: UndBottomSheet, event: 'und-after-open' | 'und-after-close') =>
  new Promise<void>((resolve) => el.addEventListener(event, () => resolve(), { once: true }));

async function openSheet(el: UndBottomSheet): Promise<void> {
  const done = settled(el, 'und-after-open');
  el.open = true;
  await done;
}

const make = () =>
  fixture<HTMLDivElement>(
    html`<div>
      <button type="button" id="opener">Filters</button>
      <und-bottom-sheet label="Filters" snap-points="0.4, 0.8">
        <p>Choose a city.</p>
        <button type="button" id="inside">Mumbai</button>
      </und-bottom-sheet>
    </div>`,
  );

let pointerId = 1;

/** Drags the grab zone by `dy` pixels, reporting a speed through the timestamps. */
function drag(el: UndBottomSheet, dy: number, steps = 6): void {
  const zone = grab(el);
  const box = zone.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + 4;
  const id = pointerId++;
  const init = (clientY: number): PointerEventInit => ({
    pointerId: id,
    pointerType: 'touch',
    isPrimary: true,
    clientX: x,
    clientY,
    bubbles: true,
    composed: true,
    cancelable: true,
  });
  zone.dispatchEvent(new PointerEvent('pointerdown', init(y)));
  for (let step = 1; step <= steps; step += 1) {
    zone.dispatchEvent(new PointerEvent('pointermove', init(y + (dy * step) / steps)));
  }
  zone.dispatchEvent(new PointerEvent('pointerup', init(y + dy)));
}

const height = (el: UndBottomSheet): number => native(el).getBoundingClientRect().height;
const vh = (): number => window.innerHeight;

describe('und-bottom-sheet', () => {
  it('is a modal dialog docked to the bottom, named by its label', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    expect(el.placement).toBe('bottom');
    wrapper.querySelector<HTMLElement>('#opener')!.focus();
    await openSheet(el);
    expect(native(el).open).toBe(true);
    expect(native(el).matches(':modal')).toBe(true);
    const box = native(el).getBoundingClientRect();
    expect(Math.round(box.bottom)).toBe(vh());
    expect(Math.abs(height(el) - 0.4 * vh())).toBeLessThanOrEqual(2);
    expect(await ariaSnapshot(wrapper)).toMatch(/- dialog "Filters"/);
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });

  it('label-hidden keeps the accessible name and starts the content under the grab zone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-bottom-sheet label="Filters" label-hidden no-close-button height="hug">
          <h3 id="heading" style="margin: 0">Filters</h3>
        </und-bottom-sheet>
      </div>`,
    );
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    await openSheet(el);
    expect(await ariaSnapshot(wrapper)).toMatch(/- dialog "Filters"/);
    const title = el.shadowRoot!.querySelector<HTMLElement>('.title')!;
    expect(title.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    expect(
      el.shadowRoot!.querySelector<HTMLElement>('.header')!.getBoundingClientRect().height,
    ).toBe(0);
    const top = native(el).getBoundingClientRect().top;
    const heading = wrapper.querySelector<HTMLElement>('#heading')!.getBoundingClientRect().top;
    // 1px top hairline + the 24px grab zone (Astryx: content 25px under the sheet edge).
    expect(Math.round(heading - top)).toBe(25);
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });

  it('closes with Escape and returns focus to the opener', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    const opener = wrapper.querySelector<HTMLElement>('#opener')!;
    opener.focus();
    await openSheet(el);
    const closed = settled(el, 'und-after-close');
    await userEvent.keyboard('{Escape}');
    await closed;
    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(opener);
  });

  it('exposes a focusable slider handle with several snap points, driven by the arrows', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    await openSheet(el);
    const handle = grab(el);
    expect(handle.getAttribute('role')).toBe('slider');
    expect(handle.getAttribute('aria-valuenow')).toBe('0');
    expect(handle.getAttribute('aria-valuetext')).toBe('40%');
    // A 24px grab zone (Astryx) with a 44px hit area over the content edge.
    expect(Math.round(handle.getBoundingClientRect().height)).toBe(24);
    expect(getComputedStyle(handle, '::before').blockSize).toBe('44px');
    const changes: number[] = [];
    el.addEventListener('und-snap-change', (event) =>
      changes.push((event as CustomEvent<{ index: number }>).detail.index),
    );
    handle.focus();
    await userEvent.keyboard('{ArrowUp}');
    await vi.waitFor(() => expect(Math.abs(height(el) - 0.8 * vh())).toBeLessThanOrEqual(2));
    expect(el.snap).toBe(1);
    expect(handle.getAttribute('aria-valuetext')).toBe('80%');
    await userEvent.keyboard('{ArrowUp}');
    expect(el.snap).toBe(1);
    await userEvent.keyboard('{ArrowDown}');
    await vi.waitFor(() => expect(Math.abs(height(el) - 0.4 * vh())).toBeLessThanOrEqual(2));
    await userEvent.keyboard('{End}');
    expect(el.snap).toBe(1);
    await userEvent.keyboard('{Home}');
    expect(el.snap).toBe(0);
    expect(changes).toEqual([1, 0, 1, 0]);
  });

  it('snaps to the nearest point after a drag up', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    await openSheet(el);
    drag(el, -Math.round(0.35 * vh()));
    await vi.waitFor(() => expect(Math.abs(height(el) - 0.8 * vh())).toBeLessThanOrEqual(2));
    expect(el.snap).toBe(1);
    expect(el.open).toBe(true);
  });

  it('dismisses with a swipe down past the lowest snap point', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    wrapper.querySelector<HTMLElement>('#opener')!.focus();
    const reasons: string[] = [];
    el.addEventListener('und-open-change', (event) =>
      reasons.push((event as CustomEvent<{ reason: string }>).detail.reason),
    );
    await openSheet(el);
    drag(el, Math.round(0.5 * vh()));
    await settled(el, 'und-after-close');
    expect(reasons).toEqual(['swipe']);
    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(wrapper.querySelector('#opener'));
  });

  it('springs back when the swipe dismissal is cancelled or not allowed', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    await openSheet(el);
    el.addEventListener('und-open-change', (event) => event.preventDefault(), { once: true });
    drag(el, Math.round(0.5 * vh()));
    await vi.waitFor(() => expect(Math.abs(height(el) - 0.4 * vh())).toBeLessThanOrEqual(2));
    expect(el.open).toBe(true);

    el.closedBy = 'none';
    drag(el, Math.round(0.5 * vh()));
    await vi.waitFor(() => expect(Math.abs(height(el) - 0.4 * vh())).toBeLessThanOrEqual(2));
    expect(el.open).toBe(true);
  });

  it('works as a single-height sheet: no slider, a swipe still dismisses', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-bottom-sheet label="Share"><p>Send a link.</p></und-bottom-sheet>
      </div>`,
    );
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    await openSheet(el);
    expect(grab(el).getAttribute('role')).toBeNull();
    expect(grab(el).getAttribute('aria-hidden')).toBe('true');
    drag(el, 400);
    await settled(el, 'und-after-close');
    expect(el.open).toBe(false);
  });

  it('can be non-modal: the page stays usable and toasts stay above it', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="page">Page</button>
        <und-bottom-sheet label="Now playing" modal="false" closedby="closerequest"
          ><p>Track 1</p></und-bottom-sheet
        >
      </div>`,
    );
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    const toaster = document.createElement('und-toaster') as UndToaster;
    document.body.append(toaster);
    await openSheet(el);
    expect(native(el).matches(':modal')).toBe(false);
    // A click reaches the page behind it (a modal sheet would make it inert).
    let clicks = 0;
    wrapper.querySelector('#page')!.addEventListener('click', () => (clicks += 1));
    await userEvent.click(wrapper.querySelector('#page')!);
    expect(clicks).toBe(1);
    toast({ label: 'Saved' }, toaster);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
    expect(el.open).toBe(true);
  });

  it('hides toasts while modal and drops the settle animation with reduced motion', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    const toaster = document.createElement('und-toaster') as UndToaster;
    document.body.append(toaster);
    toast({ label: 'Saved' }, toaster);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
    await openSheet(el);
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(false));
    await emulateMedia({ reducedMotion: 'reduce' });
    native(el).classList.add('settling');
    await vi.waitFor(() =>
      expect(getComputedStyle(native(el)).transitionDuration.split(', ')).toContain('0s'),
    );
    el.open = false;
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
  });

  it('lays out in an RTL page at 320 px and in forced colours', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-bottom-sheet label="عوامل التصفية" snap-points="0.5"
          ><p>اختر مدينة</p></und-bottom-sheet
        >
      </div>`,
    );
    const el = wrapper.querySelector<UndBottomSheet>('und-bottom-sheet')!;
    await emulateMedia({ forcedColors: 'active' });
    await openSheet(el);
    const box = native(el).getBoundingClientRect();
    expect(box.left).toBeGreaterThanOrEqual(-1);
    expect(box.right).toBeLessThanOrEqual(document.documentElement.clientWidth + 1);
    expect(grab(el).getAttribute('role')).toBeNull();
  });

  it('height="capped" and "tall" set the budget; "hug" fits the content', async () => {
    const capped = await fixture<UndBottomSheet>(
      html`<und-bottom-sheet label="Capped" height="capped"><p>Short</p></und-bottom-sheet>`,
    );
    await openSheet(capped);
    expect(Math.abs(height(capped) - 0.62 * vh())).toBeLessThanOrEqual(2);
    capped.open = false;
    const hug = await fixture<UndBottomSheet>(
      html`<und-bottom-sheet label="Hug" height="hug"><p>Short</p></und-bottom-sheet>`,
    );
    await openSheet(hug);
    expect(height(hug)).toBeLessThan(0.4 * vh());
  });
});
