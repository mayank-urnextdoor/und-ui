/**
 * SSR smoke test for the wave 2 overlays: they render to Declarative Shadow
 * DOM in plain Node, and no UND UI code touches browser globals at import or
 * render time (see tabs.ssr.test.ts for the trap).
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

describe('SSR (@lit-labs/ssr): wave 2 overlays', () => {
  it('renders the menus, hover card, command palette, bottom sheet and lightbox', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/more-menu.js');
    await import('../../src/context-menu.js');
    await import('../../src/hover-card.js');
    await import('../../src/command-palette.js');
    await import('../../src/bottom-sheet.js');
    await import('../../src/lightbox.js');
    await import('../../src/alert-dialog.js');

    const output = await collectResult(
      render(
        html`<und-more-menu trigger-label="More actions for Asha Rao">
            <und-menu-item>Rename</und-menu-item>
          </und-more-menu>
          <und-context-menu for="area"><und-menu-item>Open</und-menu-item></und-context-menu>
          <und-hover-card label="Asha Rao"><p>Preview</p></und-hover-card>
          <und-command-palette label="Commands" hotkey>
            <option value="a">Open file</option>
          </und-command-palette>
          <und-bottom-sheet label="Filters" snap-points="0.4,0.9"><p>Body</p></und-bottom-sheet>
          <und-lightbox label="Photos"><img src="/a.png" alt="A lake" /></und-lightbox>`,
      ),
    );

    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('aria-label="More actions for Asha Rao"');
    expect(output).toMatch(/<und-hover-card[^>]*label="Asha Rao"/);
    expect(output).toContain('Open file');
    expect(output).toMatch(/<und-bottom-sheet[^>]*placement="bottom"/);
    expect(output).toContain('role="combobox"');
    expect(touchedByUnd).toEqual([]);
  });
});
