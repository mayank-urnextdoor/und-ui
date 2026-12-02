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
import '../src/selectable-card.js';
import type { UndSelectableCard } from '../src/selectable-card.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const sizes = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <und-selectable-card
        type="radio"
        name="size"
        value="s"
        label="Small"
        description="1 to 5 people"
      ></und-selectable-card>
      <und-selectable-card
        type="radio"
        name="size"
        value="m"
        label="Medium"
        description="6 to 20 people"
        checked
      ></und-selectable-card>
      <und-selectable-card
        type="radio"
        name="size"
        value="l"
        label="Large"
        description="21 or more"
        disabled
      ></und-selectable-card>
    </form>`,
  );

const cards = (form: HTMLFormElement): UndSelectableCard[] => [
  ...form.querySelectorAll<UndSelectableCard>('und-selectable-card'),
];

describe('und-selectable-card', () => {
  it('is a native radio or checkbox with label and description, in the light DOM', async () => {
    const form = await sizes();
    const [small] = cards(form);
    await Promise.all(cards(form).map((card) => card.updateComplete));
    expect(small!.input!.type).toBe('radio');
    await expectRoleAndName(small!, 'radio', 'Small');
    expect(
      document.getElementById(small!.input!.getAttribute('aria-describedby')!)?.textContent,
    ).toBe('1 to 5 people');
    expectNoBrokenIdRefs(form);
    await expectNoAxeViolations(form);
    const checkbox = await fixture<UndSelectableCard>(
      html`<und-selectable-card label="Gift wrap"></und-selectable-card>`,
    );
    await checkbox.updateComplete;
    expect(checkbox.input!.type).toBe('checkbox');
  });

  it('selects by clicking anywhere on the card, shares radio state and submits', async () => {
    const form = await sizes();
    const [small, medium] = cards(form) as [
      UndSelectableCard,
      UndSelectableCard,
      UndSelectableCard,
    ];
    await Promise.all(cards(form).map((card) => card.updateComplete));
    expect(submitForm(form)?.get('size')).toBe('m');
    const box = small.querySelector<HTMLElement>('.und-selectable-card')!;
    const rect = box.getBoundingClientRect();
    await userEvent.click(box, { position: { x: 8, y: rect.height - 8 } } as never);
    await Promise.all(cards(form).map((card) => card.updateComplete));
    expect(small.checked).toBe(true);
    expect(medium.checked).toBe(false);
    expect(submitForm(form)?.get('size')).toBe('s');
  });

  it('moves between radio cards with the arrow keys, skipping disabled ones', async () => {
    const form = await sizes();
    const [small, medium] = cards(form) as [
      UndSelectableCard,
      UndSelectableCard,
      UndSelectableCard,
    ];
    await Promise.all(cards(form).map((card) => card.updateComplete));
    medium.input!.focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(small.checked).toBe(true);
    expect(document.activeElement).toBe(small.input);
    await userEvent.keyboard('{ArrowUp}');
    expect(medium.checked).toBe(true);
  });

  it('toggles a checkbox card with Space and fires change', async () => {
    const onChange = vi.fn();
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-selectable-card
          name="extras"
          value="wrap"
          label="Gift wrap"
          description="Adds 40 rupees"
        ></und-selectable-card>
      </form>`,
    );
    const card = cards(form)[0]!;
    card.addEventListener('change', onChange);
    await card.updateComplete;
    card.input!.focus();
    await userEvent.keyboard(' ');
    expect(card.checked).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(submitForm(form)?.getAll('extras')).toEqual(['wrap']);
    form.reset();
    await card.updateComplete;
    expect(card.checked).toBe(false);
  });

  it('validates required and shows the error like other fields', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-selectable-card name="terms" label="I agree" required></und-selectable-card>
      </form>`,
    );
    const card = cards(form)[0]!;
    await card.updateComplete;
    expect(form.checkValidity()).toBe(false);
    card.error = 'Please agree to continue';
    await card.updateComplete;
    expect(card.input!.getAttribute('aria-invalid')).toBe('true');
    expect(card.querySelector('.und-field__error')?.textContent).toContain(
      'Please agree to continue',
    );
  });

  it('shows state beyond colour, dims only the title and control when disabled, RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px; background:#fff; color:#111">
        <und-selectable-card
          type="radio"
          name="p"
          value="a"
          label="मुफ़्त योजना"
          description="तीन परियोजनाओं तक"
          checked
        ></und-selectable-card>
        <und-selectable-card
          type="radio"
          name="p"
          value="b"
          label="टीम योजना"
          description="असीमित"
          disabled
        ></und-selectable-card>
      </div>`,
    );
    const [a, b] = [...wrapper.querySelectorAll<UndSelectableCard>('und-selectable-card')] as [
      UndSelectableCard,
      UndSelectableCard,
    ];
    await Promise.all([a.updateComplete, b.updateComplete]);
    const rootA = a.querySelector<HTMLElement>('.und-selectable-card')!;
    const rootB = b.querySelector<HTMLElement>('.und-selectable-card')!;
    expect(getComputedStyle(rootA).boxShadow).not.toBe('none');
    expect(getComputedStyle(rootA).borderTopColor).not.toBe(getComputedStyle(rootB).borderTopColor);
    expect(getComputedStyle(b.querySelector('.und-selectable-card__label')!).opacity).not.toBe('1');
    expect(getComputedStyle(rootB).opacity).toBe('1');
    expect(rootA.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(rootA).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(rootA).outlineColor).toBe(systemColor('Highlight'));
    }
    await expectNoAxeViolations(wrapper);
  });
});
