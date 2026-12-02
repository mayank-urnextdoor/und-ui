/**
 * SSR smoke test for <und-overflow-list>: Declarative Shadow DOM in plain Node without browser globals.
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
        const ownFrame = stack
          .split('\n')
          .slice(2)
          .find((frame) => OWN_SOURCE.test(frame));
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
  it('renders <und-overflow-list> without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/overflow-list.js');

    const output = await collectResult(
      render(
        html`<und-overflow-list more-label="more"
          ><span>One</span><span>Two</span></und-overflow-list
        >`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('One');
    expect(output).toContain('Two');
    expect(output).toMatch(/class="more"[^>]*hidden/);
    expect(touchedByUnd).toEqual([]);
  });
});
