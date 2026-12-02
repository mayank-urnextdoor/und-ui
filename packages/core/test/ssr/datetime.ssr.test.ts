/**
 * SSR smoke test for the date and time components: they render to Declarative
 * Shadow DOM with @lit-labs/ssr in plain Node without touching browser
 * globals. The calendar renders its full grid on the server.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const OWN_SOURCE = /[\\/]packages[\\/]core[\\/]src[\\/]/;
const trapped = ['window', 'document', 'navigator', 'localStorage', 'requestAnimationFrame'];
const touchedByUnd: string[] = [];

beforeAll(() => {
  for (const name of trapped) {
    Object.defineProperty(globalThis, name, {
      configurable: true,
      get() {
        const stack = new Error().stack ?? '';
        const frames = stack.split('\n').slice(2);
        const ownFrame = frames.find((frame) => OWN_SOURCE.test(frame));
        if (ownFrame) touchedByUnd.push(`${name} at ${ownFrame.trim()}`);
        return undefined;
      },
    });
  }
});

afterAll(() => {
  for (const name of trapped) Reflect.deleteProperty(globalThis, name);
});

describe('SSR (@lit-labs/ssr), date and time', () => {
  it('renders <und-calendar> with a full month grid', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/calendar.js');

    const output = await collectResult(
      render(
        html`<und-calendar
          locale="hi-IN"
          today="2027-01-12"
          value="2027-01-20"
        ></und-calendar>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('role="grid"');
    expect(output).toContain('जनवरी 2027');
    expect(output).toContain('data-date="2027-01-20"');
    expect(output).toContain('aria-current="date"');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders the form fields as a slot (the light DOM is built in the browser)', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/date-input.js');
    await import('../../src/date-range-input.js');
    await import('../../src/time-input.js');
    await import('../../src/date-time-input.js');

    const output = await collectResult(
      render(
        html`<und-date-input label="Due"></und-date-input>
          <und-date-range-input label="Stay"></und-date-range-input>
          <und-time-input label="At"></und-time-input>
          <und-date-time-input label="When"></und-date-time-input>`,
      ),
    );

    for (const tag of ['date-input', 'date-range-input', 'time-input', 'date-time-input']) {
      expect(output).toContain(`<und-${tag}`);
    }
    expect(output.match(/shadowrootmode="open"/g)).toHaveLength(4);
    expect(output.match(/<slot><\/slot>/g)).toHaveLength(4);
    expect(touchedByUnd).toEqual([]);
  });
});
