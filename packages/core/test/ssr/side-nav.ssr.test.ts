/**
 * SSR smoke test: <und-side-nav> and its children render to Declarative
 * Shadow DOM in plain Node, and no UND UI code touches browser globals.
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
  it('renders <und-side-nav> without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/side-nav.js');

    const output = await collectResult(
      render(
        html`<und-side-nav label="Main" collapsible
          ><und-side-nav-heading>Workspace</und-side-nav-heading
          ><und-side-nav-item href="/home" current>Home</und-side-nav-item
          ><und-side-nav-section label="Settings" expanded
            ><und-side-nav-item href="/profile">Profile</und-side-nav-item></und-side-nav-section
          ></und-side-nav
        >`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<nav[^>]*aria-label="Main"/);
    expect(output).toMatch(/<a[^>]*href="\/home"/);
    expect(output).toContain('aria-current="page"');
    expect(output).toMatch(/aria-expanded="true"/);
    expect(touchedByUnd).toEqual([]);
  });
});
