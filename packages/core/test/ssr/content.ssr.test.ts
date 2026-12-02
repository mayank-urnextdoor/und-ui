/**
 * SSR smoke test for the content and typography components: they render to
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

describe('SSR of content components (@lit-labs/ssr)', () => {
  it('renders typography components with real semantics', async () => {
    const { html } = await import('lit');
    await import('../../src/heading.js');
    await import('../../src/text.js');
    await import('../../src/kbd.js');
    await import('../../src/code.js');
    await import('../../src/blockquote.js');
    const output = await renderToString(
      html`<und-heading level="3" size="xl">Community</und-heading>
        <und-text lines="2" tone="muted">Hello</und-text>
        <und-kbd>Ctrl</und-kbd><und-code>npm</und-code>
        <und-blockquote cite="https://example.com/q"
          >Quote<span slot="caption">Asha Rao</span></und-blockquote
        >`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/<h3[^>]*part="base"/);
    expect(output).toContain('<kbd');
    expect(output).toContain('<code');
    expect(output).toContain('<blockquote');
    expect(output).toContain('cite="https://example.com/q"');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders code blocks from the code property, escaping markup', async () => {
    const { html } = await import('lit');
    await import('../../src/code-block.js');
    const output = await renderToString(
      html`<und-code-block
        language="html"
        copyable
        wrap-toggle
        line-numbers
        code="<b>x</b>
second"
      ></und-code-block>`,
    );
    expect(output).toContain('part="copy-button"');
    expect(output).toContain('part="wrap-button"');
    expect(output).toContain('&lt;b&gt;x&lt;/b&gt;');
    expect(output).not.toContain('<b>x</b>');
    expect(output).toContain('language-html');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders lists, metadata, empty state, status dot, thumbnail and icon', async () => {
    const { html } = await import('lit');
    await import('../../src/list.js');
    await import('../../src/metadata-list.js');
    await import('../../src/empty-state.js');
    await import('../../src/status-dot.js');
    await import('../../src/thumbnail.js');
    await import('../../src/icon.js');
    const output = await renderToString(
      html`<und-list type="ordered"><und-list-item>One</und-list-item></und-list>
        <und-metadata-list
          ><und-metadata-item label="Owner">Asha Rao</und-metadata-item></und-metadata-list
        >
        <und-empty-state heading="Nothing yet" heading-level="3">Add one.</und-empty-state>
        <und-status-dot tone="success" label="Online"></und-status-dot>
        <und-thumbnail src="/a.png" alt="Rangoli" ratio="16/9"></und-thumbnail>
        <und-icon name="check" label="Done"></und-icon>`,
    );
    expect(output).toContain('part="marker"');
    expect(output).toMatch(/<h3[^>]*part="heading"/);
    expect(output).toContain('role="img"');
    expect(output).toContain('<img');
    expect(output).toContain('Nothing yet');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders timestamp, banner and info-tip', async () => {
    const { html } = await import('lit');
    await import('../../src/timestamp.js');
    await import('../../src/banner.js');
    await import('../../src/info-tip.js');
    const output = await renderToString(
      html`<und-timestamp
          datetime="2026-12-02T09:30:00+05:30"
          locale="en-IN"
          time-zone="Asia/Kolkata"
        ></und-timestamp>
        <und-banner tone="warning" dismissible>Maintenance</und-banner>
        <und-info-tip label="Help">Text</und-info-tip>`,
    );
    expect(output).toContain('<time');
    expect(output).toContain('datetime="2026-12-02T04:00:00.000Z"');
    expect(output).toContain('part="dismiss"');
    expect(output).toContain('part="trigger"');
    expect(touchedByUnd).toEqual([]);
  });
});
