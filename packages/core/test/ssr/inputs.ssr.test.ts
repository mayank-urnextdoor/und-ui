/**
 * SSR smoke test for the wave 2 input components: each renders to Declarative
 * Shadow DOM with @lit-labs/ssr in plain Node, and no UND UI code touches
 * browser globals (`window`, `document`, ...) at import or render time.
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

async function renderToString(template: unknown): Promise<string> {
  const { render } = await import('@lit-labs/ssr');
  const { collectResult } = await import('@lit-labs/ssr/lib/render-result.js');
  return collectResult(render(template as never));
}

describe('SSR (@lit-labs/ssr): wave 2 inputs', () => {
  it('renders the shadow-DOM components to Declarative Shadow DOM', async () => {
    const { html } = await import('lit');
    await import('../../src/button-group.js');
    await import('../../src/toggle-button-group.js');
    await import('../../src/toolbar.js');
    await import('../../src/stepper.js');
    await import('../../src/clickable-card.js');
    await import('../../src/segmented-control.js');
    await import('../../src/checkbox-list.js');
    await import('../../src/radio-list.js');

    const output = await renderToString(
      html`<und-button-group label="Style"><button>Bold</button></und-button-group>
        <und-toggle-button-group label="Weight" multiple name="w" value="b i">
          <button value="b">Bold</button>
        </und-toggle-button-group>
        <und-toolbar label="Tools" orientation="vertical"><button>Cut</button></und-toolbar>
        <und-stepper label="Progress" current="1">
          <und-step label="Cart"></und-step>
          <und-step label="Pay"></und-step>
        </und-stepper>
        <und-clickable-card href="/plan"><span slot="heading">Plan</span>Text</und-clickable-card>
        <und-clickable-card><span slot="heading">Create</span></und-clickable-card>
        <und-segmented-control label="View" value="a">
          <und-segmented-control-item value="a">List</und-segmented-control-item>
        </und-segmented-control>
        <und-checkbox-list label="Notify" name="n">
          <und-checkbox value="a" label="Email"></und-checkbox>
        </und-checkbox-list>
        <und-radio-list label="Plan" name="p">
          <und-radio value="a" label="Free"></und-radio>
        </und-radio-list>`,
    );

    for (const tag of [
      'und-button-group',
      'und-toggle-button-group',
      'und-toolbar',
      'und-stepper',
      'und-step',
      'und-clickable-card',
      'und-segmented-control',
      'und-segmented-control-item',
      'und-checkbox-list',
      'und-radio-list',
    ]) {
      expect(output, tag).toMatch(new RegExp(`<${tag}[^>]*>`));
    }
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<a[^>]*class="link"[^>]*href="\/plan"/);
    expect(output).toMatch(/<button[^>]*class="link"/);
    expect(output).toMatch(/<slot name="label">/);
    expect(touchedByUnd).toEqual([]);
  });

  it('renders the light-DOM field components to their shadow slot without touching the DOM', async () => {
    const { html } = await import('lit');
    await import('../../src/number-input.js');
    await import('../../src/file-input.js');
    await import('../../src/input-group.js');
    await import('../../src/selectable-card.js');

    const output = await renderToString(
      html`<und-number-input label="Qty" value="2" locale="en-IN"></und-number-input>
        <und-file-input label="CV" accept=".pdf"></und-file-input>
        <und-input-group label="Site" value="x"
          ><span slot="prefix">https://</span></und-input-group
        >
        <und-selectable-card label="Plan" type="radio" name="p"></und-selectable-card>`,
    );
    for (const tag of [
      'und-number-input',
      'und-file-input',
      'und-input-group',
      'und-selectable-card',
    ]) {
      expect(output, tag).toMatch(new RegExp(`<${tag}[^>]*>`));
    }
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('<slot>');
    expect(output).toContain('https://');
    expect(touchedByUnd).toEqual([]);
  });
});
