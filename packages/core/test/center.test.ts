import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/center.js';
import type { UndCenter } from '../src/center.js';

afterEach(cleanupFixtures);

const mount = (inner: TemplateResult) =>
  fixture<HTMLElement>(html`<div style="inline-size:2000px">${inner}</div>`);

describe('und-center', () => {
  it('centers with a maximum width and gutters', async () => {
    const wrapper = await mount(html`<und-center>Content</und-center>`);
    const el = wrapper.querySelector<UndCenter>('und-center')!;
    const style = getComputedStyle(el);
    expect(style.maxWidth).toBe('1200px');
    expect(style.paddingLeft).toBe('16px');
    const rect = el.getBoundingClientRect();
    const outer = wrapper.getBoundingClientRect();
    expect(Math.round(rect.left - outer.left)).toBe(Math.round(outer.right - rect.right));
  });

  it('switches the maximum with max', async () => {
    const wrapper = await mount(
      html`<und-center max="prose">a</und-center><und-center max="none">b</und-center>`,
    );
    const [prose, none] = wrapper.querySelectorAll<HTMLElement>('und-center');
    expect(parseFloat(getComputedStyle(prose!).maxWidth)).toBeLessThan(1200);
    expect(getComputedStyle(none!).maxWidth).toBe('none');
  });

  it('centers children by their own width with intrinsic', async () => {
    const wrapper = await mount(
      html`<und-center intrinsic text><button style="inline-size:100px">Go</button></und-center>`,
    );
    const el = wrapper.querySelector('und-center')!;
    const button = el.querySelector('button')!.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    expect(Math.round(button.left - box.left)).toBe(Math.round(box.right - button.right));
    expect(getComputedStyle(el).textAlign).toBe('center');
  });

  it('centers on both axes with axis (Astryx Center)', async () => {
    const wrapper = await mount(
      html`<und-center axis="both" style="block-size:200px"
        ><span style="display:block;inline-size:100px;block-size:40px">x</span></und-center
      >`,
    );
    const el = wrapper.querySelector('und-center')!;
    expect(getComputedStyle(el).maxWidth).toBe('none');
    expect(getComputedStyle(el).paddingLeft).toBe('0px');
    const box = el.getBoundingClientRect();
    const child = el.querySelector('span')!.getBoundingClientRect();
    expect(Math.round(child.left - box.left)).toBe(Math.round(box.right - child.right));
    expect(Math.round(child.top - box.top)).toBe(Math.round(box.bottom - child.bottom));
    el.setAttribute('axis', 'horizontal');
    expect(getComputedStyle(el).justifyContent).toBe('center');
    expect(getComputedStyle(el).alignItems).toBe('normal');
  });

  it('is an inline flex box with inline, and takes padding steps', async () => {
    const wrapper = await mount(
      html`<und-center inline padding="2" padding-inline-start="0.5">x</und-center>`,
    );
    const style = getComputedStyle(wrapper.querySelector('und-center')!);
    expect(style.display).toBe('inline-flex');
    expect(style.alignItems).toBe('center');
    expect(style.paddingTop).toBe('8px');
    expect(style.paddingLeft).toBe('2px');
    expect(style.paddingRight).toBe('8px');
  });

  it('keeps gutters at 320 px and passes axe', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="inline-size:320px"><und-center>Text</und-center></div>`,
    );
    const el = wrapper.querySelector('und-center')!;
    expect(el.getBoundingClientRect().width).toBe(320);
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
    await expectNoAxeViolations(wrapper);
  });
});
