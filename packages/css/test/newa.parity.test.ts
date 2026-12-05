/**
 * The CSS-only twins of the wave 3 components ported from Astryx must look
 * like the elements: the same custom property API and the same computed
 * styles.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import '@und-ui/core/all.js';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import indicator from '../src/components/indicator.css?raw';
import indicatorSrc from '../../core/src/components/indicator/indicator.ts?raw';

const ALL_CSS = [indicator];
const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${ALL_CSS.join('\n')}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const noComments = (css: string): string => css.replace(/\/\*[\s\S]*?\*\//g, '');
const publicProperties = (css: string): string[] =>
  [...new Set(noComments(css).match(/--und-[a-z0-9-]+/g) ?? [])].sort();

describe('@und-ui/css wave 3 twins read the element custom property API', () => {
  const equal: [string, string, string[]][] = [['indicator', indicator, [indicatorSrc]]];
  it.each(equal)('%s: exactly the same --und-* properties', (_name, twin, sources) => {
    expect(publicProperties(twin)).toEqual(publicProperties(sources.join('\n')));
  });
});

/** Compares computed styles of the element's inner node and its twin. */
async function compare(
  component: TemplateResult,
  twin: TemplateResult,
  inner: string,
  properties: string[],
): Promise<void> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div
      style="font:16px/1.5 system-ui,sans-serif;--und-duration-fast:0s;--und-duration-fast-min:0s"
    >
      <div id="a">${component}</div>
      <div id="b">${twin}</div>
    </div>`,
  );
  const host = wrapper.querySelector('#a')!.firstElementChild as HTMLElement & {
    updateComplete?: Promise<unknown>;
  };
  await host.updateComplete;
  const a = getComputedStyle(inner ? host.shadowRoot!.querySelector(inner)! : host);
  const b = getComputedStyle(wrapper.querySelector('#b')!.firstElementChild!);
  for (const property of properties) {
    expect.soft(b.getPropertyValue(property), property).toBe(a.getPropertyValue(property));
  }
}

const BOX = [
  'width',
  'height',
  'border-top-color',
  'border-top-width',
  'border-top-left-radius',
  'background-color',
  'color',
  'opacity',
];

describe('@und-ui/css wave 3 twins match the elements', () => {
  it('indicator: unchecked checkbox', () =>
    compare(
      html`<und-indicator></und-indicator>`,
      html`<span class="und-indicator" aria-hidden="true"></span>`,
      '.base',
      BOX,
    ));

  it('indicator: checked small radio', () =>
    compare(
      html`<und-indicator type="radio" size="sm" state="checked"></und-indicator>`,
      html`<span
        class="und-indicator und-indicator--radio und-indicator--sm und-indicator--checked"
        aria-hidden="true"
        ><span class="und-indicator__dot"></span
      ></span>`,
      '.base',
      BOX,
    ));

  it('indicator: disabled indeterminate', () =>
    compare(
      html`<und-indicator state="indeterminate" disabled></und-indicator>`,
      html`<span
        class="und-indicator und-indicator--indeterminate und-indicator--disabled"
        aria-hidden="true"
        ><span class="und-indicator__dash"></span
      ></span>`,
      '.base',
      BOX,
    ));

  it('the twins have no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <label
          ><input type="checkbox" checked /><span
            class="und-indicator und-indicator--checked"
            aria-hidden="true"
          ></span
          >Subscribe</label
        >
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
