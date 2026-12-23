/**
 * Visual accessibility regressions: forced-colors fills and markers, reduced
 * motion loops, touch and compact target sizes, nested headings and Indic
 * underlines.
 */
import {
  ariaSnapshot,
  axeViolations,
  cleanupFixtures,
  emulateMedia,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { server } from 'vitest/browser';
import '../src/badge.js';
import '../src/button.js';
import '../src/card.js';
import '../src/checkbox.js';
import '../src/link.js';
import '../src/pagination.js';
import '../src/progress.js';
import '../src/radio-group.js';
import '../src/radio.js';
import '../src/spinner.js';
import '../src/switch.js';
import '../src/tabs.js';
import { systemColor } from './helpers.js';
import { checkboxStyles } from '../src/components/checkbox/checkbox.styles.js';
import { radioStyles } from '../src/components/radio-group/radio.styles.js';
import { switchStyles } from '../src/components/switch/switch.styles.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const forced = it.runIf(server.browser === 'chromium');

async function forceColors(): Promise<void> {
  await emulateMedia({ forcedColors: 'active' });
  await vi.waitFor(() => expect(matchMedia('(forced-colors: active)').matches).toBe(true));
}

const inner = (el: Element, selector: string): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>(selector)!;

describe('forced colors', () => {
  forced('solid buttons keep a visible label in every tone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        ${['primary', 'neutral', 'danger', 'success', 'warning'].map(
          (tone) => html`<und-button variant="solid" tone=${tone}>Save</und-button>`,
        )}
        <und-button variant="soft">Soft</und-button>
      </div>`,
    );
    await forceColors();
    const buttons = [...wrapper.querySelectorAll('und-button')];
    for (const button of buttons.slice(0, 5)) {
      const style = getComputedStyle(inner(button, '#control'));
      expect(style.forcedColorAdjust).toBe('none');
      expect(style.color).not.toBe(style.backgroundColor);
    }
    expect(getComputedStyle(inner(buttons[5]!, '#control')).forcedColorAdjust).toBe('auto');
  });

  forced('solid badges keep a visible label', async () => {
    const el = await fixture<HTMLElement>(
      html`<und-badge variant="solid" tone="danger">3</und-badge>`,
    );
    await forceColors();
    const style = getComputedStyle(inner(el, '[part="base"]'));
    expect(style.forcedColorAdjust).toBe('none');
    expect(style.color).not.toBe(style.backgroundColor);
  });

  forced('pagination ellipsis has no control border', async () => {
    const el = await fixture<HTMLElement>(
      html`<und-pagination label="Pages" page="5" total="10"></und-pagination>`,
    );
    await forceColors();
    const gap = inner(el, '[part="gap"]');
    const style = getComputedStyle(gap);
    // Forced colors repaints a transparent border as text: it must match the page instead.
    expect(style.borderTopColor).toBe(systemColor('Canvas'));
  });

  forced('the selected tab indicator is thicker than the others', async () => {
    const el = await fixture<HTMLElement>(
      html`<und-tabs label="T">
        <und-tab>One</und-tab><und-tab>Two</und-tab> <und-tab-panel>1</und-tab-panel
        ><und-tab-panel>2</und-tab-panel>
      </und-tabs>`,
    );
    await forceColors();
    const [one, two] = el.querySelectorAll('und-tab');
    const selected = parseFloat(getComputedStyle(one!).borderBlockEndWidth);
    const other = parseFloat(getComputedStyle(two!).borderBlockEndWidth);
    expect(selected).toBeGreaterThan(other);
  });
});

describe('reduced motion loops', () => {
  it('button spinner and progress pulse; und-spinner turns slowly at full strength', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-spinner></und-spinner>
        <und-button loading>Save</und-button>
        <und-progress label="Loading"></und-progress>
        <und-progress label="Loading" variant="circular"></und-progress>
      </div>`,
    );
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() =>
      expect(matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true),
    );
    const [bar, ring] = wrapper.querySelectorAll('und-progress');
    // As Astryx, und-spinner keeps turning (one turn in 3s) instead of fading.
    const spinner = inner(wrapper.querySelector('und-spinner')!, '[part="base"]');
    await vi.waitFor(() =>
      expect(getComputedStyle(spinner, '::before').animationDuration).toBe('3s'),
    );
    expect(getComputedStyle(spinner).opacity).toBe('1');
    const targets = [
      inner(wrapper.querySelector('und-button')!, '.spinner svg'),
      inner(bar!, '.bar'),
      inner(ring!, '.ring'),
    ];
    for (const target of targets) {
      await vi.waitFor(() => expect(getComputedStyle(target).animationName).toMatch(/pulse/));
      expect(getComputedStyle(target).animationName).not.toMatch(/(spin|slide)$/);
    }
  });
});

