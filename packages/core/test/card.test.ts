import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { server, userEvent } from 'vitest/browser';
import '../src/card.js';
import '../src/button.js';
import type { UndCard } from '../src/card.js';

afterEach(cleanupFixtures);

const part = (el: UndCard, name: string): HTMLElement =>
  el.shadowRoot!.querySelector(`[part="${name}"]`)!;

describe('und-card', () => {
  it('renders a heading at the configured level', async () => {
    const el = await fixture<UndCard>(
      html`<und-card heading-level="2">
        <span slot="heading">Monsoon meetup</span>
        Saturday, 6 pm at the community hall.
      </und-card>`,
    );
    await expectRoleAndName(el, 'heading', 'Monsoon meetup');
    expect(await ariaSnapshot(el)).toMatch(/heading "Monsoon meetup" \[level=2\]/);
    await expectNoAxeViolations(el);
  });

  it('defaults to level 3 and clamps invalid levels', async () => {
    const el = await fixture<UndCard>(
      html`<und-card><span slot="heading">Title</span>Body</und-card>`,
    );
    expect(part(el, 'heading').getAttribute('aria-level')).toBe('3');
    el.headingLevel = 9;
    await el.updateComplete;
    expect(part(el, 'heading').getAttribute('aria-level')).toBe('6');
  });

  it('collapses empty sections', async () => {
    const el = await fixture<UndCard>(html`<und-card>Only body</und-card>`);
    expect(getComputedStyle(part(el, 'media')).display).toBe('none');
    expect(getComputedStyle(part(el, 'header')).display).toBe('none');
    expect(getComputedStyle(part(el, 'footer')).display).toBe('none');
    expect(getComputedStyle(part(el, 'body')).display).not.toBe('none');
  });

  it('is a block link with href, and footer actions stay separately clickable', async () => {
    const onAction = vi.fn();
    const onLink = vi.fn((event: Event) => event.preventDefault());
    const el = await fixture<UndCard>(
      html`<und-card href="#event" @click=${onLink}>
        <span slot="heading">Monsoon meetup</span>
        Saturday, 6 pm.
        <und-button
          slot="footer"
          variant="outline"
          @click=${(event: Event) => {
            event.stopPropagation();
            onAction();
          }}
          >RSVP</und-button
        >
      </und-card>`,
    );
    await expectRoleAndName(el, 'link', 'Monsoon meetup');
    // The stretched link covers the card body.
    const body = part(el, 'body').getBoundingClientRect();
    const hit = el.shadowRoot!.elementFromPoint(body.left + 4, body.top + body.height / 2);
    expect(hit).toBe(part(el, 'link'));
    // The footer action sits above the stretched link.
    await userEvent.click(el.querySelector('und-button')!);
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onLink).not.toHaveBeenCalled();
    await expectNoAxeViolations(el);
  });

  it('draws the focus ring around the whole card for keyboard users', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-card href="#event"><span slot="heading">Meetup</span>Body</und-card>
      </div>`,
    );
    const el = wrapper.querySelector<UndCard>('und-card')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    // WebKit skips links on Tab by default (Safari's "Press Tab to highlight" off).
    if (server.browser === 'webkit') part(el, 'link').focus();
    expect(el.shadowRoot!.activeElement).toBe(part(el, 'link'));
    expect(getComputedStyle(part(el, 'base')).outlineStyle).toBe('solid');
  });

  it('rejects unsafe hrefs', async () => {
    const el = await fixture<UndCard>(
      html`<und-card href="javascript:alert(1)"><span slot="heading">X</span></und-card>`,
    );
    expect(el.shadowRoot!.querySelector('a')).toBeNull();
  });

  it('supports the outlined and filled variants', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-card variant="outlined"><span slot="heading">A</span>Body</und-card>
        <und-card variant="filled"><span slot="heading">B</span>Body</und-card>
      </div>`,
    );
    const [outlined, filled] = [...wrapper.querySelectorAll<UndCard>('und-card')];
    expect(getComputedStyle(part(outlined!, 'base')).boxShadow).toBe('none');
    expect(getComputedStyle(part(filled!, 'base')).backgroundColor).not.toBe(
      getComputedStyle(part(outlined!, 'base')).backgroundColor,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('takes a space-step padding and a tinted variant', async () => {
    const el = await fixture<UndCard>(
      html`<und-card padding="5" variant="blue"><span slot="heading">A</span>Body</und-card>`,
    );
    const base = getComputedStyle(part(el, 'base'));
    expect(base.paddingTop).toBe('19px');
    expect(base.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    el.setAttribute('padding', '0');
    await el.updateComplete;
    expect(getComputedStyle(part(el, 'base')).paddingTop).toBe('0px');
  });
});
