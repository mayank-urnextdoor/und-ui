/**
 * SSR smoke test: components render to Declarative Shadow DOM with
 * @lit-labs/ssr in plain Node, and no UND UI code touches browser globals
 * (`window`, `document`, ...) at import or render time.
 *
 * Lit's own Node builds probe a couple of globals while loading; the trap
 * below records the stack of every access and fails only when a frame comes
 * from this package's source.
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

describe('SSR (@lit-labs/ssr)', () => {
  it('renders <und-pagination> without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/pagination.js');

    const output = await collectResult(
      render(
        html`<und-pagination page="5" total="10" href-template="?page={page}"></und-pagination>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<nav[^>]*aria-label="Pagination"/);
    expect(output).toContain('href="?page=6"');
    expect(output).toMatch(/aria-current="page"/);
    expect(touchedByUnd).toEqual([]);
  });
});
