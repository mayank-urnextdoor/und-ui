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
import '../src/select.js';
import type { UndSelect } from '../src/select.js';
import { selectLightStyles, selectStyles } from '../src/components/select/select.styles.js';
import { supportsCss } from '../src/utils/ssr-safe.js';

afterEach(cleanupFixtures);

const cities = (mode = 'custom', extra: TemplateResult | string = ''): TemplateResult =>
  html`<form>
    <label for="city">City</label>
    <und-select mode=${mode}>
      <select id="city" name="city">
        <option value="">Choose a city</option>
        <option value="agra">Agra</option>
        <option value="bhopal" selected>Bhopal</option>
        <option value="chennai" disabled>Chennai</option>
        <option value="delhi">Delhi</option>
        <option value="dehradun">Dehradun</option>
      </select>
    </und-select>
    ${extra}
    <button type="button" id="after">After</button>
  </form>`;

async function mount(mode = 'custom'): Promise<{ form: HTMLFormElement; el: UndSelect }> {
  const form = await fixture<HTMLFormElement>(cities(mode));
  const el = form.querySelector<UndSelect>('und-select')!;
  await el.updateComplete;
  return { form, el };
}

const trigger = (el: UndSelect): HTMLElement => el.shadowRoot!.querySelector('#trigger')!;
const listbox = (el: UndSelect): HTMLElement => el.shadowRoot!.querySelector('#listbox')!;
const activeText = (el: UndSelect): string | undefined => {
  const id = trigger(el).getAttribute('aria-activedescendant');
  return id ? el.shadowRoot!.getElementById(id)?.textContent?.trim() : undefined;
};

async function press(el: UndSelect, keys: string): Promise<void> {
  await userEvent.keyboard(keys);
  await el.updateComplete;
}

