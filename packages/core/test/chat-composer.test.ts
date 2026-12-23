import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/chat-composer.js';
import type { UndChatComposer } from '../src/chat-composer.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

async function mount(
  template: TemplateResult = html`<und-chat-composer></und-chat-composer>`,
): Promise<UndChatComposer> {
  const root = await fixture<HTMLElement>(
    html`<div style="background:#fff;color:#111;inline-size:420px">${template}</div>`,
  );
  const el = root.querySelector<UndChatComposer>('und-chat-composer')!;
  await el.updateComplete;
  return el;
}

const ta = (el: UndChatComposer): HTMLTextAreaElement => el.textarea!;
const button = (el: UndChatComposer, part: 'send' | 'stop'): HTMLButtonElement | null =>
  el.shadowRoot!.querySelector<HTMLButtonElement>(`[part="${part}"]`);

function collectSends(el: UndChatComposer): string[] {
  const sent: string[] = [];
  el.addEventListener('und-send', (event) =>
    sent.push((event as CustomEvent<{ value: string }>).detail.value),
  );
  return sent;
}

async function type(el: UndChatComposer, text: string): Promise<void> {
  ta(el).focus();
  await userEvent.keyboard(text);
  await el.updateComplete;
}

describe('und-chat-composer', () => {
  it('creates a labelled light-DOM textarea and has no axe violations', async () => {
    const el = await mount();
    const textarea = ta(el);
    expect(textarea.parentElement).toBe(el);
    expect(textarea.slot).toBe('input');
    expect(textarea.getAttribute('aria-label')).toBe('Message');
    expect(textarea.getAttribute('enterkeyhint')).toBe('send');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('textbox "Message"');
    expect(snapshot).toContain('button "Send"');
    await expectNoAxeViolations(el);
  });

  it('disables send while empty and enables it with text', async () => {
    const el = await mount();
    expect(button(el, 'send')!.disabled).toBe(true);
    await type(el, 'Hi');
    expect(button(el, 'send')!.disabled).toBe(false);
    await userEvent.clear(ta(el));
    await el.updateComplete;
    expect(button(el, 'send')!.disabled).toBe(true);
    await type(el, '   ');
    expect(button(el, 'send')!.disabled).toBe(true);
  });

  it('Enter sends and clears, Shift+Enter inserts a newline', async () => {
    const el = await mount();
    const sent = collectSends(el);
    await type(el, 'Hello');
    await userEvent.keyboard('{Shift>}{Enter}{/Shift}');
    await userEvent.keyboard('world');
    expect(sent).toEqual([]);
    expect(ta(el).value).toBe('Hello\nworld');
    await userEvent.keyboard('{Enter}');
    expect(sent).toEqual(['Hello\nworld']);
    expect(ta(el).value).toBe('');
    expect(el.value).toBe('');
    expect(document.activeElement).toBe(ta(el));
    // Empty or blank messages are not sent.
    await userEvent.keyboard('{Enter}');
    expect(sent).toHaveLength(1);
  });

  it('send-key="mod-enter": Enter is a newline and Ctrl+Enter sends', async () => {
    const el = await mount(html`<und-chat-composer send-key="mod-enter"></und-chat-composer>`);
    const sent = collectSends(el);
    expect(ta(el).getAttribute('enterkeyhint')).toBe('enter');
    await type(el, 'one{Enter}two');
    expect(ta(el).value).toBe('one\ntwo');
    expect(sent).toEqual([]);
    await userEvent.keyboard('{Control>}{Enter}{/Control}');
    expect(sent).toEqual(['one\ntwo']);
  });

  it('send-key="none" leaves sending to the button', async () => {
    const el = await mount(html`<und-chat-composer send-key="none"></und-chat-composer>`);
    const sent = collectSends(el);
    await type(el, 'text{Enter}');
    expect(sent).toEqual([]);
    expect(ta(el).value).toBe('text\n');
    button(el, 'send')!.click();
    expect(sent).toEqual(['text\n']);
  });

  it('falls back to Enter for an unknown send-key', async () => {
    const el = await mount(html`<und-chat-composer send-key="bogus"></und-chat-composer>`);
    expect(el.sendKey).toBe('enter');
  });

  it('never sends while an IME composition is active', async () => {
    const el = await mount();
    const sent = collectSends(el);
    const textarea = ta(el);
    textarea.value = 'にほん';
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;
    const enter = (init: KeyboardEventInit): KeyboardEvent => {
      const event = new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
        cancelable: true,
        ...init,
      });
      textarea.dispatchEvent(event);
      return event;
    };
    // isComposing
    expect(enter({ isComposing: true }).defaultPrevented).toBe(false);
    // keyCode 229 (Safari reports it for the commit key after compositionend)
    expect(enter({ keyCode: 229 }).defaultPrevented).toBe(false);
    // Between compositionstart and compositionend
    textarea.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    expect(enter({}).defaultPrevented).toBe(false);
    button(el, 'send')!.click();
    expect(sent).toEqual([]);
    textarea.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
    // After the composition the same key sends.
    expect(enter({}).defaultPrevented).toBe(true);
    expect(sent).toEqual(['にほん']);
  });

  it('und-send is cancelable and keeps the text when cancelled', async () => {
    const el = await mount();
    el.addEventListener('und-send', (event) => event.preventDefault());
    await type(el, 'Keep me{Enter}');
    expect(ta(el).value).toBe('Keep me');
    expect(el.submit()).toBe(false);
  });

  it('clicking send emits once and refocuses the textarea', async () => {
    const el = await mount();
    const sent = collectSends(el);
    await type(el, 'Namaste दुनिया');
    await userEvent.click(button(el, 'send')!);
    expect(sent).toEqual(['Namaste दुनिया']);
    expect(document.activeElement).toBe(ta(el));
  });

  it('disabled blocks typing, buttons and the send key', async () => {
    const el = await mount(html`<und-chat-composer disabled></und-chat-composer>`);
    const sent = collectSends(el);
    expect(ta(el).disabled).toBe(true);
    expect(button(el, 'send')!.disabled).toBe(true);
    el.value = 'x';
    expect(el.submit()).toBe(false);
    expect(sent).toEqual([]);
    el.disabled = false;
    await el.updateComplete;
    expect(ta(el).disabled).toBe(false);
  });

  it('loading keeps the button focusable, busy and inert', async () => {
    const el = await mount(html`<und-chat-composer loading></und-chat-composer>`);
    const sent = collectSends(el);
    el.value = 'Pending';
    await el.updateComplete;
    const send = button(el, 'send')!;
    expect(send.disabled).toBe(false);
    expect(send.getAttribute('aria-disabled')).toBe('true');
    expect(send.getAttribute('aria-busy')).toBe('true');
    expect(send.querySelector('.spinner')).not.toBeNull();
    send.focus();
    expect(el.shadowRoot!.activeElement).toBe(send);
    send.click();
    ta(el).focus();
    await userEvent.keyboard('{Enter}');
    expect(sent).toEqual([]);
    expect(ta(el).getAttribute('aria-busy')).toBe('true');
    el.loading = false;
    await el.updateComplete;
    expect(button(el, 'send')!.hasAttribute('aria-busy')).toBe(false);
  });

  it('generating swaps send for stop, which emits und-stop and blocks sending', async () => {
    const el = await mount(html`<und-chat-composer generating></und-chat-composer>`);
    const sent = collectSends(el);
    const stops = vi.fn();
    el.addEventListener('und-stop', stops);
    expect(button(el, 'send')).toBeNull();
    const stop = button(el, 'stop')!;
    expect(stop.getAttribute('aria-label')).toBe('Stop generating');
    expect(stop.disabled).toBe(false);
    el.value = 'next question';
    await userEvent.click(stop);
    expect(stops).toHaveBeenCalledTimes(1);
    ta(el).focus();
    await userEvent.keyboard('{Enter}');
    expect(sent).toEqual([]);
    expect(await ariaSnapshot(el)).toContain('button "Stop generating"');
    await expectNoAxeViolations(el);
    el.generating = false;
    await el.updateComplete;
    expect(button(el, 'stop')).toBeNull();
    expect(button(el, 'send')).not.toBeNull();
  });

  it('grows with its content up to a maximum, then scrolls', async () => {
    const el = await mount();
    const textarea = ta(el);
    const single = textarea.getBoundingClientRect().height;
    expect(single).toBeGreaterThanOrEqual(20);
    el.value = 'a\nb\nc';
    await el.updateComplete;
    const three = textarea.getBoundingClientRect().height;
    expect(three).toBeGreaterThan(single);
    el.value = Array.from({ length: 40 }, (_, i) => `line ${i}`).join('\n');
    await el.updateComplete;
    const max = parseFloat(getComputedStyle(textarea).maxHeight);
    expect(textarea.getBoundingClientRect().height).toBeLessThanOrEqual(max + 1);
    expect(textarea.scrollHeight).toBeGreaterThan(textarea.clientHeight);
    el.value = '';
    await el.updateComplete;
    expect(textarea.getBoundingClientRect().height).toBeLessThanOrEqual(single + 1);
  });

  it('exposes value, name and maxlength and joins an enclosing form', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-chat-composer
          name="message"
          maxlength="12"
          placeholder="Ask anything"
        ></und-chat-composer>
      </form>`,
    );
    const el = form.querySelector<UndChatComposer>('und-chat-composer')!;
    await el.updateComplete;
    expect(ta(el).name).toBe('message');
    expect(ta(el).maxLength).toBe(12);
    expect(ta(el).placeholder).toBe('Ask anything');
    el.value = 'Hello chai';
    expect(new FormData(form).get('message')).toBe('Hello chai');
    expect(el.value).toBe('Hello chai');
    el.removeAttribute('name');
    await el.updateComplete;
    expect(ta(el).hasAttribute('name')).toBe(false);
  });

  it('adopts a provided textarea', async () => {
    const el = await mount(
      html`<und-chat-composer><textarea id="mine">draft</textarea></und-chat-composer>`,
    );
    expect(ta(el).id).toBe('mine');
    expect(el.querySelectorAll('textarea')).toHaveLength(1);
    expect(ta(el).slot).toBe('input');
    expect(el.value).toBe('draft');
    expect(button(el, 'send')!.disabled).toBe(false);
  });

  it('renders the attachment, leading, trailing, drawer and hint slots', async () => {
    const el = await mount(
      html`<und-chat-composer>
        <button slot="leading" type="button">Attach</button>
        <button slot="trailing" type="button">Model</button>
        <span slot="attachments">report.pdf</span>
        <span slot="drawer">Try: summarise this file</span>
        <span slot="hint">Enter to send</span>
      </und-chat-composer>`,
    );
    await vi.waitFor(() => {
      for (const name of ['attachments', 'leading', 'trailing-slot', 'drawer', 'hint']) {
        expect(el.shadowRoot!.querySelector(`.${name}`)!.classList.contains('has-content')).toBe(
          true,
        );
      }
    });
    await expectNoAxeViolations(el);
  });

  it('overrides labels', async () => {
    const el = await mount(
      html`<und-chat-composer label="संदेश" send-label="भेजें" stop-label="रोकें"></und-chat-composer>`,
    );
    expect(ta(el).getAttribute('aria-label')).toBe('संदेश');
    expect(button(el, 'send')!.getAttribute('aria-label')).toBe('भेजें');
    el.generating = true;
    await el.updateComplete;
    expect(button(el, 'stop')!.getAttribute('aria-label')).toBe('रोकें');
  });

  it('keeps focus visible, mirrors in RTL and respects forced colours', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const root = await fixture<HTMLElement>(
      html`<div dir="rtl" style="inline-size:320px"><und-chat-composer></und-chat-composer></div>`,
    );
    const el = root.querySelector<UndChatComposer>('und-chat-composer')!;
    await el.updateComplete;
    el.value = 'مرحبا';
    await el.updateComplete;
    expect(getComputedStyle(ta(el)).direction).toBe('rtl');
    const send = button(el, 'send')!.getBoundingClientRect();
    const field = ta(el).getBoundingClientRect();
    // The send button sits below the input at the inline end (left in RTL).
    const base = el.shadowRoot!.querySelector('.base')!;
    const box = base.getBoundingClientRect();
    expect(send.top).toBeGreaterThanOrEqual(field.bottom - 1);
    expect(send.left - box.left).toBeLessThan(box.right - send.right);
    ta(el).focus();
    expect(getComputedStyle(base).outlineWidth).toBe('2px');
    expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    await expectNoAxeViolations(el);
  });

  it('stops the spinner animation under reduced motion', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const el = await mount(html`<und-chat-composer loading></und-chat-composer>`);
    const spinner = el.shadowRoot!.querySelector('.spinner')!;
    expect(getComputedStyle(spinner).animationName).toBe('none');
  });

  it('draws a round send button below the input on a raised surface', async () => {
    const el = await mount();
    const send = button(el, 'send')!;
    const base = el.shadowRoot!.querySelector<HTMLElement>('.base')!;
    const rect = send.getBoundingClientRect();
    expect(rect.width).toBe(rect.height);
    expect(getComputedStyle(send).borderTopLeftRadius).toBe('9999px');
    expect(rect.top).toBeGreaterThanOrEqual(ta(el).getBoundingClientRect().bottom - 1);
    expect(getComputedStyle(base).boxShadow).not.toBe('none');
    el.elevation = 'none';
    await el.updateComplete;
    expect(el.getAttribute('elevation')).toBe('none');
    await vi.waitFor(() => expect(getComputedStyle(base).boxShadow).toBe('none'));
    expect(getComputedStyle(base).borderTopStyle).toBe('solid');
  });

  it('puts the caret in the input when the bare surface is pressed', async () => {
    const el = await mount(
      html`<und-chat-composer
        ><button slot="leading" type="button">Attach</button></und-chat-composer
      >`,
    );
    const footer = el.shadowRoot!.querySelector<HTMLElement>('.footer')!;
    footer.click();
    expect(document.activeElement).toBe(ta(el));
    ta(el).blur();
    el.querySelector('button')!.click();
    expect(document.activeElement).not.toBe(ta(el));
  });

  it('toggles dictation through a cancelable event', async () => {
    const el = await mount(html`<und-chat-composer dictation></und-chat-composer>`);
    const mic = el.shadowRoot!.querySelector<HTMLButtonElement>('[part="dictation"]')!;
    expect(mic.getAttribute('aria-label')).toBe('Dictate');
    expect(mic.getAttribute('aria-pressed')).toBe('false');
    const requested: boolean[] = [];
    el.addEventListener('und-dictation', (event) =>
      requested.push((event as CustomEvent<{ listening: boolean }>).detail.listening),
    );
    await userEvent.click(mic);
    await el.updateComplete;
    expect(el.listening).toBe(true);
    expect(mic.getAttribute('aria-pressed')).toBe('true');
    const veto = (event: Event): void => event.preventDefault();
    el.addEventListener('und-dictation', veto);
    await userEvent.click(mic);
    await el.updateComplete;
    expect(el.listening).toBe(true);
    el.removeEventListener('und-dictation', veto);
    await userEvent.click(mic);
    await el.updateComplete;
    expect(el.listening).toBe(false);
    expect(requested).toEqual([true, false, false]);
    expect(await ariaSnapshot(el)).toContain('button "Dictate"');
    await expectNoAxeViolations(el);
  });
});

describe('und-chat-composer direction', () => {
  it('inherits the page direction while empty and follows the text once typed', async () => {
    const el = await mount(html`<und-chat-composer dir="rtl"></und-chat-composer>`);
    expect(ta(el).hasAttribute('dir')).toBe(false);
    expect(getComputedStyle(ta(el)).direction).toBe('rtl');
    await type(el, 'hello');
    expect(ta(el).getAttribute('dir')).toBe('auto');
    el.value = '';
    await el.updateComplete;
    expect(ta(el).hasAttribute('dir')).toBe(false);
  });
});
