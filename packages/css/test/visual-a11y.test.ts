/**
 * The CSS-only twins of the visual accessibility fixes in @und-ui/core
 * (core/test/visual-a11y.test.ts): forced-colors fills and markers, reduced
 * motion loops, compact and coarse-pointer target sizes, Indic underlines.
 */
import {
  axeViolations,
  cleanupFixtures,
  emulateMedia,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { server } from 'vitest/browser';
import badgeCss from '../src/components/badge.css?raw';
import buttonCss from '../src/components/button.css?raw';
import checkboxCss from '../src/components/checkbox.css?raw';
import linkCss from '../src/components/link.css?raw';
import paginationCss from '../src/components/pagination.css?raw';
import progressCss from '../src/components/progress.css?raw';
import radioCss from '../src/components/radio.css?raw';
import spinnerCss from '../src/components/spinner.css?raw';
import switchCss from '../src/components/switch.css?raw';
import tabsCss from '../src/components/tabs.css?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    [
      '@layer und.tokens, und.base, und.components, und.utilities;',
      badgeCss,
      buttonCss,
      checkboxCss,
      linkCss,
      paginationCss,
      progressCss,
      radioCss,
      spinnerCss,
      switchCss,
      tabsCss,
    ].join('\n'),
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const forced = it.runIf(server.browser === 'chromium');

async function forceColors(): Promise<void> {
  await emulateMedia({ forcedColors: 'active' });
  await vi.waitFor(() => expect(matchMedia('(forced-colors: active)').matches).toBe(true));
}

function systemColor(name: string): string {
  const probe = document.createElement('span');
  probe.style.color = name;
  document.body.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}

describe('forced colors', () => {
  forced('solid .und-button keeps a visible label in every tone', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        ${['', 'neutral', 'danger', 'success', 'warning'].map(
          (tone) =>
            html`<button
              type="button"
              class="und-button und-button--solid ${tone && `und-button--${tone}`}"
            >
              Save
            </button>`,
        )}
        <button type="button" class="und-button und-button--soft">Soft</button>
      </div>`,
    );
    await forceColors();
    const buttons = [...wrapper.querySelectorAll('button')];
    for (const button of buttons.slice(0, 5)) {
      const style = getComputedStyle(button);
      expect(style.forcedColorAdjust).toBe('none');
      expect(style.color).not.toBe(style.backgroundColor);
    }
    expect(getComputedStyle(buttons[5]!).forcedColorAdjust).toBe('auto');
  });

  forced('.und-badge--solid keeps a visible label', async () => {
    const el = await fixture<HTMLElement>(
      html`<span class="und-badge und-badge--solid und-badge--danger">3</span>`,
    );
    await forceColors();
    const style = getComputedStyle(el);
    expect(style.forcedColorAdjust).toBe('none');
    expect(style.color).not.toBe(style.backgroundColor);
  });

  forced('the pagination ellipsis has no control border', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<nav class="und-pagination" aria-label="Pages">
        <ul class="und-pagination__list">
          <li aria-hidden="true">
            <span class="und-pagination__item und-pagination__gap">…</span>
          </li>
        </ul>
      </nav>`,
    );
    await forceColors();
    const gap = wrapper.querySelector('.und-pagination__gap')!;
    expect(getComputedStyle(gap).borderTopColor).toBe(systemColor('Canvas'));
  });

  forced('the selected tab indicator is thicker than the others', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div class="und-tabs">
        <div class="und-tabs__list" role="tablist" aria-label="Account">
          <button class="und-tabs__tab" role="tab" aria-selected="true">One</button>
          <button class="und-tabs__tab" role="tab" aria-selected="false" tabindex="-1">Two</button>
        </div>
      </div>`,
    );
    await forceColors();
    const [one, two] = wrapper.querySelectorAll('.und-tabs__tab');
    expect(parseFloat(getComputedStyle(one!).borderBlockEndWidth)).toBeGreaterThan(
      parseFloat(getComputedStyle(two!).borderBlockEndWidth),
    );
  });
});

describe('reduced motion loops', () => {
  it('the spinner turns slowly; the button spinner and progress pulse instead of moving', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <span class="und-spinner" role="status" aria-label="Loading"></span>
        <button class="und-button" aria-busy="true" aria-disabled="true">
          Saving <span class="und-button__spinner" aria-hidden="true"></span>
        </button>
        <progress class="und-progress" aria-label="Loading"></progress>
      </div>`,
    );
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() =>
      expect(matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true),
    );
    // As in Astryx (and <und-spinner>): a slow 3 s turn keeps the arc at full contrast.
    const spinner = wrapper.querySelector('.und-spinner')!;
    await vi.waitFor(() =>
      expect(getComputedStyle(spinner, '::before').animationDuration).toBe('3s'),
    );
    const targets = ['.und-button__spinner', '.und-progress'].map((selector) =>
      wrapper.querySelector(selector)!,
    );
    for (const target of targets) {
      await vi.waitFor(() => expect(getComputedStyle(target).animationName).toMatch(/pulse/));
      expect(getComputedStyle(target).animationName).not.toMatch(/(spin|sweep)$/);
    }
  });
});

