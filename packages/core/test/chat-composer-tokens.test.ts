import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/chat-composer.js';
import type { ChatSendDetail, UndChatComposer } from '../src/chat-composer.js';
import type { ChatSuggestion, UndChatSuggestions } from '../src/chat-suggestions.js';

afterEach(() => {
  cleanupFixtures();
});

const USERS = JSON.stringify([
  { value: 'cindy', label: 'Cindy Zhang', description: 'Design Systems' },
  { value: 'alex', label: 'Alex Johnson', description: 'Frontend' },
  { value: 'sam', label: 'Sam Rivera', description: 'Backend' },
  { value: 'jordan', label: 'Jordan Lee', description: 'Product' },
]);

const COMMANDS = JSON.stringify([
  { value: 'summarize', description: 'Summarize the conversation' },
  { value: 'translate', description: 'Translate text to another language' },
]);

async function mount(template?: TemplateResult): Promise<UndChatComposer> {
  const root = await fixture<HTMLElement>(
    html`<div style="background:#fff;color:#111;inline-size:420px;padding-block-start:16rem">
      ${
        template ??
        html`<und-chat-composer placeholder="Type @ to mention someone...">
          <und-chat-suggestions trigger="@" color="blue" items=${USERS}></und-chat-suggestions>
          <und-chat-suggestions
            trigger="/"
            color="yellow"
            show-trigger
            items=${COMMANDS}
          ></und-chat-suggestions>
        </und-chat-composer>`
      }
    </div>`,
  );
  const el = root.querySelector<UndChatComposer>('und-chat-composer')!;
  await el.updateComplete;
  await vi.waitFor(() => {
    expect(el.editable).toBeTruthy();
  });
  await el.updateComplete;
  return el;
}

const editable = (el: UndChatComposer): HTMLElement => el.editable!;
const listbox = (el: UndChatComposer): HTMLElement =>
  el.querySelector<HTMLElement>('.und-chat-composer-listbox')!;
const menuOpen = (el: UndChatComposer): boolean =>
  el.querySelector<HTMLElement>('.und-chat-composer-menu')!.matches(':popover-open');
const options = (el: UndChatComposer): HTMLElement[] => [
  ...listbox(el).querySelectorAll<HTMLElement>('[role="option"]'),
];

/**
 * A synthetic paste event. Firefox drops `clipboardData` from the
 * ClipboardEvent constructor, so the data is set on the event itself.
 */
function pasteEvent(clipboardData: DataTransfer, bubbles = false): ClipboardEvent {
  const event = new ClipboardEvent('paste', { clipboardData, bubbles, cancelable: true });
  Object.defineProperty(event, 'clipboardData', { value: clipboardData });
  return event;
}

async function type(el: UndChatComposer, text: string): Promise<void> {
  el.focus();
  await userEvent.keyboard(text);
  await el.updateComplete;
}

