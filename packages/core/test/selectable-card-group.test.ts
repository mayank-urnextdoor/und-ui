import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/selectable-card-group.js';
import type { UndSelectableCard, UndSelectableCardGroup } from '../src/selectable-card-group.js';

afterEach(() => cleanupFixtures());

async function settle(group: UndSelectableCardGroup): Promise<void> {
  await group.updateComplete;
  await Promise.all(group.cards.map((card) => card.updateComplete));
  await group.updateComplete;
}

const plans = (type = 'single') =>
  fixture<HTMLFormElement>(
    html`<form>
      <und-selectable-card-group
        label="Plan"
        description="Billed monthly."
        name="plan"
        type=${type}
        value="pro"
      >
        <und-selectable-card label="Basic" value="basic"
          ><span>Basic, $9</span></und-selectable-card
        >
        <und-selectable-card label="Pro" value="pro"><span>Pro, $29</span></und-selectable-card>
        <und-selectable-card label="Team" value="team"><span>Team, $79</span></und-selectable-card>
      </und-selectable-card-group>
    </form>`,
  );

describe('und-selectable-card-group', () => {
  it('is a labelled radio group of cards named by their label', async () => {
    const form = await plans();
    const group = form.querySelector<UndSelectableCardGroup>('und-selectable-card-group')!;
    await settle(group);
    expect(group.getAttribute('role')).toBe('radiogroup');
    await expectRoleAndName(group, 'radiogroup', 'Plan');
    await expectRoleAndName(group, 'radio', 'Pro');
    expect(group.value).toBe('pro');
    expect(new FormData(form).get('plan')).toBe('pro');
    await expectNoAxeViolations(form);
  });

  it('moves the single choice with the arrow keys', async () => {
    const form = await plans();
    const group = form.querySelector<UndSelectableCardGroup>('und-selectable-card-group')!;
    await settle(group);
    group.focus();
    await userEvent.keyboard('{ArrowRight}');
    await settle(group);
    expect(group.value).toBe('team');
    expect(group.cards.filter((card) => card.checked)).toHaveLength(1);
  });

  it('type="multiple" makes a group of checkboxes with an array value', async () => {
    const form = await plans('multiple');
    const group = form.querySelector<UndSelectableCardGroup>('und-selectable-card-group')!;
    await settle(group);
    expect(group.getAttribute('role')).toBe('group');
    expect(group.cards[0]!.input!.type).toBe('checkbox');
    group.value = ['basic', 'team'];
    await settle(group);
    expect(group.value).toEqual(['basic', 'team']);
    expect(new FormData(form).getAll('plan')).toEqual(['basic', 'team']);
  });

  it('disabled disables every card', async () => {
    const form = await plans();
    const group = form.querySelector<UndSelectableCardGroup>('und-selectable-card-group')!;
    group.disabled = true;
    await settle(group);
    expect(group.cards.every((card: UndSelectableCard) => card.input!.disabled)).toBe(true);
    group.disabled = false;
    await settle(group);
    expect(group.cards.some((card: UndSelectableCard) => card.input!.disabled)).toBe(false);
  });
});
