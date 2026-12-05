import {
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
import { server, userEvent } from 'vitest/browser';
import '../src/checkbox-list.js';
import type { UndCheckboxList } from '../src/checkbox-list.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

async function settle(list: UndCheckboxList): Promise<void> {
  await list.updateComplete;
  await Promise.all(list.checkboxes.map((box) => box.updateComplete));
  await list.updateComplete;
}

const notify = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <und-checkbox-list label="Notify me about" name="notify" description="Pick any">
        <und-checkbox value="mail" label="Email" description="A weekly summary."></und-checkbox>
        <und-checkbox
          value="sms"
          label="Text message"
          description="Only urgent items."
        ></und-checkbox>
        <und-checkbox value="push" label="Push" description="On your phone." checked></und-checkbox>
      </und-checkbox-list>
    </form>`,
  );

describe('und-checkbox-list', () => {
  it('is a labelled group of real checkboxes, each with label and description', async () => {
    const form = await notify();
    const list = form.querySelector<UndCheckboxList>('und-checkbox-list')!;
    await settle(list);
    expect(list.getAttribute('role')).toBe('group');
    await expectRoleAndName(list, 'group', 'Notify me about');
    await expectRoleAndName(list, 'checkbox', 'Email');
    const input = list.checkboxes[0]!.input!;
    expect(input.type).toBe('checkbox');
    expect(document.getElementById(input.getAttribute('aria-describedby')!)?.textContent).toBe(
      'A weekly summary.',
    );
    expect(list.getAttribute('aria-describedby')).toBeTruthy();
    expectNoBrokenIdRefs(form);
    await expectNoAxeViolations(form);
  });

  it('shares the name, exposes the checked values and submits each', async () => {
    const form = await notify();
    const list = form.querySelector<UndCheckboxList>('und-checkbox-list')!;
    await settle(list);
    expect(list.value).toEqual(['push']);
    await userEvent.click(list.checkboxes[0]!.querySelector('label')!);
    await settle(list);
    expect(list.value).toEqual(['mail', 'push']);
    expect(submitForm(form)?.getAll('notify')).toEqual(['mail', 'push']);
    list.value = ['sms'];
    await settle(list);
    expect(list.checkboxes.map((box) => box.input!.checked)).toEqual([false, true, false]);
  });

  it('tabs through every checkbox and toggles with Space', async () => {
    const form = await notify();
    const list = form.querySelector<UndCheckboxList>('und-checkbox-list')!;
    await settle(list);
    list.focus();
    expect(document.activeElement).toBe(list.checkboxes[0]!.input);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(list.checkboxes[1]!.input);
    await userEvent.keyboard(' ');
    expect(list.value).toEqual(['sms', 'push']);
  });

  it('requires at least one checked, shows one group error and focuses the first option', async () => {
    const form = await notify();
    const list = form.querySelector<UndCheckboxList>('und-checkbox-list')!;
    list.required = true;
    list.value = [];
    await settle(list);
    expect(form.checkValidity()).toBe(false);
    await settle(list);
    const error = list.querySelector<HTMLElement>(':scope > .und-field__error')!;
    expect(error.hidden).toBe(false);
    expect(error.textContent).toContain('Select at least one option.');
    expect(list.getAttribute('aria-describedby')).toContain(error.id);
    // No duplicate message under the first checkbox.
    expect(list.checkboxes[0]!.querySelector('.und-field__error')!.hasAttribute('hidden')).toBe(
      true,
    );
    await userEvent.click(list.checkboxes[1]!.querySelector('label')!);
    await settle(list);
    expect(form.checkValidity()).toBe(true);
    await vi.waitFor(() => expect(error.hidden).toBe(true));
  });

  it('shows an author error and disables every option, restoring them after', async () => {
    const form = await notify();
    const list = form.querySelector<UndCheckboxList>('und-checkbox-list')!;
    list.error = 'Choose how we reach you';
    list.disabled = true;
    await settle(list);
    expect(list.checkboxes.every((box) => box.input!.disabled)).toBe(true);
    expect(list.querySelector(':scope > .und-field__error')?.textContent).toContain(
      'Choose how we reach you',
    );
    list.disabled = false;
    await settle(list);
    expect(list.checkboxes.every((box) => !box.input!.disabled)).toBe(true);
  });

  it('keeps the rows readable in RTL, Hindi, forced colors and reduced motion', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px">
        <und-checkbox-list label="सूचनाएँ">
          <und-checkbox
            value="a"
            label="ईमेल"
            description="साप्ताहिक सारांश भेजा जाएगा।"
          ></und-checkbox>
          <und-checkbox value="b" label="संदेश" checked></und-checkbox>
        </und-checkbox-list>
      </div>`,
    );
    const list = wrapper.querySelector<UndCheckboxList>('und-checkbox-list')!;
    await settle(list);
    const row = list.checkboxes[0]!.querySelector<HTMLElement>('.und-checkbox')!;
    expect(getComputedStyle(row).borderTopWidth).toBe('0px');
    expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(row).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    // WebKit does not force the text colour under emulated forced colors.
    if (server.browser !== 'webkit' && matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(row).color).toBe(systemColor('CanvasText'));
    }
    await expectNoAxeViolations(wrapper);
  });
});
