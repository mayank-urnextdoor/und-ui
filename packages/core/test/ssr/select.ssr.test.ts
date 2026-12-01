/**
 * SSR smoke test for und-select: renders to Declarative Shadow DOM with
 * @lit-labs/ssr in plain Node without touching browser globals.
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
  it('renders und-select without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/select.js');

    const output = await collectResult(
      render(
        html`<und-select mode="custom" label="City">
          <select name="city">
            <option value="agra">Agra</option>
          </select>
        </und-select>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('shadowrootdelegatesfocus');
    // The server cannot read the light DOM, so it renders the native fallback.
    expect(output).toMatch(/<slot><\/slot>/);
    expect(output).toContain('Agra');
    expect(touchedByUnd).toEqual([]);
  });
});
