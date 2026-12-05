import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/swipe.js';
import type { UndSwipe } from '../src/swipe.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const surface = (el: UndSwipe): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>('.surface')!;
const panel = (el: UndSwipe, side: string): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>(`.panel.${side}`)!;

const row = (): Promise<UndSwipe> =>
  fixture<HTMLDivElement>(
    html`<div style="inline-size:360px">
      <und-swipe style="--und-duration-fast:0s">
        <und-swipe-action slot="leading" variant="accent">Pin</und-swipe-action>
        <und-swipe-action slot="trailing" variant="neutral">Mute</und-swipe-action>
        <und-swipe-action slot="trailing" variant="danger">Delete</und-swipe-action>
        <div style="padding:12px"><a href="#row">Asha Rao</a></div>
      </und-swipe>
    </div>`,
  ).then(async (w) => {
    const el = w.querySelector('und-swipe') as UndSwipe;
    await el.updateComplete;
    return el;
  });

/** Dispatches pointer events with a pen or touch pointer on the surface. */
async function drag(el: UndSwipe, dx: number, pointerType = 'touch', dy = 0): Promise<void> {
  const target = surface(el);
  const box = target.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const init = { pointerId: 7, pointerType, isPrimary: true, bubbles: true, composed: true };
  target.dispatchEvent(new PointerEvent('pointerdown', { ...init, clientX: x, clientY: y }));
  const steps = 6;
  for (let i = 1; i <= steps; i += 1) {
    await new Promise((resolve) => setTimeout(resolve, 40));
    target.dispatchEvent(
      new PointerEvent('pointermove', {
        ...init,
        clientX: x + (dx * i) / steps,
        clientY: y + (dy * i) / steps,
      }),
    );
  }
  target.dispatchEvent(
    new PointerEvent('pointerup', { ...init, clientX: x + dx, clientY: y + dy }),
  );
}

