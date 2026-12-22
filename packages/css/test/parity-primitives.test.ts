/**
 * Phase B primitives: every CSS-only twin reads the same --und-* custom
 * properties as its component and computes the same key styles, in every
 * engine. The JS-free markup is also checked with axe.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import '@und-ui/core/link.js';
import '@und-ui/core/divider.js';
import '@und-ui/core/badge.js';
import '@und-ui/core/spinner.js';
import '@und-ui/core/progress.js';
import '@und-ui/core/skeleton.js';
import '@und-ui/core/avatar-group.js';
import '@und-ui/core/card.js';
import avatarCss from '../src/components/avatar.css?raw';
import badgeCss from '../src/components/badge.css?raw';
import cardCss from '../src/components/card.css?raw';
import dividerCss from '../src/components/divider.css?raw';
import linkCss from '../src/components/link.css?raw';
import progressCss from '../src/components/progress.css?raw';
import skeletonCss from '../src/components/skeleton.css?raw';
import spinnerCss from '../src/components/spinner.css?raw';
import visuallyHiddenCss from '../src/components/visually-hidden.css?raw';
import { SPACE_STEPS, spaceValue } from '../../core/src/components/shared/layout.js';
import avatarSource from '../../core/src/components/avatar/avatar.ts?raw';
import avatarGroupSource from '../../core/src/components/avatar/avatar-group.ts?raw';
import badgeSource from '../../core/src/components/badge/badge.ts?raw';
import cardSource from '../../core/src/components/card/card.ts?raw';
import dividerSource from '../../core/src/components/divider/divider.ts?raw';
import linkSource from '../../core/src/components/link/link.ts?raw';
import progressSource from '../../core/src/components/progress/progress.ts?raw';
import skeletonSource from '../../core/src/components/skeleton/skeleton.ts?raw';
import spinnerSource from '../../core/src/components/spinner/spinner.ts?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    [
      '@layer und.tokens, und.base, und.components, und.utilities;',
      linkCss,
      dividerCss,
      badgeCss,
      spinnerCss,
      progressCss,
      skeletonCss,
      avatarCss,
      cardCss,
      visuallyHiddenCss,
    ].join('\n'),
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

/** und-card builds its tint and padding rules in code: expand them for the comparison. */
const CARD_TINTS = [
  'blue',
  'cyan',
  'gray',
  'green',
  'orange',
  'pink',
  'purple',
  'red',
  'teal',
  'yellow',
];
const cardExpanded = [
  cardSource.replace(/--und-tone-\$\{[^}]*\}-bg/g, ''),
  ...CARD_TINTS.map((tint) => `--und-tone-${tint}-bg`),
  ...SPACE_STEPS.map((step) => spaceValue(step)),
].join('\n');

describe('custom property API', () => {
  it.each([
    ['link', linkCss, linkSource],
    ['divider', dividerCss, dividerSource],
    ['badge', badgeCss, badgeSource],
    ['spinner', spinnerCss, spinnerSource],
    ['skeleton', skeletonCss, skeletonSource],
    ['avatar', avatarCss, `${avatarSource}\n${avatarGroupSource}`],
    ['card', cardCss, cardExpanded],
  ])('.und-%s reads the same --und-* properties as the component', (_name, css, source) => {
    expect(publicProperties(css)).toEqual(publicProperties(source));
  });

  it('.und-progress reads a subset of the component properties (no circular variant)', () => {
    const component = publicProperties(progressSource);
    for (const property of publicProperties(progressCss)) expect(component).toContain(property);
  });
});

interface Case {
  name: string;
  component: TemplateResult;
  plain: TemplateResult;
  /** Selector of the compared element inside the component's shadow root. */
  inner: string;
  properties: string[];
}

const COLORS = ['color', 'background-color', 'border-top-color', 'border-top-width'];
const BOX = ['min-height', 'padding-left', 'padding-right', 'font-size', 'font-weight'];

