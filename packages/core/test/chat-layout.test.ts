import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands } from 'vitest/browser';
import '../src/chat-composer.js';
import '../src/chat-layout.js';
import '../src/chat-message.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';
import type { UndChatLayout } from '../src/chat-layout.js';
import type { UndChatMessage } from '../src/chat-message.js';

afterEach(async () => {
  cleanupFixtures();
  destroyLiveRegions();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

async function mount(messages = 0, width = '480px', dir = 'ltr'): Promise<UndChatLayout> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div dir=${dir} style="inline-size:${width};block-size:320px;background:#fff;color:#111">
      <und-chat-layout>
        <und-chat-composer slot="composer"></und-chat-composer>
      </und-chat-layout>
    </div>`,
  );
  const layout = wrapper.querySelector<UndChatLayout>('und-chat-layout')!;
  for (let i = 0; i < messages; i += 1) add(layout, `Message ${i + 1}\n\nsecond paragraph`);
  await layout.updateComplete;
  return layout;
}

function add(layout: UndChatLayout, text: string, variant = 'assistant'): UndChatMessage {
  const message = document.createElement('und-chat-message');
  message.variant = variant as UndChatMessage['variant'];
  message.text = text;
  layout.append(message);
  return message;
}

const scroller = (layout: UndChatLayout): HTMLElement =>
  layout.shadowRoot!.querySelector<HTMLElement>('.scroller')!;
const jump = (layout: UndChatLayout): HTMLButtonElement =>
  layout.shadowRoot!.querySelector<HTMLButtonElement>('.jump')!;
const atBottom = (layout: UndChatLayout): boolean => {
  const s = scroller(layout);
  return s.scrollHeight - s.scrollTop - s.clientHeight <= 24;
};
// Scroll events are dispatched in a rendered frame, and an engine can hold
// the first frames back (WebKit while it sets up a composited layer such as
// the blur behind the composer). Following the bottom needs no frame; noticing
// the reader scroll does, so wait for one before scrolling.
const frame = (): Promise<void> =>
  new Promise((resolve) => requestAnimationFrame(() => resolve()));
const liveText = (): string =>
  [...document.querySelectorAll('[data-und-live-region]')].map((n) => n.textContent).join('');

describe('und-chat-layout', () => {
  it('is a named, focusable, polite log and has no axe violations', async () => {
    const layout = await mount(3);
    const log = scroller(layout);
    expect(log.getAttribute('role')).toBe('log');
    expect(log.getAttribute('aria-label')).toBe('Conversation');
    expect(log.getAttribute('aria-live')).toBe('polite');
    expect(log.getAttribute('aria-busy')).toBe('false');
    expect(log.tabIndex).toBe(0);
    expect(await ariaSnapshot(layout)).toContain('log "Conversation"');
    await expectNoAxeViolations(layout);
  });

  it('starts at the bottom and follows new messages while pinned', async () => {
    const layout = await mount(12);
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    expect(scroller(layout).scrollTop).toBeGreaterThan(0);
    expect(jump(layout).hidden).toBe(true);
    add(layout, 'A new reply\n\nwith more lines\n\nand more');
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    expect(layout.isPinned).toBe(true);
  });

  it('stops following when the reader scrolls up and offers a jump button', async () => {
    const layout = await mount(12);
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    const states: boolean[] = [];
    layout.addEventListener('und-scroll-state', (event) =>
      states.push((event as CustomEvent<{ pinned: boolean }>).detail.pinned),
    );
    await frame();
    scroller(layout).scrollTop = 0;
    await vi.waitFor(() => expect(layout.isPinned).toBe(false));
    await layout.updateComplete;
    expect(jump(layout).hidden).toBe(false);
    expect(jump(layout).textContent!.trim()).toBe('Jump to latest');
    expect(jump(layout).classList.contains('expanded')).toBe(false);
    add(layout, 'Arrives while reading\n\nmore\n\nmore\n\nmore');
    await layout.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(scroller(layout).scrollTop).toBe(0);
    // New content below the fold widens the button to a labelled pill.
    await vi.waitFor(() => expect(jump(layout).textContent!.trim()).toBe('New messages'));
    expect(jump(layout).classList.contains('expanded')).toBe(true);
    expect(states).toEqual([false]);
  });

  it('jump to latest scrolls down, hides itself and keeps focus in the log', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const layout = await mount(12);
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    await frame();
    scroller(layout).scrollTop = 0;
    await vi.waitFor(() => expect(layout.isPinned).toBe(false));
    await layout.updateComplete;
    jump(layout).focus();
    jump(layout).click();
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    expect(layout.isPinned).toBe(true);
    await layout.updateComplete;
    expect(jump(layout).hidden).toBe(true);
    expect(layout.shadowRoot!.activeElement).toBe(scroller(layout));
  });

  it('keeps the live region quiet while a message streams, then announces once', async () => {
    const layout = await mount(1);
    const message = add(layout, '', 'assistant');
    message.author = 'Assistant';
    message.streaming = true;
    await message.updateComplete;
    await layout.updateComplete;
    expect(scroller(layout).getAttribute('aria-live')).toBe('off');
    expect(scroller(layout).getAttribute('aria-busy')).toBe('true');
    for (const chunk of ['Here ', 'is ', 'the ', 'answer']) {
      message.appendText(chunk);
      await message.updateComplete;
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(liveText()).toBe('');
    message.finish();
    await message.updateComplete;
    await layout.updateComplete;
    expect(scroller(layout).getAttribute('aria-live')).toBe('polite');
    expect(scroller(layout).getAttribute('aria-busy')).toBe('false');
    await vi.waitFor(() => expect(liveText()).toBe('Assistant: Here is the answer'));
  });

  it('truncates long announcements and can be silenced', async () => {
    const layout = await mount(0);
    layout.announceMaxLength = 10;
    const message = add(layout, '', 'assistant');
    message.streaming = true;
    message.text = 'abcdefghijklmnopqrstuvwxyz';
    await message.updateComplete;
    message.finish();
    await vi.waitFor(() => expect(liveText()).toBe('abcdefghij…'));

    destroyLiveRegions();
    layout.noAnnounce = true;
    const quiet = add(layout, 'secret', 'assistant');
    quiet.streaming = true;
    await quiet.updateComplete;
    quiet.finish();
    await quiet.updateComplete;
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(liveText()).toBe('');
  });

  it('forgets a streaming message that is removed', async () => {
    const layout = await mount(0);
    const message = add(layout, 'x', 'assistant');
    message.streaming = true;
    await message.updateComplete;
    await layout.updateComplete;
    expect(scroller(layout).getAttribute('aria-live')).toBe('off');
    message.remove();
    const other = add(layout, 'y', 'assistant');
    other.streaming = true;
    await other.updateComplete;
    other.finish();
    await other.updateComplete;
    await layout.updateComplete;
    expect(scroller(layout).getAttribute('aria-live')).toBe('polite');
  });

  it('renders the composer region only when something is slotted', async () => {
    const layout = await mount(0);
    await vi.waitFor(() =>
      expect(layout.shadowRoot!.querySelector('.composer')!.classList.contains('has-content')).toBe(
        true,
      ),
    );
    layout.querySelector('und-chat-composer')!.remove();
    await vi.waitFor(() =>
      expect(layout.shadowRoot!.querySelector('.composer')!.classList.contains('has-content')).toBe(
        false,
      ),
    );
  });

  it('centres the jump button in RTL and reflows at 320px', async () => {
    const layout = await mount(12, '320px', 'rtl');
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    await frame();
    scroller(layout).scrollTop = 0;
    await vi.waitFor(() => expect(layout.isPinned).toBe(false));
    await layout.updateComplete;
    const box = layout.getBoundingClientRect();
    const button = jump(layout).getBoundingClientRect();
    expect(Math.abs(button.left + button.width / 2 - (box.left + box.width / 2))).toBeLessThan(40);
    expect(scroller(layout).scrollWidth).toBeLessThanOrEqual(scroller(layout).clientWidth);
    await expectNoAxeViolations(layout);
  });

  it('uses system colours in forced-colors mode', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const layout = await mount(12);
    await vi.waitFor(() => expect(atBottom(layout)).toBe(true));
    await frame();
    scroller(layout).scrollTop = 0;
    await vi.waitFor(() => expect(layout.isPinned).toBe(false));
    await layout.updateComplete;
    const probe = document.createElement('span');
    probe.style.color = 'ButtonText';
    document.body.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    expect(getComputedStyle(jump(layout)).color).toBe(expected);
  });

  it('shows the empty slot until the first message arrives', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:480px;block-size:320px">
        <und-chat-layout><p slot="empty">Ask anything</p></und-chat-layout>
      </div>`,
    );
    const layout = wrapper.querySelector<UndChatLayout>('und-chat-layout')!;
    const empty = layout.shadowRoot!.querySelector<HTMLElement>('.empty')!;
    await vi.waitFor(() => expect(empty.classList.contains('has-content')).toBe(true));
    expect(empty.getBoundingClientRect().height).toBeGreaterThan(100);
    add(layout, 'First message');
    await vi.waitFor(() => expect(empty.classList.contains('has-content')).toBe(false));
  });

  it('keeps short conversations next to the composer in a centred column', async () => {
    const layout = await mount(1, '1200px');
    const content = layout.shadowRoot!.querySelector<HTMLElement>('.content')!;
    const dock = layout.shadowRoot!.querySelector<HTMLElement>('.dock')!;
    await vi.waitFor(() =>
      expect(
        scroller(layout).getBoundingClientRect().bottom - content.getBoundingClientRect().bottom,
      ).toBeLessThan(24),
    );
    expect(content.getBoundingClientRect().width).toBeLessThanOrEqual(800);
    expect(dock.getBoundingClientRect().width).toBeLessThanOrEqual(800);
    const box = layout.getBoundingClientRect();
    const column = content.getBoundingClientRect();
    expect(Math.abs(column.left - box.left - (box.right - column.right))).toBeLessThan(2);
  });
});

describe('und-chat-layout density', () => {
  it('sizes the blur behind the composer by density', async () => {
    const heights: Record<string, number> = {};
    for (const density of ['compact', 'balanced', 'spacious']) {
      const el = await fixture<UndChatLayout>(
        html`<und-chat-layout density=${density} style="block-size:400px">
          <und-chat-composer slot="composer" label="Message"></und-chat-composer>
        </und-chat-layout>`,
      );
      await el.updateComplete;
      heights[density] = Number.parseFloat(
        getComputedStyle(el.shadowRoot!.querySelector('.composer')!, '::before').height,
      );
    }
    expect(heights.compact).toBeLessThan(heights.balanced!);
    expect(heights.balanced).toBeLessThan(heights.spacious!);
  });
});
