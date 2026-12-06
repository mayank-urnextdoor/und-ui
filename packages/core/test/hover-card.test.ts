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
import { instantMotion } from './motion.js';
import '../src/hover-card.js';
import type { UndHoverCard } from '../src/hover-card.js';

beforeEach(instantMotion);

afterEach(cleanupFixtures);

const isOpen = (el: Element): boolean => el.matches(':popover-open');

const build = () =>
  fixture<HTMLDivElement>(
    html`<div>
      <button type="button" id="trigger">Asha Rao</button>
      <und-hover-card label="Asha Rao, profile preview" open-delay="0" close-delay="0">
        <p>Asha Rao is a maintainer.</p>
        <button type="button" id="inside">View profile</button>
      </und-hover-card>
      <button type="button" id="after">After</button>
      <div
        id="park"
        style="position: fixed; inset-block-end: 0; inset-inline-end: 0; inline-size: 8px; block-size: 8px"
      ></div>
    </div>`,
  );

/**
 * Moves the real mouse to a corner away from the content: a pointer left over
 * the page by an earlier test would otherwise hover the new trigger (Firefox
 * dispatches pointer events when content appears under a still mouse).
 */
async function park(wrapper: HTMLElement): Promise<void> {
  await userEvent.hover(wrapper.querySelector('#park')!);
  await new Promise((resolve) => setTimeout(resolve, 60));
}

const make = async (): Promise<HTMLDivElement> => {
  const wrapper = await build();
  await park(wrapper);
  return wrapper;
};

const hover = (el: Element, type: 'pointerenter' | 'pointerleave', pointerType = 'mouse') =>
  el.dispatchEvent(new PointerEvent(type, { pointerType, bubbles: false }));