const cases: Case[] = [
  {
    name: 'link inline',
    component: html`<und-link href="#a">Docs</und-link>`,
    plain: html`<a class="und-link" href="#a">Docs</a>`,
    inner: 'a',
    properties: ['color', 'text-decoration-line', 'text-underline-offset', 'font-weight'],
  },
  {
    name: 'link standalone',
    component: html`<und-link href="#a" variant="standalone">Docs</und-link>`,
    plain: html`<a class="und-link und-link--standalone" href="#a">Docs</a>`,
    inner: 'a',
    properties: ['color', 'text-decoration-line', 'font-weight'],
  },
  {
    name: 'link subtle',
    component: html`<und-link href="#a" variant="subtle">Docs</und-link>`,
    plain: html`<a class="und-link und-link--subtle" href="#a">Docs</a>`,
    inner: 'a',
    properties: ['color', 'text-decoration-line'],
  },
  ...(['neutral', 'primary', 'info', 'success', 'warning', 'danger'] as const).flatMap((tone) =>
    (['solid', 'soft', 'outline'] as const).map((variant): Case => ({
      name: `badge ${variant} ${tone}`,
      component: html`<und-badge tone=${tone} variant=${variant}>New</und-badge>`,
      plain: html`<span
        class="und-badge ${tone === 'neutral' ? '' : `und-badge--${tone}`} ${`und-badge--${variant}`}"
        >New</span
      >`,
      inner: '[part="base"]',
      properties: [...COLORS, ...BOX, 'border-top-left-radius'],
    })),
  ),
  {
    name: 'badge sm',
    component: html`<und-badge size="sm">New</und-badge>`,
    plain: html`<span class="und-badge und-badge--sm">New</span>`,
    inner: '[part="base"]',
    properties: BOX,
  },
  ...(['sm', 'md', 'lg'] as const).map((size): Case => ({
    name: `spinner ${size}`,
    component: html`<und-spinner size=${size}></und-spinner>`,
    plain: html`<span
      class="und-spinner ${size === 'md' ? '' : `und-spinner--${size}`}"
      role="status"
      aria-label="Loading"
    ></span>`,
    inner: '[part="base"]',
    properties: [
      'width',
      'height',
      'border-top-width',
      'border-top-color',
      'border-right-color',
      'animation-name',
      'animation-duration',
    ],
  })),
  ...(['primary', 'success', 'warning', 'danger'] as const).map((tone): Case => ({
    name: `progress ${tone}`,
    component: html`<und-progress label="P" value="40" tone=${tone}></und-progress>`,
    plain: html`<progress
      class="und-progress ${tone === 'primary' ? '' : `und-progress--${tone}`}"
      value="40"
      max="100"
      aria-label="P"
    ></progress>`,
    inner: '[part="base"]',
    properties: ['height', 'background-color', 'border-top-left-radius'],
  })),
  {
    name: 'progress lg',
    component: html`<und-progress label="P" value="40" size="lg"></und-progress>`,
    plain: html`<progress
      class="und-progress und-progress--lg"
      value="40"
      aria-label="P"
    ></progress>`,
    inner: '[part="base"]',
    properties: ['height'],
  },
  {
    name: 'skeleton text',
    component: html`<und-skeleton></und-skeleton>`,
    plain: html`<span class="und-skeleton" aria-hidden="true"></span>`,
    inner: '[part="bone"]',
    properties: ['height', 'margin-top', 'background-color', 'border-top-left-radius'],
  },
  {
    name: 'skeleton circle',
    component: html`<und-skeleton shape="circle"></und-skeleton>`,
    plain: html`<span class="und-skeleton und-skeleton--circle" aria-hidden="true"></span>`,
    inner: '[part="bone"]',
    properties: ['width', 'height', 'border-top-left-radius'],
  },
  ...(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size): Case => ({
    name: `avatar ${size}`,
    component: html`<und-avatar name="Asha Rao" size=${size}></und-avatar>`,
    plain: html`<span
      class="und-avatar ${size === 'md' ? '' : `und-avatar--${size}`}"
      role="img"
      aria-label="Asha Rao"
      >AR</span
    >`,
    inner: '[part="base"]',
    properties: [
      'width',
      'height',
      ...COLORS,
      'font-size',
      'font-weight',
      'border-top-left-radius',
    ],
  })),
  {
    name: 'avatar square',
    component: html`<und-avatar name="Asha Rao" shape="square"></und-avatar>`,
    plain: html`<span class="und-avatar und-avatar--square" role="img" aria-label="Asha Rao"
      >AR</span
    >`,
    inner: '[part="base"]',
    properties: ['border-top-left-radius'],
  },
  ...(['elevated', 'outlined', 'filled'] as const).map((variant): Case => ({
    name: `card ${variant}`,
    component: html`<und-card variant=${variant}><span slot="heading">T</span>Body</und-card>`,
    plain: html`<div class="und-card und-card--${variant}">
      <div class="und-card__heading">T</div>
      <p class="und-card__body">Body</p>
    </div>`,
    inner: '[part="base"]',
    properties: [
      ...COLORS,
      'box-shadow',
      'padding-top',
      'padding-left',
      'row-gap',
      'border-top-left-radius',
    ],
  })),
];

