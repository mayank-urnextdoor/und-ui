import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/chat-message.js';
import '../src/chat-message-bubble.js';
import '../src/chat-message-metadata.js';
import '../src/chat-message-list.js';
import '../src/chat-system-message.js';
import '../src/chat-tool-calls.js';
import '../src/chat-tokenized-text.js';
import '../src/chat-send-button.js';
import '../src/chat-composer.js';
import '../src/chat-composer-drawer.js';
import '../src/chat-layout-scroll-button.js';
import '../src/chat-dictation-button.js';
import type { UndChatMessage } from '../src/chat-message.js';
import type { UndChatMessageBubble } from '../src/chat-message-bubble.js';
import type { UndChatMessageMetadata } from '../src/chat-message-metadata.js';
import type { UndChatMessageList } from '../src/chat-message-list.js';
import type { UndChatToolCalls } from '../src/chat-tool-calls.js';
import type { UndChatTokenizedText } from '../src/chat-tokenized-text.js';
import type { UndChatSendButton } from '../src/chat-send-button.js';
import type { UndChatComposer } from '../src/chat-composer.js';
import type { UndChatComposerDrawer } from '../src/chat-composer-drawer.js';
import type { UndChatLayoutScrollButton } from '../src/chat-layout-scroll-button.js';

afterEach(() => {
  cleanupFixtures();
});

const shadow = (el: Element, selector: string): HTMLElement | null =>
  el.shadowRoot!.querySelector<HTMLElement>(selector);

describe('composed chat messages', () => {
  it('lays out bubbles with the sender alignment and metadata, with no axe violations', async () => {
    const list = await fixture<UndChatMessageList>(
      html`<und-chat-message-list label="Chat">
        <und-chat-message sender="user">
          <und-chat-message-bubble group="first">One</und-chat-message-bubble>
          <und-chat-message-bubble group="last"
            >Two<und-chat-message-metadata
              slot="metadata"
              status="read"
              timestamp="2:30 PM"
            ></und-chat-message-metadata
          ></und-chat-message-bubble>
        </und-chat-message>
      </und-chat-message-list>`,
    );
    const message = list.querySelector<UndChatMessage>('und-chat-message')!;
    await message.updateComplete;
    const bubbles = [...list.querySelectorAll<UndChatMessageBubble>('und-chat-message-bubble')];
    await Promise.all(bubbles.map((bubble) => bubble.updateComplete));
    expect(list.getAttribute('role')).toBe('log');
    expect(message.variant).toBe('user');
    expect(shadow(message, '.composed')).not.toBeNull();
    expect(bubbles.every((bubble) => bubble.getAttribute('data-sender') === 'user')).toBe(true);
    const meta = list.querySelector<UndChatMessageMetadata>('und-chat-message-metadata')!;
    await meta.updateComplete;
    expect(getComputedStyle(meta).flexDirection).toBe('row-reverse');
    expect(shadow(meta, '.status')!.getAttribute('aria-label')).toBe('Message read');
    await expectNoAxeViolations(list);
  });

  it('updates the parts when the sender changes', async () => {
    const message = await fixture<UndChatMessage>(
      html`<und-chat-message sender="assistant">
        <und-chat-message-bubble>Hi</und-chat-message-bubble>
      </und-chat-message>`,
    );
    const bubble = message.querySelector<UndChatMessageBubble>('und-chat-message-bubble')!;
    message.sender = 'user';
    await message.updateComplete;
    await bubble.updateComplete;
    expect(bubble.sender).toBe('user');
  });
});

