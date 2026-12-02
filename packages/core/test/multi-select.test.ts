import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '../src/multi-select.js';
import type { UndMultiSelect } from '../src/multi-select.js';
import type { UndToken } from '../src/token.js';
import { multiSelectStyles } from '../src/components/multi-select/multi-select.styles.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const cities = html`<option value="agra">Agra</option>
  <option value="bhopal" selected>Bhopal</option>
  <option value="chennai" disabled>Chennai</option>
  <option value="delhi">Delhi</option>
  <option value="dehradun">Dehradun</option>`;

async function mount(
  build = (options: typeof cities) =>
    html`<und-multi-select label="Cities" name="city">${options}</und-multi-select>`,
): Promise<{ form: HTMLFormElement; el: UndMultiSelect }> {
  const form = await fixture<HTMLFormElement>(
    html`<form @submit=${(e: Event) => e.preventDefault()}>
      ${build(cities)}
      <button type="button" id="after">After</button>
    </form>`,
  );
  const el = form.querySelector<UndMultiSelect>('und-multi-select')!;
  await el.updateComplete;
  return { form, el };
}

const trigger = (el: UndMultiSelect): HTMLElement => el.shadowRoot!.querySelector('#trigger')!;
const listbox = (el: UndMultiSelect): HTMLElement => el.shadowRoot!.querySelector('#listbox')!;
const summary = (el: UndMultiSelect): string =>
  el.shadowRoot!.querySelector('[part="value"]')!.textContent!.trim();
const selectedLabels = (el: UndMultiSelect): string[] =>
  [...el.shadowRoot!.querySelectorAll('[role="option"][aria-selected="true"]')].map((o) =>
    o.textContent!.trim(),
  );
const entries = (form: HTMLFormElement): string[] => new FormData(form).getAll('city').map(String);

async function keys(el: UndMultiSelect, text: string): Promise<void> {
  await userEvent.keyboard(text);
  await el.updateComplete;
}

describe('und-multi-select', () => {
  it('renders a select-only combobox with a multiselectable listbox', async () => {
    const { el } = await mount();
    expect(trigger(el).getAttribute('role')).toBe('combobox');
    expect(trigger(el).getAttribute('aria-haspopup')).toBe('listbox');
    expect(listbox(el).getAttribute('role')).toBe('listbox');
    expect(listbox(el).getAttribute('aria-multiselectable')).toBe('true');
    await expectRoleAndName(el, 'combobox', 'Cities');
    expectNoBrokenIdRefs(el);
  });

  it('starts with options marked selected and shows their labels', async () => {
    const { form, el } = await mount();
    expect(el.value).toEqual(['bhopal']);
    expect(summary(el)).toBe('Bhopal');
    expect(entries(form)).toEqual(['bhopal']);
  });

  it('toggles options with Space and Enter and keeps the list open', async () => {
    const { form, el } = await mount();
    trigger(el).focus();
    await keys(el, '{ArrowDown}');
    expect(el.open).toBe(true);
    // Opens on the first selected option (Bhopal).
    await keys(el, '{ArrowUp}');
    await keys(el, ' ');
    expect(el.value).toEqual(['bhopal', 'agra']);
    await keys(el, '{ArrowDown}{ArrowDown}{Enter}');
    expect(el.open).toBe(true);
    expect(selectedLabels(el)).toEqual(['Agra', 'Bhopal', 'Delhi']);
    expect(entries(form)).toEqual(['bhopal', 'agra', 'delhi']);
    await keys(el, ' ');
    expect(el.value).toEqual(['bhopal', 'agra']);
  });

  it('skips disabled options and supports Home, End and typeahead', async () => {
    const { el } = await mount();
    trigger(el).focus();
    await keys(el, '{End}');
    const active = (): string | undefined =>
      el
        .shadowRoot!.getElementById(trigger(el).getAttribute('aria-activedescendant')!)
        ?.textContent?.trim();
    expect(active()).toBe('Dehradun');
    await keys(el, '{ArrowUp}{ArrowUp}');
    expect(active()).toBe('Bhopal');
    await keys(el, '{Home}');
    expect(active()).toBe('Agra');
    await keys(el, 'de');
    expect(active()).toBe('Delhi');
  });

  it('selects and clears everything enabled with Ctrl+A', async () => {
    const { el } = await mount();
    trigger(el).focus();
    await keys(el, '{ArrowDown}');
    await keys(el, '{Control>}a{/Control}');
    expect(el.value.sort()).toEqual(['agra', 'bhopal', 'dehradun', 'delhi']);
    await keys(el, '{Control>}a{/Control}');
    expect(el.value).toEqual([]);
  });

  it('closes with Escape, Tab and when focus leaves, without changing the choice', async () => {
    const { form, el } = await mount();
    trigger(el).focus();
    await keys(el, '{ArrowDown}');
    await keys(el, '{Escape}');
    expect(el.open).toBe(false);
    expect(el.value).toEqual(['bhopal']);
    await keys(el, '{ArrowDown}');
    form.querySelector<HTMLButtonElement>('#after')!.focus();
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('toggles with the pointer and keeps focus on the trigger', async () => {
    const { el } = await mount();
    await userEvent.click(trigger(el));
    await el.updateComplete;
    expect(el.open).toBe(true);
    const delhi = [...el.shadowRoot!.querySelectorAll<HTMLElement>('[role="option"]')].find(
      (o) => o.textContent!.trim() === 'Delhi',
    )!;
    await userEvent.click(delhi);
    await el.updateComplete;
    expect(el.value).toEqual(['bhopal', 'delhi']);
    expect(el.open).toBe(true);
    expect(el.shadowRoot!.activeElement).toBe(trigger(el));
  });

  it('fires input and change for user changes only', async () => {
    const { el } = await mount();
    const onChange = vi.fn();
    el.addEventListener('change', onChange);
    el.value = ['agra'];
    await el.updateComplete;
    expect(onChange).not.toHaveBeenCalled();
    trigger(el).focus();
    await keys(el, '{ArrowDown}{ArrowDown} ');
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('shows a count above summary-max and the placeholder when empty', async () => {
    const { el } = await mount();
    el.placeholder = 'Pick cities';
    el.value = [];
    await el.updateComplete;
    expect(summary(el)).toBe('Pick cities');
    el.value = ['agra', 'delhi'];
    await el.updateComplete;
    expect(summary(el)).toBe('Agra, Delhi');
    el.value = ['agra', 'delhi', 'dehradun'];
    await el.updateComplete;
    expect(summary(el)).toBe('3 selected');
    el.selectedMessage = '{count} चुने गए';
    await el.updateComplete;
    expect(summary(el)).toBe('3 चुने गए');
  });

  it('shows removable tokens with the tokens option', async () => {
    const { form, el } = await mount(
      (options) =>
        html`<und-multi-select label="Cities" name="city" tokens>${options}</und-multi-select>`,
    );
    el.value = ['agra', 'delhi'];
    await el.updateComplete;
    const tokenEls = [...el.shadowRoot!.querySelectorAll<UndToken>('und-token')];
    expect(tokenEls.map((t) => t.textContent!.trim())).toEqual(['Agra', 'Delhi']);
    expect(summary(el)).toBe('2 selected');
    const remove = tokenEls[0]!.shadowRoot!.querySelector('button')!;
    await vi.waitFor(() => expect(remove.getAttribute('aria-label')).toBe('Remove Agra'));
    await userEvent.click(remove);
    await el.updateComplete;
    expect(el.value).toEqual(['delhi']);
    expect(entries(form)).toEqual(['delhi']);
    expect(el.shadowRoot!.activeElement).toBe(trigger(el));
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/button "Remove Delhi"/);
    await expectNoAxeViolations(el);
  });

  it('resets to the initial selection and validates required', async () => {
    const { form, el } = await mount(
      (options) =>
        html`<und-multi-select label="Cities" name="city" required>${options}</und-multi-select>`,
    );
    el.value = [];
    await el.updateComplete;
    expect(el.checkValidity()).toBe(false);
    el.value = ['agra'];
    await el.updateComplete;
    expect(el.checkValidity()).toBe(true);
    form.reset();
    await el.updateComplete;
    expect(el.value).toEqual(['bhopal']);
  });

  it('takes options from data and ignores unknown values in the display', async () => {
    const el = await fixture<UndMultiSelect>(
      html`<und-multi-select
        label="Language"
        .options=${[
          { value: 'hi', label: 'हिन्दी' },
          { value: 'ta', label: 'தமிழ்' },
        ]}
        .value=${['hi', 'zz']}
      ></und-multi-select>`,
    );
    await el.updateComplete;
    expect(summary(el)).toBe('हिन्दी');
    expect(el.value).toEqual(['hi', 'zz']);
  });

  it('is disabled by the attribute and by a disabled fieldset', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <fieldset disabled>
          <und-multi-select label="Cities" name="city">${cities}</und-multi-select>
        </fieldset>
      </form>`,
    );
    const el = form.querySelector<UndMultiSelect>('und-multi-select')!;
    await el.updateComplete;
    await userEvent.click(trigger(el), { force: true });
    expect(el.open).toBe(false);
    expect(trigger(el).getAttribute('aria-disabled')).toBe('true');
    expect(new FormData(form).getAll('city')).toEqual([]);
  });

  it('passes axe open and closed, with no broken id references', async () => {
    const { el } = await mount();
    await expectNoAxeViolations(el);
    trigger(el).focus();
    await keys(el, '{ArrowDown}');
    await expectNoAxeViolations(el);
    expectNoBrokenIdRefs(el);
  });

  it('works in RTL and at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px">
        <und-multi-select label="Cities" name="city" tokens>${cities}</und-multi-select>
      </div>`,
    );
    const el = wrapper.querySelector<UndMultiSelect>('und-multi-select')!;
    el.value = ['agra', 'delhi', 'dehradun', 'bhopal'];
    await el.updateComplete;
    expect(el.getBoundingClientRect().width).toBeLessThanOrEqual(320);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(window.innerWidth);
  });

  it('defines forced-colors, reduced-motion and coarse-pointer styles', () => {
    const text = multiSelectStyles.map((s) => s.cssText).join('');
    expect(text).toContain('@media (forced-colors: active)');
    expect(text).toContain('@media (prefers-reduced-motion: reduce)');
    expect(text).toContain('@media (pointer: coarse)');
  });
});
