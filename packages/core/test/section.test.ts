import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/section.js';
import type { UndSection } from '../src/section.js';

afterEach(cleanupFixtures);

const base = (el: UndSection): HTMLElement => el.shadowRoot!.querySelector('section')!;

describe('und-section', () => {
  it('is a plain grouping element without a name', async () => {
    const el = await fixture<UndSection>(html`<und-section><p>Body</p></und-section>`);
    expect(base(el).hasAttribute('aria-label')).toBe(false);
    expect(await ariaSnapshot(el)).not.toContain('region');
    await expectNoAxeViolations(el);
  });

  it('becomes a named region from label', async () => {
    const el = await fixture<UndSection>(
      html`<und-section label="Upcoming events"><p>Body</p></und-section>`,
    );
    expect(base(el).getAttribute('aria-label')).toBe('Upcoming events');
    expect(await ariaSnapshot(el)).toContain('region "Upcoming events"');
    await expectNoAxeViolations(el);
  });

  it('is named by the text of its heading slot', async () => {
    const el = await fixture<UndSection>(
      html`<und-section
        ><h2 slot="heading">रवि के लेख</h2>
        <p>Body</p></und-section
      >`,
    );
    await el.updateComplete;
    expect(base(el).getAttribute('aria-label')).toBe('रवि के लेख');
    expect(await ariaSnapshot(el)).toContain('region');
  });

  it('prefers label over the heading text', async () => {
    const el = await fixture<UndSection>(
      html`<und-section label="Events"><h2 slot="heading">All the things</h2></und-section>`,
    );
    await el.updateComplete;
    expect(base(el).getAttribute('aria-label')).toBe('Events');
  });

  it('hides the heading wrapper when there is no heading', async () => {
    const el = await fixture<UndSection>(html`<und-section>Body</und-section>`);
    const heading = el.shadowRoot!.querySelector<HTMLElement>('[part="heading"]')!;
    expect(getComputedStyle(heading).display).toBe('none');
  });

  it('applies padding and tone from tokens', async () => {
    const el = await fixture<UndSection>(
      html`<und-section padding="6" tone="subtle">Body</und-section>`,
    );
    const section = base(el);
    expect(getComputedStyle(section).paddingTop).toBe('24px');
    expect(getComputedStyle(section).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  });

  it('paints the surface with 16 px of padding by default (Astryx variant section)', async () => {
    const el = await fixture<UndSection>(html`<und-section>Body</und-section>`);
    const style = getComputedStyle(base(el));
    expect(style.paddingTop).toBe('16px');
    expect(style.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    el.setAttribute('variant', 'transparent');
    expect(getComputedStyle(base(el)).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    el.setAttribute('variant', 'muted');
    expect(getComputedStyle(base(el)).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    el.setAttribute('tone', 'default');
    expect(getComputedStyle(base(el)).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  });

  it('draws dividers and resolves per-side padding', async () => {
    const el = await fixture<UndSection>(
      html`<und-section dividers="top end" padding="6" padding-block="2" padding-inline-end="0"
        >Body</und-section
      >`,
    );
    const style = getComputedStyle(base(el));
    expect(style.borderTopWidth).toBe('1px');
    expect(style.borderRightWidth).toBe('1px');
    expect(style.borderBottomWidth).toBe('0px');
    expect(style.paddingTop).toBe('8px');
    expect(style.paddingLeft).toBe('24px');
    expect(style.paddingRight).toBe('0px');
  });

  it('uses logical padding (RTL-safe)', async () => {
    const el = await fixture<UndSection>(
      html`<und-section dir="rtl" padding="4">Body</und-section>`,
    );
    const style = getComputedStyle(base(el));
    expect(style.paddingLeft).toBe(style.paddingRight);
  });
});
