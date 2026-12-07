import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import '../src/tokenizer.js';
import type { UndTokenizer } from '../src/tokenizer.js';
import type { UndToken } from '../src/token.js';
import { tokenizerStyles } from '../src/components/tokenizer/tokenizer.styles.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(async () => {
  cleanupFixtures();
  destroyLiveRegions();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const skills = html`<option value="html">HTML</option>
  <option value="css">CSS</option>
  <option value="lit">Lit</option>`;

async function mount(
  attrs = html`<und-tokenizer label="Skills" name="skill"></und-tokenizer>`,
): Promise<{ form: HTMLFormElement; el: UndTokenizer }> {
  const form = await fixture<HTMLFormElement>(
    html`<form @submit=${(e: Event) => e.preventDefault()}>
      ${attrs}
      <button type="button" id="after">After</button>
    </form>`,
  );
  const el = form.querySelector<UndTokenizer>('und-tokenizer')!;
  await el.updateComplete;
  return { form, el };
}

const input = (el: UndTokenizer): HTMLInputElement => el.shadowRoot!.querySelector('#input')!;
const tokens = (el: UndTokenizer): string[] =>
  [...el.shadowRoot!.querySelectorAll('und-token')].map((t) => t.textContent!.trim());
const entries = (form: HTMLFormElement): string[] => new FormData(form).getAll('skill').map(String);
const live = (): string =>
  document.querySelector('[data-und-live-region="polite"]')?.textContent ?? '';

async function typeText(el: UndTokenizer, keys: string): Promise<void> {
  await userEvent.keyboard(keys);
  await el.updateComplete;
}

