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
});
