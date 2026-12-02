/**
 * The list and metadata-list twins must draw rows like the elements: same
 * padding, type, fills, markers and states.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
// The element sources, so the comparison does not depend on a fresh core build.
import '../../core/src/list.js';
import '../../core/src/metadata-list.js';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import list from '../src/components/list.css?raw';
import metadataList from '../src/components/metadata-list.css?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${list}\n${metadataList}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const ROW = [
  'padding-top',
  'padding-bottom',
  'padding-left',
  'padding-right',
  'font-size',
  'line-height',
  'color',
  'background-color',
  'border-top-left-radius',
  'opacity',
];

async function settle(root: Element): Promise<void> {
  const els = [root, ...root.querySelectorAll('*')] as (Element & {
    updateComplete?: Promise<unknown>;
  })[];
  for (let i = 0; i < 2; i += 1) await Promise.all(els.map((e) => e.updateComplete));
}

/** Compares computed styles of nodes in the element (shadow) and the twin. */
async function compare(
  component: TemplateResult,
  twin: TemplateResult,
  pairs: [(root: HTMLElement) => Element, (root: HTMLElement) => Element, string[]][],
): Promise<void> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div style="font:16px/1.5 system-ui,sans-serif;inline-size:400px">
      <div id="a">${component}</div>
      <div id="b">${twin}</div>
    </div>`,
  );
  const a = wrapper.querySelector<HTMLElement>('#a')!;
  const b = wrapper.querySelector<HTMLElement>('#b')!;
  await settle(a);
  for (const [pickA, pickB, properties] of pairs) {
    const sa = getComputedStyle(pickA(a));
    const sb = getComputedStyle(pickB(b));
    for (const property of properties) {
      expect.soft(sb.getPropertyValue(property), property).toBe(sa.getPropertyValue(property));
    }
  }
}

const row = (n: number) => (root: HTMLElement) =>
  root.querySelectorAll('und-list-item')[n]!.shadowRoot!.querySelector('.item')!;
const li = (n: number) => (root: HTMLElement) => root.querySelectorAll('li')[n]!;

describe('@und-ui/css list twin matches und-list', () => {
  it('rows, densities, dividers and states', async () => {
    for (const [attrs, mods] of [
      ['', ''],
      ['density="compact"', 'und-list--compact'],
      ['density="spacious"', 'und-list--spacious'],
      ['edge="flush"', 'und-list--flush'],
    ] as const) {
      await compare(
        html`<und-list
          type="plain"
          dividers
          density=${attrs.includes('compact') ? 'compact' : attrs.includes('spacious') ? 'spacious' : 'balanced'}
          edge=${attrs.includes('flush') ? 'flush' : 'padded'}
          ><und-list-item selected>A</und-list-item><und-list-item disabled>B</und-list-item
          ><und-list-item>C</und-list-item></und-list
        >`,
        html`<ul class="und-list und-list--plain und-list--divided ${mods}">
          <li class="und-list__item und-list__item--selected">A</li>
          <li class="und-list__item und-list__item--disabled">B</li>
          <li class="und-list__item">C</li>
        </ul>`,
        [
          [row(0), li(0), ROW],
          [row(1), li(1), ROW],
          [row(2), li(2), ROW],
          [(r) => r.querySelectorAll('und-list-item')[0]!, li(0), ['border-bottom-width']],
        ],
      );
      cleanupFixtures();
    }
  });

  it('description text', () =>
    compare(
      html`<und-list type="plain"
        ><und-list-item>A<span slot="description">More</span></und-list-item></und-list
      >`,
      html`<ul class="und-list und-list--plain">
        <li class="und-list__item">
          <span class="und-list__content">A<span class="und-list__description">More</span></span>
        </li>
      </ul>`,
      [
        [
          (r) => r.querySelector('und-list-item')!.shadowRoot!.querySelector('.description')!,
          (r) => r.querySelector('.und-list__description')!,
          ['font-size', 'line-height', 'color'],
        ],
      ],
    ));

  it('numbers follow start, and markers line up with the label', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size:300px">
        <und-list type="ordered" start="3"
          ><und-list-item>A</und-list-item><und-list-item>B</und-list-item></und-list
        >
        <ol class="und-list und-list--ordered" start="3">
          <li class="und-list__item">A</li>
          <li class="und-list__item">B</li>
        </ol>
        <ol class="und-list und-list--ordered und-list--lower-roman">
          <li class="und-list__item">A</li>
          <li class="und-list__item">B</li>
        </ol>
      </div>`,
    );
    await settle(wrapper);
    const lis = wrapper.querySelectorAll('li');
    const content = (el: Element): string =>
      getComputedStyle(el, '::before').getPropertyValue('content');
    expect(content(lis[0]!)).toContain('counter(list-item)');
    // The rendered numbers: the twin's first row starts at 3 like the element.
    const items = wrapper.querySelectorAll('und-list-item');
    const markerA = items[0]!.shadowRoot!.querySelector('.marker')!.getBoundingClientRect();
    const twinA = lis[0]!.getBoundingClientRect();
    const rowA = items[0]!.getBoundingClientRect();
    expect(markerA.left - rowA.left).toBe(parseFloat(getComputedStyle(lis[0]!).paddingLeft));
    expect(twinA.height).toBeCloseTo(rowA.height, 0);
    await vi.waitFor(() =>
      expect(items[0]!.shadowRoot!.querySelector('.marker')!.textContent).toBe('3.'),
    );
  });

  it('keeps the CSS-only rows accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main style="background:#fff">
        <ul class="und-list und-list--plain und-list--divided">
          <li class="und-list__item und-list__item--selected">
            <a class="und-list__action" href="#a" aria-current="true"
              ><span class="und-list__content"
                >Profile<span class="und-list__description">Name and photo</span></span
              ></a
            >
          </li>
          <li class="und-list__item">
            <button class="und-list__action" type="button">
              <span class="und-list__content">Privacy</span>
            </button>
          </li>
        </ul>
        <ol class="und-list und-list--ordered">
          <li class="und-list__item">One</li>
        </ol>
      </main>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
