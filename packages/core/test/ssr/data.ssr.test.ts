/**
 * SSR smoke test for the data-entry components (und-token, und-tokenizer,
 * und-multi-select, und-typeahead) and the table's new features: they render
 * to Declarative Shadow DOM with @lit-labs/ssr in plain Node without touching
 * browser globals.
 */
import type { TemplateResult, html as litHtml } from 'lit';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const OWN_SOURCE = /[\\/]packages[\\/]core[\\/]src[\\/]/;
const trapped = ['window', 'document', 'navigator', 'localStorage', 'requestAnimationFrame'];
const touchedByUnd: string[] = [];

beforeAll(async () => {
  // Lit's own Node builds probe a few globals while loading; load them first.
  await import('@lit-labs/ssr');
  await import('lit');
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

async function renderToString(template: (html: typeof litHtml) => TemplateResult): Promise<string> {
  const { render } = await import('@lit-labs/ssr');
  const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
  const { html } = await import('lit');
  return collectResult(render(template(html)));
}

describe('SSR (@lit-labs/ssr), data components', () => {
  it('renders und-token with its remove button', async () => {
    await import('../../src/token.js');
    const output = await renderToString(
      (html) => html`<und-token removable remove-label="Remove {label}">Asha Rao</und-token>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<button[^>]*class="remove"/);
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-tokenizer with an input and an empty popup', async () => {
    await import('../../src/tokenizer.js');
    const output = await renderToString(
      (html) =>
        html`<und-tokenizer label="Skills" name="skill">
          <option value="lit">Lit</option>
        </und-tokenizer>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<input[^>]*id="input"/);
    expect(output).toContain('aria-label="Skills"');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-multi-select as a combobox with a multiselectable listbox', async () => {
    await import('../../src/multi-select.js');
    const output = await renderToString(
      (html) =>
        html`<und-multi-select label="Cities" name="city" placeholder="Pick">
          <option value="agra">Agra</option>
        </und-multi-select>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/role="combobox"/);
    expect(output).toContain('aria-multiselectable="true"');
    expect(output).toContain('Pick');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-typeahead like a combobox', async () => {
    await import('../../src/typeahead.js');
    const output = await renderToString(
      (html) => html`<und-typeahead label="City" name="city" loading></und-typeahead>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<input[^>]*role="combobox"/);
    expect(output).toContain('aria-busy="true"');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-table with the selection bar and status region', async () => {
    await import('../../src/table.js');
    const output = await renderToString(
      (html) =>
        html`<und-table label="People" resizable sticky-first-column>
          <table>
            <tr>
              <td>Asha Rao</td>
            </tr>
          </table>
        </und-table>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('role="status"');
    expect(output).toContain('name="selection"');
    expect(touchedByUnd).toEqual([]);
  });
});
