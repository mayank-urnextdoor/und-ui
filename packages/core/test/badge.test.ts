import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/badge.js';
import type { BadgeTone, BadgeVariant, UndBadge } from '../src/badge.js';

afterEach(cleanupFixtures);

const box = (el: UndBadge): HTMLElement => el.shadowRoot!.querySelector('[part="base"]')!;

describe('und-badge', () => {
  it('renders static text with defaults', async () => {
    const el = await fixture<UndBadge>(html`<und-badge>Beta</und-badge>`);
    expect(el.getAttribute('tone')).toBe('neutral');
    expect(el.getAttribute('variant')).toBe('soft');
    expect(await ariaSnapshot(el)).toContain('Beta');
    expect(el.shadowRoot!.querySelector('[tabindex], button, a')).toBeNull();
  });

  it('has no axe violations (contrast) in every tone and variant', async () => {
    const tones: BadgeTone[] = ['neutral', 'primary', 'info', 'success', 'warning', 'danger'];
    const variants: BadgeVariant[] = ['solid', 'soft', 'outline'];
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        ${variants.flatMap((variant) =>
          tones.map(
            (tone) =>
              html`<und-badge variant=${variant} tone=${tone} dot>${variant} ${tone}</und-badge>`,
          ),
        )}
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('reads the status tokens', async () => {
    const el = await fixture<UndBadge>(
      html`<und-badge
        tone="danger"
        variant="solid"
        style="--und-status-danger-solid: rgb(1, 2, 3); --und-status-danger-on-solid: rgb(4, 5, 6)"
        >3</und-badge
      >`,
    );
    expect(getComputedStyle(box(el)).backgroundColor).toBe('rgb(1, 2, 3)');
    expect(getComputedStyle(box(el)).color).toBe('rgb(4, 5, 6)');
  });

  it('keeps the dot decorative and isolates bidi text', async () => {
    const el = await fixture<UndBadge>(html`<und-badge dot tone="success">متصل</und-badge>`);
    expect(el.shadowRoot!.querySelector('[part="dot"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(getComputedStyle(box(el)).unicodeBidi).toBe('plaintext');
  });

  it('grows with its sizes', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-badge size="sm">S</und-badge><und-badge>M</und-badge><und-badge size="lg">L</und-badge>
      </div>`,
    );
    const heights = [...wrapper.querySelectorAll<UndBadge>('und-badge')].map(
      (el) => box(el).getBoundingClientRect().height,
    );
    expect(heights[0]).toBeLessThan(heights[1]!);
    expect(heights[1]).toBeLessThan(heights[2]!);
  });
});
