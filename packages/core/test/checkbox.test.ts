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
import '../src/checkbox.js';
import type { UndCheckbox } from '../src/checkbox.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputOf = (el: UndCheckbox): HTMLInputElement => el.querySelector('input')!;

describe('und-checkbox', () => {
  it('hides the label visually with label-hidden', async () => {
    const el = await fixture<UndCheckbox>(
      html`<und-checkbox label="Select row" label-hidden></und-checkbox>`,
    );
    const label = el.querySelector<HTMLLabelElement>('.und-checkbox__label')!;
    expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    expect(inputOf(el).labels?.[0]).toBe(label);
  });

  it('renders a native checkbox labelled by its children', async () => {
    const el = await fixture<UndCheckbox>(
      html`<und-checkbox>I accept the <a href="#terms">terms</a></und-checkbox>`,
    );
    const input = inputOf(el);
    expect(input.type).toBe('checkbox');
    const label = input.labels![0]!;
    expect(label.querySelector('a')).not.toBeNull();
    await expectRoleAndName(el, 'checkbox', 'I accept the terms');
    expectNoBrokenIdRefs(el);
  });

  it('toggles with Space and with a click on the label', async () => {
    const onChange = vi.fn();
    const el = await fixture<UndCheckbox>(
      html`<und-checkbox label="Subscribe" @change=${onChange}></und-checkbox>`,
    );
    const input = inputOf(el);
    input.focus();
    await userEvent.keyboard('{ }');
    expect(el.checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    await userEvent.click(el.querySelector('label')!);
    expect(el.checked).toBe(false);
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(el.matches(':state(checked)')).toBe(false);
  });

  it('exposes the mixed state and cycles mixed → checked → unchecked', async () => {
    const el = await fixture<UndCheckbox>(
      html`<und-checkbox label="Select all" indeterminate></und-checkbox>`,
    );
    const input = inputOf(el);
    expect(input.indeterminate).toBe(true);
    expect(await ariaSnapshot(el)).toMatch(/checkbox "Select all" \[checked=mixed\]/);
    input.focus();
    await userEvent.keyboard('{ }');
    expect(el.indeterminate).toBe(false);
    expect(el.checked).toBe(true);
    await userEvent.keyboard('{ }');
    expect(el.checked).toBe(false);
  });

  it('submits its value only when checked, validates required, and resets', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-checkbox name="terms" value="yes" required label="Accept"></und-checkbox>
        <und-checkbox name="news" checked label="News"></und-checkbox>
        <und-checkbox name="all" indeterminate label="All"></und-checkbox>
      </form>`,
    );
    const [terms, news, all] = [...form.querySelectorAll<UndCheckbox>('und-checkbox')] as [
      UndCheckbox,
      UndCheckbox,
      UndCheckbox,
    ];
    expect(submitForm(form)).toBeUndefined();
    await terms.updateComplete;
    expect(terms.querySelector<HTMLElement>('.und-field__error')!.hidden).toBe(false);
    expect(inputOf(terms).getAttribute('aria-invalid')).toBe('true');

    await userEvent.click(inputOf(terms));
    await terms.updateComplete;
    expect(terms.querySelector<HTMLElement>('.und-field__error')!.hidden).toBe(true);
    await userEvent.click(inputOf(news));
    await userEvent.click(inputOf(all));
    const data = submitForm(form)!;
    expect(data.get('terms')).toBe('yes');
    expect(data.has('news')).toBe(false);
    expect(data.get('all')).toBe('on');

    form.reset();
    await Promise.all([terms.updateComplete, news.updateComplete, all.updateComplete]);
    expect(terms.checked).toBe(false);
    expect(news.checked).toBe(true);
    expect(all.indeterminate).toBe(true);
    expect(inputOf(all).indeterminate).toBe(true);
  });

  it('has no axe violations in its documented states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-checkbox label="Unchecked"></und-checkbox>
        <und-checkbox label="Checked" checked description="With a description"></und-checkbox>
        <und-checkbox label="Mixed" indeterminate></und-checkbox>
        <und-checkbox label="Required" required></und-checkbox>
        <und-checkbox label="Invalid" error="You must accept"></und-checkbox>
        <und-checkbox label="Disabled" disabled checked></und-checkbox>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('places the box at the start edge in RTL', async () => {
    const el = await fixture<UndCheckbox>(
      html`<und-checkbox dir="rtl" label="أوافق على الشروط"></und-checkbox>`,
    );
    const box = inputOf(el).getBoundingClientRect();
    const label = el.querySelector('label')!.getBoundingClientRect();
    expect(box.left).toBeGreaterThan(label.left);
  });

  it('keeps the check visible in forced colors and drops transitions for reduced motion', async () => {
    const el = await fixture<UndCheckbox>(
      html`<und-checkbox label="Media" checked></und-checkbox>`,
    );
    const input = inputOf(el);
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(input).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(input).backgroundColor).toBe(systemColor('Highlight'));
      const icon = el.querySelector('.und-checkbox__icon')!;
      expect(getComputedStyle(icon).color).toBe(systemColor('HighlightText'));
    }
  });

  it('treats default-checked as the initial state and restores it on reset', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><und-checkbox label="Opt in" name="opt" default-checked></und-checkbox></form>`,
    );
    const el = form.querySelector<UndCheckbox>('und-checkbox')!;
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(inputOf(el).checked).toBe(true);
    expect(submitForm(form)?.get('opt')).toBe('on');
    await userEvent.click(el.querySelector('label')!);
    expect(el.checked).toBe(false);
    form.reset();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(inputOf(el).checked).toBe(true);
  });
});