describe('und-select (custom mode)', () => {
  it('renders a select-only combobox named by the native label', async () => {
    const { el } = await mount();
    const t = trigger(el);
    expect(t.getAttribute('role')).toBe('combobox');
    expect(t.getAttribute('aria-haspopup')).toBe('listbox');
    expect(t.getAttribute('aria-expanded')).toBe('false');
    expect(t.textContent?.trim()).toBe('Bhopal');
    await expectRoleAndName(el, 'combobox', 'City');
    expect(el.select?.disabled).toBe(true);
    expect(el.matches(':state(custom)')).toBe(true);
  });

  it('opens with ArrowDown on the selected option and moves with arrows, Home, End', async () => {
    const { el } = await mount();
    trigger(el).focus();
    await press(el, '{ArrowDown}');
    expect(el.open).toBe(true);
    expect(trigger(el).getAttribute('aria-expanded')).toBe('true');
    expect(listbox(el).matches(':popover-open')).toBe(true);
    expect(activeText(el)).toBe('Bhopal');
    await press(el, '{ArrowDown}');
    expect(activeText(el)).toBe('Delhi'); // skips the disabled Chennai
    await press(el, '{ArrowUp}');
    expect(activeText(el)).toBe('Bhopal');
    await press(el, '{End}');
    expect(activeText(el)).toBe('Dehradun');
    await press(el, '{ArrowDown}');
    expect(activeText(el)).toBe('Dehradun'); // no wrap
    await press(el, '{Home}');
    expect(activeText(el)).toBe('Choose a city');
    await press(el, '{PageDown}');
    expect(activeText(el)).toBe('Dehradun');
    await press(el, '{PageUp}');
    expect(activeText(el)).toBe('Choose a city');
  });

  it('selects with Enter and Space, firing input and change once', async () => {
    const { el } = await mount();
    const onChange = vi.fn();
    const onInput = vi.fn();
    el.addEventListener('change', onChange);
    el.addEventListener('input', onInput);
    trigger(el).focus();
    await press(el, '{Enter}');
    expect(el.open).toBe(true);
    await press(el, '{ArrowDown}');
    await press(el, '{Enter}');
    expect(el.open).toBe(false);
    expect(el.value).toBe('delhi');
    expect(el.select?.value).toBe('delhi');
    expect(trigger(el).textContent?.trim()).toBe('Delhi');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onInput).toHaveBeenCalledTimes(1);
    expect(el.shadowRoot!.activeElement).toBe(trigger(el));

    await press(el, '{ }');
    expect(el.open).toBe(true);
    await press(el, '{ArrowUp}');
    await press(el, '{ }');
    expect(el.value).toBe('bhopal');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it.each(['custom', 'native'])(
    'fires input and change once on the host and the inner select in %s mode',
    async (mode) => {
      const { el } = await mount(mode);
      const host = { change: vi.fn(), input: vi.fn() };
      const inner = { change: vi.fn(), input: vi.fn() };
      el.addEventListener('change', host.change);
      el.addEventListener('input', host.input);
      el.select!.addEventListener('change', inner.change);
      el.select!.addEventListener('input', inner.input);
      if (mode === 'native') {
        await userEvent.selectOptions(el.select!, 'delhi');
      } else {
        trigger(el).focus();
        await press(el, '{Enter}');
        await press(el, '{ArrowDown}');
        await press(el, '{Enter}');
      }
      expect(el.value).toBe('delhi');
      for (const spy of [host.change, host.input, inner.change, inner.input]) {
        expect(spy).toHaveBeenCalledTimes(1);
      }
    },
  );

  it('closes with Escape without changing the value and keeps focus', async () => {
    const { el } = await mount();
    const onChange = vi.fn();
    el.addEventListener('change', onChange);
    trigger(el).focus();
    await press(el, '{ArrowDown}');
    await press(el, '{ArrowDown}');
    await press(el, '{Escape}');
    expect(el.open).toBe(false);
    expect(el.value).toBe('bhopal');
    expect(onChange).not.toHaveBeenCalled();
    expect(el.shadowRoot!.activeElement).toBe(trigger(el));
    expect(listbox(el).matches(':popover-open')).toBe(false);
  });

  it('commits with Tab and Alt+ArrowUp', async () => {
    const { form, el } = await mount();
    trigger(el).focus();
    await press(el, '{Alt>}{ArrowDown}{/Alt}');
    expect(el.open).toBe(true);
    await press(el, '{ArrowDown}');
    await press(el, '{Alt>}{ArrowUp}{/Alt}');
    expect(el.open).toBe(false);
    expect(el.value).toBe('delhi');

    await press(el, '{ArrowDown}');
    await press(el, '{ArrowDown}');
    await press(el, '{Tab}');
    expect(el.open).toBe(false);
    expect(el.value).toBe('dehradun');
    expect(document.activeElement).toBe(form.querySelector('#after'));
  });

  it('typeahead selects without opening when closed and moves the active option when open', async () => {
    const { el } = await mount();
    const onChange = vi.fn();
    el.addEventListener('change', onChange);
    trigger(el).focus();
    await press(el, 'a');
    expect(el.open).toBe(false);
    expect(el.value).toBe('agra');
    expect(onChange).toHaveBeenCalledTimes(1);

    await press(el, '{ArrowDown}');
    await press(el, 'de');
    expect(activeText(el)).toBe('Delhi');
    await press(el, 'h');
    expect(activeText(el)).toBe('Dehradun');
    await press(el, '{Enter}');
    expect(el.value).toBe('dehradun');
  });

  it('works with the mouse and closes on an outside click', async () => {
    const { form, el } = await mount();
    const onOpenChange = vi.fn();
    el.addEventListener('und-open-change', onOpenChange);
    await userEvent.click(trigger(el));
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ detail: { open: true } }),
    );
    const delhi = el.shadowRoot!.querySelector<HTMLElement>('#option-4')!;
    await userEvent.click(delhi);
    await el.updateComplete;
    expect(el.value).toBe('delhi');
    expect(el.open).toBe(false);
    expect(onOpenChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ detail: { open: false } }),
    );

    await userEvent.click(trigger(el));
    await el.updateComplete;
    expect(el.open).toBe(true);
    const disabled = el.shadowRoot!.querySelector<HTMLElement>('#option-3')!;
    expect(disabled.getAttribute('aria-disabled')).toBe('true');
    disabled.click();
    await el.updateComplete;
    expect(el.value).toBe('delhi');
    await userEvent.click(form.querySelector<HTMLButtonElement>('#after')!);
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('submits through ElementInternals under the select name, once', async () => {
    const { form, el } = await mount();
    expect(el.form).toBe(form);
    expect(el.getAttribute('name')).toBe('city');
    let data = new FormData(form);
    expect(data.getAll('city')).toEqual(['bhopal']);
    el.value = 'agra';
    await el.updateComplete;
    data = new FormData(form);
    expect(data.getAll('city')).toEqual(['agra']);
  });

  it('resets with the form and restores the default option', async () => {
    const { form, el } = await mount();
    el.value = 'delhi';
    await el.updateComplete;
    form.reset();
    await vi.waitFor(() => expect(el.value).toBe('bhopal'));
    await el.updateComplete;
    expect(trigger(el).textContent?.trim()).toBe('Bhopal');
    expect(new FormData(form).get('city')).toBe('bhopal');
  });

  it('validates required with the native message', async () => {
    const { el } = await mount();
    el.required = true;
    el.value = '';
    await el.updateComplete;
    expect(el.checkValidity()).toBe(false);
    expect(el.matches(':invalid')).toBe(true);
    expect(trigger(el).getAttribute('aria-required')).toBe('true');
    el.value = 'agra';
    await el.updateComplete;
    expect(el.checkValidity()).toBe(true);
  });

  it('shows the placeholder while the value is empty', async () => {
    const { el } = await mount();
    el.placeholder = 'Pick one';
    el.value = '';
    await el.updateComplete;
    const value = el.shadowRoot!.querySelector('[part="value"]')!;
    expect(value.textContent?.trim()).toBe('Pick one');
    expect(value.hasAttribute('data-placeholder')).toBe(true);
  });

  it('is disabled by its attribute and by a disabled fieldset', async () => {
    const wrapper = await fixture<HTMLFieldSetElement>(
      html`<fieldset disabled>
        <legend>Where</legend>
        <und-select mode="custom" label="City">
          <select>
            <option>Agra</option>
          </select>
        </und-select>
      </fieldset>`,
    );
    const el = wrapper.querySelector<UndSelect>('und-select')!;
    await el.updateComplete;
    expect(trigger(el).getAttribute('aria-disabled')).toBe('true');
    expect(trigger(el).tabIndex).toBe(-1);
    trigger(el).click();
    await el.updateComplete;
    expect(el.open).toBe(false);
    wrapper.disabled = false;
    await el.updateComplete;
    expect(trigger(el).hasAttribute('aria-disabled')).toBe(false);
    el.disabled = true;
    await el.updateComplete;
    expect(trigger(el).getAttribute('aria-disabled')).toBe('true');
  });

  it('renders option groups as labelled groups', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select mode="custom" label="Train">
        <select>
          <optgroup label="North">
            <option>Rajdhani</option>
          </optgroup>
          <optgroup label="South">
            <option>Vande Bharat</option>
          </optgroup>
        </select>
      </und-select>`,
    );
    el.open = true;
    await el.updateComplete;
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toMatch(/group "North"/);
    expect(snapshot).toMatch(/option "Vande Bharat"/);
    await expectNoAxeViolations(el);
  });

  it('updates when options change in the light DOM', async () => {
    const { el } = await mount();
    const option = document.createElement('option');
    option.value = 'patna';
    option.textContent = 'Patna';
    el.select!.append(option);
    await vi.waitFor(() =>
      expect(el.shadowRoot!.querySelectorAll('[role="option"]')).toHaveLength(7),
    );
  });

  it('has no axe violations closed and open, and keeps ID references in one tree', async () => {
    const { form, el } = await mount();
    await expectNoAxeViolations(form);
    el.open = true;
    await el.updateComplete;
    await nextFrame();
    await expectNoAxeViolations(form);
    expectNoBrokenIdRefs(form);
  });

  it('takes its name from the label attribute or aria-label', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select mode="custom" label="Language">
        <select>
          <option>हिन्दी</option>
          <option>தமிழ்</option>
        </select>
      </und-select>`,
    );
    await expectRoleAndName(el, 'combobox', 'Language');
    const other = await fixture<UndSelect>(
      html`<und-select mode="custom" aria-label="Script"
        ><select>
          <option>Latin</option>
        </select></und-select
      >`,
    );
    await expectRoleAndName(other, 'combobox', 'Script');
    const wrapped = await fixture<HTMLLabelElement>(
      html`<label
        >Fruit
        <und-select mode="custom"
          ><select>
            <option>Mango</option>
          </select></und-select
        ></label
      >`,
    );
    const inner = wrapped.querySelector<UndSelect>('und-select')!;
    await vi.waitFor(() => expect(trigger(inner).getAttribute('aria-label')).toBe('Fruit'));
  });

  it('puts the chevron at the inline end in RTL and keeps arrow semantics', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-select mode="custom" label="مدينة">
          <select>
            <option>أ</option>
            <option>ب</option>
          </select>
        </und-select>
      </div>`,
    );
    const el = wrapper.querySelector<UndSelect>('und-select')!;
    await el.updateComplete;
    const chevron = el.shadowRoot!.querySelector('.chevron')!;
    expect(chevron.getBoundingClientRect().left).toBeLessThan(
      trigger(el).getBoundingClientRect().left + trigger(el).offsetWidth / 2,
    );
    trigger(el).focus();
    await press(el, '{ArrowDown}');
    await press(el, '{ArrowDown}');
    expect(activeText(el)).toBe('ب');
  });
});

describe('und-select placeholder option', () => {
  it('keeps a hidden empty option out of the list and shows the placeholder', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select mode="custom" label="Fruit" placeholder="Select a fruit...">
        <select>
          <option value="" hidden selected></option>
          <option value="apple">Apple</option>
          <option value="pear">Pear</option>
        </select>
      </und-select>`,
    );
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.value')!.textContent!.trim()).toBe('Select a fruit...');
    expect(listbox(el).querySelectorAll('[role="option"]')).toHaveLength(2);
    trigger(el).focus();
    await press(el, '{ArrowDown}');
    expect(activeText(el)).toBe('Apple');
  });
});

