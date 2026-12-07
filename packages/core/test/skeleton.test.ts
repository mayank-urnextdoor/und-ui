import { ariaSnapshot, cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { commands } from 'vitest/browser';
import '../src/skeleton.js';
import type { UndSkeleton } from '../src/skeleton.js';

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null });
});

const bones = (el: UndSkeleton): HTMLElement[] => [
  ...el.shadowRoot!.querySelectorAll<HTMLElement>('[part="bone"]'),
];

describe('und-skeleton', () => {
  it('is hidden from assistive technology inside a busy region', async () => {
    const region = await fixture<HTMLDivElement>(
      html`<div aria-busy="true">
        <span class="sr-only" style="position:absolute;clip-path:inset(50%)">Loading...</span>
        <und-skeleton lines="3"></und-skeleton>
      </div>`,
    );
    const el = region.querySelector<UndSkeleton>('und-skeleton')!;
    expect(el.shadowRoot!.querySelector('[part="base"]')!.getAttribute('aria-hidden')).toBe('true');
    expect(await ariaSnapshot(el)).not.toMatch(/\w/);
    await expectNoAxeViolations(region);
  });

  it('reserves the height of the text it replaces (CLS 0)', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/24px sans-serif; inline-size: 300px">
        <und-skeleton lines="3"></und-skeleton>
        <p style="margin:0">One<br />Two<br />Three</p>
      </div>`,
    );
    const el = wrapper.querySelector<UndSkeleton>('und-skeleton')!;
    expect(bones(el)).toHaveLength(3);
    expect(el.getBoundingClientRect().height).toBe(
      wrapper.querySelector('p')!.getBoundingClientRect().height,
    );
    expect(bones(el)[2]!.getBoundingClientRect().width).toBeLessThan(
      bones(el)[0]!.getBoundingClientRect().width,
    );
  });

  it('draws circles and rects from size properties', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-skeleton
          shape="circle"
          style="--und-skeleton-width: 40px; --und-skeleton-height: 40px"
        ></und-skeleton>
        <und-skeleton shape="rect" style="--und-skeleton-height: 120px"></und-skeleton>
      </div>`,
    );
    const [circle, rect] = [...wrapper.querySelectorAll<UndSkeleton>('und-skeleton')];
    const c = bones(circle!)[0]!;
    expect(c.getBoundingClientRect().width).toBe(40);
    expect(c.getBoundingClientRect().height).toBe(40);
    expect(parseFloat(getComputedStyle(c).borderTopLeftRadius)).toBeGreaterThanOrEqual(20);
    expect(bones(rect!)[0]!.getBoundingClientRect().height).toBe(120);
  });

  it('keeps the bone inside a host sized from outside', async () => {
    const el = await fixture<UndSkeleton>(
      html`<und-skeleton shape="circle" style="width: 64px; height: 64px"></und-skeleton>`,
    );
    const bone = bones(el)[0]!.getBoundingClientRect();
    expect([bone.width, bone.height]).toEqual([64, 64]);
  });

  it('stops the shimmer under reduced motion', async () => {
    const moving = await fixture<UndSkeleton>(html`<und-skeleton></und-skeleton>`);
    expect(getComputedStyle(bones(moving)[0]!).animationName).toBe('und-skeleton-fade');
    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() =>
      expect(matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true),
    );
    // A fresh element: WebKit can be slow to restyle existing shadow trees on emulation changes.
    const still = await fixture<UndSkeleton>(html`<und-skeleton></und-skeleton>`);
    await vi.waitFor(() => expect(getComputedStyle(bones(still)[0]!).animationName).toBe('none'), {
      timeout: 5000,
    });
  });
});
