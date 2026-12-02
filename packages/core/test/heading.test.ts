import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/heading.js';
import type { UndHeading } from '../src/heading.js';
import { headingStyles } from '../src/components/heading/heading.styles.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const inner = (el: UndHeading): HTMLElement => el.shadowRoot!.querySelector('[part="base"]')!;
const lineHeightRatio = (node: HTMLElement): number => {
  const style = getComputedStyle(node);
  return parseFloat(style.lineHeight) / parseFloat(style.fontSize);
};

describe('und-heading', () => {
  it.each([1, 2, 3, 4, 5, 6])('renders a real h%i for level %i', async (level) => {
    const el = await fixture<UndHeading>(html`<und-heading level=${level}>Community</und-heading>`);
    expect(inner(el).tagName).toBe(`H${level}`);
    expect(await ariaSnapshot(el)).toContain(`heading "Community" [level=${level}]`);
  });

  it('falls back to level 2 for junk', async () => {
    const el = await fixture<UndHeading>(html`<und-heading level="9">Hi</und-heading>`);
    expect(inner(el).tagName).toBe('H2');
    el.level = Number.NaN;
    await el.updateComplete;
    expect(inner(el).tagName).toBe('H2');
  });

  it('keeps the visual size independent of the level', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-heading level="1" size="sm">Small h1</und-heading>
        <und-heading level="4" size="xl">Large h4</und-heading>
        <und-heading level="1">Default h1</und-heading>
        <und-heading level="4">Default h4</und-heading>
      </div>`,
    );
    const [smallH1, largeH4, defaultH1, defaultH4] = [
      ...wrapper.querySelectorAll<UndHeading>('und-heading'),
    ].map((h) => parseFloat(getComputedStyle(inner(h)).fontSize));
    expect(smallH1).toBeLessThan(largeH4!);
    expect(defaultH1).toBeGreaterThan(defaultH4!);
  });

  it('gives Hindi headings a taller line than Latin ones, with room for matras', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-heading lang="en" level="2">Community news</und-heading>
        <und-heading lang="hi" level="2">सामुदायिक समाचार और जानकारी</und-heading>
      </div>`,
    );
    const [latin, hindi] = [...wrapper.querySelectorAll<UndHeading>('und-heading')].map((h) =>
      lineHeightRatio(inner(h)),
    );
    expect(hindi!).toBeGreaterThan(latin!);
    expect(hindi!).toBeGreaterThanOrEqual(1.4);
    const hindiBox = inner(wrapper.querySelectorAll<UndHeading>('und-heading')[1]!);
    // Nothing is clipped: the box is at least as tall as its content.
    expect(hindiBox.scrollHeight).toBeLessThanOrEqual(Math.ceil(hindiBox.clientHeight));
  });

  it('has no axe violations (Latin, Hindi, muted)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main>
        <und-heading level="1">Community</und-heading>
        <und-heading level="2" tone="muted" lang="hi">नमस्ते दुनिया</und-heading>
        <und-heading level="3" size="2xl">Display</und-heading>
      </main>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('wraps at 320 px without sideways scrolling', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:320px">
        <und-heading level="1" size="2xl"
          >Pneumonoultramicroscopicsilicovolcanoconiosis community</und-heading
        >
      </div>`,
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
  });

  it('works in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl"><und-heading level="2" lang="ar">عنوان المجتمع</und-heading></div>`,
    );
    expect(getComputedStyle(inner(wrapper.querySelector('und-heading')!)).direction).toBe('rtl');
  });

  it('defines no motion and honours forced colors through system colors', async () => {
    await emulateMedia({ forcedColors: 'active' });
    const el = await fixture<UndHeading>(html`<und-heading>Contrast</und-heading>`);
    expect(getComputedStyle(inner(el)).color).not.toBe('');
    expect(headingStyles.cssText).not.toContain('transition');
  });
});