describe('und-tokenizer', () => {
  it('starts with the options marked selected', async () => {
    const { el } = await mount(
      html`<und-tokenizer label="Skills" name="skill">
        <option value="html" selected>HTML</option>
        <option value="css">CSS</option>
        <option value="lit" selected>Lit</option>
      </und-tokenizer>`,
    );
    await el.updateComplete;
    expect(el.value).toEqual(['html', 'lit']);
    expect(tokens(el)).toEqual(['HTML', 'Lit']);
  });

  it('adds a token on Enter and clears the input', async () => {
    const { el } = await mount();
    input(el).focus();
    await typeText(el, 'react{Enter}');
    expect(tokens(el)).toEqual(['react']);
    expect(input(el).value).toBe('');
    expect(el.value).toEqual(['react']);
  });

  it('adds a token on comma, including several in one go', async () => {
    const { el } = await mount();
    input(el).focus();
    await typeText(el, 'vue,svelte,');
    expect(el.value).toEqual(['vue', 'svelte']);
    await typeText(el, 'solid');
    expect(input(el).value).toBe('solid');
  });

  it('removes the last token with Backspace in the empty input and announces it', async () => {
    const { el } = await mount();
    input(el).focus();
    await typeText(el, 'a,b,');
    await typeText(el, '{Backspace}');
    expect(el.value).toEqual(['a']);
    await vi.waitFor(() => expect(live()).toBe('Removed b'));
    await typeText(el, 'x{Backspace}');
    expect(el.value).toEqual(['a']);
  });

  it('removes a token with its accessible button and returns focus to the input', async () => {
    const { el } = await mount();
    input(el).focus();
    await typeText(el, 'one,two,three,');
    const second = el.shadowRoot!.querySelectorAll<UndToken>('und-token')[1]!;
    const button = second.shadowRoot!.querySelector('button')!;
    expect(button.getAttribute('aria-label')).toBe('Remove two');
    await userEvent.click(button);
    await el.updateComplete;
    expect(el.value).toEqual(['one', 'three']);
    expect(el.shadowRoot!.activeElement).toBe(input(el));
  });

  it('ignores empty text and duplicates, unless duplicates are allowed', async () => {
    const { el } = await mount();
    input(el).focus();
    await typeText(el, ',  ,a,a,A,');
    expect(el.value).toEqual(['a', 'A']);
    el.allowDuplicates = true;
    await typeText(el, 'a,');
    expect(el.value).toEqual(['a', 'A', 'a']);
  });

  it('stops at max and announces the limit', async () => {
    const { el } = await mount(html`<und-tokenizer label="Skills" name="skill" max="2" />`);
    input(el).focus();
    await typeText(el, 'a,b,c,');
    expect(el.value).toEqual(['a', 'b']);
    await vi.waitFor(() => expect(live()).toBe('Maximum of 2 reached'));
  });

  // Firefox ignores clipboardData passed to the ClipboardEvent constructor.
  it.skipIf(server.browser === 'firefox')(
    'splits pasted text at separators and line breaks',
    async () => {
      const { el } = await mount();
      input(el).focus();
      const data = new DataTransfer();
      data.setData('text', 'alpha, beta\ngamma');
      input(el).dispatchEvent(
        new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }),
      );
      await el.updateComplete;
      expect(el.value).toEqual(['alpha', 'beta', 'gamma']);
    },
  );

  it('leaves single-word paste to the input', async () => {
    const { el } = await mount();
    const data = new DataTransfer();
    data.setData('text', 'solo');
    const event = new ClipboardEvent('paste', {
      clipboardData: data,
      bubbles: true,
      cancelable: true,
    });
    input(el).dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it('adds pending text when focus leaves, and not mid-composition', async () => {
    const { form, el } = await mount();
    input(el).focus();
    await typeText(el, 'draft');
    form.querySelector<HTMLButtonElement>('#after')!.focus();
    await el.updateComplete;
    expect(el.value).toEqual(['draft']);

    input(el).dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    input(el).value = 'मीरा,';
    input(el).dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true }));
    await el.updateComplete;
    expect(el.value).toEqual(['draft']);
    input(el).dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
    await el.updateComplete;
    expect(el.value).toEqual(['draft', 'मीरा']);
  });

  it('submits one form entry per token and restores them on reset', async () => {
    const { form, el } = await mount();
    input(el).focus();
    await typeText(el, 'a,b,');
    expect(entries(form)).toEqual(['a', 'b']);
    form.reset();
    await el.updateComplete;
    expect(el.value).toEqual([]);
    expect(entries(form)).toEqual([]);
  });

  it('validates required and reports value missing', async () => {
    const { el } = await mount(
      html`<und-tokenizer label="Skills" name="skill" required></und-tokenizer>`,
    );
    expect(el.checkValidity()).toBe(false);
    el.value = ['x'];
    await el.updateComplete;
    expect(el.checkValidity()).toBe(true);
  });

  it('does not submit the form on Enter while it holds text', async () => {
    const onSubmit = vi.fn((e: Event) => e.preventDefault());
    const form = await fixture<HTMLFormElement>(
      html`<form @submit=${onSubmit}>
        <und-tokenizer label="Skills" name="skill"></und-tokenizer>
        <button type="submit">Go</button>
      </form>`,
    );
    const el = form.querySelector<UndTokenizer>('und-tokenizer')!;
    await el.updateComplete;
    input(el).focus();
    await userEvent.keyboard('abc{Enter}');
    expect(onSubmit).not.toHaveBeenCalled();
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledOnce();
  });

  describe('suggestions', () => {
    it('shows an ARIA 1.2 combobox with a listbox and picks with the keyboard', async () => {
      const { el } = await mount(
        html`<und-tokenizer label="Skills" name="skill">${skills}</und-tokenizer>`,
      );
      expect(input(el).getAttribute('role')).toBe('combobox');
      input(el).focus();
      await typeText(el, '{ArrowDown}');
      expect(input(el).getAttribute('aria-expanded')).toBe('true');
      await typeText(el, '{ArrowDown}');
      const active = el.shadowRoot!.getElementById(
        input(el).getAttribute('aria-activedescendant')!,
      );
      expect(active?.textContent?.trim()).toBe('HTML');
      await typeText(el, '{Enter}');
      expect(el.value).toEqual(['html']);
      expect(tokens(el)).toEqual(['HTML']);
      // Used options leave the list.
      const labels = [...el.shadowRoot!.querySelectorAll('[role="option"]')].map((o) =>
        o.textContent!.trim(),
      );
      expect(labels).toEqual(['CSS', 'Lit']);
      expectNoBrokenIdRefs(el);
    });

    it('filters as the user types and picks with the pointer', async () => {
      const { el } = await mount(
        html`<und-tokenizer label="Skills" name="skill">${skills}</und-tokenizer>`,
      );
      input(el).focus();
      await typeText(el, 'l');
      const options = [...el.shadowRoot!.querySelectorAll<HTMLElement>('[role="option"]')];
      expect(options.map((o) => o.textContent!.trim())).toEqual(['HTML', 'Lit']);
      await userEvent.click(options[1]!);
      await el.updateComplete;
      expect(el.value).toEqual(['lit']);
      expect(el.shadowRoot!.activeElement).toBe(input(el));
    });

    it('maps typed text to an option value and can refuse custom text', async () => {
      const { form, el } = await mount(
        html`<und-tokenizer label="Skills" name="skill" .allowCustom=${false}>
          ${skills}
        </und-tokenizer>`,
      );
      input(el).focus();
      await typeText(el, 'css{Enter}');
      expect(entries(form)).toEqual(['css']);
      expect(tokens(el)).toEqual(['CSS']);
      await typeText(el, 'rust{Enter}');
      expect(el.value).toEqual(['css']);
      expect(input(el).value).toBe('rust');
    });

    it('closes the list with Escape', async () => {
      const { el } = await mount(
        html`<und-tokenizer label="Skills" name="skill">${skills}</und-tokenizer>`,
      );
      input(el).focus();
      await typeText(el, '{ArrowDown}');
      expect(el.open).toBe(true);
      await typeText(el, '{Escape}');
      expect(el.open).toBe(false);
    });
  });

  describe('accessibility', () => {
    it('names the input and the token list and passes axe', async () => {
      const { el } = await mount(
        html`<und-tokenizer label="Skills" description="Press comma to add" name="skill">
          ${skills}
        </und-tokenizer>`,
      );
      el.value = ['html', 'css'];
      await el.updateComplete;
      const snapshot = await ariaSnapshot(el);
      expect(snapshot).toMatch(/combobox "Skills"/);
      expect(snapshot).toMatch(/button "Remove HTML"/);
      expect(snapshot).toMatch(/button "Remove CSS"/);
      expectNoBrokenIdRefs(el);
      await expectNoAxeViolations(el);
    });

    it('localises the built-in strings', async () => {
      const { el } = await mount(
        html`<und-tokenizer
          label="कौशल"
          name="skill"
          remove-label="{label} हटाएँ"
          added-message="{label} जोड़ा गया"
        ></und-tokenizer>`,
      );
      input(el).focus();
      await typeText(el, 'पायथन,');
      const button = el
        .shadowRoot!.querySelector('und-token')!
        .shadowRoot!.querySelector('button')!;
      expect(button.getAttribute('aria-label')).toBe('पायथन हटाएँ');
      await vi.waitFor(() => expect(live()).toBe('पायथन जोड़ा गया'));
    });

    it('wraps tokens at 320 px without horizontal scrolling', async () => {
      const wrapper = await fixture<HTMLDivElement>(
        html`<div style="inline-size: 320px">
          <und-tokenizer label="Skills" name="skill"></und-tokenizer>
        </div>`,
      );
      const el = wrapper.querySelector<UndTokenizer>('und-tokenizer')!;
      el.value = Array.from({ length: 12 }, (_v, i) => `skill-number-${i}`);
      await el.updateComplete;
      expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(320);
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
    });

    it('works in RTL', async () => {
      const wrapper = await fixture<HTMLDivElement>(
        html`<div dir="rtl">
          <und-tokenizer label="Skills" name="skill"></und-tokenizer>
        </div>`,
      );
      const el = wrapper.querySelector<UndTokenizer>('und-tokenizer')!;
      el.value = ['a', 'b'];
      await el.updateComplete;
      const first = el.shadowRoot!.querySelector('und-token')!.getBoundingClientRect();
      const field = el.shadowRoot!.querySelector('.field')!.getBoundingClientRect();
      expect(first.right).toBeGreaterThan(field.left + field.width / 2);
    });

    it('defines forced-colors and reduced-motion styles', () => {
      const text = tokenizerStyles.map((s) => s.cssText).join('');
      expect(text).toContain('@media (forced-colors: active)');
      expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    });
  });
});
