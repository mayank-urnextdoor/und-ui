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
import { userEvent } from 'vitest/browser';
import '../src/radio-list.js';
import type { UndRadioList } from '../src/radio-list.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

async function settle(list: UndRadioList): Promise<void> {
  await list.updateComplete;
  await Promise.all(list.radios.map((radio) => radio.updateComplete));
}

const plans = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <und-radio-list label="Plan" name="plan" description="Change it any time">
        <und-radio value="free" label="Free" description="Up to 3 projects."></und-radio>
        <und-radio value="team" label="Team" description="Unlimited projects."></und-radio>
        <und-radio value="ent" label="Enterprise" description="Talk to us." disabled></und-radio>
      </und-radio-list>
    </form>`,
  );

describe('und-radio-list', () => {
  it('is a radiogroup of native radios shown as card rows with descriptions', async () => {
    const form = await plans();
    const list = form.querySelector<UndRadioList>('und-radio-list')!;
    await settle(list);
    expect(list.getAttribute('role')).toBe('radiogroup');
    await expectRoleAndName(list, 'radiogroup', 'Plan');
    await expectRoleAndName(list, 'radio', 'Free');
    const input = list.radios[0]!.input!;
    expect(document.getElementById(input.getAttribute('aria-describedby')!)?.textContent).toBe(
      'Up to 3 projects.',
    );
    const row = list.radios[0]!.querySelector<HTMLElement>('.und-radio')!;
    expect(getComputedStyle(row).borderTopWidth).toBe('0px');
    expectNoBrokenIdRefs(form);
    await expectNoAxeViolations(form);
  });

  it('selects with arrow keys (skipping disabled), by clicking anywhere on the row, and submits', async () => {
    const form = await plans();
    const list = form.querySelector<UndRadioList>('und-radio-list')!;
    await settle(list);
    list.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(list.value).toBe('team');
    await userEvent.keyboard('{ArrowDown}');
    expect(list.value).toBe('free');
    const row = list.radios[1]!.querySelector<HTMLElement>('.und-radio')!;
    const box = row.getBoundingClientRect();
    // Click on the row's far corner: the label's stretched box handles it.
    await userEvent.click(row, { position: { x: box.width - 8, y: box.height / 2 } } as never);
    await settle(list);
    expect(list.value).toBe('team');
    expect(submitForm(form)?.get('plan')).toBe('team');
  });

  it('validates required, shows the error and clears it', async () => {
    const form = await plans();
    const list = form.querySelector<UndRadioList>('und-radio-list')!;
    list.required = true;
    await settle(list);
    expect(form.checkValidity()).toBe(false);
    await settle(list);
    expect(list.querySelector<HTMLElement>('.und-field__error')!.hidden).toBe(false);
    await userEvent.click(list.radios[0]!.querySelector('label')!);
    await settle(list);
    expect(list.querySelector<HTMLElement>('.und-field__error')!.hidden).toBe(true);
  });

  it('works in RTL with Hindi text, forced colors and reduced motion at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px">
        <und-radio-list label="योजना" value="a">
          <und-radio value="a" label="मुफ़्त" description="तीन परियोजनाओं तक।"></und-radio>
          <und-radio value="b" label="टीम"></und-radio>
        </und-radio-list>
      </div>`,
    );
    const list = wrapper.querySelector<UndRadioList>('und-radio-list')!;
    await settle(list);
    list.radios[0]!.input!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(list.value).toBe('b');
    const row = list.radios[0]!.querySelector<HTMLElement>('.und-radio')!;
    expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(row).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(row).borderTopColor).toBe(systemColor('CanvasText'));
    }
    await expectNoAxeViolations(wrapper);
  });

  it('marks an invalid list with its message only: no red row box', async () => {
    const list = await fixture<UndRadioList>(
      html`<und-radio-list label="Notify" required error="Pick one">
        <und-radio label="Email" value="email"></und-radio>
        <und-radio label="SMS" value="sms"></und-radio>
      </und-radio-list>`,
    );
    await settle(list);
    const row = list.radios[0]!.querySelector<HTMLElement>('.und-radio')!;
    expect(getComputedStyle(row).boxShadow).toBe('none');
    expect(list.querySelector<HTMLElement>('.und-field__error')!.hidden).toBe(false);
  });
});
