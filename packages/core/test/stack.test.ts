import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/stack.js';
import type { UndStack } from '../src/stack.js';

afterEach(cleanupFixtures);

const items = html`<span>Asha</span><span>रवि</span><span>Meera</span>`;

describe('und-stack', () => {
  it('is a column with the default gap', async () => {
    const el = await fixture<UndStack>(html`<und-stack>${items}</und-stack>`);
    const style = getComputedStyle(el);
    expect(style.display).toBe('flex');
    expect(style.flexDirection).toBe('column');
    expect(style.rowGap).toBe('16px');
  });

  it('lays out in a row with a token gap, alignment and wrapping', async () => {
    const el = await fixture<UndStack>(
      html`<und-stack direction="row" gap="2" align-items="center" justify-content="between" wrap
        >${items}</und-stack
      >`,
    );
    const style = getComputedStyle(el);
    expect(style.flexDirection).toBe('row');
    expect(style.columnGap).toBe('8px');
    expect(style.alignItems).toBe('center');
    expect(style.justifyContent).toBe('space-between');
    expect(style.flexWrap).toBe('wrap');
  });

  it('maps h-align and v-align to the axes of the direction (Astryx)', async () => {
    const row = await fixture<UndStack>(
      html`<und-stack direction="horizontal" h-align="between" v-align="center"
        >${items}</und-stack
      >`,
    );
    let style = getComputedStyle(row);
    expect(style.flexDirection).toBe('row');
    expect(style.justifyContent).toBe('space-between');
    expect(style.alignItems).toBe('center');
    const column = await fixture<UndStack>(
      html`<und-stack h-align="end" v-align="center" align-items="start">${items}</und-stack>`,
    );
    style = getComputedStyle(column);
    expect(style.alignItems).toMatch(/^(flex|flow)-end$/);
    expect(style.justifyContent).toBe('center');
    const vertical = await fixture<UndStack>(
      html`<und-stack direction="vertical">${items}</und-stack>`,
    );
    expect(getComputedStyle(vertical).flexDirection).toBe('column');
  });

  it('takes the half steps, wrap values and scrollable', async () => {
    const el = await fixture<UndStack>(
      html`<und-stack direction="row" gap="1.5" wrap="wrap-reverse" scrollable
        >${items}</und-stack
      >`,
    );
    const style = getComputedStyle(el);
    expect(style.columnGap).toBe('6px');
    expect(style.flexWrap).toBe('wrap-reverse');
    expect(style.overflowY).toBe('auto');
    expect(el.wrap).toBe('wrap-reverse');
    el.setAttribute('wrap', 'nowrap');
    expect(getComputedStyle(el).flexWrap).toBe('nowrap');
    el.wrap = true;
    await el.updateComplete;
    expect(el.getAttribute('wrap')).toBe('');
  });

  it('resolves padding per edge, then axis, then all sides', async () => {
    const el = await fixture<UndStack>(
      html`<und-stack padding="4" padding-inline="2" padding-block-end="0.5">${items}</und-stack>`,
    );
    const style = getComputedStyle(el);
    expect(style.paddingTop).toBe('16px');
    expect(style.paddingBottom).toBe('2px');
    expect(style.paddingLeft).toBe('8px');
    expect(style.paddingRight).toBe('8px');
  });

  it('lets --und-stack-gap override the gap attribute', async () => {
    const el = await fixture<UndStack>(
      html`<und-stack gap="2" style="--und-stack-gap: 3px">${items}</und-stack>`,
    );
    expect(getComputedStyle(el).rowGap).toBe('3px');
  });

  it('mirrors a row in right-to-left', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div dir="rtl">
        <und-stack direction="row" gap="0"
          ><span id="a" style="inline-size:20px">1</span><span id="b">2</span></und-stack
        >
      </div>`,
    );
    const a = wrapper.querySelector('#a')!.getBoundingClientRect();
    const b = wrapper.querySelector('#b')!.getBoundingClientRect();
    expect(a.left).toBeGreaterThan(b.left);
  });

  it('adds no role and passes axe', async () => {
    const el = await fixture<UndStack>(html`<und-stack>${items}</und-stack>`);
    expect(el.shadowRoot!.querySelector('[role]')).toBeNull();
    await expectNoAxeViolations(el);
  });

  it('reflows at 320 px with wrapping', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="inline-size:320px">
        <und-stack direction="row" wrap gap="4"
          ><span style="inline-size:150px">A</span><span style="inline-size:150px">B</span
          ><span style="inline-size:150px">C</span></und-stack
        >
      </div>`,
    );
    expect(wrapper.scrollWidth).toBeLessThanOrEqual(wrapper.clientWidth);
  });
});
