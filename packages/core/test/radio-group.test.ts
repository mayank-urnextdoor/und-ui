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
import '../src/radio-group.js';
import type { UndRadio, UndRadioGroup } from '../src/radio-group.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inputs = (group: UndRadioGroup): HTMLInputElement[] =>
  group.radios.map((radio) => radio.input!);

const delivery = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <button type="button" id="before">Before</button>
      <und-radio-group label="Delivery" name="delivery" description="Choose one">
        <und-radio value="standard">Standard</und-radio>
        <und-radio value="express">Express</und-radio>
        <und-radio value="pickup" disabled>Pickup</und-radio>
        <und-radio value="drone">Drone</und-radio>
      </und-radio-group>
      <button type="button" id="after">After</button>
    </form>`,
  );

async function settleGroup(group: UndRadioGroup): Promise<void> {
  await group.updateComplete;
  await Promise.all(group.radios.map((radio) => radio.updateComplete));
}

describe('und-radio-group', () => {
  it('exposes a labelled radiogroup of native radios that share a name', async () => {
    const form = await delivery();
    const group = form.querySelector<UndRadioGroup>('und-radio-group')!;
    await settleGroup(group);
    expect(group.getAttribute('role')).toBe('radiogroup');
    expect(new Set(inputs(group).map((input) => input.name))).toEqual(new Set(['delivery']));
    await expectRoleAndName(group, 'radiogroup', 'Delivery');
    await expectRoleAndName(group, 'radio', 'Standard');
    expect(await ariaSnapshot(group)).toContain('radio "Express"');
    expectNoBrokenIdRefs(form);
  });

  it('has one tab stop: the first option, or the checked one', async () => {
    const form = await delivery();
    const group = form.querySelector<UndRadioGroup>('und-radio-group')!;
    await settleGroup(group);
    form.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(inputs(group)[0]);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('after');

    group.value = 'drone';
    await settleGroup(group);
    form.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(inputs(group)[3]);
  });

  it('moves and checks with arrow keys, skipping disabled options and wrapping', async () => {
    const onChange = vi.fn();
    const form = await delivery();
    const group = form.querySelector<UndRadioGroup>('und-radio-group')!;
    group.addEventListener('change', onChange);
    await settleGroup(group);
    inputs(group)[0]!.focus();
    await userEvent.keyboard('{ }');
    expect(group.value).toBe('standard');

    await userEvent.keyboard('{ArrowDown}');
    expect(group.value).toBe('express');
    expect(document.activeElement).toBe(inputs(group)[1]);
    await userEvent.keyboard('{ArrowRight}');
    expect(group.value).toBe('drone');
    await userEvent.keyboard('{ArrowDown}');
    expect(group.value).toBe('standard');
    await userEvent.keyboard('{ArrowUp}');
    expect(group.value).toBe('drone');
    await userEvent.keyboard('{ArrowLeft}');
    expect(group.value).toBe('express');
    expect(onChange.mock.calls.length).toBeGreaterThanOrEqual(6);
    await settleGroup(group);
    expect(group.radios.map((radio) => radio.checked)).toEqual([false, true, false, false]);
    expect(inputs(group).map((input) => input.tabIndex)).toEqual([-1, 0, -1, -1]);
  });

  it('mirrors Left/Right in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-radio-group label="الحجم" value="s">
          <und-radio value="s">صغير</und-radio>
          <und-radio value="m">متوسط</und-radio>
        </und-radio-group>
      </div>`,
    );
    const group = wrapper.querySelector<UndRadioGroup>('und-radio-group')!;
    await settleGroup(group);
    inputs(group)[0]!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(group.value).toBe('m');
    await userEvent.keyboard('{ArrowRight}');
    expect(group.value).toBe('s');
  });

  it('submits the checked value, validates required as a group, and resets', async () => {
    const form = await delivery();
    const group = form.querySelector<UndRadioGroup>('und-radio-group')!;
    group.required = true;
    await settleGroup(group);
    expect(form.checkValidity()).toBe(false);
    await settleGroup(group);
    const error = group.querySelector<HTMLElement>('.und-field__error')!;
    expect(error.hidden).toBe(false);
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toContain(error.id);

    await userEvent.click(group.radios[1]!.querySelector('label')!);
    await settleGroup(group);
    expect(error.hidden).toBe(true);
    expect(submitForm(form)?.get('delivery')).toBe('express');

    form.reset();
    await settleGroup(group);
    expect(group.value).toBe('');
    expect(inputs(group).some((input) => input.checked)).toBe(false);
  });

  it('uses the initial value (or a checked option) as the reset default', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-radio-group label="Size" name="size">
          <und-radio value="s">S</und-radio>
          <und-radio value="m" checked>M</und-radio>
        </und-radio-group>
      </form>`,
    );
    const group = form.querySelector<UndRadioGroup>('und-radio-group')!;
    await settleGroup(group);
    expect(group.value).toBe('m');
    group.value = 's';
    await settleGroup(group);
    expect(submitForm(form)?.get('size')).toBe('s');
    form.reset();
    await settleGroup(group);
    expect(group.value).toBe('m');
    expect(group.radios[1]!.input!.checked).toBe(true);
  });

  it('disables every option when the group is disabled', async () => {
    const form = await delivery();
    const group = form.querySelector<UndRadioGroup>('und-radio-group')!;
    group.disabled = true;
    await settleGroup(group);
    expect(inputs(group).every((input) => input.disabled)).toBe(true);
  });

  it('has no axe violations in its documented states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-radio-group label="Plain" value="a">
          <und-radio value="a" description="The first option">A</und-radio>
          <und-radio value="b" disabled>B</und-radio>
        </und-radio-group>
        <und-radio-group label="Invalid" error="Choose one" orientation="horizontal" required>
          <und-radio value="a">A</und-radio>
          <und-radio value="b">B</und-radio>
        </und-radio-group>
      </div>`,
    );
    const groups = [...wrapper.querySelectorAll<UndRadioGroup>('und-radio-group')];
    await Promise.all(groups.map(settleGroup));
    await expectNoAxeViolations(wrapper);
  });

  it('lays options out horizontally and honours forced colors and reduced motion', async () => {
    const group = await fixture<UndRadioGroup>(
      html`<und-radio-group label="Row" orientation="horizontal" value="a">
        <und-radio value="a">A</und-radio>
        <und-radio value="b">B</und-radio>
      </und-radio-group>`,
    );
    await settleGroup(group);
    const [a, b] = group.radios as [UndRadio, UndRadio];
    expect(Math.abs(a.getBoundingClientRect().top - b.getBoundingClientRect().top)).toBeLessThan(2);
    expect(group.getAttribute('aria-orientation')).toBe('horizontal');
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(a.input!).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(a.input!).borderTopColor).toBe(systemColor('Highlight'));
    }
  });
});