describe('und-chat-composer token editor', () => {
  it('keeps the textarea when no trigger is configured', async () => {
    const root = await fixture<HTMLElement>(html`<und-chat-composer></und-chat-composer>`);
    const el = root as unknown as UndChatComposer;
    await el.updateComplete;
    expect(el.textarea).toBeTruthy();
    expect(el.editable).toBeUndefined();
  });

  it('replaces the textarea with a labelled combobox and shows the placeholder', async () => {
    const el = await mount();
    expect(el.textarea).toBeUndefined();
    const input = editable(el);
    expect(input.parentElement).toBe(el);
    expect(input.slot).toBe('input');
    expect(input.getAttribute('role')).toBe('combobox');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(input.getAttribute('aria-haspopup')).toBe('listbox');
    expect(input.getAttribute('aria-label')).toBe('Message');
    expect(input.getAttribute('enterkeyhint')).toBe('send');
    expect(['plaintext-only', 'true']).toContain(input.contentEditable);
    const placeholder = el.shadowRoot!.querySelector('.placeholder');
    expect(placeholder?.textContent).toBe('Type @ to mention someone...');
    expect((await ariaSnapshot(el)).toLowerCase()).toContain('combobox "message"');
    await expectNoAxeViolations(el);
  });

  it('typing a trigger opens the listbox at the caret and filters as you type', async () => {
    const el = await mount();
    await type(el, 'Hi @');
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
    const input = editable(el);
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(input.getAttribute('aria-controls')).toBe(listbox(el).id);
    expect(options(el)).toHaveLength(4);
    expect(input.getAttribute('aria-activedescendant')).toBe(options(el)[0]!.id);
    expect(options(el)[0]!.getAttribute('aria-selected')).toBe('true');
    expect(options(el)[0]!.textContent).toContain('Design Systems');
    // Placed above the caret, start aligned.
    const menu = el.querySelector<HTMLElement>('.und-chat-composer-menu')!.getBoundingClientRect();
    expect(menu.bottom).toBeLessThanOrEqual(input.getBoundingClientRect().top + 1);
    await expectNoAxeViolations(el);

    await userEvent.keyboard('sa');
    await vi.waitFor(() => {
      expect(options(el).map((option) => option.textContent)).toEqual([
        expect.stringContaining('Sam Rivera'),
      ]);
    });
  });

  it('arrows move the highlight, Enter inserts a token and the value serialises it', async () => {
    const el = await mount();
    const inputs: string[] = [];
    el.addEventListener('und-input', (event) =>
      inputs.push((event as CustomEvent<{ value: string }>).detail.value),
    );
    await type(el, 'Ask @');
    await userEvent.keyboard('{ArrowDown}');
    expect(options(el)[1]!.getAttribute('aria-selected')).toBe('true');
    expect(editable(el).getAttribute('aria-activedescendant')).toBe(options(el)[1]!.id);
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    expect(options(el)[3]!.getAttribute('aria-selected')).toBe('true');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await el.updateComplete;
    expect(menuOpen(el)).toBe(false);
    expect(editable(el).getAttribute('aria-expanded')).toBe('false');
    const token = editable(el).querySelector<HTMLElement>('.und-chat-composer-token')!;
    expect(token.contentEditable).toBe('false');
    expect(token.getAttribute('aria-label')).toBe('Cindy Zhang');
    expect(token.dataset.color).toBe('blue');
    expect(el.value).toBe('Ask @cindy ');
    expect(el.tokens).toEqual([
      expect.objectContaining({ value: '@cindy', label: 'Cindy Zhang', color: 'blue' }),
    ]);
    await userEvent.keyboard('thanks');
    expect(el.value).toBe('Ask @cindy thanks');
    expect(inputs.at(-1)).toBe('Ask @cindy thanks');
  });

  it('Tab and a click also pick; show-trigger prefixes the label', async () => {
    const el = await mount();
    await type(el, '/tr');
    await userEvent.keyboard('{Tab}');
    expect(el.value).toBe('/translate ');
    expect(el.tokens[0]?.label).toBe('/translate');
    await userEvent.keyboard('@');
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
    await userEvent.click(options(el)[2]!);
    expect(el.value).toBe('/translate @sam ');
    expect(document.activeElement).toBe(editable(el));
  });

  it('Escape closes the listbox and keeps it closed while the query grows', async () => {
    const el = await mount();
    await type(el, '@c');
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
    await userEvent.keyboard('{Escape}');
    expect(menuOpen(el)).toBe(false);
    await userEvent.keyboard('i');
    expect(menuOpen(el)).toBe(false);
    expect(el.value).toBe('@ci');
    // A space ends the query; a fresh trigger opens again.
    await userEvent.keyboard(' @');
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
  });

  it('a trigger inside a word does not open the listbox; no results shows a status row', async () => {
    const el = await mount();
    await type(el, 'mail@x');
    expect(menuOpen(el)).toBe(false);
    await userEvent.keyboard(' @zzz');
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
    expect(options(el)).toHaveLength(0);
    expect(el.querySelector('.und-chat-composer-menu-message')?.textContent).toBe('No results');
    // Enter with nothing to pick sends.
    const sent: string[] = [];
    el.addEventListener('und-send', (event) =>
      sent.push((event as CustomEvent<ChatSendDetail>).detail.value),
    );
    await userEvent.keyboard('{Enter}');
    expect(sent).toEqual(['mail@x @zzz']);
  });

  it('Backspace removes a whole token', async () => {
    const el = await mount();
    await type(el, '@');
    await userEvent.keyboard('{Enter}');
    expect(el.tokens).toHaveLength(1);
    await userEvent.keyboard('{Backspace}');
    expect(el.tokens).toHaveLength(0);
    expect(el.value).toBe('');
    expect(el.shadowRoot!.querySelector('.placeholder')).toBeTruthy();
  });

  it('sends text plus tokens, then clears', async () => {
    const el = await mount();
    const sent: ChatSendDetail[] = [];
    el.addEventListener('und-send', (event) =>
      sent.push((event as CustomEvent<ChatSendDetail>).detail),
    );
    await type(el, 'ping @al');
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('now{Shift>}{Enter}{/Shift}bye');
    expect(el.value).toBe('ping @alex now\nbye');
    await userEvent.keyboard('{Enter}');
    expect(sent).toHaveLength(1);
    expect(sent[0]!.value).toBe('ping @alex now\nbye');
    expect(sent[0]!.tokens.map((token) => token.value)).toEqual(['@alex']);
    expect(el.value).toBe('');
    expect(editable(el).childNodes).toHaveLength(0);
  });

  it('setting value deserialises known tokens', async () => {
    const el = await mount();
    el.value = 'Ping @jordan and @nobody about /summarize';
    await el.updateComplete;
    expect(el.tokens.map((token) => token.value)).toEqual(['@jordan', '/summarize']);
    expect(el.value).toBe('Ping @jordan and @nobody about /summarize');
  });

  it('never opens the listbox while an IME composes', async () => {
    const el = await mount();
    el.focus();
    const input = editable(el);
    input.dispatchEvent(new CompositionEvent('compositionstart', { data: '' }));
    document.execCommand('insertText', false, '@');
    await el.updateComplete;
    expect(menuOpen(el)).toBe(false);
    // Enter that commits a composition never sends.
    const sent: string[] = [];
    el.addEventListener('und-send', () => sent.push('x'));
    input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, bubbles: true, cancelable: true }),
    );
    expect(sent).toEqual([]);
    input.dispatchEvent(new CompositionEvent('compositionend', { data: '@' }));
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
  });

  it('pastes plain text only, and long pastes become a token', async () => {
    const el = await mount(html`<und-chat-composer paste-as-token="40"></und-chat-composer>`);
    expect(editable(el).getAttribute('role')).toBe('textbox');
    el.focus();
    const paste = (text: string, htmlText?: string): void => {
      const data = new DataTransfer();
      data.setData('text/plain', text);
      if (htmlText) data.setData('text/html', htmlText);
      editable(el).dispatchEvent(pasteEvent(data, true));
    };
    paste('short <b>bold</b>', '<img src=x onerror=alert(1)><b>bold</b>');
    expect(editable(el).querySelector('img, b')).toBeNull();
    expect(el.value).toBe('short <b>bold</b>');
    const long = 'line one of a long paste\nline two of the long paste';
    paste(long);
    const token = el.tokens.at(-1)!;
    expect(token.value).toBe(long);
    expect(token.label).toBe(`2 lines, ${String(long.length)} characters`);
    expect(el.value).toBe(`short <b>bold</b>${long} `);
    el.expandToken(token.id);
    expect(el.tokens).toHaveLength(0);
    expect(el.value).toBe(`short <b>bold</b>${long} `);
  });

  it('und-chat-paste can relabel the token; und-chat-files reports pasted files', async () => {
    const el = await mount(html`<und-chat-composer paste-as-token="10"></und-chat-composer>`);
    el.addEventListener('und-chat-paste', (event) => {
      (event as CustomEvent<{ token: { label: string } }>).detail.token.label = 'Pasted note';
    });
    const files: File[] = [];
    el.addEventListener('und-chat-files', (event) =>
      files.push(...(event as CustomEvent<{ files: File[] }>).detail.files),
    );
    el.focus();
    const data = new DataTransfer();
    data.setData('text/plain', 'a long enough paste');
    editable(el).dispatchEvent(pasteEvent(data));
    expect(el.tokens[0]?.label).toBe('Pasted note');
    const withFile = new DataTransfer();
    withFile.items.add(new File(['x'], 'a.txt', { type: 'text/plain' }));
    editable(el).dispatchEvent(pasteEvent(withFile));
    expect(files.map((file) => file.name)).toEqual(['a.txt']);
  });

  it('async results through und-chat-trigger, with a loading row', async () => {
    const el = await mount(
      html`<und-chat-composer>
        <und-chat-suggestions trigger="#" loading-text="Looking…"></und-chat-suggestions>
      </und-chat-composer>`,
    );
    let resolve!: (items: ChatSuggestion[]) => void;
    const queries: string[] = [];
    el.addEventListener('und-chat-trigger', (event) => {
      const detail = (
        event as CustomEvent<{
          query: string;
          respond: (result: Promise<ChatSuggestion[]>) => void;
        }>
      ).detail;
      queries.push(detail.query);
      detail.respond(
        new Promise((done) => {
          resolve = done;
        }),
      );
    });
    await type(el, '#');
    await vi.waitFor(() => {
      expect(el.querySelector('.und-chat-composer-menu-message')?.textContent).toBe('Looking…');
    });
    expect(listbox(el).getAttribute('aria-busy')).toBe('true');
    resolve([{ value: 'bug', label: 'bug', group: 'Labels' }]);
    await vi.waitFor(() => {
      expect(options(el)).toHaveLength(1);
    });
    expect(listbox(el).querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Labels');
    expect(queries).toEqual(['']);
  });

  it('a source function and und-chat-select can change what is inserted', async () => {
    const el = await mount(
      html`<und-chat-composer>
        <und-chat-suggestions trigger="@" debounce="0"></und-chat-suggestions>
      </und-chat-composer>`,
    );
    const suggestions = el.querySelector<UndChatSuggestions>('und-chat-suggestions')!;
    suggestions.source = (query) => [{ value: `${query}x`, label: `${query} X` }];
    el.addEventListener('und-chat-select', (event) => {
      (event as CustomEvent<{ insert: string }>).detail.insert = 'text';
    });
    await type(el, '@ab');
    await vi.waitFor(() => {
      expect(options(el)[0]?.textContent).toBe('ab X');
    });
    await userEvent.keyboard('{Enter}');
    expect(el.tokens).toHaveLength(0);
    expect(el.value).toBe('@abx ');
  });

  it('disabled blocks editing and keeps the editable focusable', async () => {
    const el = await mount();
    el.disabled = true;
    await el.updateComplete;
    expect(editable(el).contentEditable).toBe('false');
    expect(editable(el).getAttribute('aria-disabled')).toBe('true');
    expect(el.insertToken({ value: '@x', label: 'X' })).toBeUndefined();
    expect(el.value).toBe('');
  });

  it('mirrors in RTL: the listbox aligns to the right of the trigger', async () => {
    const el = await mount();
    el.closest('div')!.setAttribute('dir', 'rtl');
    await type(el, 'مرحبا @');
    await vi.waitFor(() => {
      expect(menuOpen(el)).toBe(true);
    });
    const menu = el.querySelector<HTMLElement>('.und-chat-composer-menu')!.getBoundingClientRect();
    const box = editable(el).getBoundingClientRect();
    expect(menu.right).toBeLessThanOrEqual(box.right + 1);
    expect(getComputedStyle(editable(el)).direction).toBe('rtl');
  });

  it('submits the serialised value with an enclosing form via name', async () => {
    const root = await fixture<HTMLFormElement>(
      html`<form>
        <und-chat-composer name="message" value="hi @sam">
          <und-chat-suggestions items=${USERS}></und-chat-suggestions>
        </und-chat-composer>
      </form>`,
    );
    const el = root.querySelector<UndChatComposer>('und-chat-composer')!;
    await vi.waitFor(() => {
      expect(el.editable).toBeTruthy();
    });
    await el.updateComplete;
    expect(el.tokens.map((token) => token.value)).toEqual(['@sam']);
    expect(new FormData(root).get('message')).toBe('hi @sam');
  });
});
