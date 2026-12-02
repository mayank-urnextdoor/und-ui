/**
 * SSR smoke test for <und-mobile-nav>: Declarative Shadow DOM in plain Node without browser globals.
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
  it('renders <und-mobile-nav> without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/mobile-nav.js');

    const output = await collectResult(
      render(
        html`<und-mobile-nav toggle-label="Open menu"
          ><nav aria-label="Site"><a href="/">Home</a></nav></und-mobile-nav
        >`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/aria-expanded="false"/);
    expect(output).toContain('aria-label="Open menu"');
    expect(output).toContain('<und-drawer');
    expect(output).toContain('Home');
    expect(touchedByUnd).toEqual([]);
  });
});
