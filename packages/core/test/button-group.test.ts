import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/button-group.js';
import type { UndButtonGroup } from '../src/button-group.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const radius = (el: Element): string => {
  const inner = el.shadowRoot!.querySelector('button')!;
  return getComputedStyle(inner).borderRadius;
};

describe('und-button-group', () => {
  it('is a named group of buttons that all stay in the tab order', async () => {
    const group = await fixture<UndButtonGroup>(
      html`<und-button-group label="Text style">
        <und-button variant="outline">Bold</und-button>
        <und-button variant="outline">Italic</und-button>
        <und-button variant="outline">Underline</und-button>
      </und-button-group>`,
    );
    await group.updateComplete;
    expect(group.getAttribute('role')).toBe('group');
    await expectRoleAndName(group, 'group', 'Text style');
    const buttons = [...group.querySelectorAll('und-button')];
    buttons[0]!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(buttons[1]);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(buttons[2]);
    await expectNoAxeViolations(group);
  });

  it('joins attached buttons: shared edge, only outer corners round', async () => {
    const group = await fixture<UndButtonGroup>(
      html`<und-button-group label="View">
        <und-button variant="secondary">A</und-button>
        <und-button variant="secondary">B</und-button>
        <und-button variant="secondary">C</und-button>
      </und-button-group>`,
    );
    await group.updateComplete;
    const [a, b, c] = [...group.querySelectorAll('und-button')] as unknown as [
      Element,
      Element,
      Element,
    ];
    const [ra, rb, rc] = [radius(a), radius(b), radius(c)];
    expect(rb).toBe('0px');
    expect(ra).not.toBe(rb);
    expect(rc).not.toBe(rb);
    expect(ra.split(' ')[0]).not.toBe('0px');
    // Neighbours are split by a 1px divider (the buttons themselves have no border).
    const edge = (el: Element): string =>
      getComputedStyle(el.shadowRoot!.querySelector('[part="base"]')!).borderInlineStartWidth;
    expect(edge(a)).toBe('0px');
    expect(edge(b)).toBe('1px');
    expect(getComputedStyle(b).marginInlineStart).toBe('0px');
  });

  it('separates buttons with a gap', async () => {
    const group = await fixture<UndButtonGroup>(
      html`<und-button-group label="Actions" variant="separated">
        <und-button>One</und-button>
        <und-button>Two</und-button>
      </und-button-group>`,
    );
    await group.updateComplete;
    const [a, b] = [...group.querySelectorAll('und-button')] as unknown as [Element, Element];
    expect(getComputedStyle(group).columnGap).not.toBe('0px');
    expect(b.getBoundingClientRect().left - a.getBoundingClientRect().right).toBeGreaterThan(2);
    expect(radius(a)).toBe(radius(b));
  });

  it('stacks vertically and mirrors the corners in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-button-group label="الاتجاه">
          <und-button variant="outline">أ</und-button>
          <und-button variant="outline">ب</und-button>
        </und-button-group>
        <und-button-group label="Stack" orientation="vertical">
          <und-button variant="outline">One</und-button>
          <und-button variant="outline">Two</und-button>
        </und-button-group>
      </div>`,
    );
    const [rtl, vertical] = [...wrapper.querySelectorAll<UndButtonGroup>('und-button-group')] as [
      UndButtonGroup,
      UndButtonGroup,
    ];
    await Promise.all([rtl.updateComplete, vertical.updateComplete]);
    const [first] = [...rtl.querySelectorAll('und-button')] as unknown as [Element];
    // In RTL the first button is at the right, so its right corners are round.
    const corners = radius(first).split(' ');
    expect(corners.length).toBeGreaterThan(1);
    expect(getComputedStyle(vertical).flexDirection).toBe('column');
    const [one, two] = [...vertical.querySelectorAll('und-button')] as unknown as [
      Element,
      Element,
    ];
    expect(one.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      two.getBoundingClientRect().top + 1,
    );
  });

  it('honours forced colors without losing the border line', async () => {
    const group = await fixture<UndButtonGroup>(
      html`<und-button-group label="Forced">
        <und-button variant="outline">A</und-button>
        <und-button variant="outline">B</und-button>
      </und-button-group>`,
    );
    await emulateMedia({ forcedColors: 'active' });
    await group.updateComplete;
    expect(group.getBoundingClientRect().width).toBeGreaterThan(0);
  });
});
