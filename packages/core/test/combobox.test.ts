import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  nextFrame,
} from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/combobox.js';
import type { UndCombobox } from '../src/combobox.js';
import { comboboxStyles } from '../src/components/combobox/combobox.styles.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

const cityOptions = html`<option value="agra">Agra</option>
  <option value="bhopal">Bhopal</option>
  <option value="chennai" disabled>Chennai</option>
  <option value="delhi">Delhi</option>
  <option value="dehradun">Dehradun</option>`;

async function mount(
  attrs: TemplateResult = html``,
  build?: (options: TemplateResult) => TemplateResult,
): Promise<{ form: HTMLFormElement; el: UndCombobox }> {
  const onSubmit = (event: Event): void => event.preventDefault();
  const form = await fixture<HTMLFormElement>(
    build
      ? html`<form @submit=${onSubmit}>${build(cityOptions)}</form>`
      : html`<form @submit=${onSubmit}>
          <und-combobox label="City" name="city">${cityOptions}</und-combobox>
          <button type="button" id="after">After</button>
          ${attrs}
        </form>`,
  );
  const el = form.querySelector<UndCombobox>('und-combobox')!;
  await el.updateComplete;
  return { form, el };
}

const input = (el: UndCombobox): HTMLInputElement => el.shadowRoot!.querySelector('#input')!;
const optionTexts = (el: UndCombobox): string[] =>
  [...el.shadowRoot!.querySelectorAll('[role="option"]')].map((o) => o.textContent!.trim());
const activeText = (el: UndCombobox): string | undefined => {
  const id = input(el).getAttribute('aria-activedescendant');
  return id ? el.shadowRoot!.getElementById(id)?.textContent?.trim() : undefined;
};

async function type(el: UndCombobox, keys: string): Promise<void> {
  await userEvent.keyboard(keys);
  await el.updateComplete;
}

