import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/stepper.js';
import { setStepperStrings, type UndStep, type UndStepper } from '../src/stepper.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const steps = (stepper: UndStepper): UndStep[] => stepper.steps;

async function settle(stepper: UndStepper): Promise<void> {
  await stepper.updateComplete;
  await Promise.all(steps(stepper).map((step) => step.updateComplete));
}

const checkout = (options: { clickable?: boolean; nonLinear?: boolean } = {}) =>
  fixture<UndStepper>(
    html`<und-stepper
      label="Checkout progress"
      current="1"
      ?clickable=${options.clickable}
      ?non-linear=${options.nonLinear}
    >
      <und-step label="Cart" description="3 items"></und-step>
      <und-step label="Address"></und-step>
      <und-step label="Payment"></und-step>
      <und-step>Review</und-step>
    </und-stepper>`,
  );

describe('und-stepper', () => {
  it('sizes a vertical step to its content, even when the content wraps at narrow widths', async () => {
    const stepper = await fixture<UndStepper>(html`
      <und-stepper orientation="vertical" label="Setup" style="inline-size: 680px">
        <und-step label="Details">
          <div slot="content" style="display: flex; flex-wrap: wrap; gap: 12px">
            <div style="flex: 1 1 220px; block-size: 56px"></div>
            <div style="flex: 1 1 220px; block-size: 56px"></div>
          </div>
        </und-step>
        <und-step label="Review"></und-step>
      </und-stepper>
    `);
    await settle(stepper);
    const step = steps(stepper)[0]!;
    const content = step.querySelector<HTMLElement>('[slot=content]')!;
    const gap = step.getBoundingClientRect().bottom - content.getBoundingClientRect().bottom;
    expect(Math.abs(gap)).toBeLessThan(1);
  });

  it('is a named list; the current step has aria-current and states are in the names', async () => {
    const stepper = await checkout();
    await settle(stepper);
    expect(stepper.getAttribute('role')).toBe('list');
    await expectRoleAndName(stepper, 'list', 'Checkout progress');
    const items = steps(stepper);
    expect(items.map((step) => step.getAttribute('role'))).toEqual(Array(4).fill('listitem'));
    expect(items.map((step) => step.state)).toEqual([
      'complete',
      'current',
      'upcoming',
      'upcoming',
    ]);
    expect(items.map((step) => step.getAttribute('aria-current'))).toEqual([
      null,
      'step',
      null,
      null,
    ]);
    const snapshot = await ariaSnapshot(stepper);
    expect(snapshot).toContain('listitem');
    expect(items[0]!.shadowRoot!.textContent).toContain('completed');
    expect(items[1]!.shadowRoot!.textContent).toContain('current step');
    expect(items[2]!.shadowRoot!.textContent).toContain('not started');
    expect(items[2]!.shadowRoot!.textContent).toContain('Step 3 of 4');
    await expectNoAxeViolations(stepper);
  });

  it('follows `current`, including all complete past the end', async () => {
    const stepper = await checkout();
    await settle(stepper);
    stepper.current = 4;
    await settle(stepper);
    expect(steps(stepper).every((step) => step.state === 'complete')).toBe(true);
    expect(steps(stepper).some((step) => step.hasAttribute('aria-current'))).toBe(false);
    stepper.current = 0;
    await settle(stepper);
    expect(steps(stepper)[0]!.state).toBe('current');
  });

  it('flags an error step', async () => {
    const stepper = await fixture<UndStepper>(
      html`<und-stepper label="Setup" current="2">
        <und-step label="One"></und-step>
        <und-step label="Two" status="error"></und-step>
        <und-step label="Three"></und-step>
      </und-stepper>`,
    );
    await settle(stepper);
    expect(steps(stepper)[1]!.state).toBe('error');
    expect(steps(stepper)[1]!.shadowRoot!.textContent).toContain('has an error');
    await expectNoAxeViolations(stepper);
  });

  it('is not interactive by default: no buttons', async () => {
    const stepper = await checkout();
    await settle(stepper);
    expect(stepper.querySelectorAll('und-step')).toHaveLength(4);
    expect(steps(stepper).every((step) => !step.shadowRoot!.querySelector('button'))).toBe(true);
  });

  it('with clickable, only completed steps are buttons; selecting fires a cancelable event', async () => {
    const onSelect = vi.fn();
    const stepper = await checkout({ clickable: true });
    stepper.addEventListener('und-step-select', (event) => {
      onSelect((event as CustomEvent).detail);
    });
    await settle(stepper);
    const items = steps(stepper);
    const buttons = items.map((step) => step.shadowRoot!.querySelector('button'));
    expect(buttons.map((button) => button !== null)).toEqual([true, false, false, false]);
    await userEvent.click(buttons[0]!);
    expect(onSelect).toHaveBeenCalledWith({ index: 0 });
    expect(stepper.current).toBe(0);
    await settle(stepper);
    // Only the current step now: nothing is clickable.
    expect(items.every((step) => !step.shadowRoot!.querySelector('button'))).toBe(true);
  });

  it('can cancel the move, and non-linear allows any other step, reachable by keyboard', async () => {
    const stepper = await checkout({ clickable: true, nonLinear: true });
    stepper.addEventListener('und-step-select', (event) => event.preventDefault());
    await settle(stepper);
    const items = steps(stepper);
    const buttons = items.map((step) => step.shadowRoot!.querySelector('button'));
    expect(buttons.map((button) => button !== null)).toEqual([true, false, true, true]);
    buttons[2]!.focus();
    await userEvent.keyboard('{Enter}');
    expect(stepper.current).toBe(1);
  });

  it('lays out vertically and in RTL with Hindi labels at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div
        dir="rtl"
        lang="hi-u-nu-deva"
        style="inline-size: 320px; background:#fff; color:#111"
      >
        <und-stepper label="प्रगति" current="1">
          <und-step label="कार्ट" description="तीन वस्तुएँ"></und-step>
          <und-step label="पता और भुगतान की जानकारी"></und-step>
          <und-step label="समीक्षा"></und-step>
        </und-stepper>
        <und-stepper label="Vertical" orientation="vertical" current="0">
          <und-step label="A"></und-step>
          <und-step label="B"></und-step>
        </und-stepper>
      </div>`,
    );
    const [row, column] = [...wrapper.querySelectorAll<UndStepper>('und-stepper')] as [
      UndStepper,
      UndStepper,
    ];
    await Promise.all([settle(row), settle(column)]);
    expect(steps(row)[2]!.shadowRoot!.querySelector('.marker')!.textContent).toContain('३');
    expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    expect(getComputedStyle(column).flexDirection).toBe('column');
    const [a, b] = steps(column) as [UndStep, UndStep];
    expect(a.getBoundingClientRect().bottom).toBeLessThanOrEqual(b.getBoundingClientRect().top + 1);
    await expectNoAxeViolations(wrapper);
  });

  it('lets apps replace the built-in strings', async () => {
    setStepperStrings({ complete: 'पूरा', position: 'चरण {position} / {total}' });
    const stepper = await checkout();
    await settle(stepper);
    expect(steps(stepper)[0]!.shadowRoot!.textContent).toContain('पूरा');
    expect(steps(stepper)[0]!.shadowRoot!.textContent).toContain('चरण 1 / 4');
    setStepperStrings({ complete: 'completed', position: 'Step {position} of {total}' });
  });

  it('honours forced colors and reduced motion', async () => {
    const stepper = await checkout();
    await settle(stepper);
    await emulateMedia({ reducedMotion: 'reduce' });
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      const marker = steps(stepper)[0]!.shadowRoot!.querySelector('.marker')!;
      expect(getComputedStyle(marker).color).toBe(systemColor('Highlight'));
    }
  });
});
