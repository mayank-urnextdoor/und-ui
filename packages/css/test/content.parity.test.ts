/**
 * The CSS-only twins of the content and typography components must look like
 * the elements: the same custom property API and the same computed styles.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import '@und-ui/core/all.js';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import banner from '../src/components/banner.css?raw';
import blockquote from '../src/components/blockquote.css?raw';
import code from '../src/components/code.css?raw';
import codeBlock from '../src/components/code-block.css?raw';
import emptyState from '../src/components/empty-state.css?raw';
import heading from '../src/components/heading.css?raw';
import icon from '../src/components/icon.css?raw';
import kbd from '../src/components/kbd.css?raw';
import list from '../src/components/list.css?raw';
import metadataList from '../src/components/metadata-list.css?raw';
import statusDot from '../src/components/status-dot.css?raw';
import text from '../src/components/text.css?raw';
import thumbnail from '../src/components/thumbnail.css?raw';
import bannerSrc from '../../core/src/components/banner/banner.ts?raw';
import blockquoteSrc from '../../core/src/components/blockquote/blockquote.ts?raw';
import codeSrc from '../../core/src/components/code/code.ts?raw';
import codeBlockSrc from '../../core/src/components/code-block/code-block.styles.ts?raw';
import emptyStateSrc from '../../core/src/components/empty-state/empty-state.ts?raw';
import headingSrc from '../../core/src/components/heading/heading.styles.ts?raw';
import iconSrc from '../../core/src/components/icon/icon.ts?raw';
import kbdSrc from '../../core/src/components/kbd/kbd.ts?raw';
import listItemSrc from '../../core/src/components/list/list-item.ts?raw';
import listSrc from '../../core/src/components/list/list.ts?raw';
import metadataListSrc from '../../core/src/components/metadata-list/metadata-list.ts?raw';
import statusDotSrc from '../../core/src/components/status-dot/status-dot.ts?raw';
import textSrc from '../../core/src/components/text/text.styles.ts?raw';
import thumbnailSrc from '../../core/src/components/thumbnail/thumbnail.ts?raw';

const ALL_CSS = [
  banner,
  blockquote,
  code,
  codeBlock,
  emptyState,
  heading,
  icon,
  kbd,
  list,
  metadataList,
  statusDot,
  text,
  thumbnail,
];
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

describe('@und-ui/css content twins read the element custom property API', () => {
  const equal: [string, string, string[]][] = [
    ['heading', heading, [headingSrc]],
    ['text', text, [textSrc]],
    ['kbd', kbd, [kbdSrc]],
    ['code', code, [codeSrc]],
    ['blockquote', blockquote, [blockquoteSrc]],
    ['list', list, [listSrc, listItemSrc]],
    ['metadata-list', metadataList, [metadataListSrc]],
    ['empty-state', emptyState, [emptyStateSrc]],
    ['status-dot', statusDot, [statusDotSrc]],
    ['banner', banner, [bannerSrc]],
    ['icon', icon, [iconSrc]],
    ['thumbnail', thumbnail, [thumbnailSrc]],
  ];
  it.each(equal)('%s: exactly the same --und-* properties', (_name, twin, sources) => {
    expect(publicProperties(twin)).toEqual(publicProperties(sources.join('\n')));
  });

  it('code-block: every property the twin reads exists in the element (the toolbar is element-only)', () => {
    const element = new Set(publicProperties(codeBlockSrc));
    expect(publicProperties(codeBlock).filter((p) => !element.has(p))).toEqual([]);
  });
});

/** Compares computed styles of the element's inner node and its twin. */
async function compare(
  component: TemplateResult,
  twin: TemplateResult,
  inner: string,
  properties: string[],
  options: { style?: string } = {},
): Promise<void> {
  const wrapper = await fixture<HTMLDivElement>(
    html`<div style="font:16px/1.5 system-ui,sans-serif;${options.style ?? ''}">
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

const TEXT_PROPS = ['color', 'font-size', 'font-weight', 'line-height'];

describe('@und-ui/css content twins match the elements', () => {
  it('heading', () =>
    compare(
      html`<und-heading level="2" size="lg">Community</und-heading>`,
      html`<h2 class="und-heading und-heading--lg">Community</h2>`,
      '.heading',
      [...TEXT_PROPS, 'margin-top'],
    ));

  it('heading with Hindi gets the same taller line', () =>
    compare(
      html`<und-heading lang="hi" size="md">सामुदायिक समाचार</und-heading>`,
      html`<h3 lang="hi" class="und-heading">सामुदायिक समाचार</h3>`,
      '.heading',
      TEXT_PROPS,
    ));

  it('text', () =>
    compare(
      html`<und-text size="sm" tone="muted" weight="medium">Hello</und-text>`,
      html`<span class="und-text und-text--sm und-text--muted und-text--medium">Hello</span>`,
      '.text',
      TEXT_PROPS,
    ));

  it('kbd', () =>
    compare(html`<und-kbd>Ctrl</und-kbd>`, html`<kbd class="und-kbd">Ctrl</kbd>`, '.kbd', [
      'padding-left',
      'border-top-width',
      'border-bottom-width',
      'border-top-left-radius',
      'background-color',
      'font-size',
    ]));

  it('code', () =>
    compare(html`<und-code>npm</und-code>`, html`<code class="und-code">npm</code>`, '.code', [
      'padding-left',
      'border-top-left-radius',
      'background-color',
      'font-size',
      'font-family',
    ]));

  it('banner', () =>
    compare(
      html`<und-banner tone="warning">Message</und-banner>`,
      html`<div class="und-banner und-banner--warning">Message</div>`,
      '.banner',
      [
        'background-color',
        'padding-top',
        'padding-left',
        'border-bottom-color',
        'border-bottom-width',
        'display',
        'column-gap',
      ],
    ));

  it('status dot', () =>
    compare(
      html`<und-status-dot tone="danger">Failed</und-status-dot>`,
      html`<span class="und-status-dot und-status-dot--danger"
        ><svg class="und-status-dot__dot" viewBox="0 0 16 16" aria-hidden="true"></svg>Failed</span
      >`,
      '.base',
      ['column-gap', 'color'],
    ));

  it('empty state', () =>
    compare(
      html`<und-empty-state heading="Nothing"></und-empty-state>`,
      html`<div class="und-empty-state"></div>`,
      '.base',
      ['padding-top', 'row-gap', 'text-align', 'color', 'align-items'],
    ));

  it('blockquote', () =>
    compare(
      html`<und-blockquote>Quote</und-blockquote>`,
      html`<figure class="und-blockquote"></figure>`,
      '.figure',
      ['padding-left', 'border-left-width', 'border-left-color'],
    ));

  it('thumbnail', () =>
    compare(
      html`<und-thumbnail alt="x" ratio="16/9"></und-thumbnail>`,
      html`<div class="und-thumbnail und-thumbnail--16x9"></div>`,
      '.base',
      ['aspect-ratio', 'border-top-left-radius', 'background-color', 'overflow-x'],
      { style: 'inline-size:240px' },
    ));
});

describe('@und-ui/css content twins before upgrade and without script', () => {
  it('ships :not(:defined) styles for <und-heading> and <und-banner>', () => {
    expect(heading).toContain('und-heading:not(:defined)');
    expect(banner).toContain('und-banner:not(:defined)');
  });

  it('keeps the CSS-only markup accessible', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<main style="background:#fff">
        <h1 class="und-heading und-heading--xl">Community</h1>
        <p class="und-text und-text--muted">
          Press <kbd class="und-kbd">Ctrl</kbd> + <kbd class="und-kbd">K</kbd>, run
          <code class="und-code">npm i</code>.
        </p>
        <figure class="und-blockquote">
          <blockquote class="und-blockquote__quote"><p>Small steps.</p></blockquote>
          <figcaption class="und-blockquote__caption">Asha Rao</figcaption>
        </figure>
        <div class="und-code-block">
          <pre
            class="und-code-block__pre"
            tabindex="0"
            role="group"
            aria-label="Code"
          ><code class="und-code-block__code">npm i @und-ui/css</code></pre>
        </div>
        <ul class="und-list">
          <li class="und-list__item"><span class="und-list__content">One</span></li>
        </ul>
        <ol class="und-list und-list--ordered">
          <li class="und-list__item"><span class="und-list__content">One</span></li>
        </ol>
        <dl class="und-metadata-list und-metadata-list--inline und-metadata-list--divided">
          <div class="und-metadata-list__row">
            <dt class="und-metadata-list__label">Owner</dt>
            <dd class="und-metadata-list__value">Asha Rao</dd>
          </div>
          <div class="und-metadata-list__row">
            <dt class="und-metadata-list__label">City</dt>
            <dd class="und-metadata-list__value">Pune</dd>
          </div>
        </dl>
        <div class="und-empty-state">
          <h2 class="und-empty-state__heading">Nothing yet</h2>
          <div class="und-empty-state__description">Add one.</div>
        </div>
        <span class="und-status-dot und-status-dot--success"
          ><svg class="und-status-dot__dot" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6" fill="currentColor" /></svg
          >Online</span
        >
        <div class="und-banner und-banner--info" role="region" aria-label="Notice">
          <div class="und-banner__message">Maintenance on Sunday.</div>
        </div>
        <svg class="und-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <div class="und-thumbnail und-thumbnail--4x3">
          <img
            class="und-thumbnail__image"
            alt="Rangoli"
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
          />
        </div>
      </main>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