describe('und-select placeholder without a selected option', () => {
  it('shows the placeholder instead of the first option and only highlights it on open', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select mode="custom" label="Fruit" placeholder="Select a fruit...">
        <select>
          <option>Apple</option>
          <option>Banana</option>
        </select>
      </und-select>`,
    );
    await el.updateComplete;
    expect(el.value).toBe('');
    expect(el.selectedIndex).toBe(-1);
    expect(el.shadowRoot!.querySelector('.value')!.textContent!.trim()).toBe('Select a fruit...');
    trigger(el).focus();
    await press(el, '{ArrowDown}');
    expect(activeText(el)).toBe('Apple');
    expect(listbox(el).querySelector('[aria-selected="true"]')).toBeNull();
  });

  it('keeps an option marked selected', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select mode="custom" label="Fruit" placeholder="Select a fruit...">
        <select>
          <option>Apple</option>
          <option selected>Banana</option>
        </select>
      </und-select>`,
    );
    await el.updateComplete;
    expect(el.value).toBe('Banana');
  });
});

describe('und-select (native mode)', () => {
  it('keeps the native select as the control and styles it', async () => {
    const { form, el } = await mount('native');
    const select = el.select!;
    expect(select.disabled).toBe(false);
    expect(el.shadowRoot!.querySelector('#trigger')).toBeNull();
    expect(el.shadowRoot!.querySelector('slot')).not.toBeNull();
    const style = getComputedStyle(select);
    expect(style.minHeight).toBe('32px');
    expect(style.borderTopWidth).toBe('1px');
    await expectRoleAndName(form, 'combobox', 'City');
    expect(new FormData(form).getAll('city')).toEqual(['bhopal']);
    await expectNoAxeViolations(form);
  });

  it('forwards disabled, required and label to the native select', async () => {
    const el = await fixture<UndSelect>(
      html`<und-select mode="native" label="Fruit" required>
        <select>
          <option value="">None</option>
          <option value="mango">Mango</option>
        </select>
      </und-select>`,
    );
    const select = el.select!;
    expect(select.required).toBe(true);
    expect(select.getAttribute('aria-label')).toBe('Fruit');
    expect(el.checkValidity()).toBe(false);
    el.value = 'mango';
    expect(el.checkValidity()).toBe(true);
    el.disabled = true;
    await el.updateComplete;
    expect(select.disabled).toBe(true);
  });

  it('restores the native select when the mode changes', async () => {
    const { el } = await mount('custom');
    expect(el.select!.disabled).toBe(true);
    el.mode = 'native';
    await el.updateComplete;
    expect(el.select!.disabled).toBe(false);
    expect(el.shadowRoot!.querySelector('#trigger')).toBeNull();
  });
});

describe('und-select (auto mode and styles)', () => {
  it('chooses native where customizable select is supported, custom elsewhere', async () => {
    const { el } = await mount('auto');
    const coarse = matchMedia('(pointer: coarse)').matches;
    const expected = supportsCss('appearance: base-select') || coarse ? 'native' : 'custom';
    expect(el.matches(':state(custom)')).toBe(expected === 'custom');
    if (supportsCss('appearance: base-select')) {
      expect(getComputedStyle(el.select!).appearance).toBe('base-select');
    }
  });

  it('defines forced-colors, reduced-motion and coarse-pointer styles', () => {
    const shadow = selectStyles.map((s) => ('cssText' in s ? s.cssText : '')).join('\n');
    for (const text of [shadow, selectLightStyles.cssText]) {
      expect(text).toContain('@media (forced-colors: active)');
      expect(text).toContain('@media (prefers-reduced-motion: reduce)');
      expect(text).toContain('@media (pointer: coarse)');
    }
    expect(selectLightStyles.cssText).toContain('@supports (appearance: base-select)');
  });
});
