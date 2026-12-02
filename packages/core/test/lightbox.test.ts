import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import '../src/lightbox.js';
import type { UndLightbox } from '../src/lightbox.js';

beforeEach(instantMotion);

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

// A 1x1 transparent PNG, so no network is needed.
const PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

const root = (el: UndLightbox): ShadowRoot => el.shadowRoot!;
const image = (el: UndLightbox): HTMLImageElement | null =>
  root(el).querySelector<HTMLImageElement>('[part="image"]');
const caption = (el: UndLightbox): string =>
  root(el).querySelector('[part="caption"]')!.textContent!.trim();
const settled = (el: UndLightbox, event: 'und-after-open' | 'und-after-close') =>
  new Promise<void>((resolve) => el.addEventListener(event, () => resolve(), { once: true }));

async function openBox(el: UndLightbox): Promise<void> {
  const done = settled(el, 'und-after-open');
  el.open = true;
  await done;
}

const make = () =>
  fixture<HTMLDivElement>(
    html`<div>
      <button type="button" id="opener">Photos</button>
      <und-lightbox label="Trip photos">
        <img src=${PIXEL} alt="A lake at dawn" data-caption="Lake, early morning" />
        <img src=${PIXEL} alt="A mountain path" data-caption="The path up" />
        <img src=${PIXEL} alt="A village market" />
      </und-lightbox>
    </div>`,
  );

describe('und-lightbox', () => {
  it('is a modal dialog showing the first image, its caption and its position', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndLightbox>('und-lightbox')!;
    wrapper.querySelector<HTMLElement>('#opener')!.focus();
    await openBox(el);
    expect(root(el).querySelector('dialog')!.matches(':modal')).toBe(true);
    expect(image(el)!.alt).toBe('A lake at dawn');
    expect(caption(el)).toBe('Lake, early morning');
    expect(root(el).querySelector('[part="counter"]')!.textContent).toBe('1 of 3');
    // The host has no rendered light children (display: contents), so snapshot the dialog itself.
    const snapshot = await ariaSnapshot(root(el).querySelector('dialog')!);
    expect(snapshot).toMatch(/- dialog "Trip photos"/);
    expect(snapshot).toMatch(/- img "A lake at dawn"/);
    expect(snapshot).toMatch(/- button "Next image"/);
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });

  it('moves with the buttons and arrow keys, announces the position, and stops at the ends', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndLightbox>('und-lightbox')!;
    await openBox(el);
    const indexes: number[] = [];
    el.addEventListener('und-index-change', (event) =>
      indexes.push((event as CustomEvent<{ index: number }>).detail.index),
    );
    const next = root(el).querySelector<HTMLElement>('[part="next"]')!;
    const previous = root(el).querySelector<HTMLElement>('[part="previous"]')!;
    expect(previous.getAttribute('aria-disabled')).toBe('true');
    await userEvent.click(next);
    await vi.waitFor(() => expect(image(el)!.alt).toBe('A mountain path'));
    expect(caption(el)).toBe('The path up');
    await vi.waitFor(() =>
      expect(root(el).querySelector('[role="status"]')!.textContent).toBe('2 of 3'),
    );
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(el.index).toBe(2));
    expect(caption(el)).toBe('');
    expect(next.getAttribute('aria-disabled')).toBe('true');
    await userEvent.keyboard('{ArrowRight}');
    expect(el.index).toBe(2);
    await userEvent.keyboard('{ArrowLeft}');
    await vi.waitFor(() => expect(el.index).toBe(1));
    await userEvent.keyboard('{Home}');
    await vi.waitFor(() => expect(el.index).toBe(0));
    await userEvent.keyboard('{End}');
    await vi.waitFor(() => expect(el.index).toBe(2));
    expect(indexes).toEqual([1, 2, 1, 0, 2]);
  });

  it('closes with Escape and returns focus to what opened it', async () => {
    const wrapper = await make();
    const el = wrapper.querySelector<UndLightbox>('und-lightbox')!;
    const opener = wrapper.querySelector<HTMLElement>('#opener')!;
    opener.focus();
    await openBox(el);
    const closed = settled(el, 'und-after-close');
    await userEvent.keyboard('{Escape}');
    await closed;
    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(opener);
  });

  it('opens on a chosen image with showImage() and from the images property', async () => {
    const el = await fixture<UndLightbox>(html`<und-lightbox></und-lightbox>`);
    el.images = [
      { src: PIXEL, alt: 'One' },
      { src: PIXEL, alt: 'Two', caption: 'Second' },
    ];
    el.showImage(1);
    await vi.waitFor(() => expect(image(el)?.alt).toBe('Two'));
    expect(caption(el)).toBe('Second');
    el.index = 99;
    await el.updateComplete;
    expect(el.index).toBe(1);
  });

  it('rejects unsafe sources and shows a message when an image fails', async () => {
    const el = await fixture<UndLightbox>(html`<und-lightbox></und-lightbox>`);
    el.images = [{ src: 'javascript:alert(1)', alt: 'Bad' }];
    await openBox(el);
    expect(image(el)).toBeNull();
    expect(root(el).querySelector('.error')!.textContent).toContain('could not be loaded');
    el.images = [{ src: 'data:image/png;base64,AAAA', alt: 'Broken' }];
    await vi.waitFor(() => expect(root(el).querySelector('.error')).not.toBeNull());
  });

  it('zooms with the button and the image, and leaves the arrows to scrolling while zoomed', async () => {
    const el = await fixture<UndLightbox>(
      html`<und-lightbox zoomable>
        <img src=${PIXEL} alt="One" />
        <img src=${PIXEL} alt="Two" />
      </und-lightbox>`,
    );
    await openBox(el);
    const zoom = root(el).querySelector<HTMLElement>('[part="zoom"]')!;
    expect(zoom.getAttribute('aria-pressed')).toBe('false');
    await userEvent.click(zoom);
    await vi.waitFor(() => expect(el.zoomed).toBe(true));
    expect(zoom.getAttribute('aria-pressed')).toBe('true');
    expect(root(el).querySelector('[part="viewport"]')!.getAttribute('tabindex')).toBe('0');
    await userEvent.keyboard('{ArrowRight}');
    expect(el.index).toBe(0);
    await userEvent.click(image(el)!);
    await vi.waitFor(() => expect(el.zoomed).toBe(false));
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(el.index).toBe(1));
  });

  it('mirrors the arrow keys in a right-to-left page, with Arabic text', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-lightbox label="صور الرحلة">
          <img src=${PIXEL} alt="بحيرة" data-caption="فجر" />
          <img src=${PIXEL} alt="جبل" />
        </und-lightbox>
      </div>`,
    );
    const el = wrapper.querySelector<UndLightbox>('und-lightbox')!;
    await openBox(el);
    await userEvent.keyboard('{ArrowLeft}');
    await vi.waitFor(() => expect(el.index).toBe(1));
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(el.index).toBe(0));
    expect(caption(el)).toBe('فجر');
  });

  it('fits a 320 px wide viewport content and reports forced colours and reduced motion', async () => {
    const el = await fixture<UndLightbox>(
      html`<und-lightbox>
        <img
          src=${PIXEL}
          alt="One"
          data-caption="A long caption that should wrap instead of overflowing the narrow screen"
        />
        <img src=${PIXEL} alt="Two" />
      </und-lightbox>`,
    );
    await emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
    await openBox(el);
    const dialog = root(el).querySelector('dialog')!;
    expect(dialog.scrollWidth).toBeLessThanOrEqual(dialog.clientWidth + 1);
    expect(getComputedStyle(dialog).transitionDuration.split(', ')).toContain('0s');
  });
});
