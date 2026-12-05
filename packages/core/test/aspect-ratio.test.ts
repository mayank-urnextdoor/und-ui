import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/aspect-ratio.js';
import type { UndAspectRatio } from '../src/aspect-ratio.js';

afterEach(cleanupFixtures);

const ratioOf = (el: Element): number => {
  const rect = el.getBoundingClientRect();
  return rect.width / rect.height;
};
const mount = (ratio: string) =>
  fixture<UndAspectRatio>(
    html`<und-aspect-ratio style="inline-size:320px" ratio=${ratio}
      ><div style="min-block-size:10px">x</div></und-aspect-ratio
    >`,
  );

describe('und-aspect-ratio', () => {
  it('keeps a preset ratio', async () => {
    expect(ratioOf(await mount('16/9'))).toBeCloseTo(16 / 9, 2);
    expect(ratioOf(await mount('4/3'))).toBeCloseTo(4 / 3, 2);
  });

  it('accepts other ratios, with a colon or a single number', async () => {
    expect(ratioOf(await mount('5:2'))).toBeCloseTo(2.5, 2);
    expect(ratioOf(await mount('1.5'))).toBeCloseTo(1.5, 2);
  });

  it('ignores an invalid ratio instead of writing it to the DOM', async () => {
    const el = await mount('red; background: blue');
    expect(el.style.getPropertyValue('--_ratio')).toBe('');
    expect(ratioOf(el)).toBeCloseTo(1, 2);
  });

  it('lets --und-aspect-ratio win', async () => {
    const el = await fixture<UndAspectRatio>(
      html`<und-aspect-ratio ratio="16/9" style="inline-size:200px;--und-aspect-ratio: 2 / 1"
        >x</und-aspect-ratio
      >`,
    );
    expect(ratioOf(el)).toBeCloseTo(2, 2);
  });

  it('fills slotted media and applies fit', async () => {
    const el = await fixture<UndAspectRatio>(
      html`<und-aspect-ratio ratio="1/1" fit="contain" style="inline-size:100px"
        ><img
          alt="Sunrise over Pune"
          src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
      /></und-aspect-ratio>`,
    );
    const img = el.querySelector('img')!;
    expect(img.getBoundingClientRect().width).toBe(100);
    expect(getComputedStyle(img).objectFit).toBe('contain');
    await expectNoAxeViolations(el);
  });

  it('clips to an ellipse and centers a child at its natural size (Astryx)', async () => {
    const el = await fixture<UndAspectRatio>(
      html`<und-aspect-ratio ratio="1/1" shape="ellipse" fit="center" style="inline-size:100px"
        ><span style="display:block;inline-size:20px;block-size:10px">x</span></und-aspect-ratio
      >`,
    );
    expect(getComputedStyle(el).borderTopLeftRadius).toBe('50%');
    expect(getComputedStyle(el).overflowX).toBe('clip');
    const box = el.getBoundingClientRect();
    const child = el.querySelector('span')!.getBoundingClientRect();
    expect(child.width).toBe(20);
    expect(Math.round(child.left - box.left)).toBe(40);
    expect(Math.round(child.top - box.top)).toBe(45);
  });
});
