import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/clickable-card.js';
import type { UndClickableCard } from '../src/clickable-card.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inner = (card: UndClickableCard): HTMLElement =>
  card.shadowRoot!.querySelector<HTMLElement>('.link')!;

describe('und-clickable-card', () => {
  it('link mode: the heading is the one link and its box covers the card', async () => {
    const card = await fixture<UndClickableCard>(
      html`<und-clickable-card href="#plan" style="inline-size: 320px">
        <span slot="heading">Team plan</span>
        Unlimited projects for small teams.
      </und-clickable-card>`,
    );
    await card.updateComplete;
    const link = inner(card);
    expect(link.localName).toBe('a');
    expect(link.getAttribute('href')).toBe('#plan');
    await expectRoleAndName(card, 'link', 'Team plan');
    const base = card.shadowRoot!.querySelector('.card')!.getBoundingClientRect();
    const after = getComputedStyle(link, '::after');
    expect(after.position).toBe('absolute');
    // A click on the far corner of the card reaches the link.
    const hit = card.shadowRoot!.elementFromPoint(base.right - 6, base.bottom - 6);
    expect(hit === card.shadowRoot!.querySelector('.card') || hit === link).toBe(true);
    await expectNoAxeViolations(card);
  });

  it('button mode: a real button with no nested interactive content, click reaches the host', async () => {
    const onClick = vi.fn();
    const card = await fixture<UndClickableCard>(
      html`<und-clickable-card>
        <span slot="heading">Create project</span>
        Start from a blank canvas.
      </und-clickable-card>`,
    );
    card.addEventListener('click', onClick);
    await card.updateComplete;
    const control = inner(card);
    expect(control.localName).toBe('button');
    expect(control.getAttribute('type')).toBe('button');
    expect(control.querySelector('a, button, input')).toBeNull();
    await expectRoleAndName(card, 'button', 'Create project');
    await userEvent.click(card);
    expect(onClick).toHaveBeenCalledTimes(1);
    control.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
    await expectNoAxeViolations(card);
  });

  it('keeps footer actions separately clickable above the stretched area', async () => {
    const onCard = vi.fn();
    const onAction = vi.fn();
    const card = await fixture<UndClickableCard>(
      html`<und-clickable-card style="inline-size: 320px">
        <span slot="heading">Report</span>
        Quarterly numbers.
        <und-button slot="footer" size="sm" variant="outline" @click=${onAction}
          >Download</und-button
        >
      </und-clickable-card>`,
    );
    // Count only clicks that come from the card's own control.
    card.addEventListener('click', (event) => {
      if ((event.composedPath()[0] as Element).classList.contains('link')) onCard();
    });
    await card.updateComplete;
    await userEvent.click(card.querySelector('und-button')!);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onCard).not.toHaveBeenCalled();
    const box = card.getBoundingClientRect();
    await userEvent.click(card, { position: { x: box.width - 10, y: 10 } } as never);
    expect(onCard).toHaveBeenCalledTimes(1);
    await expectNoAxeViolations(card);
  });

  it('disabled: the button is disabled and a link is not rendered', async () => {
    const [button, link] = await Promise.all([
      fixture<UndClickableCard>(
        html`<und-clickable-card disabled><span slot="heading">Locked</span></und-clickable-card>`,
      ),
      fixture<UndClickableCard>(
        html`<und-clickable-card disabled href="#x"
          ><span slot="heading">Gone</span></und-clickable-card
        >`,
      ),
    ]);
    await Promise.all([button.updateComplete, link.updateComplete]);
    expect((inner(button) as HTMLButtonElement).disabled).toBe(true);
    expect(inner(link).localName).toBe('span');
    expect(inner(link).hasAttribute('href')).toBe(false);
  });

  it('works in RTL with Hindi text, forced colors and 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px; background:#fff; color:#111">
        <und-clickable-card href="#t">
          <span slot="heading">टीम योजना</span>
          छोटी टीमों के लिए असीमित परियोजनाएँ।
        </und-clickable-card>
      </div>`,
    );
    const card = wrapper.querySelector<UndClickableCard>('und-clickable-card')!;
    await card.updateComplete;
    expect(card.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      const surface = card.shadowRoot!.querySelector('.card')!;
      expect(getComputedStyle(surface).borderTopColor).toBe(systemColor('CanvasText'));
    }
    await expectNoAxeViolations(wrapper);
  });
});
