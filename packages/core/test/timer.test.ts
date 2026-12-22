import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';
import '../src/timer.js';
import type { UndTimer } from '../src/timer.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

const text = (el: UndTimer): string => el.shadowRoot!.querySelector('time')!.textContent!;
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
const liveText = (): string =>
  [...document.querySelectorAll('[data-und-live-region]')].map((n) => n.textContent).join('');

describe('und-timer', () => {
  it('has role timer, a name, no live region and no axe violations', async () => {
    const el = await fixture<UndTimer>(html`<und-timer label="Cooking time"></und-timer>`);
    await el.updateComplete;
    expect(el.getAttribute('role')).toBe('timer');
    expect(el.getAttribute('aria-label')).toBe('Cooking time');
    // role=timer is not announced on every change: no aria-live override.
    expect(el.hasAttribute('aria-live')).toBe(false);
    expect(await ariaSnapshot(el)).toContain('timer "Cooking time"');
    expect(text(el)).toBe('00:00');
    expect(el.shadowRoot!.querySelector('time')!.getAttribute('datetime')).toBe('PT0H0M0S');
    await expectNoAxeViolations(el);
  });

  it('counts up with start, pause and reset', async () => {
    const el = await fixture<UndTimer>(html`<und-timer></und-timer>`);
    el.start();
    expect(el.isRunning).toBe(true);
    await wait(1300);
    await el.updateComplete;
    expect(text(el)).toBe('00:01');
    el.pause();
    const frozen = el.elapsedMs;
    await wait(300);
    expect(el.elapsedMs).toBe(frozen);
    expect(el.isRunning).toBe(false);
    el.start();
    await wait(100);
    expect(el.elapsedMs).toBeGreaterThan(frozen);
    el.reset();
    await el.updateComplete;
    expect(el.elapsedMs).toBe(0);
    expect(text(el)).toBe('00:00');
    expect(el.isRunning).toBe(false);
  });

  it('counts down, fires und-complete once and announces completion', async () => {
    const el = await fixture<UndTimer>(
      html`<und-timer mode="countdown" duration="1" complete-label="Chai is ready"></und-timer>`,
    );
    expect(text(el)).toBe('00:01');
    const done = vi.fn();
    const ticks: (number | null)[] = [];
    el.addEventListener('und-complete', done);
    el.addEventListener('und-tick', (event) =>
      ticks.push((event as CustomEvent<{ remaining: number | null }>).detail.remaining),
    );
    el.start();
    // Nothing is spoken while the countdown runs.
    await wait(300);
    expect(liveText()).toBe('');
    await vi.waitFor(() => expect(done).toHaveBeenCalledTimes(1), { timeout: 3000 });
    await el.updateComplete;
    expect(text(el)).toBe('00:00');
    expect(el.hasAttribute('data-complete')).toBe(true);
    expect(el.isRunning).toBe(false);
    expect(ticks.at(-1)).toBe(0);
    await vi.waitFor(() => expect(liveText()).toBe('Chai is ready'));
    // A finished countdown does not restart until reset.
    el.start();
    expect(el.isRunning).toBe(false);
    el.reset();
    await el.updateComplete;
    expect(text(el)).toBe('00:01');
    expect(el.hasAttribute('data-complete')).toBe(false);
  });

  it('autostarts and formats hours', async () => {
    const el = await fixture<UndTimer>(
      html`<und-timer mode="countdown" duration="3725" autostart></und-timer>`,
    );
    await el.updateComplete;
    expect(el.isRunning).toBe(true);
    expect(text(el)).toBe('01:02:05');
    expect(el.shadowRoot!.querySelector('time')!.getAttribute('datetime')).toBe('PT1H2M5S');
    el.pause();
  });

  it('announces on a schedule only when announce-every is set', async () => {
    const el = await fixture<UndTimer>(
      html`<und-timer mode="countdown" duration="3" announce-every="1"></und-timer>`,
    );
    el.start();
    await vi.waitFor(() => expect(liveText()).toBe('00:02'), { timeout: 3000 });
    el.pause();
  });

  it('uses the page language for digits', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi-IN-u-nu-deva">
        <und-timer mode="countdown" duration="65"></und-timer>
      </div>`,
    );
    const el = wrapper.querySelector<UndTimer>('und-timer')!;
    await el.updateComplete;
    await vi.waitFor(() => expect(text(el)).toBe('०१:०५'));
  });

  it('keeps time left to right inside RTL pages', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl"><und-timer></und-timer></div>`,
    );
    const el = wrapper.querySelector<UndTimer>('und-timer')!;
    await el.updateComplete;
    expect(getComputedStyle(el.shadowRoot!.querySelector('time')!).direction).toBe('ltr');
  });

  it('formats elapsed time as text or as a clock and counts from start-time', async () => {
    const start = String(Date.now() - 3_753_000);
    const el = await fixture<UndTimer>(
      html`<und-timer start-time=${start} format="elapsed"></und-timer>`,
    );
    await el.updateComplete;
    await vi.waitFor(() => expect(text(el)).toBe('1h 02m'));
    el.format = 'clock';
    await el.updateComplete;
    await vi.waitFor(() => expect(text(el)).toMatch(/^1:02:3\d$/));
  });
});
