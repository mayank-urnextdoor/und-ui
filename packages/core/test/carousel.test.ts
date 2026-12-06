import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import '../src/carousel.js';
import { carouselStyles } from '../src/components/carousel/carousel.styles.js';
import type { UndCarousel } from '../src/carousel.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null, forcedColors: null });
});

const SLIDES = html`<div>Mango lassi</div>
  <div>Masala chai</div>
  <div>Filter coffee</div>`;

async function mount(
  attrs: TemplateResult | null = null,
  dir = 'ltr',
  width = '480px',
): Promise<UndCarousel> {
  const root = await fixture<HTMLElement>(
    html`<div dir=${dir} style="background:#fff;color:#111;inline-size:${width}">
      ${attrs ?? html`<und-carousel label="Drinks">${SLIDES}</und-carousel>`}
    </div>`,
  );
  const el = root.querySelector<UndCarousel>('und-carousel')!;
  await el.updateComplete;
  return el;
}

const step = (el: UndCarousel, which: 'previous' | 'next'): HTMLButtonElement =>
  el.shadowRoot!.querySelector<HTMLButtonElement>(`[part="${which}"]`)!;
const tabs = (el: UndCarousel): HTMLButtonElement[] => [
  ...el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[part="dot"]'),
];
const visible = (el: UndCarousel): string[] =>
  el.slides.filter((s) => !s.hidden).map((s) => s.textContent!.trim());
const rotate = (el: UndCarousel): HTMLButtonElement | null =>
  el.shadowRoot!.querySelector<HTMLButtonElement>('.rotate');

