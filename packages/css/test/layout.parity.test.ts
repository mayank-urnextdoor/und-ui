/**
 * Layout primitives: every CSS-only twin reads the same --und-* hooks as its
 * element and computes the same layout, in every engine. The JS-free markup
 * is also checked with axe.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/stack.js';
import '@und-ui/core/grid.js';
import '@und-ui/core/center.js';
import '@und-ui/core/aspect-ratio.js';
import '@und-ui/core/section.js';
import '@und-ui/core/form-layout.js';
import '@und-ui/core/form-field.js';
import appShellCss from '../src/components/app-shell.css?raw';
import aspectRatioCss from '../src/components/aspect-ratio.css?raw';
import centerCss from '../src/components/center.css?raw';
import formLayoutCss from '../src/components/form-layout.css?raw';
import gridCss from '../src/components/grid.css?raw';
import scrollAreaCss from '../src/components/scroll-area.css?raw';
import sectionCss from '../src/components/section.css?raw';
import stackCss from '../src/components/stack.css?raw';
import appShellSource from '../../core/src/components/app-shell/app-shell.ts?raw';
import aspectRatioSource from '../../core/src/components/aspect-ratio/aspect-ratio.ts?raw';
import centerSource from '../../core/src/components/center/center.ts?raw';
import gridSource from '../../core/src/components/grid/grid.ts?raw';
import scrollAreaSource from '../../core/src/components/scroll-area/scroll-area.ts?raw';
import sectionSource from '../../core/src/components/section/section.ts?raw';
import stackSource from '../../core/src/components/stack/stack.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    [
      '@layer und.tokens, und.base, und.components, und.utilities;',
      stackCss,
      gridCss,
      centerCss,
      aspectRatioCss,
      sectionCss,
      scrollAreaCss,
      appShellCss,
      formLayoutCss,
    ].join('\n'),
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

/** The component-specific hooks (`--und-stack-gap`), not shared tokens such as `--und-space-4`. */
const hooks = (css: string, prefix: string): string[] =>
  [...new Set(css.match(new RegExp(`--und-${prefix}(?:-[a-z0-9-]+)?`, 'g')) ?? [])].sort();

describe('custom property API', () => {
  it.each([
    ['stack', 'stack', stackCss, stackSource],
    ['grid', 'grid', gridCss, gridSource],
    ['center', 'center', centerCss, centerSource],
    ['aspect-ratio', 'aspect-ratio', aspectRatioCss, aspectRatioSource],
    ['section', 'section', sectionCss, sectionSource],
    ['scroll-area', 'scroll-area', scrollAreaCss, scrollAreaSource],
    ['app-shell', 'app-shell', appShellCss, appShellSource],
  ])('.und-%s reads the same --und-* hooks as the component', (_name, prefix, css, source) => {
    expect(hooks(css, prefix)).toEqual(hooks(source, prefix));
  });
});

const layoutProps = [
  'display',
  'flex-direction',
  'flex-wrap',
  'align-items',
  'justify-content',
  'row-gap',
  'column-gap',
  'grid-template-columns',
  'grid-column-start',
  'grid-row-start',
  'max-width',
  'margin-left',
  'margin-right',
  'padding-left',
  'padding-right',
  'padding-top',
  'text-align',
  'aspect-ratio',
];

interface Case {
  name: string;
  component: TemplateResult;
  plain: TemplateResult;
  /** Selector of the compared element inside the component (default: the host). */
  inner?: string;
}

const frame = (inner: TemplateResult, width = 800) =>
  html`<div style="inline-size:${width}px">${inner}</div>`;

const cases: Case[] = [
  {
    name: 'stack column',
    component: html`<und-stack><span>a</span><span>b</span></und-stack>`,
    plain: html`<div class="und-stack"><span>a</span><span>b</span></div>`,
  },
  {
    name: 'stack row',
    component: html`<und-stack
      direction="row"
      gap="2"
      align-items="center"
      justify-content="between"
      wrap
      ><span>a</span><span>b</span></und-stack
    >`,
    plain: html`<div
      class="und-stack und-stack--row und-stack--gap-2 und-stack--align-center und-stack--justify-between und-stack--wrap"
    >
      <span>a</span><span>b</span>
    </div>`,
  },
  {
    name: 'grid responsive',
    component: html`<und-grid min="sm"
      ><div>1</div>
      <div>2</div>
      <div>3</div></und-grid
    >`,
    plain: html`<div class="und-grid und-grid--min-sm">
      <div>1</div>
      <div>2</div>
      <div>3</div>
    </div>`,
  },
  {
    name: 'grid columns',
    component: html`<und-grid columns="3" gap="6"><div>1</div></und-grid>`,
    plain: html`<div class="und-grid und-grid--cols-3 und-grid--gap-6"><div>1</div></div>`,
  },
  {
    name: 'grid item span',
    component: html`<und-grid columns="3"><und-grid-item span="2">1</und-grid-item></und-grid>`,
    plain: html`<div class="und-grid und-grid--cols-3">
      <div class="und-grid__item und-grid__item--span-2">1</div>
    </div>`,
    inner: 'und-grid-item, .und-grid__item',
  },
  {
    name: 'center prose',
    component: html`<und-center max="prose" text>x</und-center>`,
    plain: html`<div class="und-center und-center--prose und-center--text">x</div>`,
  },
  {
    name: 'aspect ratio',
    component: html`<und-aspect-ratio ratio="16/9"><div>x</div></und-aspect-ratio>`,
    plain: html`<div class="und-aspect-ratio und-aspect-ratio--16x9"><div>x</div></div>`,
  },
];

