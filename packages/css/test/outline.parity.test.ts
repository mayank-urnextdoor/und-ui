/**
 * The CSS-only .und-outline must look like <und-outline>: same custom
 * property API and the same computed styles for list, link and current entry.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import type { UndOutline } from '@und-ui/core';
import outlineCss from '../src/components/outline.css?raw';
import componentStyles from '../../core/src/components/outline/outline.styles.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(`@layer und.tokens, und.base, und.components, und.utilities;\n${outlineCss}`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const compare = (a: Element, b: Element, properties: readonly string[]): void => {
  const sa = getComputedStyle(a);
  const sb = getComputedStyle(b);
  for (const property of properties) {
    expect.soft(sb.getPropertyValue(property), property).toBe(sa.getPropertyValue(property));
  }
};

const staticMarkup = html`<nav class="und-outline" aria-label="On this page CSS">
  <ol class="und-outline__list">
    <li>
      <a class="und-outline__link" href="#intro" aria-current="location">Intro</a>
      <ol class="und-outline__list">
        <li><a class="und-outline__link" href="#why">Why</a></li>
      </ol>
    </li>
  </ol>
</nav>`;

describe('@und-ui/css .und-outline', () => {
  it('reads exactly the same --und-* custom properties as the component', () => {
    expect(publicProperties(outlineCss)).toEqual(publicProperties(componentStyles));
  });

  it('matches the component list, link and current entry', async () => {
    await import('@und-ui/core/outline.js');
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-outline
          label="On this page"
          current="intro"
          .items=${[
            { id: 'intro', label: 'Intro' },
            { id: 'why', label: 'Why', level: 3 },
          ]}
        ></und-outline>
        ${staticMarkup}
      </div>`,
    );
    const component = wrapper.querySelector<UndOutline>('und-outline')!;
    await component.updateComplete;
    const links = [...component.shadowRoot!.querySelectorAll('.link')];
    const cssLinks = [...wrapper.querySelectorAll('.und-outline__link')];
    compare(
      component.shadowRoot!.querySelector('.list')!,
      wrapper.querySelector('.und-outline__list')!,
      ['margin-top', 'padding-left', 'list-style-type', 'font-size', 'line-height'],
    );
    compare(
      component.shadowRoot!.querySelector('.list .list')!,
      wrapper.querySelector('.und-outline__list .und-outline__list')!,
      ['padding-left'],
    );
    const props = [
      'display',
      'min-height',
      'padding-left',
      'border-left-width',
      'border-left-color',
      'color',
      'font-weight',
      'text-decoration-line',
    ];
    compare(links[0]!, cssLinks[0]!, props);
    compare(links[1]!, cssLinks[1]!, props);
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff">${staticMarkup}</div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
