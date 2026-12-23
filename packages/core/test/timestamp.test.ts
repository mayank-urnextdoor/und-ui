import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/timestamp.js';
import type { UndTimestamp } from '../src/timestamp.js';

afterEach(() => {
  cleanupFixtures();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const time = (el: UndTimestamp): HTMLTimeElement => el.shadowRoot!.querySelector('time')!;
const ISO = '2026-12-02T09:30:00+05:30';

describe('und-timestamp', () => {
  it('renders a real time element with a machine-readable datetime', async () => {
    const el = await fixture<UndTimestamp>(html`<und-timestamp datetime=${ISO}></und-timestamp>`);
    expect(time(el).getAttribute('datetime')).toBe('2026-12-02T04:00:00.000Z');
    expect(time(el).textContent!.length).toBeGreaterThan(4);
  });

  it('formats with Intl.DateTimeFormat in the given locale, zone and styles', async () => {
    const en = await fixture<UndTimestamp>(
      html`<und-timestamp
        datetime=${ISO}
        locale="en-IN"
        time-zone="Asia/Kolkata"
        date-style="long"
        time-style="short"
      ></und-timestamp>`,
    );
    const expected = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(ISO));
    expect(time(en).textContent).toBe(expected);
    const date = await fixture<UndTimestamp>(
      html`<und-timestamp
        datetime=${ISO}
        locale="hi-IN"
        time-zone="Asia/Kolkata"
        format="date"
      ></und-timestamp>`,
    );
    expect(time(date).textContent).toBe(
      new Intl.DateTimeFormat('hi-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium' }).format(
        new Date(ISO),
      ),
    );
    const only = await fixture<UndTimestamp>(
      html`<und-timestamp
        datetime=${ISO}
        locale="en-IN"
        time-zone="Asia/Kolkata"
        format="time"
      ></und-timestamp>`,
    );
    expect(time(only).textContent).toBe(
      new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', timeStyle: 'short' }).format(
        new Date(ISO),
      ),
    );
  });

  it('supports the named and system formats and a zone name', async () => {
    const text = async (attrs: string): Promise<string> => {
      const host = await fixture<HTMLDivElement>(html`<div></div>`);
      const el = document.createElement('und-timestamp') as UndTimestamp;
      const all: Record<string, string> = {
        datetime: '2026-02-19T17:00:00Z',
        locale: 'en-US',
        'time-zone': 'Asia/Kolkata',
      };
      for (const m of attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) all[m[1]!] = m[2] ?? '';
      for (const [k, v] of Object.entries(all)) el.setAttribute(k, v);
      host.append(el);
      await el.updateComplete;
      return time(el).textContent!.replace(/\s+/g, ' ').trim();
    };
    expect(await text('format="date"')).toBe('Feb 19, 2026');
    expect(await text('format="date-long"')).toBe('February 19, 2026');
    expect(await text('format="date-weekday"')).toBe('Thu, Feb 19, 2026');
    expect(await text('')).toBe('Feb 19, 2026, 10:30 PM');
    expect(await text('format="system-date"')).toBe('2026-02-19');
    expect(await text('format="system-datetime"')).toBe('2026-02-19 22:30:00');
    expect(await text('format="system-time" show-time-zone')).toBe('22:30:00');
    expect(await text('format="unix-seconds"')).toBe('1771520400');
    expect(await text('show-time-zone')).toBe('Feb 19, 2026, 10:30 PM GMT+5:30');
    expect(await text('format="time" show-time-zone')).toBe('10:30 PM GMT+5:30');
  });

  it('takes its language from the page lang through the locale controller', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi">
        <und-timestamp
          datetime=${ISO}
          time-zone="Asia/Kolkata"
          format="date"
          date-style="long"
        ></und-timestamp>
      </div>`,
    );
    const el = wrapper.querySelector<UndTimestamp>('und-timestamp')!;
    await vi.waitFor(() =>
      expect(time(el).textContent).toBe(
        new Intl.DateTimeFormat('hi', { timeZone: 'Asia/Kolkata', dateStyle: 'long' }).format(
          new Date(ISO),
        ),
      ),
    );
  });

  it('writes relative text with Intl.RelativeTimeFormat', async () => {
    const past = new Date(Date.now() - 3 * 3_600_000 - 5_000);
    const el = await fixture<UndTimestamp>(
      html`<und-timestamp mode="relative" locale="en" .datetime=${past}></und-timestamp>`,
    );
    expect(time(el).textContent).toBe('3 hours ago');
    el.locale = 'hi';
    await el.updateComplete;
    expect(time(el).textContent).toBe(new Intl.RelativeTimeFormat('hi').format(-3, 'hour'));
    el.datetime = new Date(Date.now() + 2 * 86_400_000 + 5_000);
    el.locale = 'en';
    await el.updateComplete;
    expect(time(el).textContent).toBe('in 2 days');
    el.datetime = new Date(Date.now() - 1000);
    await el.updateComplete;
    expect(time(el).textContent).toBe('now');
  });

  it('shows the slotted fallback for a missing or invalid datetime', async () => {
    const el = await fixture<UndTimestamp>(
      html`<und-timestamp datetime="not a date">sometime</und-timestamp>`,
    );
    expect(time(el)).toBeNull();
    expect(el.shadowRoot!.querySelector('slot')).not.toBeNull();
  });

  it('falls back to ISO text for an invalid locale instead of throwing', async () => {
    const el = await fixture<UndTimestamp>(
      html`<und-timestamp datetime=${ISO} time-zone="Not/AZone"></und-timestamp>`,
    );
    expect(time(el).textContent).toBe('2026-12-02T04:00:00.000Z');
  });

  it('updates relative text on a timer only while connected and visible', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    const el = document.createElement('und-timestamp') as UndTimestamp;
    el.mode = 'relative';
    el.locale = 'en';
    el.datetime = new Date(Date.now() - 50_000);
    document.body.append(el);
    await el.updateComplete;
    expect(time(el).textContent).toBe('50 seconds ago');
    expect(vi.getTimerCount()).toBeGreaterThan(0);

    await vi.advanceTimersByTimeAsync(11_000);
    await el.updateComplete;
    expect(time(el).textContent).toBe('1 minute ago');

    // Hidden tab: no timer while hidden, a refresh when visible again.
    let state: DocumentVisibilityState = 'hidden';
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => state);
    document.dispatchEvent(new Event('visibilitychange'));
    expect(vi.getTimerCount()).toBe(0);
    state = 'visible';
    document.dispatchEvent(new Event('visibilitychange'));
    expect(vi.getTimerCount()).toBeGreaterThan(0);

    // Disconnected: no timer left behind.
    el.remove();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('runs no timer in absolute mode', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const el = document.createElement('und-timestamp') as UndTimestamp;
    el.datetime = ISO;
    document.body.append(el);
    await el.updateComplete;
    expect(vi.getTimerCount()).toBe(0);
    el.remove();
  });

  it('has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<p dir="rtl" lang="ar">
        <und-timestamp datetime=${ISO}></und-timestamp>
        <und-timestamp mode="relative" datetime=${ISO}></und-timestamp>
      </p>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
