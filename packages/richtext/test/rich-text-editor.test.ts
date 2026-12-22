import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/rich-text-editor.js';
import type { UndRichTextEditor } from '../src/rich-text-editor.js';

afterEach(() => cleanupFixtures());

async function mount(value = ''): Promise<UndRichTextEditor> {
  const el = await fixture<UndRichTextEditor>(
    html`<und-rich-text-editor label="Notes" .value=${value}></und-rich-text-editor>`,
  );
  await el.updateComplete;
  return el;
}

const tool = (el: UndRichTextEditor, name: string): HTMLButtonElement =>
  el.shadowRoot!.querySelector<HTMLButtonElement>(`.tool[data-tool="${name}"]`)!;

function selectAll(el: UndRichTextEditor): void {
  const r = document.createRange();
  r.selectNodeContents(el.editor!);
  const sel = document.getSelection()!;
  sel.removeAllRanges();
  sel.addRange(r);
}

async function type(el: UndRichTextEditor, text: string): Promise<void> {
  el.focus();
  await userEvent.keyboard(text);
  await el.updateComplete;
}

describe('und-rich-text-editor', () => {
  it('has a labelled textbox, a named toolbar and no axe violations', async () => {
    const el = await mount('<p>Hello</p>');
    const box = el.editor!;
    expect(box.getAttribute('role')).toBe('textbox');
    expect(box.getAttribute('aria-multiline')).toBe('true');
    expect(box.isContentEditable).toBe(true);
    const label = document.getElementById(box.getAttribute('aria-labelledby')!);
    expect(label?.textContent).toBe('Notes');
    const toolbar = el.shadowRoot!.querySelector('[role="toolbar"]')!;
    expect(toolbar.getAttribute('aria-label')).toBe('Formatting');
    expect(tool(el, 'bold').getAttribute('aria-pressed')).toBe('false');
    expect(tool(el, 'bold').getAttribute('aria-keyshortcuts')).toBe('Control+B');
    await expectNoAxeViolations(el);
  });

  it('sanitizes assigned HTML and returns clean HTML', async () => {
    const el = await mount(
      '<p onclick="x()">Hi <img src=x onerror="x()"><a href="javascript:alert(1)">bad</a> ' +
        '<a href="https://example.com">ok</a></p><script>x()</script>',
    );
    expect(el.editor!.querySelector('script,img,[onclick]')).toBeNull();
    expect(el.value).toBe(
      '<p>Hi bad <a href="https://example.com" rel="noopener noreferrer nofollow">ok</a></p>',
    );
    expect(el.markdown).toBe('Hi bad [ok](https://example.com)');
  });

  it('formats with the toolbar and the keyboard', async () => {
    const el = await mount('<p>bold me</p>');
    el.focus();
    selectAll(el);
    tool(el, 'bold').click();
    await el.updateComplete;
    expect(el.value).toBe('<p><strong>bold me</strong></p>');
    expect(tool(el, 'bold').getAttribute('aria-pressed')).toBe('true');
    selectAll(el);
    await userEvent.keyboard('{Control>}i{/Control}');
    expect(el.value).toBe('<p><strong><em>bold me</em></strong></p>');
    selectAll(el);
    const block = el.shadowRoot!.querySelector<HTMLSelectElement>('select.block')!;
    block.value = 'h2';
    block.dispatchEvent(new Event('change'));
    expect(el.value).toBe('<h2><strong><em>bold me</em></strong></h2>');
    await el.updateComplete;
    expect(block.value).toBe('h2');
  });

  it('applies Markdown shortcuts and autolinks URLs as you type', async () => {
    const el = await mount();
    await type(el, '## Title');
    expect(el.editor!.querySelector('h2')?.textContent).toBe('Title');
    await userEvent.keyboard('{Enter}- item');
    expect(el.editor!.querySelector('ul > li')?.textContent).toBe('item');
    await userEvent.keyboard('{Enter}{Enter}say **loud** and `x` ');
    expect(el.editor!.querySelector('strong')?.textContent).toBe('loud');
    expect(el.editor!.querySelector('code')?.textContent).toBe('x');
    await userEvent.keyboard('see https://example.com/a. ');
    const a = el.editor!.querySelector('a')!;
    expect(a.getAttribute('href')).toBe('https://example.com/a');
    expect(a.textContent).toBe('https://example.com/a');
    expect(el.markdown).toContain('## Title\n\n- item');
  });

  it('sanitizes pasted HTML', async () => {
    const el = await mount('<p>start</p>');
    el.focus();
    const sel = document.getSelection()!;
    sel.collapse(el.editor!.querySelector('p')!.firstChild, 5);
    const data = new DataTransfer();
    data.setData(
      'text/html',
      '<b>bold</b><img src=x onerror="window.__pwned = 1"><a href="javascript:alert(1)">x</a>',
    );
    data.setData('text/plain', 'boldx');
    // Some engines drop clipboardData from a synthetic event's init: attach it directly.
    const paste = new ClipboardEvent('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(paste, 'clipboardData', { value: data });
    el.editor!.dispatchEvent(paste);
    expect(el.value).toBe('<p>start<strong>bold</strong>x</p>');
    expect((window as { __pwned?: number }).__pwned).toBeUndefined();
  });

  it('adds links through the link form and refuses unsafe URLs', async () => {
    const el = await mount('<p>docs</p>');
    el.focus();
    selectAll(el);
    await userEvent.keyboard('{Control>}k{/Control}');
    await el.updateComplete;
    const input = el.shadowRoot!.querySelector<HTMLInputElement>('.link-input')!;
    expect(el.shadowRoot!.activeElement).toBe(input);
    await userEvent.keyboard('javascript:alert(1){Enter}');
    await el.updateComplete;
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(el.shadowRoot!.querySelector('[role="alert"]')).not.toBeNull();
    input.value = '';
    await userEvent.click(input);
    await userEvent.keyboard('www.example.com{Enter}');
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.link-input')).toBeNull();
    expect(el.value).toBe(
      '<p><a href="https://www.example.com" rel="noopener noreferrer nofollow">docs</a></p>',
    );
  });

  it('moves along the toolbar with arrow keys (one tab stop)', async () => {
    const el = await mount();
    const undo = tool(el, 'undo');
    expect(undo.tabIndex).toBe(0);
    expect(tool(el, 'redo').tabIndex).toBe(-1);
    expect(undo.getAttribute('aria-disabled')).toBe('true');
    undo.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(el.shadowRoot!.activeElement).toBe(tool(el, 'redo'));
    await userEvent.keyboard('{ArrowRight}');
    expect(el.shadowRoot!.activeElement).toBe(el.shadowRoot!.querySelector('select.block'));
    await userEvent.keyboard('{End}');
    expect(el.shadowRoot!.activeElement).toBe(tool(el, 'link'));
    await userEvent.keyboard('{ArrowRight}');
    expect(el.shadowRoot!.activeElement).toBe(undo);
  });

  it('participates in forms: HTML and Markdown values, required, reset, disabled', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <fieldset>
          <und-rich-text-editor
            label="Bio"
            name="bio"
            markdown-name="bio_md"
            required
            value="<p>Asha <b>Rao</b></p>"
          ></und-rich-text-editor>
        </fieldset>
      </form>`,
    );
    const el = form.querySelector('und-rich-text-editor')!;
    await el.updateComplete;
    let data = new FormData(form);
    expect(data.get('bio')).toBe('<p>Asha <strong>Rao</strong></p>');
    expect(data.get('bio_md')).toBe('Asha **Rao**');
    expect(form.checkValidity()).toBe(true);
    el.value = '';
    expect(form.checkValidity()).toBe(false);
    form.reset();
    data = new FormData(form);
    expect(data.get('bio')).toBe('<p>Asha <strong>Rao</strong></p>');
    form.querySelector('fieldset')!.disabled = true;
    await el.updateComplete;
    await el.updateComplete;
    expect(el.editor!.isContentEditable).toBe(false);
    expect(tool(el, 'bold').disabled).toBe(true);
  });

  it('keeps the safe parts of author children as the initial content', async () => {
    const wrap = await fixture<HTMLDivElement>(
      html`<div>
        <und-rich-text-editor label="Body"
          ><p>Hi <em>Ravi</em></p>
          <script>
            window.__child = 1;
          </script></und-rich-text-editor
        >
      </div>`,
    );
    const el = wrap.querySelector('und-rich-text-editor')!;
    await el.updateComplete;
    expect(el.value).toBe('<p>Hi <em>Ravi</em></p>');
    expect(el.querySelector('script')).toBeNull();
  });
});