describe('und-swipe', () => {
  it('rests closed: panels are inert so no hidden action is a tab stop', async () => {
    const el = await row();
    expect(el.open).toBeNull();
    expect(panel(el, 'leading').hasAttribute('inert')).toBe(true);
    expect(panel(el, 'trailing').hasAttribute('inert')).toBe(true);
    expect(getComputedStyle(panel(el, 'trailing')).visibility).toBe('hidden');
    expect(surface(el).style.transform).toBe('');
  });

  it('a touch drag toward the inline start uncovers the trailing actions and rests open', async () => {
    const el = await row();
    const onChange = vi.fn();
    el.addEventListener('und-swipe-change', (e) => onChange((e as CustomEvent).detail));
    await drag(el, -200);
    await vi.waitFor(() => expect(el.open).toBe('trailing'));
    await el.updateComplete;
    const width = panel(el, 'trailing').getBoundingClientRect().width;
    expect(width).toBeGreaterThan(0);
    expect(
      Math.round(surface(el).getBoundingClientRect().left - el.getBoundingClientRect().left),
    ).toBe(-Math.round(width));
    expect(panel(el, 'trailing').hasAttribute('inert')).toBe(false);
    expect(onChange).toHaveBeenCalledWith({ open: 'trailing' });
  });

  it('a drag toward the inline end uncovers the leading actions', async () => {
    const el = await row();
    await drag(el, 200);
    await vi.waitFor(() => expect(el.open).toBe('leading'));
  });

  it('a short drag springs back', async () => {
    const el = await row();
    await drag(el, -20);
    await el.updateComplete;
    expect(el.open).toBeNull();
    expect(surface(el).getBoundingClientRect().left).toBe(el.getBoundingClientRect().left);
  });

  it('a mouse drag never swipes', async () => {
    const el = await row();
    await drag(el, -200, 'mouse');
    await el.updateComplete;
    expect(el.open).toBeNull();
  });

  it('a mostly vertical drag stays the scroller', async () => {
    const el = await row();
    await drag(el, -30, 'touch', 120);
    await el.updateComplete;
    expect(el.open).toBeNull();
  });

  it('mirrors in RTL: the inline start is on the right', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size:360px">
        <und-swipe style="--und-duration-fast:0s"
          ><und-swipe-action slot="trailing">Delete</und-swipe-action>
          <div style="padding:12px">صف</div></und-swipe
        >
      </div>`,
    );
    const el = wrapper.querySelector('und-swipe') as UndSwipe;
    await el.updateComplete;
    await drag(el, 200);
    await vi.waitFor(() => expect(el.open).toBe('trailing'));
    expect(surface(el).getBoundingClientRect().left).toBeGreaterThan(
      el.getBoundingClientRect().left,
    );
  });

  it('an action click emits und-swipe-action and closes the row', async () => {
    const el = await row();
    el.open = 'trailing';
    await el.updateComplete;
    const onAction = vi.fn();
    el.addEventListener('und-swipe-action', (e) => {
      const { side, action } = (e as CustomEvent).detail;
      onAction(side, action.textContent);
    });
    el.querySelector<HTMLElement>('und-swipe-action[variant="danger"]')!.click();
    await el.updateComplete;
    expect(onAction).toHaveBeenCalledWith('trailing', 'Delete');
    expect(el.open).toBeNull();
  });

  it('a tap on an open row closes it and activates nothing', async () => {
    const el = await row();
    el.open = 'trailing';
    await el.updateComplete;
    const onClick = vi.fn();
    el.querySelector('a')!.addEventListener('click', onClick);
    el.querySelector('a')!.click();
    await el.updateComplete;
    expect(onClick).not.toHaveBeenCalled();
    expect(el.open).toBeNull();
  });

  it('Escape and a press elsewhere close an open row', async () => {
    const el = await row();
    el.open = 'leading';
    await el.updateComplete;
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBeNull();
    el.open = 'trailing';
    await el.updateComplete;
    document.body.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }),
    );
    await el.updateComplete;
    expect(el.open).toBeNull();
  });

  it('a trackpad two-finger swipe drags the row; mouse wheel notches do not', async () => {
    const el = await row();
    const notch = new WheelEvent('wheel', {
      deltaX: 120,
      deltaY: 0,
      bubbles: true,
      cancelable: true,
    });
    el.dispatchEvent(notch);
    expect(notch.defaultPrevented).toBe(false);
    for (let i = 0; i < 8; i += 1) {
      el.dispatchEvent(
        new WheelEvent('wheel', { deltaX: 30, deltaY: 1, bubbles: true, cancelable: true }),
      );
    }
    await vi.waitFor(() => expect(el.open).toBe('trailing'));
  });

  it('commit behavior runs the outermost action on a long swipe', async () => {
    const el = await row();
    el.behavior = 'commit';
    await el.updateComplete;
    const onAction = vi.fn();
    el.addEventListener('und-swipe-action', (e) =>
      onAction((e as CustomEvent).detail.action.textContent),
    );
    await drag(el, -340);
    await vi.waitFor(() => expect(onAction).toHaveBeenCalledWith('Delete'));
    expect(el.open).toBeNull();
  });

  it('disabled turns the gesture off', async () => {
    const el = await row();
    el.disabled = true;
    await el.updateComplete;
    await drag(el, -200);
    await el.updateComplete;
    expect(el.open).toBeNull();
  });

  it('has no transition with reduced motion and exposes actions with forced colors', async () => {
    const el = await row();
    await emulateMedia({ reducedMotion: 'reduce' });
    expect(getComputedStyle(surface(el)).transitionDuration).toBe('0s');
    await emulateMedia({ forcedColors: 'active' });
    el.open = 'trailing';
    await el.updateComplete;
    const action = el.querySelector('und-swipe-action')!;
    expect(action.shadowRoot!.querySelector('button')).not.toBeNull();
  });

  it('has no axe violations open, in Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi" style="inline-size:360px">
        <und-swipe open="trailing"
          ><und-swipe-action slot="trailing" variant="danger">हटाएँ</und-swipe-action>
          <div style="padding:12px"><a href="#r">आशा राव</a></div></und-swipe
        >
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
