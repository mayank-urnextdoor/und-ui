/** und-kbd, und-code and und-blockquote: small typographic elements. */
import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/blockquote.js';
import '../src/code.js';
import '../src/kbd.js';
import type { UndBlockquote } from '../src/blockquote.js';
import type { UndCode } from '../src/code.js';
import type { UndKbd } from '../src/kbd.js';

afterEach(cleanupFixtures);

describe('und-kbd', () => {
  it('renders a real kbd and is inline', async () => {
    const el = await fixture<UndKbd>(html`<und-kbd>Ctrl</und-kbd>`);
    expect(el.shadowRoot!.querySelector('kbd')).not.toBeNull();
    expect(getComputedStyle(el).display).toBe('inline');
    expect(el.textContent).toBe('Ctrl');
  });

  it('keeps a key on one line and has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<p>
        Press <und-kbd>Ctrl</und-kbd> + <und-kbd>Shift</und-kbd> + <und-kbd>K</und-kbd> or
        <und-kbd>कुंजी</und-kbd>.
      </p>`,
    );
    const kbd = wrapper.querySelector('und-kbd')!.shadowRoot!.querySelector('kbd')!;
    expect(getComputedStyle(kbd).whiteSpace).toBe('nowrap');
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-code', () => {
  it('renders a real code element with the monospace font', async () => {
    const el = await fixture<UndCode>(html`<und-code>pnpm install</und-code>`);
    const code = el.shadowRoot!.querySelector('code')!;
    expect(code).not.toBeNull();
    expect(getComputedStyle(code).fontFamily).toMatch(/mono|Menlo|Consolas|Courier/i);
  });

  it('wraps long tokens at 320 px and has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<p style="inline-size:320px">
        Set <und-code>${'VERY_LONG_ENVIRONMENT_VARIABLE_NAME_'.repeat(4)}</und-code> first.
      </p>`,
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    await expectNoAxeViolations(wrapper);
  });
});

describe('und-blockquote', () => {
  it('renders a figure with blockquote and caption read together', async () => {
    const el = await fixture<UndBlockquote>(
      html`<und-blockquote cite="https://example.com/notes"
        >Small steps, every day.<span slot="caption">Asha Rao</span></und-blockquote
      >`,
    );
    const root = el.shadowRoot!;
    expect(root.querySelector('figure blockquote')).not.toBeNull();
    expect(root.querySelector('blockquote')!.getAttribute('cite')).toBe(
      'https://example.com/notes',
    );
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('Small steps, every day.');
    expect(snapshot).toContain('Asha Rao');
  });

  it('drops an unsafe cite URL', async () => {
    const el = await fixture<UndBlockquote>(
      html`<und-blockquote cite="javascript:alert(1)">Quote</und-blockquote>`,
    );
    expect(el.shadowRoot!.querySelector('blockquote')!.hasAttribute('cite')).toBe(false);
  });

  it('hides the caption area when there is no caption', async () => {
    const el = await fixture<UndBlockquote>(html`<und-blockquote>Quote</und-blockquote>`);
    const caption = el.shadowRoot!.querySelector('figcaption')!;
    expect(getComputedStyle(caption).display).toBe('none');
  });

  it('mirrors the rule in RTL, uses taller Hindi lines and has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-blockquote lang="ar">اقتباس<span slot="caption">آشا راو</span></und-blockquote>
        <und-blockquote lang="hi" id="hi"
          >छोटे कदम, हर दिन।<span slot="caption">आशा राव</span></und-blockquote
        >
      </div>`,
    );
    const figure = wrapper.querySelector('und-blockquote')!.shadowRoot!.querySelector('figure')!;
    const style = getComputedStyle(figure);
    expect(style.borderRightWidth).toBe('2px');
    expect(style.borderLeftWidth).toBe('0px');
    const quote = wrapper.querySelector('#hi')!.shadowRoot!.querySelector('blockquote')!;
    const q = getComputedStyle(quote);
    expect(parseFloat(q.lineHeight) / parseFloat(q.fontSize)).toBeGreaterThanOrEqual(1.7);
    await expectNoAxeViolations(wrapper);
  });
});
