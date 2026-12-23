import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/code-block.js';
import { dedent, type UndCodeBlock } from '../src/code-block.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';
import { codeBlockStyles } from '../src/components/code-block/code-block.styles.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
  vi.restoreAllMocks();
});

const part = <T extends HTMLElement>(el: UndCodeBlock, name: string): T =>
  el.shadowRoot!.querySelector<T>(`[part~="${name}"]`)!;
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

function stubClipboard(writeText: (text: string) => Promise<void>): void {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
}

describe('dedent', () => {
  it('removes surrounding blank lines and the shared indent', () => {
    expect(dedent('\n    a\n      b\n\n    c\n  ')).toBe('a\n  b\n\nc');
    expect(dedent('')).toBe('');
  });
});

describe('und-code-block', () => {
  it('renders the element text as text in pre and code', async () => {
    const el = await fixture<UndCodeBlock>(html`<und-code-block language="html"></und-code-block>`);
    el.textContent = '\n    <div class="x"><b>bold</b></div>\n  ';
    await vi.waitFor(() => expect(part(el, 'code').textContent).not.toBe(''));
    const code = part(el, 'code');
    expect(code.tagName).toBe('CODE');
    expect(code.parentElement!.tagName).toBe('PRE');
    // Markup is shown, never parsed into the shadow tree.
    expect(code.querySelector('div, b')).toBeNull();
    expect(code.textContent).toBe('<div class="x"><b>bold</b></div>');
    expect(code.classList.contains('language-html')).toBe(true);
    expect(code.dataset.language).toBe('html');
    expect(el.language).toBe('html');
  });

  it('never injects HTML from the code property', async () => {
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block code="<img src=x onerror=alert(1)><script>1</script>"></und-code-block>`,
    );
    expect(el.shadowRoot!.querySelector('img, script')).toBeNull();
    expect(part(el, 'code').textContent).toContain('<img src=x');
  });

  it('sanitises the language into a class name', async () => {
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block language='js" onclick="x' code="1"></und-code-block>`,
    );
    expect(part(el, 'code').className).toBe('code language-jsonclickx');
  });

  it('follows changes of its text', async () => {
    const el = await fixture<UndCodeBlock>(html`<und-code-block>one</und-code-block>`);
    el.textContent = 'two';
    await vi.waitFor(() => expect(part(el, 'code').textContent).toBe('two'));
  });

  it('shows line numbers outside the copied text', async () => {
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block
        line-numbers
        start-line="9"
        code=${'a\nb\nc'}
        copyable
      ></und-code-block>`,
    );
    const numbers = [...el.shadowRoot!.querySelectorAll('[part="line-number"]')];
    expect(numbers.map((n) => n.textContent)).toEqual(['9', '10', '11']);
    expect(numbers.every((n) => n.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect(getComputedStyle(numbers[0]!).userSelect).toBe('none');
    expect(el.text).toBe('a\nb\nc');
  });

  it('toggles wrapping with the toggle button', async () => {
    const onWrap = vi.fn();
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block
        wrap-toggle
        code=${'x'.repeat(400)}
        @und-wrap-change=${onWrap}
      ></und-code-block>`,
    );
    const pre = part(el, 'pre');
    expect(getComputedStyle(pre).whiteSpace).toBe('pre');
    const button = part<HTMLButtonElement>(el, 'wrap-button');
    expect(button.getAttribute('aria-pressed')).toBe('false');
    button.focus();
    await userEvent.keyboard('{Enter}');
    await el.updateComplete;
    expect(el.wrap).toBe(true);
    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(getComputedStyle(pre).whiteSpace).toBe('pre-wrap');
    expect(onWrap.mock.calls[0]![0].detail).toEqual({ wrap: true });
  });

  it('copies with the Clipboard API and announces in a live region', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    stubClipboard(writeText);
    const onCopy = vi.fn();
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block copyable code="npm install" @und-copy=${onCopy}></und-code-block>`,
    );
    const button = part<HTMLButtonElement>(el, 'copy-button');
    expect(button.textContent!.trim()).toBe('Copy');
    button.click();
    await vi.waitFor(() => expect(onCopy).toHaveBeenCalled());
    expect(writeText).toHaveBeenCalledWith('npm install');
    expect(onCopy.mock.calls[0]![0].detail).toEqual({ success: true });
    await el.updateComplete;
    expect(button.textContent!.trim()).toBe('Copied');
    await wait(120);
    const region = document.querySelector('[data-und-live-region="polite"]')!;
    expect(region.getAttribute('aria-live')).toBe('polite');
    expect(region.textContent).toBe('Copied');
  });

  it('announces a failed copy without throwing', async () => {
    stubClipboard(() => Promise.reject(new Error('denied')));
    const el = await fixture<UndCodeBlock>(
      html`<und-code-block copyable code="x" copy-failed-label="Nakal nahin hui"></und-code-block>`,
    );
    expect(await el.copy()).toBe(false);
    await wait(120);
    expect(document.querySelector('[data-und-live-region="polite"]')!.textContent).toBe(
      'Nakal nahin hui',
    );
  });

  it('has a focusable, named code area and no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main>
        <und-code-block copyable wrap-toggle line-numbers language="js" label="Example"
          >const answer = 42; console.log(answer);</und-code-block
        >
      </main>`,
    );
    const pre = part(wrapper.querySelector('und-code-block')!, 'pre');
    expect(pre.tabIndex).toBe(0);
    expect(pre.getAttribute('aria-label')).toBe('Example');
    await expectNoAxeViolations(wrapper);
  });

  it('shows Hindi code comments and RTL content without clipping', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi" style="inline-size:320px">
        <und-code-block wrap code="// नमस्ते दुनिया, सामुदायिक समाचार और जानकारी"></und-code-block>
      </div>`,
    );
    const block = wrapper.querySelector('und-code-block')!;
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    const pre = part(block, 'pre');
    expect(pre.scrollWidth).toBeLessThanOrEqual(pre.clientWidth + 1);
  });

  it('defines forced-colors and coarse-pointer styles and the highlight hook', () => {
    const text = codeBlockStyles.cssText;
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (pointer: coarse)');
    expect(text).toContain('--und-code-token-keyword');
    expect(text).not.toContain('animation');
  });

  it('uses the syntax surface and separates a titled header with a border', () => {
    const text = codeBlockStyles.cssText;
    expect(text).toContain('--und-syntax-background');
    expect(text).toContain('--und-radius-element');
    expect(text).toContain('.titled .toolbar');
  });

  it('divides a titled header from the code only with line numbers', async () => {
    const plain = await fixture<UndCodeBlock>(
      html`<und-code-block heading="a.ts" language="ts" code="let a = 1;"></und-code-block>`,
    );
    const numbered = await fixture<UndCodeBlock>(
      html`<und-code-block
        heading="a.ts"
        language="ts"
        line-numbers
        code="let a = 1;"
      ></und-code-block>`,
    );
    expect(getComputedStyle(part(plain, 'toolbar')).borderBottomWidth).toBe('0px');
    expect(getComputedStyle(part(numbered, 'toolbar')).borderBottomWidth).toBe('1px');
  });

  it('shows the language after the heading once, and never for plain text', async () => {
    const title = async (attributes: { heading?: string; language?: string }): Promise<string> => {
      const el = await fixture<UndCodeBlock>(
        html`<und-code-block
          heading=${attributes.heading ?? ''}
          language=${attributes.language ?? ''}
          >x</und-code-block
        >`,
      );
      return part(el, 'language').textContent ?? '';
    };
    expect(await title({ heading: 'useUser.ts', language: 'typescript' })).toBe(
      'useUser.ts — typescript',
    );
    expect(await title({ heading: 'useUser.ts — typescript', language: 'typescript' })).toBe(
      'useUser.ts — typescript',
    );
    expect(await title({ heading: 'app.ts - TypeScript', language: 'typescript' })).toBe(
      'app.ts - TypeScript',
    );
    expect(await title({ heading: 'app.ts', language: 'ts' })).toBe('app.ts — ts');
    expect(await title({ heading: 'notes.txt', language: 'plaintext' })).toBe('notes.txt');
    expect(await title({ language: 'js' })).toBe('js');
  });
});
