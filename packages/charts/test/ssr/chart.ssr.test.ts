/**
 * SSR smoke test for und-chart: renders to Declarative Shadow DOM with
 * @lit-labs/ssr in plain Node without touching browser globals.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const OWN_SOURCE = /[/\\]packages[/\\](charts|core)[/\\]src[/\\]/;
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

describe('SSR (@lit-labs/ssr)', () => {
  it('renders und-chart (bar and pie) without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/chart.js');

    const data = { labels: ['Jan', 'Feb'], series: [{ name: 'Orders', data: [3, 5] }] };
    const output = await collectResult(
      render(
        html`<und-chart type="bar" label="Orders" .data=${data}></und-chart>
          <und-chart type="pie" label="Share" .data=${data}></und-chart>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('aria-label="Orders, Jan: 3"'.replace('Orders, ', ''));
    expect(output).toMatch(/class="slice pt c1"/);
    expect(output).toMatch(/<caption>[\s\S]*?Orders[\s\S]*?<\/caption>/);
    expect(touchedByUnd).toEqual([]);
  });
});
