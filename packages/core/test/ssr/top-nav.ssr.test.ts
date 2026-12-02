/**
 * SSR smoke test for <und-top-nav>, <und-mobile-nav> and <und-overflow-list>:
 * Declarative Shadow DOM in plain Node, and no UND UI code touches browser
 * globals at import or render time.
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
  it('renders <und-top-nav> without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/top-nav.js');

    const output = await collectResult(
      render(
        html`<und-top-nav label="Primary"
          ><und-top-nav-item href="/" current>Home</und-top-nav-item
          ><und-top-nav-menu label="Products" variant="mega"
            ><a href="/a">Alpha</a></und-top-nav-menu
          ></und-top-nav
        >`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<nav[^>]*aria-label="Primary"/);
    expect(output).toMatch(/<a[^>]*href="\/"/);
    expect(output).toMatch(/aria-current="page"/);
    expect(output).toMatch(/aria-expanded="false"/);
    expect(output).not.toContain('role="menu"');
    expect(touchedByUnd).toEqual([]);
  });
});
