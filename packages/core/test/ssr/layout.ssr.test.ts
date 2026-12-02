/**
 * SSR smoke test for the layout primitives: each renders to Declarative
 * Shadow DOM with @lit-labs/ssr in plain Node without touching browser
 * globals (same trap as ssr.test.ts).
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
        const frames = (new Error().stack ?? '').split('\n').slice(2);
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

describe('SSR (@lit-labs/ssr): layout primitives', () => {
  it('renders every layout element without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/all.js');

    const output = await collectResult(
      render(
        html`<und-app-shell panel-label="Neighbourhood">
          <span slot="header">Ur Next Door</span>
          <ul slot="panel">
            <li>Events</li>
          </ul>
          <und-center max="prose">
            <und-stack direction="row" gap="2" wrap
              ><span>Asha Rao</span><span>रवि</span></und-stack
            >
            <und-grid columns="2" gap="4">
              <und-grid-item span="2">Wide</und-grid-item>
            </und-grid>
            <und-aspect-ratio ratio="16/9">Media</und-aspect-ratio>
            <und-section label="Upcoming events"
              ><h2 slot="heading">Events</h2>
              Body</und-section
            >
            <und-scroll-area label="Results">Rows</und-scroll-area>
            <und-form-layout labels="top">
              <und-form-field label="Name"><input name="name" /></und-form-field>
            </und-form-layout>
            <und-resize-handle label="Resize sidebar" value="30"></und-resize-handle>
          </und-center>
          <p slot="footer">Footer</p>
        </und-app-shell>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('Skip to main content');
    expect(output).toContain('<main');
    expect(output).toContain('role="navigation"');
    expect(output).toContain('aria-label="Neighbourhood"');
    expect(output).toContain('direction="row"');
    expect(output).toContain('columns="2"');
    expect(output).toContain('<section');
    expect(output).toContain('aria-label="Upcoming events"');
    expect(output).toContain('class="viewport');
    expect(output).toContain('part="line"');
    expect(touchedByUnd).toEqual([]);
  });
});
