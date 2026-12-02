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
