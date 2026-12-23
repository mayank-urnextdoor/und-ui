import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/form-field.js';
import '../src/text-field.js';
import '../src/checkbox.js';
import '../src/radio-group.js';
import {
  collectFormErrors,
  getFieldStrings,
  setFieldStrings,
  validateForm,
  type UndFormField,
} from '../src/form-field.js';

afterEach(() => {
  cleanupFixtures();
  setFieldStrings({ errorPrefix: 'Error:', required: 'Required', optional: 'Optional' });
});

describe('und-form-field', () => {
  it('labels, describes and marks a native select', async () => {
    const el = await fixture<UndFormField>(
      html`<und-form-field label="State" description="Where you live" required>
        <select name="state" aria-describedby="extra">
          <option value="">Choose</option>
          <option>Kerala</option>
        </select>
        <p id="extra">Shown on invoices.</p>
      </und-form-field>`,
    );
    const select = el.querySelector('select')!;
    expect(select.required).toBe(true);
    expect(select.labels?.[0]?.textContent).toBe('StateRequired');
    const describedBy = select.getAttribute('aria-describedby')!.split(' ');
    expect(describedBy[0]).toBe('extra');
    expect(describedBy).toContain(el.querySelector('.und-field__description')!.id);
    await expectRoleAndName(el, 'combobox', 'State');
    expectNoBrokenIdRefs(el);
  });

  it('labels a non-labelable custom control through aria-labelledby', async () => {
    const el = await fixture<UndFormField>(
      html`<und-form-field label="Rating">
        <div
          role="slider"
          tabindex="0"
          aria-valuenow="3"
          aria-valuemin="0"
          aria-valuemax="5"
          data-und-control
        ></div>
      </und-form-field>`,
    );
    await expectRoleAndName(el, 'slider', 'Rating');
    expectNoBrokenIdRefs(el);
  });

  it('shows the native message after a failed submit and clears it once valid', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form novalidate>
        <und-form-field label="PIN code">
          <input name="pin" required pattern="[0-9]{6}" inputmode="numeric" />
        </und-form-field>
      </form>`,
    );
    const el = form.querySelector<UndFormField>('und-form-field')!;
    const input = el.querySelector('input')!;
    const error = el.querySelector<HTMLElement>('.und-field__error')!;
    form.checkValidity();
    await el.updateComplete;
    expect(error.hidden).toBe(false);
    expect(input.getAttribute('aria-invalid')).toBe('true');
    await userEvent.type(input, '560001');
    await el.updateComplete;
    expect(error.hidden).toBe(true);
    expect(input.hasAttribute('aria-invalid')).toBe(false);
  });

  it('localises built-in strings', async () => {
    setFieldStrings({ errorPrefix: 'त्रुटि:', required: '(आवश्यक)' });
    const el = await fixture<UndFormField>(
      html`<und-form-field label="नाम" required error="नाम दर्ज करें"><input /></und-form-field>`,
    );
    expect(el.querySelector('.und-field__indicator')!.textContent).toBe('(आवश्यक)');
    expect(el.querySelector('.und-field__error')!.textContent).toBe('त्रुटि: नाम दर्ज करें');
  });

  it('setFieldStrings reads only the known string keys', () => {
    const next = JSON.parse(
      '{"required":"(must)","__proto__":{"polluted":"yes"},"extra":"x","optional":5}',
    ) as Record<string, unknown>;
    setFieldStrings(next as Parameters<typeof setFieldStrings>[0]);
    const inherited = Object.create({ errorPrefix: 'Inherited:' }) as Record<string, unknown>;
    setFieldStrings(inherited as Parameters<typeof setFieldStrings>[0]);
    expect({ ...getFieldStrings() }).toEqual({
      errorPrefix: 'Error:',
      required: '(must)',
      optional: 'Optional',
      warningPrefix: 'Warning:',
      successPrefix: 'Success:',
      clear: 'Clear',
      about: 'About',
    });
    expect(Object.getPrototypeOf(getFieldStrings())).toBe(Object.prototype);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });

  it('has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-form-field label="Name" optional description="As on your PAN card"
          ><input
        /></und-form-field>
        <und-form-field label="Bio" error="Too long"><textarea></textarea></und-form-field>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('renders a standalone label (no control) with marker, description, icon and disabled state', async () => {
    const el = await fixture<UndFormField>(
      html`<und-form-field label="Phone" optional description="With country code" disabled>
        <span slot="label-icon" class="icon">*</span>
      </und-form-field>`,
    );
    await el.updateComplete;
    const label = el.querySelector<HTMLElement>('.und-field__label')!;
    expect(label.hidden).toBe(false);
    expect(label.getBoundingClientRect().height).toBeGreaterThan(0);
    expect(label.textContent).toContain('Phone');
    expect(label.querySelector('.und-field__indicator')!.textContent).toBe('Optional');
    expect(label.firstElementChild!.classList.contains('icon')).toBe(true);
    expect(el.querySelector<HTMLElement>('.und-field__description')!.hidden).toBe(false);
    expect(getComputedStyle(label).color).not.toBe(
      getComputedStyle(el.querySelector('.und-field__description')!).color,
    );
    el.label = 'Mobile';
    await el.updateComplete;
    expect(label.textContent).toContain('Mobile');
    expect(label.querySelectorAll('.icon')).toHaveLength(1);
  });
});

describe('error summary', () => {
  it('lists every invalid field as a link, focuses the summary, and links focus the field', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form novalidate>
        <div id="summary" hidden></div>
        <und-text-field label="Email" name="email" type="email" required></und-text-field>
        <und-checkbox label="Accept" name="terms" required></und-checkbox>
        <und-radio-group label="Plan" name="plan" required>
          <und-radio value="a">A</und-radio>
          <und-radio value="b">B</und-radio>
        </und-radio-group>
        <und-form-field label="City"><input name="city" value="Agra" /></und-form-field>
      </form>`,
    );
    const summary = form.querySelector<HTMLElement>('#summary')!;
    await Promise.all(
      [...form.querySelectorAll<UndFormField>('*')].map(
        (el) => (el as UndFormField).updateComplete,
      ),
    );
    expect(validateForm(form, summary)).toBe(false);
    expect(summary.hidden).toBe(false);
    expect(document.activeElement).toBe(summary);
    const links = [...summary.querySelectorAll('a')];
    expect(links).toHaveLength(3);
    expect(summary.querySelector('h2')!.textContent).toBe('There is a problem');
    expect(summary.getAttribute('aria-labelledby')).toBe(summary.querySelector('h2')!.id);
    expectNoBrokenIdRefs(form);
    await expectNoAxeViolations(summary);

    // Inline errors appeared on every field.
    const textField = form.querySelector('und-text-field')!;
    await textField.updateComplete;
    expect(textField.querySelector<HTMLElement>('.und-field__error')!.hidden).toBe(false);

    await userEvent.click(links[0]!);
    expect(document.activeElement).toBe(textField.querySelector('input'));

    await userEvent.type(textField.querySelector('input')!, 'a@b.in');
    expect(collectFormErrors(form)).toHaveLength(2);
  });

  it('hides the summary when the form is valid', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form novalidate>
        <div id="s2"></div>
        <input name="ok" value="1" aria-label="OK" />
      </form>`,
    );
    const summary = form.querySelector<HTMLElement>('#s2')!;
    expect(validateForm(form, summary)).toBe(true);
    expect(summary.hidden).toBe(true);
  });
});
