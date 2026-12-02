/**
 * SSR smoke test: <und-tab-menu> renders to Declarative Shadow DOM in plain
 * Node, and no UND UI code touches browser globals.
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
  it('renders <und-tab-menu> without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/tab-menu.js');

    const output = await collectResult(
      render(
        html`<und-tab-menu label="Account"
          ><a href="/profile" aria-current="page">Profile</a
          ><a href="/billing">Billing</a></und-tab-menu
        >`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<nav[^>]*aria-label="Account"/);
    expect(output).toContain('Billing');
    expect(touchedByUnd).toEqual([]);
  });
});
