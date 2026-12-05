/**
 * SSR smoke test for the wave 3 components ported from Astryx (indicator,
 * item, layout, nav, toggle button, snap paging, swipe): they render to
 * Declarative Shadow DOM with @lit-labs/ssr in plain Node, and no UND UI code
 * touches browser globals at import or render time.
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

async function renderToString(template: unknown): Promise<string> {
  const { render } = await import('@lit-labs/ssr');
  const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
  return collectResult(render(template as never));
}

describe('SSR of the wave 3 Astryx ports (@lit-labs/ssr)', () => {
  it('renders the indicator', async () => {
    const { html } = await import('lit');
    await import('../../src/indicator.js');
    const output = await renderToString(
      html`<und-indicator state="checked"></und-indicator>
        <und-indicator type="radio" state="checked" size="sm"></und-indicator>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('part="mark"');
    expect(touchedByUnd).toEqual([]);
  });
  it('renders item, layout, nav parts, toggle button, snap paging and swipe', async () => {
    const { html } = await import('lit');
    await Promise.all([
      import('../../src/item.js'),
      import('../../src/layout.js'),
      import('../../src/nav-icon.js'),
      import('../../src/nav-item.js'),
      import('../../src/nav-menu.js'),
      import('../../src/toggle-button.js'),
      import('../../src/snap-paging.js'),
      import('../../src/swipe.js'),
    ]);
    const output = await renderToString(
      html`<und-item interactive>Asha Rao<span slot="description">Designer</span></und-item>
        <und-layout
          ><div slot="header">H</div>
          <p>Body</p></und-layout
        >
        <und-nav-icon label="Home"><svg></svg></und-nav-icon>
        <und-nav-item href="/home" current>Home</und-nav-item>
        <und-nav-menu label="Products"
          ><und-nav-menu-item>Dashboard</und-nav-menu-item></und-nav-menu
        >
        <und-toggle-button pressed>Bold</und-toggle-button>
        <und-snap-paging label="Photos"><div>One</div></und-snap-paging>
        <und-swipe><und-swipe-action slot="trailing">Delete</und-swipe-action>Row</und-swipe>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    for (const part of [
      'class="action"',
      'class="layout"',
      'class="item',
      'class="row"',
      'class="surface"',
    ]) {
      expect(output).toContain(part);
    }
    expect(touchedByUnd).toEqual([]);
  });
});