describe('und-hover-card', () => {
  it('opens on hover and closes on leave, pointing the trigger at the card', async () => {
    const wrapper = await make();
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    const trigger = wrapper.querySelector('#trigger')!;
    expect(trigger.getAttribute('aria-details')).toBe(card.id);
    expect(isOpen(card)).toBe(false);
    hover(trigger, 'pointerenter');
    await vi.waitFor(() => expect(isOpen(card)).toBe(true));
    expect(card.open).toBe(true);
    await expect.poll(() => card.getAnimations().length, { timeout: 4000 }).toBe(0);
    expect(await ariaSnapshot(wrapper)).toMatch(/- group "Asha Rao, profile preview"/);
    expectNoBrokenIdRefs(wrapper);
    await expectNoAxeViolations(wrapper);
    hover(trigger, 'pointerleave');
    await vi.waitFor(() => expect(isOpen(card)).toBe(false));
  });

  it('stays open while the pointer is on the card, so its links can be used', async () => {
    const wrapper = await make();
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    card.closeDelay = 80;
    const trigger = wrapper.querySelector('#trigger')!;
    hover(trigger, 'pointerenter');
    await vi.waitFor(() => expect(isOpen(card)).toBe(true));
    hover(trigger, 'pointerleave');
    hover(card, 'pointerenter');
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(isOpen(card)).toBe(true);
    hover(card, 'pointerleave');
    await vi.waitFor(() => expect(isOpen(card)).toBe(false));
  });

  it('waits for the open delay and ignores a pointer that leaves early', async () => {
    const wrapper = await make();
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    card.openDelay = 150;
    const trigger = wrapper.querySelector('#trigger')!;
    hover(trigger, 'pointerenter');
    await new Promise((resolve) => setTimeout(resolve, 40));
    expect(isOpen(card)).toBe(false);
    hover(trigger, 'pointerleave');
    await new Promise((resolve) => setTimeout(resolve, 250));
    expect(isOpen(card)).toBe(false);
    hover(trigger, 'pointerenter');
    await vi.waitFor(() => expect(isOpen(card)).toBe(true), { timeout: 2000 });
  });

  it('opens on keyboard focus, lets Tab reach the card, and Escape closes it and keeps focus on a visible element', async () => {
    const wrapper = await make();
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    const trigger = wrapper.querySelector<HTMLElement>('#trigger')!;
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(trigger);
    await vi.waitFor(() => expect(isOpen(card)).toBe(true));
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(wrapper.querySelector('#inside'));
    expect(isOpen(card)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(card)).toBe(false);
    // Focus was inside the card, which is now hidden: it returns to the trigger.
    expect(document.activeElement).toBe(trigger);
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(isOpen(card)).toBe(false);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(wrapper.querySelector('#after'));
    expect(isOpen(card)).toBe(false);
  });

  it('closes when focus leaves the trigger and the card', async () => {
    const wrapper = await make();
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    await userEvent.keyboard('{Tab}');
    await vi.waitFor(() => expect(isOpen(card)).toBe(true));
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    await vi.waitFor(() => expect(isOpen(card)).toBe(false));
  });

  it('does not open for touch pointers, and never for a disabled card', async () => {
    const wrapper = await make();
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    const trigger = wrapper.querySelector('#trigger')!;
    hover(trigger, 'pointerenter', 'touch');
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(isOpen(card)).toBe(false);
    card.disabled = true;
    await card.updateComplete;
    hover(trigger, 'pointerenter');
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(isOpen(card)).toBe(false);
  });

  it('shows one card at a time and fires und-open-change', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <a href="#a" id="a">A</a>
        <und-hover-card open-delay="0" close-delay="0"><p>Card A</p></und-hover-card>
        <a href="#b" id="b">B</a>
        <und-hover-card open-delay="0" close-delay="0"><p>Card B</p></und-hover-card>
        <div
          id="park"
          style="position: fixed; inset-block-end: 0; inset-inline-end: 0; inline-size: 8px; block-size: 8px"
        ></div>
      </div>`,
    );
    await park(wrapper);
    const [cardA, cardB] = [...wrapper.querySelectorAll<UndHoverCard>('und-hover-card')];
    const reasons: string[] = [];
    cardA!.addEventListener('und-open-change', (event) =>
      reasons.push((event as CustomEvent<{ reason: string }>).detail.reason),
    );
    hover(wrapper.querySelector('#a')!, 'pointerenter');
    await vi.waitFor(() => expect(isOpen(cardA!)).toBe(true));
    hover(wrapper.querySelector('#b')!, 'pointerenter');
    await vi.waitFor(() => expect(isOpen(cardB!)).toBe(true));
    expect(isOpen(cardA!)).toBe(false);
    expect(reasons[0]).toBe('hover');
  });

  it('opens inside the viewport in a right-to-left page', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <a href="#a" id="a">آشا</a>
        <und-hover-card open-delay="0" close-delay="0"><p>بطاقة المعاينة</p></und-hover-card>
        <div
          id="park"
          style="position: fixed; inset-block-end: 0; inset-inline-end: 0; inline-size: 8px; block-size: 8px"
        ></div>
      </div>`,
    );
    await park(wrapper);
    const card = wrapper.querySelector<UndHoverCard>('und-hover-card')!;
    hover(wrapper.querySelector('#a')!, 'pointerenter');
    await vi.waitFor(() => expect(isOpen(card)).toBe(true));
    await expect
      .poll(() => {
        const box = card.getBoundingClientRect();
        return box.left >= -1 && box.right <= document.documentElement.clientWidth + 1;
      })
      .toBe(true);
  });
});

describe('und-hover-card indication', () => {
  it('underlines a plain text trigger with a dashed line and leaves controls alone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <span id="text">Asha Rao</span>
        <und-hover-card label="Profile"><p>Maintainer</p></und-hover-card>
        <button type="button" id="btn">Button</button>
        <und-hover-card label="Other"><p>Other</p></und-hover-card>
      </div>`,
    );
    const cards = wrapper.querySelectorAll<UndHoverCard>('und-hover-card');
    await Promise.all([...cards].map((card) => card.updateComplete));
    const text = getComputedStyle(wrapper.querySelector('#text')!);
    expect(text.textDecorationLine).toBe('underline');
    expect(text.textDecorationStyle).toBe('dashed');
    expect(getComputedStyle(wrapper.querySelector('#btn')!).textDecorationStyle).not.toBe('dashed');
  });

  it('indication="off" never marks the trigger', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <span id="text">Asha Rao</span>
        <und-hover-card label="Profile" indication="off"><p>Maintainer</p></und-hover-card>
      </div>`,
    );
    await wrapper.querySelector<UndHoverCard>('und-hover-card')!.updateComplete;
    expect(getComputedStyle(wrapper.querySelector('#text')!).textDecorationStyle).not.toBe(
      'dashed',
    );
  });
});