describe('und-chat-tool-calls', () => {
  it('collapses a group to the latest call and toggles with the keyboard', async () => {
    const el = await fixture<UndChatToolCalls>(
      html`<und-chat-tool-calls
        calls='[{"name":"read","target":"a.ts"},{"name":"edit","target":"b.ts","additions":3,"deletions":1}]'
      ></und-chat-tool-calls>`,
    );
    const header = shadow(el, '[part="header"]')!;
    expect(header.getAttribute('aria-expanded')).toBe('false');
    expect(header.textContent).toContain('edit');
    header.focus();
    await userEvent.keyboard('{Enter}');
    await el.updateComplete;
    expect(el.expanded).toBe(true);
    expect(shadow(el, '[part="header"]')!.textContent).toContain('2 tool calls');
    expect(shadow(el, '.add')!.textContent).toBe('+3');
  });

  it('expands a call result from its detail slot', async () => {
    const el = await fixture<UndChatToolCalls>(
      html`<und-chat-tool-calls calls='[{"key":"t","name":"bash","target":"yarn test"}]'>
        <pre slot="detail-t">ok</pre>
      </und-chat-tool-calls>`,
    );
    const row = shadow(el, '.row.clickable')!;
    row.click();
    await el.updateComplete;
    expect(row.getAttribute('aria-expanded')).toBe('true');
    expect(shadow(el, '.detail')!.hidden).toBe(false);
  });
});

describe('und-chat-tokenized-text', () => {
  it('draws token values as badges', async () => {
    const el = await fixture<UndChatTokenizedText>(
      html`<und-chat-tokenized-text tokens='[{"value":"@cindy","label":"@Cindy","color":"blue"}]'
        >Ask @cindy now</und-chat-tokenized-text
      >`,
    );
    const badge = el.shadowRoot!.querySelector('und-badge')!;
    expect(badge.textContent).toBe('@Cindy');
    expect(badge.getAttribute('color')).toBe('blue');
  });
});

describe('und-chat-send-button', () => {
  it('fires und-send, und-stop and keeps stop usable when disabled', async () => {
    const el = await fixture<UndChatSendButton>(
      html`<und-chat-send-button disabled></und-chat-send-button>`,
    );
    const button = shadow(el, 'button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-label')).toBe('Send');
    el.stop = true;
    await el.updateComplete;
    let stopped = false;
    el.addEventListener('und-stop', () => (stopped = true));
    button.click();
    expect(button.disabled).toBe(false);
    expect(stopped).toBe(true);
  });
});

describe('und-chat-composer additions', () => {
  it('takes an initial value, a header row and a status bar', async () => {
    const el = await fixture<UndChatComposer>(
      html`<und-chat-composer value="Hello" status="error" status-message="Failed"
        ><button slot="header-actions">At</button></und-chat-composer
      >`,
    );
    await el.updateComplete;
    expect(el.value).toBe('Hello');
    expect(shadow(el, '.header')!.classList.contains('has-content')).toBe(true);
    expect(shadow(el, '[part="status"]')!.getAttribute('role')).toBe('alert');
  });

  it('collapses its drawer from the handle', async () => {
    const el = await fixture<UndChatComposer>(
      html`<und-chat-composer
        ><und-chat-composer-drawer slot="drawer" count="2"
          >x</und-chat-composer-drawer
        ></und-chat-composer
      >`,
    );
    const drawer = el.querySelector<UndChatComposerDrawer>('und-chat-composer-drawer')!;
    await drawer.updateComplete;
    const toggle = shadow(drawer, '[part="toggle"]')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    toggle.click();
    await drawer.updateComplete;
    expect(drawer.collapsed).toBe(true);
  });
});

describe('und-chat-layout-scroll-button', () => {
  it('is inert until visible and names the bare icon', async () => {
    const el = await fixture<UndChatLayoutScrollButton>(
      html`<und-chat-layout-scroll-button></und-chat-layout-scroll-button>`,
    );
    expect(shadow(el, '.pill')!.inert).toBe(true);
    expect(shadow(el, 'button')!.getAttribute('aria-label')).toBe('Scroll to bottom');
    el.visible = true;
    el.label = 'New messages';
    await el.updateComplete;
    expect(shadow(el, '.pill')!.inert).toBe(false);
    expect(shadow(el, 'button')!.hasAttribute('aria-label')).toBe(false);
  });
});
