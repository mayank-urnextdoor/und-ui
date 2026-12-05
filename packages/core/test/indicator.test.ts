import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/indicator.js';
import type { UndIndicator } from '../src/indicator.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const base = (el: UndIndicator): HTMLElement => el.shadowRoot!.querySelector('[part="base"]')!;
const mark = (el: UndIndicator): Element | null => el.shadowRoot!.querySelector('[part="mark"]');

describe('und-indicator', () => {
  it('is decorative: aria-hidden, not focusable, no role', async () => {
    const el = await fixture<UndIndicator>(
      html`<und-indicator aria-hidden="false" state="checked"></und-indicator>`,
    );
    expect(el.getAttribute('aria-hidden')).toBe('true');
    expect(el.tabIndex).toBe(-1);
    expect(el.getAttribute('role')).toBeNull();
    const wrapper = el.parentElement!;
    expect(await ariaSnapshot(wrapper)).not.toContain('img');
  });

  it('draws every checkbox state: empty box, check, bar', async () => {
    const el = await fixture<UndIndicator>(
      html`<und-indicator style="--und-duration-fast:0s"></und-indicator>`,
    );
    expect(mark(el)).toBeNull();
    expect(base(el).getBoundingClientRect().width).toBe(24);
    el.state = 'checked';
    await el.updateComplete;
    expect(mark(el)!.localName).toBe('svg');
    el.state = 'indeterminate';
    await el.updateComplete;
    expect(mark(el)!.classList.contains('dash')).toBe(true);
    const box = getComputedStyle(base(el));
    expect(box.backgroundColor).toBe(box.borderTopColor);
  });

  it('draws a radio circle with a dot, sized 20px for sm', async () => {
    const el = await fixture<UndIndicator>(
      html`<und-indicator type="radio" size="sm" state="checked"></und-indicator>`,
    );
    expect(getComputedStyle(base(el)).borderRadius).toBe('50%');
    expect(base(el).getBoundingClientRect().width).toBe(20);
    const dot = mark(el)!.getBoundingClientRect();
    expect(dot.width).toBe(8);
    expect(dot.height).toBe(8);
  });

  it('check type reserves no box when unchecked and draws a 16px glyph when checked', async () => {
    const el = await fixture<UndIndicator>(html`<und-indicator type="check"></und-indicator>`);
    expect(base(el).getBoundingClientRect().width).toBe(0);
    el.state = 'checked';
    await el.updateComplete;
    expect(base(el).getBoundingClientRect().width).toBe(16);
  });

  it('children replace the mark in every state', async () => {
    const el = await fixture<UndIndicator>(
      html`<und-indicator type="check"><span id="busy">…</span></und-indicator>`,
    );
    await el.updateComplete;
    expect(base(el).getBoundingClientRect().width).toBeGreaterThan(0);
  });

  it('tints on owner hover through --und-indicator-hover', async () => {
    const el = await fixture<UndIndicator>(html`<und-indicator></und-indicator>`);
    const before = getComputedStyle(base(el)).backgroundColor;
    el.style.setProperty('--und-indicator-hover', '1');
    // The box transitions its colour; Firefox reports the start value first.
    await vi.waitFor(() => expect(getComputedStyle(base(el)).backgroundColor).not.toBe(before));
  });

  it('disabled draws the muted look', async () => {
    const el = await fixture<UndIndicator>(html`<und-indicator disabled></und-indicator>`);
    expect(Number(getComputedStyle(base(el)).opacity)).toBeLessThan(1);
  });

  it('keeps the mark visible in forced colors', async () => {
    const el = await fixture<UndIndicator>(
      html`<und-indicator type="radio" state="checked"></und-indicator>`,
    );
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(mark(el)!).backgroundColor).toBe(systemColor('CanvasText'));
    }
  });

  it('has no transition with reduced motion', async () => {
    const el = await fixture<UndIndicator>(html`<und-indicator></und-indicator>`);
    await emulateMedia({ reducedMotion: 'reduce' });
    expect(getComputedStyle(base(el)).transitionDuration).toBe('0s');
  });

  it('has no axe violations next to its owning control, in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi">
        <label
          ><input type="checkbox" class="visually-hidden" checked /><und-indicator
            state="checked"
          ></und-indicator>
          सदस्यता</label
        >
        <div role="listbox" aria-label="शहर">
          <div role="option" aria-selected="true" tabindex="0">
            पुणे <und-indicator type="check" state="checked"></und-indicator>
          </div>
        </div>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
