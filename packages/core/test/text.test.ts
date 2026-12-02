import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/text.js';
import type { UndText } from '../src/text.js';

afterEach(cleanupFixtures);

const base = (el: UndText): HTMLElement => el.shadowRoot!.querySelector('.text')!;
const HINDI =
  'नमस्ते दुनिया, यह एक लंबा वाक्य है जो कई पंक्तियों में फैलता है और मात्राओं के लिए जगह चाहिए। सामुदायिक समाचार और जानकारी।';

describe('und-text', () => {
  it('is inline by default, block with block or lines', async () => {
    const el = await fixture<UndText>(html`<und-text>Hello</und-text>`);
    expect(getComputedStyle(el).display).toBe('inline');
    el.block = true;
    await el.updateComplete;
    expect(getComputedStyle(el).display).toBe('block');
    el.block = false;
    el.lines = 2;
    await el.updateComplete;
    expect(getComputedStyle(el).display).toBe('block');
  });

  it('applies size, weight and tone from the scale', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-text size="sm">a</und-text>
        <und-text size="lg" weight="bold" tone="danger">b</und-text>
      </div>`,
    );
    const [small, large] = [...wrapper.querySelectorAll<UndText>('und-text')].map((t) =>
      getComputedStyle(base(t)),
    );
    expect(parseFloat(small!.fontSize)).toBeLessThan(parseFloat(large!.fontSize));
    expect(large!.fontWeight).toBe('700');
    expect(large!.color).not.toBe(small!.color);
  });

  it('clamps to the given number of lines and keeps the full text accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:200px">
        <und-text lines="2" id="t">${'word '.repeat(80)}</und-text>
      </div>`,
    );
    const el = wrapper.querySelector<UndText>('und-text')!;
    const style = getComputedStyle(base(el));
    const lineHeight = parseFloat(style.lineHeight);
    expect(base(el).clientHeight).toBeLessThanOrEqual(Math.ceil(lineHeight * 2) + 1);
    expect(base(el).scrollHeight).toBeGreaterThan(base(el).clientHeight);
    // Not truncated in the DOM and no tooltip.
    expect(el.textContent!.trim().length).toBeGreaterThan(300);
    expect(el.hasAttribute('title')).toBe(false);
    el.lines = undefined;
    await el.updateComplete;
    expect(base(el).classList.contains('clamp')).toBe(false);
    expect(getComputedStyle(el).display).toBe('inline');
  });

  it('does not clip Hindi: taller lines, whole lines inside the clamp', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:240px">
        <und-text lang="en" id="en">${'Community news and information. '.repeat(6)}</und-text>
        <und-text lang="hi" id="hi" lines="3">${HINDI}</und-text>
      </div>`,
    );
    const en = base(wrapper.querySelector<UndText>('#en')!);
    const hi = base(wrapper.querySelector<UndText>('#hi')!);
    const ratio = (n: HTMLElement): number =>
      parseFloat(getComputedStyle(n).lineHeight) / parseFloat(getComputedStyle(n).fontSize);
    expect(ratio(hi)).toBeGreaterThan(ratio(en));
    expect(ratio(hi)).toBeGreaterThanOrEqual(1.7);
    // The clamped box is exactly three lines tall: nothing is cut mid-line.
    const lineHeight = parseFloat(getComputedStyle(hi).lineHeight);
    expect(hi.clientHeight).toBeLessThanOrEqual(Math.ceil(lineHeight * 3) + 1);
    expect(hi.clientHeight).toBeGreaterThanOrEqual(Math.floor(lineHeight * 3) - 1);
  });

  it('ignores a junk lines value', async () => {
    const el = await fixture<UndText>(html`<und-text lines="abc">Plain</und-text>`);
    expect(base(el).classList.contains('clamp')).toBe(false);
  });

  it('has no axe violations in any tone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">
        ${['default', 'muted', 'subtle', 'accent', 'success', 'warning', 'danger'].map(
          (tone) => html`<p><und-text tone=${tone}>Tone ${tone}</und-text></p>`,
        )}
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('works in RTL and at 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size:320px">
        <und-text block>${'نص طويل '.repeat(40)}</und-text>
      </div>`,
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    expect(getComputedStyle(base(wrapper.querySelector('und-text')!)).direction).toBe('rtl');
  });
});
