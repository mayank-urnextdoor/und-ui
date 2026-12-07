import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import '../src/avatar.js';
import '../src/chat-message.js';
import { chatMessageStyles } from '../src/components/chat/chat-message.styles.js';
import type { UndChatMessage } from '../src/chat-message.js';
import type { UndMarkdown } from '../src/markdown.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const part = (el: UndChatMessage, selector: string): HTMLElement | null =>
  el.shadowRoot!.querySelector<HTMLElement>(selector);
const markdown = (el: UndChatMessage): UndMarkdown => part(el, 'und-markdown') as UndMarkdown;

async function mount(
  template = html`<und-chat-message></und-chat-message>`,
): Promise<UndChatMessage> {
  const el = await fixture<UndChatMessage>(template);
  await el.updateComplete;
  return el;
}

describe('und-chat-message', () => {
  it('shows author, time, status and text, with no axe violations', async () => {
    const el = await mount(
      html`<und-chat-message
        author="Asha Rao"
        variant="user"
        time="2026-03-14T09:30:00Z"
        status="sending"
        text="Hello there"
        lang="en-GB"
      ></und-chat-message>`,
    );
    expect(part(el, '.author')!.textContent).toBe('Asha Rao');
    const time = part(el, 'time')!;
    expect(time.getAttribute('datetime')).toBe('2026-03-14T09:30:00.000Z');
    expect(time.textContent).toMatch(/\d/);
    expect(time.title.length).toBeGreaterThan(time.textContent!.length);
    expect(part(el, '.status')!.textContent).toBe('Sending');
    expect(part(el, '.plain')!.textContent).toBe('Hello there');
    expect(await ariaSnapshot(el)).toContain('Asha Rao');
    await expectNoAxeViolations(el);
  });

  it('ignores an invalid time and formats numeric epochs', async () => {
    const el = await mount();
    el.time = 'not a date';
    await el.updateComplete;
    expect(part(el, 'time')).toBeNull();
    el.time = Date.UTC(2026, 0, 2, 3, 4);
    await el.updateComplete;
    expect(part(el, 'time')!.getAttribute('datetime')).toBe('2026-01-02T03:04:00.000Z');
  });

  it('renders Markdown for assistants and plain text for users', async () => {
    const el = await mount(
      html`<und-chat-message text="Use **bold** and \`code\`"></und-chat-message>`,
    );
    await markdown(el).updateComplete;
    const root = markdown(el).shadowRoot!;
    expect(root.querySelector('strong')?.textContent).toBe('bold');
    expect(root.querySelector('code')?.textContent).toBe('code');
    expect(part(el, '.plain')).toBeNull();

    el.variant = 'user';
    await el.updateComplete;
    expect(part(el, 'und-markdown')).toBeNull();
    expect(part(el, '.plain')!.textContent).toBe('Use **bold** and `code`');

    el.format = 'markdown';
    await el.updateComplete;
    expect(part(el, 'und-markdown')).not.toBeNull();
  });

  it('shows HTML in text as text', async () => {
    const payload = '<img src=x onerror=alert(1)><script>alert(2)</script>';
    const el = await mount(html`<und-chat-message variant="user"></und-chat-message>`);
    el.text = payload;
    el.author = payload;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('img, script')).toBeNull();
    expect(part(el, '.plain')!.textContent).toBe(payload);
    expect(part(el, '.author')!.textContent).toBe(payload);
    el.variant = 'assistant';
    await el.updateComplete;
    await markdown(el).updateComplete;
    expect(markdown(el).shadowRoot!.querySelector('img, script')).toBeNull();
    expect(markdown(el).shadowRoot!.textContent).toContain(payload);
  });

  it('appendText streams chunks, shows a cursor and fires completion once', async () => {
    const el = await mount(
      html`<und-chat-message variant="user" author="Bot" streaming></und-chat-message>`,
    );
    const streaming: boolean[] = [];
    const completes: { author: string; text: string }[] = [];
    el.addEventListener('und-message-streaming', (event) =>
      streaming.push((event as CustomEvent<{ streaming: boolean }>).detail.streaming),
    );
    el.addEventListener('und-message-complete', (event) =>
      completes.push((event as CustomEvent<{ author: string; text: string }>).detail),
    );
    for (const chunk of ['Na', 'maste', ', ', 'दुनिया']) el.appendText(chunk);
    await el.updateComplete;
    expect(el.text).toBe('Namaste, दुनिया');
    expect(part(el, '.plain')!.textContent).toBe('Namaste, दुनिया');
    expect(part(el, '.cursor')?.getAttribute('aria-hidden')).toBe('true');
    expect(part(el, '.bubble')!.getAttribute('aria-busy')).toBe('true');
    expect(part(el, '.status')!.textContent).toBe('Responding');
    expect(completes).toEqual([]);
    el.finish();
    await el.updateComplete;
    expect(el.streaming).toBe(false);
    expect(part(el, '.cursor')).toBeNull();
    expect(part(el, '.bubble')!.getAttribute('aria-busy')).toBe('false');
    expect(streaming).toEqual([false]);
    expect(completes).toEqual([{ author: 'Bot', text: 'Namaste, दुनिया' }]);
  });

  it('takes hundreds of chunks and renders the full text once settled', async () => {
    const el = await mount(html`<und-chat-message variant="user" streaming></und-chat-message>`);
    for (let i = 0; i < 200; i += 1) el.appendText('word ');
    await el.updateComplete;
    expect(el.text.length).toBe(1000);
    expect(part(el, '.plain')!.textContent!.length).toBe(1000);
  });

  it('ships a reduced-motion rule for the cursor', () => {
    expect(chatMessageStyles.cssText).toContain('@media (prefers-reduced-motion: reduce)');
  });

  // WebKit does not re-evaluate @media in constructable sheets after an emulated media change.
  it.runIf(server.browser !== 'webkit')(
    'stops the cursor animation under reduced motion',
    async () => {
      await commands.undEmulateMedia({ reducedMotion: 'reduce' });
      const el = await mount(
        html`<und-chat-message variant="user" streaming text="a"></und-chat-message>`,
      );
      await vi.waitFor(() =>
        expect(getComputedStyle(part(el, '.cursor')!).animationName).toBe('none'),
      );
    },
  );

  it('shows the system variant centred and muted', async () => {
    const el = await mount(
      html`<und-chat-message variant="system" text="Asha Rao joined"></und-chat-message>`,
    );
    expect(el.getAttribute('variant')).toBe('system');
    expect(getComputedStyle(part(el, '.main')!).textAlign).toBe('center');
    await expectNoAxeViolations(el);
  });

  it('lists tool calls as native disclosures with text-only input and output', async () => {
    const el = await mount();
    el.toolCalls = [
      { name: 'search_orders', status: 'running', input: '{"q":"chai"}' },
      {
        name: 'send_email',
        status: 'error',
        input: '<b>x</b>',
        output: '<img src=x onerror=alert(1)>',
      },
    ];
    await el.updateComplete;
    const tools = el.shadowRoot!.querySelectorAll('details.tool');
    expect(tools).toHaveLength(2);
    expect(tools[0]!.querySelector('.tool-status')!.textContent).toBe('Running');
    expect(tools[1]!.querySelector('.tool-status')!.textContent).toBe('Failed');
    expect(tools[1]!.querySelector('.tool-status')!.getAttribute('data-status')).toBe('error');
    expect((tools[0] as HTMLDetailsElement).open).toBe(false);
    await userEvent.click(tools[1]!.querySelector('summary')!);
    await vi.waitFor(() => expect((tools[1] as HTMLDetailsElement).open).toBe(true));
    expect(tools[1]!.querySelector('img')).toBeNull();
    expect(tools[1]!.querySelectorAll('pre')[1]!.textContent).toBe('<img src=x onerror=alert(1)>');
    await expectNoAxeViolations(el);
  });

  it('lists sources and drops unsafe links', async () => {
    const el = await mount();
    el.citations = [
      { title: 'Ministry report', href: 'https://example.gov/report' },
      { title: 'Sneaky', href: 'javascript:alert(1)' },
      { href: 'https://example.com/untitled' },
      { title: 'Relative', href: '/docs/a' },
    ];
    await el.updateComplete;
    const items = [...el.shadowRoot!.querySelectorAll('.sources li')];
    expect(items).toHaveLength(4);
    const links = [...el.shadowRoot!.querySelectorAll<HTMLAnchorElement>('.sources a')];
    expect(links.map((a) => a.getAttribute('href'))).toEqual([
      'https://example.gov/report',
      'https://example.com/untitled',
      '/docs/a',
    ]);
    for (const a of links) {
      expect(a.getAttribute('rel')).toBe('nofollow ugc noopener noreferrer');
      expect(a.getAttribute('target')).toBe('_blank');
    }
    expect(items[1]!.textContent!.trim()).toBe('Sneaky');
    expect(await ariaSnapshot(el)).toContain('Sources');
    await expectNoAxeViolations(el);
  });

  it('overrides built-in strings', async () => {
    const el = await mount();
    el.status = 'error';
    el.citations = [{ title: 'A', href: '/a' }];
    el.strings = { error: 'भेजा नहीं गया', sources: 'स्रोत' };
    await el.updateComplete;
    expect(part(el, '.status')!.textContent).toBe('भेजा नहीं गया');
    expect(part(el, '.sources-title')!.textContent).toBe('स्रोत');
  });

  it('shows the avatar slot and lays out for RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size:420px">
        <und-chat-message variant="user" author="آشا" text="مرحبا">
          <und-avatar slot="avatar" name="Asha Rao" decorative></und-avatar>
        </und-chat-message>
      </div>`,
    );
    const el = wrapper.querySelector<UndChatMessage>('und-chat-message')!;
    await el.updateComplete;
    await vi.waitFor(() => expect(part(el, '.has-avatar')).not.toBeNull());
    expect(part(el, '.base')!.classList.contains('no-avatar')).toBe(false);
    // User bubbles sit at the inline end, which is the left edge in RTL.
    const bubble = part(el, '.bubble')!.getBoundingClientRect();
    const box = wrapper.getBoundingClientRect();
    expect(bubble.left - box.left).toBeLessThan(box.right - bubble.right);
    await expectNoAxeViolations(el);
  });

  it('keeps slotted content in the bubble and hides an empty bubble', async () => {
    const el = await mount();
    expect(part(el, '.bubble')!.classList.contains('empty')).toBe(true);
    const extra = document.createElement('p');
    extra.textContent = 'Custom body';
    el.append(extra);
    await vi.waitFor(() => expect(part(el, '.bubble')!.classList.contains('empty')).toBe(false));
  });

  it('uses system colours in forced-colors mode and stays inside 320px', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px">
        <und-chat-message
          variant="user"
          text="A very long unbroken word: ${'x'.repeat(200)}"
        ></und-chat-message>
      </div>`,
    );
    const el = wrapper.querySelector<UndChatMessage>('und-chat-message')!;
    await el.updateComplete;
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    expect(getComputedStyle(part(el, '.bubble')!).borderTopWidth).toBe('1px');
  });

  it('shows a typing indicator until the first chunk arrives', async () => {
    const el = await mount(html`<und-chat-message streaming></und-chat-message>`);
    const typing = part(el, '.typing')!;
    expect(typing.getAttribute('aria-hidden')).toBe('true');
    expect(typing.children).toHaveLength(3);
    expect(part(el, '.bubble')!.classList.contains('empty')).toBe(false);
    expect(part(el, '.bubble')!.getAttribute('aria-busy')).toBe('true');
    el.appendText('Hi');
    await el.updateComplete;
    expect(part(el, '.typing')).toBeNull();
    el.finish();
    await el.updateComplete;
    expect(part(el, '.typing')).toBeNull();
  });

  it.runIf(server.browser !== 'webkit')(
    'holds the typing dots still under reduced motion',
    async () => {
      await commands.undEmulateMedia({ reducedMotion: 'reduce' });
      const el = await mount(html`<und-chat-message streaming></und-chat-message>`);
      const dot = part(el, '.typing')!.firstElementChild!;
      await vi.waitFor(() => expect(getComputedStyle(dot).animationName).toBe('none'));
      expect(getComputedStyle(part(el, '.base')!).animationName).toBe('none');
    },
  );

  it('fills user and assistant bubbles, and ghost keeps the padding only', async () => {
    const el = await mount(html`<und-chat-message text="Hello"></und-chat-message>`);
    const bubble = part(el, '.bubble')!;
    const filled = getComputedStyle(bubble).backgroundColor;
    expect(filled).not.toBe('rgba(0, 0, 0, 0)');
    el.variant = 'user';
    await el.updateComplete;
    expect(getComputedStyle(bubble).backgroundColor).toBe(filled);
    el.bubble = 'ghost';
    await el.updateComplete;
    expect(el.getAttribute('bubble')).toBe('ghost');
    expect(getComputedStyle(bubble).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(bubble).paddingInlineStart).toBe('16px');
    await expectNoAxeViolations(el);
  });

  it('tightens the sender-side corners of grouped bubbles', async () => {
    const el = await mount(html`<und-chat-message text="One" group="first"></und-chat-message>`);
    const bubble = part(el, '.bubble')!;
    const style = (): CSSStyleDeclaration => getComputedStyle(bubble);
    expect(style().borderEndStartRadius).toBe('4px');
    expect(style().borderStartStartRadius).toBe('20px');
    el.group = 'middle';
    await el.updateComplete;
    expect(style().borderStartStartRadius).toBe('4px');
    expect(style().borderEndStartRadius).toBe('4px');
    el.variant = 'user';
    el.group = 'last';
    await el.updateComplete;
    expect(style().borderStartEndRadius).toBe('4px');
    expect(style().borderStartStartRadius).toBe('20px');
    expect(style().borderEndEndRadius).toBe('20px');
  });

  it('puts the metadata under the bubble with status icons and extras', async () => {
    const el = await mount(
      html`<und-chat-message variant="user" time="2026-03-14T09:30:00Z" status="read" text="Hi"
        ><span slot="metadata">Edited</span></und-chat-message
      >`,
    );
    const meta = part(el, '.meta')!;
    await vi.waitFor(() =>
      expect(part(el, '.meta-extra')!.classList.contains('empty')).toBe(false),
    );
    expect(meta.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      part(el, '.bubble')!.getBoundingClientRect().bottom - 1,
    );
    // User metadata reads from the bubble edge: status, then time.
    const children = [...meta.children];
    expect(children[0]!.classList.contains('status')).toBe(true);
    expect(children[1]!.tagName).toBe('TIME');
    expect(part(el, '.status')!.textContent).toBe('Read');
    expect(part(el, '.status svg')!.getAttribute('aria-hidden')).toBe('true');
    expect(getComputedStyle(children[1]!, '::before').content).toBe('"·"');
    for (const status of ['sending', 'sent', 'delivered', 'error'] as const) {
      el.status = status;
      await el.updateComplete;
      expect(part(el, '.status svg')).not.toBeNull();
    }
    expect(part(el, '.status')!.textContent).toBe('Not sent');
    await expectNoAxeViolations(el);
  });

  it('places the author in the metadata row below the bubble, the avatar beside it', async () => {
    const el = await mount(
      html`<und-chat-message author="Ravi Menon" text="Hello" time="2026-04-15T14:31:00"
        ><und-avatar slot="avatar" name="Ravi Menon" decorative></und-avatar
      ></und-chat-message>`,
    );
    await vi.waitFor(() => expect(part(el, '.has-avatar')).not.toBeNull());
    const author = part(el, '.author')!.getBoundingClientRect();
    const bubble = part(el, '.bubble')!.getBoundingClientRect();
    const avatar = part(el, '.avatar')!.getBoundingClientRect();
    expect(author.top).toBeGreaterThanOrEqual(bubble.bottom - 2);
    expect(part(el, '.meta')!.contains(part(el, '.author'))).toBe(true);
    expect(avatar.right).toBeLessThanOrEqual(bubble.left);
  });

  it('draws a divider system message', async () => {
    const el = await mount(
      html`<und-chat-message variant="system" divider text="Today"></und-chat-message>`,
    );
    const bubble = part(el, '.bubble')!;
    expect(getComputedStyle(bubble, '::before').borderTopStyle).toBe('solid');
    expect(getComputedStyle(bubble, '::after').borderTopStyle).toBe('solid');
    expect(bubble.getBoundingClientRect().width).toBeGreaterThan(200);
    await expectNoAxeViolations(el);
  });

  it('groups several tool calls and shows targets and durations', async () => {
    const el = await mount();
    el.toolCalls = [
      { name: 'read', target: 'src/app.ts', duration: '45ms' },
      { name: 'bash', status: 'running', target: 'pnpm test' },
      { name: 'edit', status: 'error', target: 'src/app.ts', output: 'Permission denied' },
    ];
    await el.updateComplete;
    const group = el.shadowRoot!.querySelector<HTMLDetailsElement>('details.tool-group')!;
    expect(group.open).toBe(true);
    expect(group.querySelector('.group-label')!.textContent).toBe('3 tool calls');
    const rows = el.shadowRoot!.querySelectorAll('.tool');
    expect(rows).toHaveLength(3);
    // Calls without input or output are plain rows, not disclosures.
    expect(rows[0]!.tagName).toBe('DIV');
    expect(rows[2]!.tagName).toBe('DETAILS');
    expect(rows[0]!.querySelector('.tool-target')!.textContent).toBe('src/app.ts');
    expect(rows[0]!.querySelector('.tool-duration')!.textContent).toBe('45ms');
    expect(rows[1]!.querySelector('.tool-spinner')).not.toBeNull();
    expect(rows[0]!.querySelector('.tool-icon svg')).not.toBeNull();
    el.strings = { toolCalls: '{count} उपकरण' };
    await el.updateComplete;
    expect(group.querySelector('.group-label')!.textContent).toBe('3 उपकरण');
    await expectNoAxeViolations(el);
  });

  it('hides the actions row until something is slotted', async () => {
    const el = await mount(html`<und-chat-message text="Hi"></und-chat-message>`);
    expect(getComputedStyle(part(el, '.actions')!).display).toBe('none');
    const copy = document.createElement('button');
    copy.slot = 'actions';
    copy.textContent = 'Copy';
    el.append(copy);
    await vi.waitFor(() => expect(getComputedStyle(part(el, '.actions')!).display).toBe('flex'));
  });
});
