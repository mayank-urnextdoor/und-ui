import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/text-field.js';
import type { UndTextField } from '../src/text-field.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputOf = (el: UndTextField): HTMLInputElement => el.querySelector('input')!;

describe('und-text-field', () => {
  it('renders a native input, label and description in the light DOM', async () => {
    const el = await fixture<UndTextField>(
      html`<und-text-field
        label="Email"
        description="We only use it for receipts."
      ></und-text-field>`,
    );
    const input = inputOf(el);
    expect(input.parentElement?.classList.contains('und-text-field')).toBe(true);
    expect(input.labels?.[0]?.textContent).toBe('Email');
    expect(input.getAttribute('dir')).toBe('auto');
    const description = document.getElementById(input.getAttribute('aria-describedby')!);
    expect(description?.textContent).toBe('We only use it for receipts.');
    await expectRoleAndName(el, 'textbox', 'Email');
    expectNoBrokenIdRefs(el);
    // The shadow root only projects the light DOM.
    expect(el.shadowRoot!.querySelector('slot')).not.toBeNull();
  });

  it('marks required fields with text and native required', async () => {
    const el = await fixture<UndTextField>(
      html`<und-text-field label="Name" required></und-text-field>`,
    );
    const input = inputOf(el);
    expect(input.required).toBe(true);
    const marker = el.querySelector('.und-field__indicator')!;
    expect(marker.textContent).toBe('(required)');
    expect(marker.getAttribute('aria-hidden')).toBe('true');
    await expectRoleAndName(el, 'textbox', 'Name');
  });

  it('has no axe violations in its documented states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-text-field label="Default"></und-text-field>
        <und-text-field label="Small" size="sm" placeholder="Placeholder"></und-text-field>
        <und-text-field label="Large" size="lg" value="Filled"></und-text-field>
        <und-text-field label="Required" required description="Help"></und-text-field>
        <und-text-field label="Optional" optional></und-text-field>
        <und-text-field label="Invalid" error="Enter a valid email"></und-text-field>
        <und-text-field label="Disabled" disabled value="x"></und-text-field>
        <und-text-field label="Read-only" readonly value="x"></und-text-field>
        <und-text-field label="Price"><span slot="start">₹</span></und-text-field>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('participates in form submission, Enter submits, and reset restores the default', async () => {
    let submitted: FormData | undefined;
    const form = await fixture<HTMLFormElement>(
      html`<form
        @submit=${(event: SubmitEvent) => {
          event.preventDefault();
          submitted = new FormData(event.target as HTMLFormElement);
        }}
      >
        <und-text-field label="City" name="city" value="Pune"></und-text-field>
        <button type="submit">Go</button>
      </form>`,
    );
    const el = form.querySelector<UndTextField>('und-text-field')!;
    const input = inputOf(el);
    expect(el.form).toBe(form);
    await userEvent.clear(input);
    await userEvent.type(input, 'मुंबई');
    expect(el.value).toBe('मुंबई');
    await userEvent.keyboard('{Enter}');
    expect(submitted?.get('city')).toBe('मुंबई');

    form.reset();
    await el.updateComplete;
    expect(input.value).toBe('Pune');
    expect(el.value).toBe('Pune');
  });

  it('reflects the value property to the input (controlled use)', async () => {
    const el = await fixture<UndTextField>(html`<und-text-field label="Q"></und-text-field>`);
    el.value = 'hello';
    await el.updateComplete;
    expect(inputOf(el).value).toBe('hello');
    // Setting the property does not change the reset default.
    expect(inputOf(el).defaultValue).toBe('');
  });

  it('shows native validation messages inline after a failed submit and clears them', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form novalidate>
        <und-text-field label="Email" name="email" type="email" required></und-text-field>
      </form>`,
    );
    const el = form.querySelector<UndTextField>('und-text-field')!;
    const input = inputOf(el);
    const error = el.querySelector<HTMLElement>('.und-field__error')!;
    expect(error.hidden).toBe(true);
    expect(input.hasAttribute('aria-invalid')).toBe(false);

    expect(form.checkValidity()).toBe(false);
    await el.updateComplete;
    expect(error.hidden).toBe(false);
    expect(error.textContent).toContain(input.validationMessage);
    expect(error.querySelector('.und-field__error-prefix')!.textContent).toBe('Error: ');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toContain(error.id);
    expect(el.matches(':state(invalid)')).toBe(true);

    await userEvent.type(input, 'a@b.in');
    await el.updateComplete;
    expect(error.hidden).toBe(true);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  it('turns the error property into a custom validity error', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form novalidate>
        <und-text-field
          label="PIN code"
          name="pin"
          error="Enter a 6-digit PIN code"
        ></und-text-field>
      </form>`,
    );
    const el = form.querySelector<UndTextField>('und-text-field')!;
    expect(form.checkValidity()).toBe(false);
    expect(inputOf(el).validationMessage).toBe('Enter a 6-digit PIN code');
    expect(await ariaSnapshot(el)).toContain('textbox "PIN code"');
    el.error = '';
    await el.updateComplete;
    expect(form.checkValidity()).toBe(true);
  });

  it('is disabled by a disabled fieldset and skipped by Tab', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<form>
        <button type="button" id="before">Before</button>
        <fieldset disabled>
          <legend>Group</legend>
          <und-text-field label="Inside"></und-text-field>
        </fieldset>
        <button type="button" id="after">After</button>
      </form>`,
    );
    const el = wrapper.querySelector<UndTextField>('und-text-field')!;
    expect(inputOf(el).matches(':disabled')).toBe(true);
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('after');
  });

  it('shows a 2px focus ring on the box when the input has keyboard focus', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-text-field label="Focus"></und-text-field>
      </div>`,
    );
    const el = wrapper.querySelector<UndTextField>('und-text-field')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(inputOf(el));
    const box = el.querySelector<HTMLElement>('.und-text-field')!;
    expect(getComputedStyle(box).outlineStyle).toBe('solid');
    expect(getComputedStyle(box).outlineWidth).toBe('2px');
  });

  it('never fires change in the middle of IME composition', async () => {
    const onChange = vi.fn();
    const el = await fixture<UndTextField>(
      html`<und-text-field label="नाम" @change=${onChange}></und-text-field>`,
    );
    const input = inputOf(el);
    input.focus();
    input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
    input.value = 'नमस';
    input.dispatchEvent(
      new InputEvent('input', {
        bubbles: true,
        isComposing: true,
        inputType: 'insertCompositionText',
      }),
    );
    input.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: 'नमस' }));
    expect(el.value).toBe('नमस');
    expect(onChange).not.toHaveBeenCalled();
    // A committed edit then fires exactly one change on blur.
    await userEvent.type(input, 'ते');
    expect(onChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Tab}');
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('places start/end adornments by writing direction (RTL)', async () => {
    const el = await fixture<UndTextField>(
      html`<und-text-field label="قیمت" dir="rtl"><span slot="start">₹</span></und-text-field>`,
    );
    const start = el.querySelector<HTMLElement>('[data-und-part="start"]')!;
    const input = inputOf(el);
    expect(start.getBoundingClientRect().left).toBeGreaterThan(input.getBoundingClientRect().left);
  });

  it('forwards aria-label from the host to the input', async () => {
    const el = await fixture<UndTextField>(
      html`<und-text-field aria-label="Search the site" type="search"></und-text-field>`,
    );
    expect(el.hasAttribute('aria-label')).toBe(false);
    await expectRoleAndName(el, 'searchbox', 'Search the site');
  });

  it('enhances a server-rendered input child', async () => {
    const el = await fixture<UndTextField>(
      html`<und-text-field label="Phone"
        ><input name="phone" type="tel" value="98765" id="phone"
      /></und-text-field>`,
    );
    const input = el.querySelector<HTMLInputElement>('#phone')!;
    expect(input.classList.contains('und-text-field__input')).toBe(true);
    expect(el.value).toBe('98765');
    expect(el.name).toBe('phone');
    expect(input.labels?.[0]?.textContent).toBe('Phone');
  });

  it('honours forced colors and reduced motion', async () => {
    const el = await fixture<UndTextField>(html`<und-text-field label="Media"></und-text-field>`);
    const box = el.querySelector<HTMLElement>('.und-text-field')!;
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(box).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(box).borderTopColor).toBe(systemColor('CanvasText'));
    }
  });
});