describe('computed styles match the components', () => {
  it.each(cases)('$name', async ({ component, plain, inner, properties }) => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif; inline-size: 320px">
        ${component}${plain}
      </div>`,
    );
    const host = wrapper.firstElementChild!;
    const a = getComputedStyle(host.shadowRoot!.querySelector(inner)!);
    const b = getComputedStyle(wrapper.lastElementChild!);
    for (const property of properties) {
      expect.soft(b.getPropertyValue(property), property).toBe(a.getPropertyValue(property));
    }
  });

  it('divider line matches (pseudo-element vs shadow line)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-divider></und-divider>
        <hr class="und-divider" />
      </div>`,
    );
    const el = wrapper.querySelector('und-divider')!;
    const line = getComputedStyle(el.shadowRoot!.querySelector('[part="line"]')!);
    const hr = wrapper.querySelector('hr')!;
    const before = getComputedStyle(hr, '::before');
    expect(before.borderTopWidth).toBe(line.borderTopWidth);
    expect(before.borderTopColor).toBe(line.borderTopColor);
    expect(getComputedStyle(hr).marginTop).toBe(getComputedStyle(el).marginTop);
    expect(hr.getBoundingClientRect().height).toBe(el.getBoundingClientRect().height);
  });
});

describe('CSS-only markup', () => {
  it('has no axe violations', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <p>Read <a class="und-link" href="#docs">the docs</a> first.</p>
        <hr class="und-divider" />
        <div class="und-divider" role="separator" aria-label="or">
          <span class="und-divider__label">or</span>
        </div>
        <span class="und-badge und-badge--success"
          ><span class="und-badge__dot" aria-hidden="true"></span>Online</span
        >
        <span class="und-badge und-badge--solid und-badge--danger">3 new</span>
        <span class="und-spinner" role="status" aria-label="Loading"></span>
        <progress class="und-progress" value="40" max="100" aria-label="Upload">40%</progress>
        <progress class="und-progress" aria-label="Loading"></progress>
        <div aria-busy="true">
          <span class="und-visually-hidden">Loading...</span>
          <span class="und-skeleton" aria-hidden="true"></span>
          <span class="und-skeleton und-skeleton--short" aria-hidden="true"></span>
        </div>
        <div class="und-avatar-group" role="group" aria-label="Members">
          <span class="und-avatar" role="img" aria-label="Asha Rao">AR</span>
          <span class="und-avatar" role="img" aria-label="Ravi Kumar, online"
            >RK<span class="und-avatar__status und-avatar__status--online"></span
          ></span>
          <span class="und-avatar-group__overflow" role="img" aria-label="2 more">+2</span>
        </div>
        <article class="und-card">
          <h3 class="und-card__heading"><a class="und-card__link" href="#e">Meetup</a></h3>
          <p class="und-card__body">Saturday, 6 pm.</p>
          <div class="und-card__footer"><button type="button">RSVP</button></div>
        </article>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('keeps card footer actions above the stretched link', async () => {
    const card = await fixture<HTMLElement>(
      html`<article class="und-card" style="inline-size: 300px">
        <h3 class="und-card__heading"><a class="und-card__link" href="#e">Meetup</a></h3>
        <p class="und-card__body">Saturday, 6 pm.</p>
        <div class="und-card__footer"><button type="button" id="rsvp">RSVP</button></div>
      </article>`,
    );
    const body = card.querySelector('.und-card__body')!.getBoundingClientRect();
    expect(document.elementFromPoint(body.left + 2, body.top + 2)).toBe(
      card.querySelector('.und-card__link'),
    );
    const button = card.querySelector('#rsvp')!.getBoundingClientRect();
    expect(document.elementFromPoint(button.left + 2, button.top + 2)?.id).toBe('rsvp');
  });
});
