/**
 * SSR smoke test for und-rich-text-editor: renders to Declarative Shadow DOM with
 * @lit-labs/ssr in plain Node without touching browser globals.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const OWN_SOURCE = /[/\\]packages[/\\](richtext|core)[/\\]src[/\\]/;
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
  it('renders und-rich-text-editor without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/rich-text-editor.js');

    const output = await collectResult(
      render(html`<und-rich-text-editor label="Notes" value="<p>Hi</p>"></und-rich-text-editor>`),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('role="toolbar"');
    expect(output).toMatch(/aria-label="Bold"/);
    expect(touchedByUnd).toEqual([]);
  });
});
