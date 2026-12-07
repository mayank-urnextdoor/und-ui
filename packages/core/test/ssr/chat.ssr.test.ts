/**
 * SSR smoke test for the chat kit and its companions: every element renders
 * to Declarative Shadow DOM with @lit-labs/ssr in plain Node, and no UND UI
 * code touches browser globals (`window`, `document`, ...) at import or
 * render time.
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
  return collectResult(render(template as Parameters<typeof render>[0]));
}

describe('SSR (@lit-labs/ssr): chat kit and companions', () => {
  it('renders und-chat-layout as a named log with a hidden jump button', async () => {
    const { html } = await import('lit');
    await import('../../src/chat-layout.js');
    await import('../../src/chat-message.js');
    const output = await renderToString(
      html`<und-chat-layout label="Support chat">
        <und-chat-message variant="user" author="Asha Rao" text="Namaste"></und-chat-message>
      </und-chat-layout>`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/role="log"/);
    expect(output).toContain('aria-label="Support chat"');
    expect(output).toMatch(/aria-live="polite"/);
    expect(output).toMatch(/<button[^>]*class="jump"[^>]*hidden/);
    expect(output).toContain('Jump to latest');
    expect(output).toContain('Asha Rao');
    expect(output).toContain('Namaste');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-chat-message with plain text, status and sources', async () => {
    const { html } = await import('lit');
    await import('../../src/chat-message.js');
    const output = await renderToString(
      html`<und-chat-message
        variant="user"
        author="Asha Rao"
        status="error"
        text="<b>not bold</b>"
        .citations=${[
          { title: 'Report', href: 'https://example.com/r' },
          { title: 'Bad', href: 'javascript:alert(1)' },
        ]}
      ></und-chat-message>`,
    );
    expect(output).toContain('Not sent');
    // Text is escaped, never injected as markup.
    expect(output).toContain('&lt;b&gt;not bold&lt;/b&gt;');
    expect(output).not.toContain('<b>not bold</b>');
    expect(output).toContain('href="https://example.com/r"');
    expect(output).not.toContain('javascript:');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-chat-composer buttons and slots', async () => {
    const { html } = await import('lit');
    await import('../../src/chat-composer.js');
    const output = await renderToString(
      html`<und-chat-composer send-label="Send message"></und-chat-composer>`,
    );
    expect(output).toContain('aria-label="Send message"');
    expect(output).toMatch(/<slot name="input"/);
    expect(output).toMatch(/<button[^>]*part="send"[^>]*disabled/);
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-citation as a hardened link, and as text for unsafe URLs', async () => {
    const { html } = await import('lit');
    await import('../../src/citation.js');
    const output = await renderToString(
      html`<und-citation index="2" href="https://example.com/a"></und-citation
        ><und-citation index="3" href="javascript:alert(1)"></und-citation>`,
    );
    expect(output).toContain('href="https://example.com/a"');
    expect(output).toContain('rel="noopener noreferrer"');
    // The number renders bare (no brackets), as in Astryx.
    expect(output).not.toContain('[2]');
    expect(output).toMatch(/>(?:<!--[^>]*-->)*2(?:<!--[^>]*-->)*</);
    expect(output).toMatch(/>(?:<!--[^>]*-->)*3(?:<!--[^>]*-->)*</);
    // The attribute stays on the host, but no link carries it.
    expect(output).not.toMatch(/<a[^>]*javascript:/);
    expect(output.match(/<a[\s>]/g)).toHaveLength(1);
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-markdown as an empty container (content is built on the client)', async () => {
    const { html } = await import('lit');
    await import('../../src/markdown.js');
    const output = await renderToString(html`<und-markdown value="# Hi"></und-markdown>`);
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toMatch(/class="content"/);
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-collapsible around its details', async () => {
    const { html } = await import('lit');
    await import('../../src/collapsible.js');
    const output = await renderToString(
      html`<und-collapsible open
        ><details open>
          <summary>More</summary>
          Body
        </details></und-collapsible
      >`,
    );
    expect(output).toMatch(/<und-collapsible[^>]*open/);
    expect(output).toContain('<details open>');
    expect(output).toContain('Body');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-timer with the starting time', async () => {
    const { html } = await import('lit');
    await import('../../src/timer.js');
    const output = await renderToString(
      html`<und-timer mode="countdown" duration="90"></und-timer>`,
    );
    expect(output).toContain('01:30');
    expect(output).toContain('datetime="PT0H1M30S"');
    expect(touchedByUnd).toEqual([]);
  });

  it('renders und-carousel controls without touching slides on the server', async () => {
    const { html } = await import('lit');
    await import('../../src/carousel.js');
    const output = await renderToString(
      html`<und-carousel label="Offers"
        ><div>One</div>
        <div>Two</div></und-carousel
      >`,
    );
    expect(output).toContain('shadowrootmode="open"');
    expect(output).toContain('One');
    expect(output).toMatch(/class="viewport"/);
    expect(touchedByUnd).toEqual([]);
  });
});