describe('und-carousel', () => {
  it('follows the APG carousel roles and has no axe violations', async () => {
    const el = await mount();
    expect(el.getAttribute('role')).toBe('region');
    expect(el.getAttribute('aria-roledescription')).toBe('carousel');
    expect(el.getAttribute('aria-label')).toBe('Drinks');
    const [first, second] = el.slides;
    expect(first!.getAttribute('role')).toBe('tabpanel');
    expect(first!.getAttribute('aria-roledescription')).toBe('slide');
    expect(first!.getAttribute('aria-label')).toBe('1 of 3');
    expect(second!.getAttribute('aria-label')).toBe('2 of 3');
    expect(visible(el)).toEqual(['Mango lassi']);
    // No fade on the first render.
    expect(first!.hasAttribute('data-und-fade')).toBe(false);
    expect(second!.hasAttribute('inert')).toBe(true);
    // The viewport is polite while nothing rotates.
    expect(el.shadowRoot!.querySelector('.viewport')!.getAttribute('aria-live')).toBe('polite');
    const snapshot = await ariaSnapshot(el);
    expect(snapshot).toContain('Drinks');
    expect(snapshot).toContain('Mango lassi');
    expect(snapshot).not.toContain('Masala chai');
    await expectNoAxeViolations(el);
  });

  it('is not rotating by default and shows no rotation control', async () => {
    const el = await mount();
    expect(el.autoplay).toBe(false);
    expect(rotate(el)!.closest('.rotation')!.classList.contains('has-rotation')).toBe(false);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    expect(el.index).toBe(0);
  });

  it('moves with previous and next, disabled at the ends without loop', async () => {
    const el = await mount();
    const changes: number[] = [];
    el.addEventListener('und-slide-change', (event) =>
      changes.push((event as CustomEvent<{ index: number }>).detail.index),
    );
    expect(step(el, 'previous').getAttribute('aria-disabled')).toBe('true');
    expect(step(el, 'next').hasAttribute('aria-disabled')).toBe(false);
    step(el, 'previous').click();
    await el.updateComplete;
    expect(el.index).toBe(0);
    step(el, 'next').click();
    await vi.waitFor(() => expect(visible(el)).toEqual(['Masala chai']));
    expect(el.getAttribute('index')).toBe('1');
    step(el, 'next').click();
    await vi.waitFor(() => expect(visible(el)).toEqual(['Filter coffee']));
    await el.updateComplete;
    expect(step(el, 'next').getAttribute('aria-disabled')).toBe('true');
    step(el, 'next').click();
    await el.updateComplete;
    expect(el.index).toBe(2);
    step(el, 'previous').click();
    await vi.waitFor(() => expect(el.index).toBe(1));
    expect(changes).toEqual([1, 2, 1]);
  });

  it('loop wraps in both directions', async () => {
    const el = await mount(html`<und-carousel loop label="L">${SLIDES}</und-carousel>`);
    expect(step(el, 'previous').hasAttribute('aria-disabled')).toBe(false);
    step(el, 'previous').click();
    await vi.waitFor(() => expect(el.index).toBe(2));
    step(el, 'next').click();
    await vi.waitFor(() => expect(el.index).toBe(0));
  });

  it('picks slides with tabs, roving tabindex and arrow keys', async () => {
    const el = await mount();
    const list = el.shadowRoot!.querySelector('[role="tablist"]')!;
    expect(list.getAttribute('aria-label')).toBe('Choose a slide');
    const all = tabs(el);
    expect(all.map((t) => t.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(all.map((t) => t.tabIndex)).toEqual([0, -1, -1]);
    expect(all[1]!.getAttribute('aria-label')).toBe('Go to slide 2');
    await userEvent.click(all[2]!);
    await vi.waitFor(() => expect(el.index).toBe(2));
    all[2]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(el.index).toBe(0));
    await vi.waitFor(() => expect(el.shadowRoot!.activeElement).toBe(tabs(el)[0]));
    await userEvent.keyboard('{End}');
    await vi.waitFor(() => expect(el.index).toBe(2));
    await userEvent.keyboard('{ArrowLeft}');
    await vi.waitFor(() => expect(el.index).toBe(1));
    await userEvent.keyboard('{Home}');
    await vi.waitFor(() => expect(el.index).toBe(0));
    expect(await ariaSnapshot(el)).toContain('tab "Go to slide 1"');
  });

  it('mirrors tab arrows, buttons and swipe in RTL', async () => {
    const el = await mount(null, 'rtl');
    tabs(el)[0]!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await vi.waitFor(() => expect(el.index).toBe(1));
    await userEvent.keyboard('{ArrowRight}');
    await vi.waitFor(() => expect(el.index).toBe(0));
    // The previous button sits at the inline start, the right edge in RTL.
    expect(step(el, 'previous').getBoundingClientRect().left).toBeGreaterThan(
      step(el, 'next').getBoundingClientRect().left,
    );
    swipe(el, 100, 0);
    await vi.waitFor(() => expect(el.index).toBe(1));
    swipe(el, -100, 0);
    await vi.waitFor(() => expect(el.index).toBe(0));
  });

  it('offers plain buttons as the picker with aria-current', async () => {
    const el = await mount(html`<und-carousel picker="buttons" label="B">${SLIDES}</und-carousel>`);
    expect(el.shadowRoot!.querySelector('[role="tablist"]')).toBeNull();
    expect(el.slides[0]!.getAttribute('role')).toBe('group');
    const all = tabs(el);
    expect(all.map((b) => b.getAttribute('aria-current'))).toEqual(['true', 'false', 'false']);
    all[1]!.click();
    await vi.waitFor(() => expect(el.index).toBe(1));
    expect(tabs(el).map((b) => b.getAttribute('aria-current'))).toEqual(['false', 'true', 'false']);
    await expectNoAxeViolations(el);
  });

  it('can hide the picker and handles a single slide', async () => {
    const none = await mount(html`<und-carousel picker="none" label="N">${SLIDES}</und-carousel>`);
    expect(tabs(none)).toHaveLength(0);
    const single = await mount(html`<und-carousel label="One"><div>Only</div></und-carousel>`);
    expect(tabs(single)).toHaveLength(0);
    expect(step(single, 'next') ?? null).toBeNull();
    expect(visible(single)).toEqual(['Only']);
  });

  it('clamps an out-of-range index and follows the index property', async () => {
    const el = await mount(html`<und-carousel index="9" label="C">${SLIDES}</und-carousel>`);
    await vi.waitFor(() => expect(el.index).toBe(2));
    el.index = 1;
    await el.updateComplete;
    expect(visible(el)).toEqual(['Masala chai']);
    el.goTo(0);
    await el.updateComplete;
    expect(visible(el)).toEqual(['Mango lassi']);
  });

  it('follows slides added later', async () => {
    const el = await mount();
    const extra = document.createElement('div');
    extra.textContent = 'Buttermilk';
    el.append(extra);
    await vi.waitFor(() => expect(tabs(el)).toHaveLength(4));
    expect(extra.getAttribute('aria-label')).toBe('4 of 4');
    expect(extra.hidden).toBe(true);
  });

  it('swipes on touch only', async () => {
    const el = await mount();
    swipe(el, -100, 0);
    await vi.waitFor(() => expect(el.index).toBe(1));
    swipe(el, 100, 0);
    await vi.waitFor(() => expect(el.index).toBe(0));
    // Too short, or mostly vertical: ignored.
    swipe(el, -20, 0);
    swipe(el, -100, 120);
    // A mouse drag is not a swipe.
    swipe(el, -100, 0, 'mouse');
    await new Promise((resolve) => setTimeout(resolve, 100));
    expect(el.index).toBe(0);
  });

  describe('automatic rotation', () => {
    // A pointer left over the fixture area by an earlier test would pause rotation.
    const unhover = async (el: UndCarousel): Promise<void> => {
      await userEvent.unhover(el);
      el.dispatchEvent(new PointerEvent('pointerleave'));
    };
    const auto = html`<und-carousel autoplay interval="1000" loop label="Auto"
      >${SLIDES}</und-carousel
    >`;

    it('rotates, shows a stop button and silences the live region', async () => {
      const el = await mount(auto);
      await unhover(el);
      expect(rotate(el)!.getAttribute('aria-label')).toBe('Stop automatic slide show');
      expect(el.shadowRoot!.querySelector('.viewport')!.getAttribute('aria-live')).toBe('off');
      await expectNoAxeViolations(el);
      await vi.waitFor(() => expect(el.index).toBe(1), { timeout: 3000 });
    });

    it('stops with the button and starts again on request', async () => {
      const el = await mount(auto);
      await unhover(el);
      rotate(el)!.click();
      await el.updateComplete;
      expect(rotate(el)!.getAttribute('aria-label')).toBe('Start automatic slide show');
      expect(el.shadowRoot!.querySelector('.viewport')!.getAttribute('aria-live')).toBe('polite');
      await new Promise((resolve) => setTimeout(resolve, 1500));
      expect(el.index).toBe(0);
      rotate(el)!.click();
      await vi.waitFor(() => expect(el.index).toBe(1), { timeout: 3000 });
      el.pause();
    });

    it('pauses while the pointer is over it', async () => {
      const el = await mount(auto);
      // Hover at once: awaiting first would let the first rotation fire.
      el.dispatchEvent(new PointerEvent('pointerenter'));
      await new Promise((resolve) => setTimeout(resolve, 1500));
      expect(el.index).toBe(0);
      el.dispatchEvent(new PointerEvent('pointerleave'));
      await vi.waitFor(() => expect(el.index).toBe(1), { timeout: 3000 });
      el.pause();
    });

    it('stops for good when keyboard focus enters it', async () => {
      const el = await mount(auto);
      await unhover(el);
      await userEvent.tab();
      expect(el.shadowRoot!.activeElement).not.toBeNull();
      const stopped = el.index;
      await vi.waitFor(() =>
        expect(rotate(el)!.getAttribute('aria-label')).toBe('Start automatic slide show'),
      );
      await new Promise((resolve) => setTimeout(resolve, 1500));
      expect(el.index).toBe(stopped);
    });

    it('ships a reduced-motion rule for the slide fade', () => {
      expect(carouselStyles.cssText).toContain('@media (prefers-reduced-motion: reduce)');
    });

    // WebKit does not re-evaluate @media in constructable sheets after an emulated media change.
    it.runIf(server.browser !== 'webkit')(
      'removes the slide fade under reduced motion',
      async () => {
        await commands.undEmulateMedia({ reducedMotion: 'reduce' });
        const el = await mount(auto);
        const slide = el.slides[0]!;
        await vi.waitFor(() => expect(getComputedStyle(slide).animationName).toBe('none'));
      },
    );

    it('does not start under reduced motion until asked', async () => {
      await commands.undEmulateMedia({ reducedMotion: 'reduce' });
      const el = await mount(auto);
      await unhover(el);
      expect(rotate(el)!.getAttribute('aria-label')).toBe('Start automatic slide show');
      await new Promise((resolve) => setTimeout(resolve, 1500));
      expect(el.index).toBe(0);
    });
  });

  it('overrides labels (Hindi) and formats numbers for the language', async () => {
    const root = await fixture<HTMLElement>(
      html`<div lang="hi-IN-u-nu-deva">
        <und-carousel
          label="पेय"
          previous-label="पिछला"
          next-label="अगला"
          pick-label="स्लाइड {n} पर जाएँ"
          slide-label="{total} में से {n}"
          >${SLIDES}</und-carousel
        >
      </div>`,
    );
    const el = root.querySelector<UndCarousel>('und-carousel')!;
    await el.updateComplete;
    expect(step(el, 'next').getAttribute('aria-label')).toBe('अगला');
    expect(step(el, 'previous').getAttribute('aria-label')).toBe('पिछला');
    expect(el.slides[0]!.getAttribute('aria-label')).toBe('3 में से 1');
    await vi.waitFor(() => expect(tabs(el)[1]!.getAttribute('aria-label')).toBe('स्लाइड २ पर जाएँ'));
  });

  it('reflows at 320px and uses system colours in forced-colors mode', async () => {
    await commands.undEmulateMedia({ forcedColors: 'active' });
    const el = await mount(null, 'ltr', '320px');
    const root = el.parentElement!;
    expect(root.scrollWidth).toBeLessThanOrEqual(root.clientWidth);
    const probe = document.createElement('span');
    probe.style.color = 'ButtonText';
    document.body.append(probe);
    const expected = getComputedStyle(probe).color;
    probe.remove();
    expect(getComputedStyle(step(el, 'next')).color).toBe(expected);
    await expectNoAxeViolations(el);
  });
});

const CARDS = html`<div style="inline-size:200px;block-size:60px">Asha Rao</div>
  <div style="inline-size:200px;block-size:60px">Ravi Menon</div>
  <div style="inline-size:200px;block-size:60px">Meera Iyer</div>
  <div style="inline-size:200px;block-size:60px">Kabir Shah</div>`;

const viewportOf = (el: UndCarousel): HTMLElement =>
  el.shadowRoot!.querySelector<HTMLElement>('.viewport')!;

describe('und-carousel look', () => {
  it('floats round previous/next pills over the slides and shows dots below', async () => {
    const el = await mount();
    const next = step(el, 'next');
    const stage = el.shadowRoot!.querySelector('.stage')!;
    expect(next.parentElement).toBe(stage);
    expect(getComputedStyle(next).position).toBe('absolute');
    expect(getComputedStyle(next).borderRadius).toBe('9999px');
    expect(getComputedStyle(next).boxShadow).not.toBe('none');
    // At the first slide the previous pill steps aside.
    expect(getComputedStyle(step(el, 'previous')).opacity).toBe('0');
    const [current, other] = tabs(el).map((dot) => getComputedStyle(dot, '::before'));
    expect(parseFloat(current!.width)).toBeGreaterThan(parseFloat(other!.width));
  });
});

describe('und-carousel layout="scroll"', () => {
  it('shows every slide in a scroll strip and pages with next and previous', async () => {
    const el = await mount(
      html`<und-carousel layout="scroll" label="Team">${CARDS}</und-carousel>`,
      'ltr',
      '480px',
    );
    const viewport = viewportOf(el);
    expect(visible(el)).toHaveLength(4);
    expect(el.slides.some((slide) => slide.hasAttribute('inert'))).toBe(false);
    expect(el.slides[0]!.getAttribute('role')).toBe('tabpanel');
    expect(viewport.getAttribute('aria-live')).toBe('off');
    // A cold Linux WebKit can hold back the first frame for over a second, so
    // wait on observable state with a generous timeout, never on a fixed delay.
    const slow = { timeout: 10_000 };
    await vi.waitFor(() => expect(viewport.getAttribute('tabindex')).toBe('0'), slow);
    expect(viewport.getAttribute('role')).toBe('group');
    expect(viewport.getAttribute('aria-label')).toBe('Team');
    expect(step(el, 'previous').getAttribute('aria-disabled')).toBe('true');
    expect(step(el, 'next').hasAttribute('aria-disabled')).toBe(false);
    await vi.waitFor(() => expect(viewport.classList.contains('fade-end')).toBe(true), slow);
    expect(viewport.classList.contains('fade-start')).toBe(false);
    step(el, 'next').click();
    // The paging state follows the command at once; only the smooth scroll animation needs frames.
    await el.updateComplete;
    expect(el.index).toBeGreaterThan(0);
    expect(step(el, 'previous').hasAttribute('aria-disabled')).toBe(false);
    await vi.waitFor(() => expect(viewport.scrollLeft).toBeGreaterThan(100), slow);
    await vi.waitFor(() => expect(viewport.classList.contains('fade-start')).toBe(true), slow);
    await vi.waitFor(() => expect(el.index).toBeGreaterThan(0), slow);
    await expectNoAxeViolations(el);
  });

  it('follows the index and the picker with a scroll, and the index follows the reader', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const el = await mount(
      html`<und-carousel layout="scroll" label="Team">${CARDS}</und-carousel>`,
      'ltr',
      '320px',
    );
    const viewport = viewportOf(el);
    const changes: number[] = [];
    el.addEventListener('und-slide-change', (event) =>
      changes.push((event as CustomEvent<{ index: number }>).detail.index),
    );
    tabs(el)[1]!.click();
    await vi.waitFor(() => expect(viewport.scrollLeft).toBeGreaterThan(150));
    expect(el.index).toBe(1);
    // The reader scrolls back to the start: the index follows.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    viewport.scrollLeft = 0;
    await vi.waitFor(() => expect(el.index).toBe(0));
    expect(changes).toEqual([1, 0]);
  });

  it('sizes slides with slides-per-view and leaves room with peek', async () => {
    const el = await mount(
      html`<und-carousel
        layout="scroll"
        slides-per-view="2"
        label="Pairs"
        style="--und-carousel-gap:0px;--und-carousel-peek:40px"
        >${CARDS}</und-carousel
      >`,
      'ltr',
      '400px',
    );
    await vi.waitFor(() => expect(el.slides[0]!.getBoundingClientRect().width).toBeCloseTo(200, 0));
    el.peek = true;
    await el.updateComplete;
    await vi.waitFor(() => expect(el.slides[0]!.getBoundingClientRect().width).toBeCloseTo(180, 0));
  });

  it('snaps with snap and wraps with loop', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const el = await mount(
      html`<und-carousel layout="scroll" snap loop label="Team">${CARDS}</und-carousel>`,
      'ltr',
      '320px',
    );
    const viewport = viewportOf(el);
    expect(getComputedStyle(viewport).scrollSnapType).toContain('mandatory');
    await vi.waitFor(() => expect(step(el, 'previous').hasAttribute('aria-disabled')).toBe(false));
    step(el, 'previous').click();
    await vi.waitFor(() =>
      expect(viewport.scrollLeft).toBeGreaterThanOrEqual(
        viewport.scrollWidth - viewport.clientWidth - 1,
      ),
    );
    await vi.waitFor(() => expect(el.index).toBe(3));
  });

  it('pages toward the start edge in RTL', async () => {
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const el = await mount(
      html`<und-carousel layout="scroll" label="Team">${CARDS}</und-carousel>`,
      'rtl',
      '320px',
    );
    const viewport = viewportOf(el);
    await vi.waitFor(() => expect(step(el, 'next').hasAttribute('aria-disabled')).toBe(false));
    step(el, 'next').click();
    await vi.waitFor(() => expect(viewport.scrollLeft).toBeLessThan(-100));
  });

  it('keeps the slide layout when the layout goes back', async () => {
    const el = await mount(
      html`<und-carousel layout="scroll" label="Team">${CARDS}</und-carousel>`,
    );
    el.layout = 'slide';
    await el.updateComplete;
    expect(visible(el)).toEqual(['Asha Rao']);
    expect(viewportOf(el).hasAttribute('tabindex')).toBe(false);
  });
});

function swipe(el: UndCarousel, dx: number, dy: number, pointerType = 'touch'): void {
  const viewport = el.shadowRoot!.querySelector('.viewport')!;
  const init = { pointerType, isPrimary: true, pointerId: 7, bubbles: true, composed: true };
  viewport.dispatchEvent(new PointerEvent('pointerdown', { ...init, clientX: 200, clientY: 50 }));
  viewport.dispatchEvent(
    new PointerEvent('pointerup', { ...init, clientX: 200 + dx, clientY: 50 + dy }),
  );
}