describe('und-combobox', () => {
  it('renders an ARIA 1.2 combobox input with a listbox in the same tree', async () => {
    const { el } = await mount();
    const field = input(el);
    expect(field.getAttribute('role')).toBe('combobox');
    expect(field.getAttribute('aria-autocomplete')).toBe('list');
    expect(field.getAttribute('aria-expanded')).toBe('false');
    expect(el.shadowRoot!.getElementById(field.getAttribute('aria-controls')!)).not.toBeNull();
    await expectRoleAndName(el, 'combobox', 'City');
    expectNoBrokenIdRefs(el);
  });

  it('takes its name from a <label for> pointing at the host', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label for="cb">Station</label>
        <und-combobox id="cb">${cityOptions}</und-combobox>
      </div>`,
    );
    const el = wrapper.querySelector<UndCombobox>('und-combobox')!;
    await vi.waitFor(() => expect(input(el).getAttribute('aria-label')).toBe('Station'));
    await expectRoleAndName(el, 'combobox', 'Station');
  });

  it('filters while typing and announces the result count', async () => {
    const { el } = await mount();
    input(el).focus();
    await type(el, 'de');
    expect(el.open).toBe(true);
    expect(input(el).getAttribute('aria-expanded')).toBe('true');
    expect(optionTexts(el)).toEqual(['Delhi', 'Dehradun']);
    expect(input(el).hasAttribute('aria-activedescendant')).toBe(false);
    await vi.waitFor(() => {
      const region = document.querySelector('[data-und-live-region="polite"]');
      expect(region?.textContent).toBe('2 results available');
    });
    await type(el, 'h');
    expect(optionTexts(el)).toEqual(['Dehradun']);
  });

  it('supports starts-with filtering', async () => {
    const { el } = await mount();
    el.filter = 'starts-with';
    input(el).focus();
    await type(el, 'h');
    expect(optionTexts(el)).toEqual([]);
    expect(el.shadowRoot!.querySelector('[part="message"]')?.textContent).toBe('No results');
    el.filter = 'contains';
    await el.updateComplete;
    expect(optionTexts(el)).toEqual(['Bhopal', 'Chennai', 'Delhi', 'Dehradun']);
  });

  it('moves through options with arrows (wrapping, skipping disabled) and picks with Enter', async () => {
    const { el } = await mount();
    const onChange = vi.fn();
    const onInput = vi.fn();
    el.addEventListener('change', onChange);
    input(el).focus();
    el.addEventListener('input', onInput);
    await type(el, '{ArrowDown}');
    expect(el.open).toBe(true);
    expect(activeText(el)).toBe('Agra');
    await type(el, '{ArrowDown}{ArrowDown}');
    expect(activeText(el)).toBe('Delhi');
    await type(el, '{ArrowUp}');
    expect(activeText(el)).toBe('Bhopal');
    await type(el, '{ArrowUp}{ArrowUp}');
    expect(activeText(el)).toBe('Dehradun');
    await type(el, '{Enter}');
    expect(el.open).toBe(false);
    expect(el.value).toBe('dehradun');
    expect(input(el).value).toBe('Dehradun');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onInput).toHaveBeenCalledTimes(1);
    expect(el.shadowRoot!.activeElement).toBe(input(el));
  });

  it('opens on the selected option, Alt+ArrowDown opens without highlighting, Alt+ArrowUp closes', async () => {
    const { el } = await mount();
    el.value = 'delhi';
    await el.updateComplete;
    expect(input(el).value).toBe('Delhi');
    input(el).focus();
    await type(el, '{Alt>}{ArrowDown}{/Alt}');
    expect(el.open).toBe(true);
    expect(activeText(el)).toBeUndefined();
    expect(optionTexts(el)).toHaveLength(5);
    await type(el, '{Alt>}{ArrowUp}{/Alt}');
    expect(el.open).toBe(false);
    await type(el, '{ArrowDown}');
    expect(activeText(el)).toBe('Delhi');
    await type(el, '{ArrowUp}');
    expect(activeText(el)).toBe('Bhopal');
  });

  it('Escape closes first, then clears the input and value', async () => {
    const { el } = await mount();
    el.value = 'agra';
    await el.updateComplete;
    const onChange = vi.fn();
    el.addEventListener('change', onChange);
    input(el).focus();
    await type(el, '{ArrowDown}');
    await type(el, '{Escape}');
    expect(el.open).toBe(false);
    expect(input(el).value).toBe('Agra');
    expect(onChange).not.toHaveBeenCalled();
    await type(el, '{Escape}');
    expect(input(el).value).toBe('');
    expect(el.value).toBe('');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('keeps Home, End, Left and Right for the caret and clears the highlight', async () => {
    const { el } = await mount();
    input(el).focus();
    await type(el, 'a');
    await type(el, '{ArrowDown}');
    expect(activeText(el)).toBe('Agra');
    await type(el, '{Home}');
    expect(activeText(el)).toBeUndefined();
    expect(input(el).selectionStart).toBe(0);
    await type(el, '{End}');
    expect(input(el).selectionStart).toBe(1);
    await type(el, '{ArrowDown}{ArrowLeft}');
    expect(activeText(el)).toBeUndefined();
    expect(input(el).selectionStart).toBe(0);
  });

  it('is strict by default: unmatched text reverts, an exact label selects', async () => {
    const { form, el } = await mount();
    el.value = 'agra';
    await el.updateComplete;
    input(el).focus();
    input(el).select();
    await type(el, 'xyz');
    await userEvent.click(form.querySelector<HTMLButtonElement>('#after')!);
    await el.updateComplete;
    expect(el.value).toBe('agra');
    expect(input(el).value).toBe('Agra');

    input(el).focus();
    input(el).select();
    await type(el, 'delhi');
    await userEvent.click(form.querySelector<HTMLButtonElement>('#after')!);
    await el.updateComplete;
    expect(el.value).toBe('delhi');
    expect(input(el).value).toBe('Delhi');
  });

  it('accepts free text with allow-custom-value', async () => {
    const { form, el } = await mount();
    el.allowCustomValue = true;
    const onChange = vi.fn();
    el.addEventListener('change', onChange);
    input(el).focus();
    await type(el, 'Goa');
    await type(el, '{Enter}');
    expect(el.value).toBe('Goa');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(new FormData(form).get('city')).toBe('Goa');
  });

  it('never filters, picks or submits during IME composition', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    const form = await fixture<HTMLFormElement>(
      html`<form @submit=${onSubmit}>
        <und-combobox label="शहर" name="city">
          <option value="dilli">दिल्ली</option>
          <option value="agra">आगरा</option>
        </und-combobox>
      </form>`,
    );
    const el = form.querySelector<UndCombobox>('und-combobox')!;
    await el.updateComplete;
    const field = input(el);
    field.focus();
    const onSearch = vi.fn();
    el.addEventListener('und-search', onSearch);

    field.dispatchEvent(new CompositionEvent('compositionstart', { data: '' }));
    field.value = 'दि';
    field.dispatchEvent(
      new InputEvent('input', { isComposing: true, bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(onSearch).not.toHaveBeenCalled();
    field.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }),
    );
    await el.updateComplete;
    expect(onSubmit).not.toHaveBeenCalled();
    expect(el.value).toBe('');

    field.dispatchEvent(new CompositionEvent('compositionend', { data: 'दि' }));
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(onSearch).toHaveBeenCalledWith(expect.objectContaining({ detail: { query: 'दि' } }));
    expect(optionTexts(el)).toEqual(['दिल्ली']);
  });

  it('fires und-search (debounced) for async options and shows a loading state', async () => {
    const { el } = await mount();
    el.filter = 'none';
    el.debounce = 300;
    const queries: string[] = [];
    el.addEventListener('und-search', (event) => {
      queries.push((event as CustomEvent<{ query: string }>).detail.query);
      el.loading = true;
    });
    input(el).focus();
    await type(el, 'pu');
    // One event for the whole burst of typing.
    await vi.waitFor(() => expect(queries).toEqual(['pu']));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[part="message"]')?.textContent).toBe('Loading…');
    expect(el.shadowRoot!.querySelector('[role="listbox"]')!.getAttribute('aria-busy')).toBe(
      'true',
    );

    el.options = [
      { value: 'pune', label: 'Pune' },
      { value: 'puri', label: 'Puri', group: 'Odisha' },
    ];
    el.loading = false;
    await el.updateComplete;
    expect(optionTexts(el)).toEqual(['Pune', 'Puri']);
    expect(await ariaSnapshot(el)).toMatch(/group "Odisha"/);
    await type(el, '{ArrowDown}{ArrowDown}{Enter}');
    expect(el.value).toBe('puri');
  });

  it('works with the mouse: toggle, pick, outside click', async () => {
    const { form, el } = await mount();
    const onOpenChange = vi.fn();
    el.addEventListener('und-open-change', onOpenChange);
    await userEvent.click(el.shadowRoot!.querySelector<HTMLElement>('[part="toggle"]')!);
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(el.shadowRoot!.activeElement).toBe(input(el));
    expect(onOpenChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ detail: { open: true } }),
    );
    const bhopal = [...el.shadowRoot!.querySelectorAll<HTMLElement>('[role="option"]')].find(
      (o) => o.textContent?.trim() === 'Bhopal',
    )!;
    await userEvent.click(bhopal);
    await el.updateComplete;
    expect(el.value).toBe('bhopal');
    expect(el.open).toBe(false);
    expect(el.shadowRoot!.activeElement).toBe(input(el));

    await userEvent.click(el.shadowRoot!.querySelector<HTMLElement>('[part="toggle"]')!);
    await el.updateComplete;
    expect(el.open).toBe(true);
    await userEvent.click(form.querySelector<HTMLButtonElement>('#after')!);
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('participates in forms: value, required, reset, implicit submit, fieldset', async () => {
    const submitted: FormData[] = [];
    const form = await fixture<HTMLFormElement>(
      html`<form
        @submit=${(event: SubmitEvent) => {
          event.preventDefault();
          submitted.push(new FormData(event.target as HTMLFormElement));
        }}
      >
        <fieldset>
          <legend>Trip</legend>
          <und-combobox label="City" name="city" value="agra" required>${cityOptions}</und-combobox>
        </fieldset>
      </form>`,
    );
    const el = form.querySelector<UndCombobox>('und-combobox')!;
    await el.updateComplete;
    expect(el.form).toBe(form);
    expect(input(el).value).toBe('Agra');
    expect(new FormData(form).get('city')).toBe('agra');

    el.value = '';
    await el.updateComplete;
    expect(el.checkValidity()).toBe(false);
    expect(el.matches(':invalid')).toBe(true);

    form.reset();
    await el.updateComplete;
    expect(el.value).toBe('agra');
    expect(input(el).value).toBe('Agra');
    expect(el.checkValidity()).toBe(true);

    input(el).focus();
    await type(el, '{Enter}');
    expect(submitted).toHaveLength(1);
    expect(submitted[0]!.get('city')).toBe('agra');

    form.querySelector('fieldset')!.disabled = true;
    await el.updateComplete;
    expect(input(el).disabled).toBe(true);
    expect(new FormData(form).has('city')).toBe(false);
  });

  it('does not pick disabled options', async () => {
    const { el } = await mount();
    el.open = true;
    await el.updateComplete;
    const chennai = [...el.shadowRoot!.querySelectorAll<HTMLElement>('[role="option"]')].find(
      (o) => o.textContent?.trim() === 'Chennai',
    )!;
    expect(chennai.getAttribute('aria-disabled')).toBe('true');
    chennai.click();
    await el.updateComplete;
    expect(el.value).toBe('');
  });

  it('has no axe violations closed, open and empty', async () => {
    const { form, el } = await mount();
    await expectNoAxeViolations(form);
    input(el).focus();
    await type(el, '{ArrowDown}');
    await nextFrame();
    await expectNoAxeViolations(form);
    await type(el, 'zzz');
    await nextFrame();
    await expectNoAxeViolations(form);
    expectNoBrokenIdRefs(form);
  });

  it('places the toggle at the inline end in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-combobox label="مدينة">
          <option>القاهرة</option>
        </und-combobox>
      </div>`,
    );
    const el = wrapper.querySelector<UndCombobox>('und-combobox')!;
    await el.updateComplete;
    const field = el.shadowRoot!.querySelector('.field')!.getBoundingClientRect();
    const toggle = el.shadowRoot!.querySelector('[part="toggle"]')!.getBoundingClientRect();
    expect(toggle.left - field.left).toBeLessThan(field.right - toggle.right);
  });

  it('defines forced-colors, reduced-motion and coarse-pointer styles', () => {
    const text = comboboxStyles.map((s) => s.cssText).join('\n');
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (pointer: coarse)');
  });
});
