import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/overlay.js';
import type { UndOverlay } from '../src/overlay.js';

afterEach(cleanupFixtures);

const scrimOf = (el: UndOverlay): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>('[part="scrim"]')!;

const body = html`<div style="inline-size:320px;block-size:180px;background:#888"></div>
  <div slot="content"><button type="button">Quick view</button></div>`;

const mount = (
  options: {
    position?: string;
    align?: string;
    showOn?: string;
    open?: string;
    scrim?: string;
  } = {},
) =>
  fixture<UndOverlay>(
    html`<und-overlay
      position=${options.position ?? 'fill'}
      align=${options.align ?? 'end'}
      show-on=${options.showOn ?? 'always'}
      scrim=${options.scrim ?? 'dark'}
      open=${ifDefined(options.open)}
      >${body}</und-overlay
    >`,
  );

describe('und-overlay', () => {
  it('lays an always-visible scrim over the media, content in the dark scheme', async () => {
    const el = await mount();
    const scrim = scrimOf(el);
    const media = el.querySelector('div:not([slot])')!.getBoundingClientRect();
    const box = scrim.getBoundingClientRect();
    expect(box.width).toBeCloseTo(media.width, 0);
    expect(box.height).toBeCloseTo(media.height, 0);
    expect(getComputedStyle(scrim).visibility).toBe('visible');
    expect(el.querySelector('[slot="content"]')!.getAttribute('data-und-mode')).toBe('dark');
    await expectNoAxeViolations(el);
  });

  it('places a bottom strip that hugs its content', async () => {
    const el = await mount({ position: 'bottom', align: 'start' });
    const scrim = scrimOf(el).getBoundingClientRect();
    const host = el.getBoundingClientRect();
    expect(scrim.bottom).toBeCloseTo(host.bottom, 0);
    expect(scrim.height).toBeLessThan(host.height);
  });

  it('reveals hover content when focus moves inside it', async () => {
    const el = await mount({ showOn: 'hover' });
    const scrim = scrimOf(el);
    expect(getComputedStyle(scrim).opacity).toBe('0');
    el.querySelector('button')!.focus();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await Promise.all(scrim.getAnimations().map((animation) => animation.finished));
    expect(getComputedStyle(scrim).opacity).toBe('1');
    expect(getComputedStyle(scrim).clipPath).toBe('none');
  });

  it('open="false" hides the content and makes it inert; light scrim flips the scheme', async () => {
    const el = await mount({ open: 'false', scrim: 'light' });
    const scrim = scrimOf(el);
    expect(scrim.inert).toBe(true);
    expect(el.querySelector('[slot="content"]')!.getAttribute('data-und-mode')).toBe('light');
    el.open = true;
    await el.updateComplete;
    expect(scrim.inert).toBe(false);
  });

  it('keeps an author data-und-mode on the content', async () => {
    const el = await fixture<UndOverlay>(
      html`<und-overlay
        ><div></div>
        <div slot="content" data-und-mode="light">x</div></und-overlay
      >`,
    );
    expect(el.querySelector('[slot="content"]')!.getAttribute('data-und-mode')).toBe('light');
  });
});