/** The rules inside `@media (pointer: coarse) { ... }` of one layer block, as plain CSS. */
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

const choice = (kind: 'checkbox' | 'radio' | 'switch', id: string): ReturnType<typeof html> =>
  html`<div class="und-${kind}">
    <span class="und-${kind}__control">
      <input
        class="und-${kind}__input"
        type=${kind === 'radio' ? 'radio' : 'checkbox'}
        role=${ifDefined(kind === 'switch' ? 'switch' : undefined)}
        id=${id}
        name=${kind === 'radio' ? 'r' : id}
      />
      ${kind === 'switch' ? html`<span class="und-switch__thumb" aria-hidden="true"></span>` : ''}
    </span>
    <label class="und-${kind}__label" for=${id}>Label ${id}</label>
  </div>`;

describe('target sizes', () => {
  it('stacks compact choice controls at 24 px or more (WCAG 2.5.8)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 14px/1.5 system-ui, sans-serif; display: grid">
        ${choice('checkbox', 'c1')} ${choice('checkbox', 'c2')} ${choice('radio', 'r1')}
        ${choice('radio', 'r2')} ${choice('switch', 's1')} ${choice('switch', 's2')}
      </div>`,
    );
    for (const control of wrapper.querySelectorAll('[class$="__control"]')) {
      expect(control.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    }
    const violations = (await axeViolations(wrapper)).filter((v) => v.id === 'target-size');
    expect(violations.map((v) => v.nodes.map((n) => n.target.join('>>')))).toEqual([]);
  });

  it.each([
    ['checkbox', checkboxCss],
    ['radio', radioCss],
    ['switch', switchCss],
  ] as const)('.und-%s grows its hit area to the coarse-pointer size', async (kind, css) => {
    expect(css).toContain('@media (pointer: coarse)');
    // Apply the coarse rules unconditionally: touch emulation is not per test.
    const style = document.createElement('style');
    style.textContent = coarseRules(css);
    const wrapper = await fixture<HTMLDivElement>(html`<div>${choice(kind, 'x1')}</div>`);
    wrapper.append(style);
    const input = wrapper.querySelector<HTMLElement>(`.und-${kind}__input`)!;
    const box = input.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    // 20 px from the centre is outside the 18 px box and inside the 44 px area.
    expect(document.elementFromPoint(x, y + 20)).toBe(input);
    expect(document.elementFromPoint(x + 20, y)).toBe(input);
  });
});

describe('typography', () => {
  it('lowers the .und-link underline for Indic scripts', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <div lang="en"><a class="und-link" href="#x">Read</a></div>
        <div lang="hi"><a class="und-link" href="#x">पढ़ें</a></div>
      </div>`,
    );
    const [en, hi] = [...wrapper.querySelectorAll('a')].map((link) =>
      parseFloat(getComputedStyle(link).textUnderlineOffset),
    );
    expect(hi).toBeGreaterThan(en!);
  });
});