/** The rules inside `@media (pointer: coarse) { ... }`, as plain CSS. */
function coarseRules(css: string): string {
  const start = css.indexOf('@media (pointer: coarse)');
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  throw new Error('no coarse media block');
}

describe('target sizes', () => {
  it('stacks compact checkboxes, radios and switches at 24 px or more (WCAG 2.5.8)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 14px/1.5 system-ui, sans-serif; display: grid">
        <und-checkbox>One</und-checkbox>
        <und-checkbox>Two</und-checkbox>
        <und-radio-group label="Pick" value="a">
          <und-radio value="a">A</und-radio>
          <und-radio value="b">B</und-radio>
        </und-radio-group>
        <und-switch label="Wi-Fi"></und-switch>
        <und-switch label="Bluetooth"></und-switch>
      </div>`,
    );
    for (const control of wrapper.querySelectorAll('[class$="__control"]')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    }
    const violations = (await axeViolations(wrapper)).filter((v) => v.id === 'target-size');
    expect(violations.map((v) => v.nodes.map((n) => n.target.join('>>')))).toEqual([]);
  });

  it.each([
    [
      'checkbox',
      checkboxStyles.cssText,
      '.und-checkbox__input',
      html`<und-checkbox>One</und-checkbox>`,
    ],
    [
      'radio',
      radioStyles.cssText,
      '.und-radio__input',
      html`<und-radio-group label="Pick"><und-radio value="a">A</und-radio></und-radio-group>`,
    ],
    [
      'switch',
      switchStyles.cssText,
      '.und-switch__input',
      html`<und-switch label="Wi-Fi"></und-switch>`,
    ],
  ])('%s grows its hit area to the coarse-pointer size', async (_name, css, selector, template) => {
    expect(css).toContain('@media (pointer: coarse)');
    // Apply the coarse rules unconditionally: touch emulation is not per test.
    const style = document.createElement('style');
    style.textContent = coarseRules(css);
    const wrapper = await fixture<HTMLDivElement>(html`<div>${template}</div>`);
    wrapper.append(style);
    const input = wrapper.querySelector<HTMLElement>(selector)!;
    const box = input.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // 20 px from the centre is outside the 18 px box and inside the 44 px area.
    expect(document.elementFromPoint(x, y + 20)).toBe(input);
    expect(document.elementFromPoint(x + 20, y)).toBe(input);
  });
});

describe('structure and typography', () => {
  it('uses a slotted heading element as the heading, without nesting', async () => {
    const el = await fixture<HTMLElement>(
      html`<und-card
        ><h3 slot="heading">Card title</h3>
        Body</und-card
      >`,
    );
    const snapshot = await ariaSnapshot(el);
    expect(snapshot.match(/heading "Card title"/g)).toHaveLength(1);
  });

  it('keeps the heading role for plain text headings', async () => {
    const el = await fixture<HTMLElement>(
      html`<und-card heading-level="2"><span slot="heading">Card title</span>Body</und-card>`,
    );
    expect(await ariaSnapshot(el)).toContain('heading "Card title" [level=2]');
  });

  it('lowers the link underline for Indic scripts', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <div lang="en"><und-link href="#x">Read</und-link></div>
        <div lang="hi"><und-link href="#x">पढ़ें</und-link></div>
      </div>`,
    );
    const [en, hi] = [...wrapper.querySelectorAll('und-link')].map((link) =>
      parseFloat(getComputedStyle(inner(link, 'a')).textUnderlineOffset),
    );
    expect(hi).toBeGreaterThan(en!);
  });
});
