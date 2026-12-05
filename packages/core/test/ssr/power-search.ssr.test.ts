/**
 * SSR smoke test for und-power-search: renders to Declarative Shadow DOM with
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
  it('renders und-power-search with filters without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/power-search.js');

    const fields = [
      { key: 'status', label: 'Status', type: 'enum', values: [{ value: 'open', label: 'Open' }] },
    ];
    const output = await collectResult(
      render(
        html`<und-power-search
          label="Search issues"
          .fields=${fields}
          .filters=${[{ field: 'status', operator: 'is', value: 'open' }]}
        ></und-power-search>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<input[^>]*role="combobox"/);
    expect(output).toContain('aria-label="Search issues"');
    expect(output).toContain('Edit filter: Status is Open');
    expect(touchedByUnd).toEqual([]);
  });
});
