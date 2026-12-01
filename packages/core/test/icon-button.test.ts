import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/icon-button.js';
import type { UndIconButton } from '../src/icon-button.js';

afterEach(cleanupFixtures);

const inner = (el: UndIconButton): HTMLElement => el.shadowRoot!.querySelector('#control')!;
const icon = html`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2h12v12H2z" /></svg>`;

describe('und-icon-button', () => {
  it('is a button named by its required label', async () => {
    const el = await fixture<UndIconButton>(
      html`<und-icon-button label="Close dialog">${icon}</und-icon-button>`,
    );
    expect(inner(el).localName).toBe('button');
    expect(el.getAttribute('variant')).toBe('ghost');
    expect(el.getAttribute('tone')).toBe('neutral');
    await expectRoleAndName(el, 'button', 'Close dialog');
  });

  it('is square at every size and at least 24px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        ${(['sm', 'md', 'lg'] as const).map(
          (size) => html`<und-icon-button size=${size} label="Edit">${icon}</und-icon-button>`,
        )}
      </div>`,
    );
    for (const el of wrapper.querySelectorAll<UndIconButton>('und-icon-button')) {
      const box = inner(el).getBoundingClientRect();
      expect(Math.round(box.width)).toBe(Math.round(box.height));
      expect(box.width).toBeGreaterThanOrEqual(24);
    }
  });

  it('has no axe violations across variants, tones and states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        ${(['solid', 'soft', 'outline', 'ghost'] as const).flatMap((variant) =>
          (['neutral', 'primary', 'danger'] as const).map(
            (tone) =>
              html`<und-icon-button variant=${variant} tone=${tone} label="${variant} ${tone}"
                >${icon}</und-icon-button
              >`,
          ),
        )}
        <und-icon-button label="Disabled" disabled>${icon}</und-icon-button>
        <und-icon-button label="Bold" toggle pressed>${icon}</und-icon-button>
        <und-icon-button label="Home" href="/">${icon}</und-icon-button>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('works as a toggle with Space', async () => {
    const el = await fixture<UndIconButton>(
      html`<und-icon-button label="Bold" toggle>${icon}</und-icon-button>`,
    );
    el.focus();
    await userEvent.keyboard('{ }');
    expect(el.pressed).toBe(true);
    await el.updateComplete;
    expect(await ariaSnapshot(el)).toContain('button "Bold" [pressed]');
  });

  it('warns in development when the label is missing', async () => {
    const warn = vi.mocked(console.warn);
    await fixture<UndIconButton>(html`<und-icon-button>${icon}</und-icon-button>`);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('needs a `label`'));
    warn.mockClear();
  });
});