describe('CSS twin parity', () => {
  it.each(cases)(
    '$name computes the same layout as the element',
    async ({ component, plain, inner }) => {
      const a = await fixture<HTMLElement>(frame(component));
      const b = await fixture<HTMLElement>(frame(plain));
      const pick = (root: HTMLElement): HTMLElement =>
        inner ? root.querySelector<HTMLElement>(inner)! : (root.firstElementChild as HTMLElement);
      const styleA = getComputedStyle(pick(a));
      const styleB = getComputedStyle(pick(b));
      for (const property of layoutProps) {
        expect(styleB.getPropertyValue(property), property).toBe(styleA.getPropertyValue(property));
      }
      const rectA = pick(a).getBoundingClientRect();
      const rectB = pick(b).getBoundingClientRect();
      expect(Math.round(rectB.width)).toBe(Math.round(rectA.width));
      expect(Math.round(rectB.height)).toBe(Math.round(rectA.height));
    },
  );

  it('section twin matches the element padding and tone', async () => {
    const a = await fixture<HTMLElement>(
      html`<und-section padding="6" tone="subtle" label="News">x</und-section>`,
    );
    const b = await fixture<HTMLElement>(
      html`<section
        class="und-section und-section--padding-6 und-section--subtle"
        aria-label="News"
      >
        x
      </section>`,
    );
    const inner = getComputedStyle(a.shadowRoot!.querySelector('section')!);
    const plain = getComputedStyle(b);
    for (const property of ['padding-top', 'padding-left', 'background-color', 'row-gap']) {
      expect(plain.getPropertyValue(property), property).toBe(inner.getPropertyValue(property));
    }
    await expectNoAxeViolations(b);
  });

  it('form layout twin puts labels and fields in two columns, then stacks', async () => {
    const row = (width: number) =>
      fixture<HTMLElement>(
        html`<div style="inline-size:${width}px">
          <div class="und-form-layout">
            <div class="und-form-layout__row">
              <label for="n1">Name</label>
              <input id="n1" />
            </div>
          </div>
        </div>`,
      );
    const wide = await row(900);
    const wl = wide.querySelector('label')!.getBoundingClientRect();
    const wi = wide.querySelector('input')!.getBoundingClientRect();
    expect(wi.left).toBeGreaterThanOrEqual(wl.right - 1);
    const narrow = await row(320);
    const nl = narrow.querySelector('label')!.getBoundingClientRect();
    const ni = narrow.querySelector('input')!.getBoundingClientRect();
    expect(ni.top).toBeGreaterThanOrEqual(nl.bottom - 1);
    await expectNoAxeViolations(narrow);
  });

  it('app shell twin shows the panel as a column when wide and hides it when narrow', async () => {
    const markup = (width: number) =>
      fixture<HTMLElement>(
        html`<div class="und-app-shell-host" style="inline-size:${width}px">
          <div class="und-app-shell und-app-shell--panel" style="--und-app-shell-min-size: 300px">
            <header class="und-app-shell__header">Home</header>
            <nav class="und-app-shell__panel" id="p" aria-label="Site">Links</nav>
            <main class="und-app-shell__main" id="main" tabindex="-1"><h1>Hello</h1></main>
            <footer class="und-app-shell__footer">Footer</footer>
          </div>
        </div>`,
      );
    const wide = await markup(1000);
    const panel = wide.querySelector('nav')!.getBoundingClientRect();
    const main = wide.querySelector('main')!.getBoundingClientRect();
    expect(panel.right).toBeLessThanOrEqual(main.left + 1);
    expect(panel.width).toBe(256);
    await expectNoAxeViolations(wide);
    const narrow = await markup(320);
    expect(getComputedStyle(narrow.querySelector('nav')!).display).toBe('none');
    expect(narrow.scrollWidth).toBeLessThanOrEqual(narrow.clientWidth);
  });

  it('scroll area twin scrolls and shows a focus ring', async () => {
    const el = await fixture<HTMLElement>(
      html`<div
        class="und-scroll-area"
        role="region"
        aria-label="Rows"
        tabindex="0"
        style="max-block-size:80px"
      >
        <div style="block-size:400px">Tall</div>
      </div>`,
    );
    expect(el.scrollHeight).toBeGreaterThan(el.clientHeight);
    expect(getComputedStyle(el).overflowY).toBe('auto');
    el.focus();
    expect(getComputedStyle(el).outlineStyle).toBe('solid');
    await expectNoAxeViolations(el);
  });
});
