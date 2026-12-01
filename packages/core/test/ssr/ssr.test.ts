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
  it('renders und-button and und-visually-hidden without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/all.js');

    const output = await collectResult(
      render(
        html`<form>
          <und-button variant="outline" tone="danger" type="submit">Delete</und-button>
          <und-visually-hidden>Screen reader text</und-visually-hidden>
        </form>`,
      ),
    );

    expect(output).toMatch(/<und-button[^>]*variant="outline"/);
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('shadowrootdelegatesfocus');
    expect(output).toMatch(/<button[^>]*id="control"/);
    expect(output).toContain('Delete');
    expect(output).toContain('Screen reader text');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders the overlays without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/all.js');

    const output = await collectResult(
      render(
        html`<und-dialog label="Edit" open><p>Body</p></und-dialog>
          <und-drawer placement="start" label="Filters"></und-drawer>
          <button popovertarget="p">More</button>
          <und-popover id="p" label="More"><p>Text</p></und-popover>
          <button id="t">Save</button>
          <und-tooltip for="t">Saves a draft</und-tooltip>
          <und-menu>
            <button slot="trigger">File</button>
            <und-menu-group label="Sort">
              <und-menu-item type="radio" checked>Name</und-menu-item>
            </und-menu-group>
            <und-menu-separator></und-menu-separator>
          </und-menu>
          <und-toaster><und-toast label="Saved">Done</und-toast></und-toaster>`,
      ),
    );

    expect(output).toMatch(/<dialog[^>]*part="dialog"/);
    expect(output).toContain('role="menu"');
    expect(output).toContain('Saves a draft');
    expect(output).toContain('Done');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders the light-DOM-first form controls without browser globals', async () => {
    const { render } = await import('@lit-labs/ssr');
    const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
    const { html } = await import('lit');
    await import('../../src/all.js');

    const output = await collectResult(
      render(
        html`<form>
          <und-form-field label="City"><input name="city" /></und-form-field>
          <und-text-field label="Email" name="email" type="email" required></und-text-field>
          <und-textarea label="Bio" auto-resize></und-textarea>
          <und-checkbox name="terms">I accept</und-checkbox>
          <und-switch label="Wi-Fi"></und-switch>
          <und-radio-group label="Plan" value="a"
            ><und-radio value="a">A</und-radio></und-radio-group
          >
          <und-slider label="Volume" value="40" range value-end="80"></und-slider>
        </form>`,
      ),
    );

    for (const tag of [
      'form-field',
      'text-field',
      'textarea',
      'checkbox',
      'switch',
      'radio-group',
      'radio',
      'slider',
    ]) {
      const start = output.indexOf(`<und-${tag} `);
      expect(start, tag).toBeGreaterThan(-1);
      expect(output.slice(start, start + 400), tag).toContain('shadowrootmode="open"');
    }
    // Consumer content stays in the light DOM, readable before upgrade.
    expect(output).toContain('<input name="city"');
    expect(output).toContain('I accept');
    expect(touchedByUnd).toEqual([]);
  });
});
