import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/thumbnail.js';
import { toAspectRatio, type UndThumbnail } from '../src/thumbnail.js';

afterEach(() => {
  cleanupFixtures();
  vi.restoreAllMocks();
});

const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const base = (el: UndThumbnail): HTMLElement => el.shadowRoot!.querySelector('.base')!;
const img = (el: UndThumbnail): HTMLImageElement | null => el.shadowRoot!.querySelector('img');

describe('toAspectRatio', () => {
  it('parses ratios and rejects junk', () => {
    expect(toAspectRatio('16/9')).toBe('16 / 9');
    expect(toAspectRatio('4:3')).toBe('4 / 3');
    expect(toAspectRatio('1.5')).toBe('1.5 / 1');
    expect(toAspectRatio('0/5')).toBeUndefined();
    expect(toAspectRatio('red; x:y')).toBeUndefined();
    expect(toAspectRatio(undefined)).toBeUndefined();
  });
});

describe('und-thumbnail', () => {
  it('renders the image with its alt text and fires und-load', async () => {
    const onLoad = vi.fn();
    const el = await fixture<UndThumbnail>(
      html`<und-thumbnail
        src=${PIXEL}
        alt="Rangoli at the entrance"
        @und-load=${onLoad}
      ></und-thumbnail>`,
    );
    await vi.waitFor(() => expect(onLoad).toHaveBeenCalled());
    expect(img(el)!.alt).toBe('Rangoli at the entrance');
    expect(img(el)!.loading).toBe('lazy');
    expect(await ariaSnapshot(el)).toContain('img "Rangoli at the entrance"');
  });

  it('reserves the aspect ratio before the image loads (no layout shift)', async () => {
    const el = await fixture<UndThumbnail>(
      html`<div style="inline-size:320px">
        <und-thumbnail ratio="16/9" alt="x"></und-thumbnail>
      </div>`,
    );
    const thumb = el.querySelector<UndThumbnail>('und-thumbnail')!;
    const box = base(thumb).getBoundingClientRect();
    expect(box.width).toBe(320);
    expect(Math.round(box.height)).toBe(180);
  });

  it('shows the fallback with the alt name when the source is missing, unsafe or broken', async () => {
    const onError = vi.fn();
    const none = await fixture<UndThumbnail>(
      html`<und-thumbnail alt="Group photo"></und-thumbnail>`,
    );
    expect(img(none)).toBeNull();
    expect(await ariaSnapshot(none)).toContain('img "Group photo"');

    const unsafe = await fixture<UndThumbnail>(
      html`<und-thumbnail src="javascript:alert(1)" alt="Bad"></und-thumbnail>`,
    );
    expect(img(unsafe)).toBeNull();

    const broken = await fixture<UndThumbnail>(
      html`<und-thumbnail
        src="/definitely-missing.png"
        alt="Missing"
        @und-error=${onError}
      ></und-thumbnail>`,
    );
    await vi.waitFor(() => expect(onError).toHaveBeenCalled());
    await broken.updateComplete;
    expect(img(broken)).toBeNull();
    expect(broken.shadowRoot!.querySelector('[part="fallback"]')).not.toBeNull();
    // A new source gets a fresh chance.
    broken.src = PIXEL;
    await broken.updateComplete;
    expect(img(broken)).not.toBeNull();
  });

  it('uses the fallback slot', async () => {
    const el = await fixture<UndThumbnail>(
      html`<und-thumbnail alt="Asha Rao"><span slot="fallback">AR</span></und-thumbnail>`,
    );
    const slot = el.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="fallback"]')!;
    expect(slot.assignedElements()).toHaveLength(1);
  });

  it('marks a decorative image with an empty alt and warns when alt is missing', async () => {
    const warn = vi.mocked(console.warn);
    const deco = await fixture<UndThumbnail>(
      html`<und-thumbnail src=${PIXEL} alt=""></und-thumbnail>`,
    );
    expect(img(deco)!.getAttribute('alt')).toBe('');
    await fixture<UndThumbnail>(html`<und-thumbnail src=${PIXEL}></und-thumbnail>`);
    expect(warn.mock.calls.some(([m]) => String(m).includes('<und-thumbnail>'))).toBe(true);
    warn.mockClear();
  });

  it('applies fit and has no axe violations in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size:200px">
        <und-thumbnail src=${PIXEL} alt="صورة" fit="contain" ratio="4:3"></und-thumbnail>
        <und-thumbnail alt="Fallback"></und-thumbnail>
      </div>`,
    );
    const first = wrapper.querySelector<UndThumbnail>('und-thumbnail')!;
    expect(getComputedStyle(img(first)!).objectFit).toBe('contain');
    await expectNoAxeViolations(wrapper);
  });

  it('uses label as the accessible name when there is no alt', async () => {
    const el = await fixture<UndThumbnail>(
      html`<und-thumbnail src=${PIXEL} label="golden-sunset.jpg"></und-thumbnail>`,
    );
    await vi.waitFor(() => expect(img(el)?.getAttribute('alt')).toBe('golden-sunset.jpg'));
  });
});
