import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/popover.js';
import type { UndPopover } from '../src/popover.js';

// Overlay tests run with reduced motion by default: zero durations, so no
// assertion waits on an animation timeline (which stalls in a loaded
// browser). Tests about motion switch to no-preference explicitly.
beforeEach(() => commands.undEmulateMedia({ reducedMotion: 'reduce' }));

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null });
});

const isOpen = (el: Element): boolean => el.matches(':popover-open');

describe('und-popover', () => {
  it('opens from a native popovertarget invoker and is named', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" popovertarget="pop">Details</button>
        <und-popover id="pop" label="Order details"><p>Ships tomorrow.</p></und-popover>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    expect(el.getAttribute('popover')).toBe('auto');
    expect(isOpen(el)).toBe(false);
    await userEvent.click(wrapper.querySelector('button')!);
    expect(isOpen(el)).toBe(true);
    expect(el.open).toBe(true);
    await expectRoleAndName(wrapper, 'dialog', 'Order details');
    expectNoBrokenIdRefs(wrapper);
    await vi.waitFor(() => expect(el.getAnimations()).toHaveLength(0), { timeout: 4000 });
    await expectNoAxeViolations(wrapper);
  });

  it('works with invoker commands (toggle-popover and --und-* commands)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" commandfor="pop" command="toggle-popover">Toggle</button>
        <button type="button" commandfor="pop" command="--und-open" id="open">Open</button>
        <und-popover id="pop" mode="manual" label="Info"><p>Text</p></und-popover>
        <p id="outside">Outside</p>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    const [toggle] = wrapper.querySelectorAll('button');
    await userEvent.click(toggle!);
    expect(isOpen(el)).toBe(true);
    await userEvent.click(toggle!);
    expect(isOpen(el)).toBe(false);
    await userEvent.click(wrapper.querySelector('#open')!);
    await el.updateComplete;
    expect(isOpen(el)).toBe(true);
    // Manual popovers ignore outside clicks.
    await userEvent.click(wrapper.querySelector('#outside')!);
    expect(isOpen(el)).toBe(true);
  });

  it('links a `for` trigger (including und-button) as a native invoker', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-button id="trigger">Share</und-button>
        <und-popover for="trigger" label="Share options"><a href="#copy">Copy link</a></und-popover>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    const control = wrapper.querySelector('und-button')!.shadowRoot!.querySelector('button')!;
    expect(control.popoverTargetElement).toBe(el);
    await userEvent.click(wrapper.querySelector('und-button')!);
    expect(isOpen(el)).toBe(true);
    await userEvent.click(wrapper.querySelector('und-button')!);
    expect(isOpen(el)).toBe(false);
  });

  it('closes on Escape (returning focus) and on outside click', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" popovertarget="pop" id="trigger">Menu</button>
        <und-popover id="pop" label="Settings"><button type="button">Inside</button></und-popover>
        <p id="outside">Outside</p>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    const trigger = wrapper.querySelector<HTMLButtonElement>('#trigger')!;
    const changes: unknown[] = [];
    el.addEventListener('und-open-change', (event) => changes.push((event as CustomEvent).detail));

    trigger.focus();
    await userEvent.keyboard('{Enter}');
    expect(isOpen(el)).toBe(true);
    // Tab moves into the popover (it follows its invoker in focus order).
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.textContent).toBe('Inside');
    await userEvent.keyboard('{Escape}');
    expect(isOpen(el)).toBe(false);
    expect(document.activeElement).toBe(trigger);

    await userEvent.click(trigger);
    expect(isOpen(el)).toBe(true);
    await userEvent.click(wrapper.querySelector('#outside')!);
    expect(isOpen(el)).toBe(false);
    expect(changes).toEqual([
      { open: true, reason: 'toggle' },
      { open: false, reason: 'dismiss' },
      { open: true, reason: 'toggle' },
      { open: false, reason: 'dismiss' },
    ]);
  });

  it('can be opened and closed through the open property, and prevented', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" popovertarget="pop">Open</button>
        <und-popover id="pop" label="Panel"><p>Body</p></und-popover>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    el.open = true;
    await el.updateComplete;
    expect(isOpen(el)).toBe(true);
    el.hide();
    await el.updateComplete;
    expect(isOpen(el)).toBe(false);

    el.addEventListener('und-open-change', (event) => event.preventDefault());
    await userEvent.click(wrapper.querySelector('button')!);
    expect(isOpen(el)).toBe(false);
  });

  it('nests: an inner auto popover keeps its parent open and Escape closes one at a time', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" popovertarget="outer">Outer</button>
        <und-popover id="outer" label="Outer">
          <button type="button" popovertarget="inner" id="inner-trigger">Inner</button>
          <und-popover id="inner" label="Inner"><p>Deep</p></und-popover>
        </und-popover>
      </div>`,
    );
    const outer = wrapper.querySelector<UndPopover>('#outer')!;
    const inner = wrapper.querySelector<UndPopover>('#inner')!;
    await userEvent.click(wrapper.querySelector('button')!);
    await userEvent.click(wrapper.querySelector('#inner-trigger')!);
    expect(isOpen(outer) && isOpen(inner)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(inner)).toBe(false);
    expect(isOpen(outer)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(isOpen(outer)).toBe(false);
  });

  it('positions next to its trigger, mirroring -start in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="padding: 40px 80px; display: grid; gap: 160px">
        <div>
          <button type="button" popovertarget="ltr" style="inline-size: 200px">LTR</button>
          <und-popover id="ltr" placement="bottom-start" label="LTR"><p>x</p></und-popover>
        </div>
        <div dir="rtl">
          <button type="button" popovertarget="rtl" style="inline-size: 200px">RTL</button>
          <und-popover id="rtl" placement="bottom-start" label="RTL"><p>x</p></und-popover>
        </div>
      </div>`,
    );
    const [ltrButton, rtlButton] = wrapper.querySelectorAll('button');
    const ltr = wrapper.querySelector<UndPopover>('#ltr')!;
    const rtl = wrapper.querySelector<UndPopover>('#rtl')!;
    const near = (a: number, b: number): boolean => Math.abs(a - b) <= 2;

    await userEvent.click(ltrButton!);
    // The Floating UI fallback loads lazily; allow for a busy machine.
    await expect
      .poll(
        () => {
          const t = ltrButton!.getBoundingClientRect();
          const p = ltr.getBoundingClientRect();
          return near(p.left, t.left) && p.top >= t.bottom;
        },
        { timeout: 5000 },
      )
      .toBe(true);
    ltr.hide();

    await userEvent.click(rtlButton!);
    await expect
      .poll(
        () => {
          const t = rtlButton!.getBoundingClientRect();
          const p = rtl.getBoundingClientRect();
          return near(p.right, t.right) && p.top >= t.bottom;
        },
        { timeout: 5000 },
      )
      .toBe(true);
  });

  it('uses token durations and removes scaling under reduced motion', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'no-preference' });
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" popovertarget="pop">Open</button>
        <und-popover id="pop" label="Motion"><p>x</p></und-popover>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    el.show();
    await el.updateComplete;
    await vi.waitFor(() =>
      expect(getComputedStyle(el).transitionDuration.split(',')[0]?.trim()).toBe('0.23s'),
    );
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    expect(
      getComputedStyle(el)
        .transitionDuration.split(',')
        .every((d) => d.trim() === '0s'),
    ).toBe(true);
  });
});
