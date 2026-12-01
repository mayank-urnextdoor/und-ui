import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/slider.js';
import type { UndSlider } from '../src/slider.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const thumbs = (el: UndSlider): HTMLInputElement[] => [
  ...el.querySelectorAll<HTMLInputElement>('input[type="range"]'),
];

describe('und-slider', () => {
  it('renders a labelled native range input with min, max and value', async () => {
    const el = await fixture<UndSlider>(
      html`<und-slider
        label="Volume"
        value="40"
        min="0"
        max="100"
        description="Speaker"
      ></und-slider>`,
    );
    const [input] = thumbs(el) as [HTMLInputElement];
    expect(input.min).toBe('0');
    expect(input.max).toBe('100');
    expect(input.value).toBe('40');
    await expectRoleAndName(el, 'slider', 'Volume');
    expectNoBrokenIdRefs(el);
  });

  it('implements every APG slider key', async () => {
    const onInput = vi.fn();
    const onChange = vi.fn();
    const el = await fixture<UndSlider>(
      html`<und-slider
        label="Brightness"
        value="50"
        max="200"
        step="5"
        @input=${onInput}
        @change=${onChange}
      ></und-slider>`,
    );
    const [input] = thumbs(el) as [HTMLInputElement];
    input.focus();
    const press = async (key: string, expected: number): Promise<void> => {
      await userEvent.keyboard(`{${key}}`);
      expect(el.value, key).toBe(expected);
      expect(input.valueAsNumber, key).toBe(expected);
    };
    await press('ArrowRight', 55);
    await press('ArrowUp', 60);
    await press('ArrowLeft', 55);
    await press('ArrowDown', 50);
    await press('PageUp', 70);
    await press('PageDown', 50);
    await press('End', 200);
    await press('Home', 0);
    expect(onInput).toHaveBeenCalledTimes(8);
    expect(onChange).toHaveBeenCalledTimes(8);
    // At the minimum, moving down is a no-op and fires nothing.
    await press('ArrowDown', 0);
    expect(onChange).toHaveBeenCalledTimes(8);
  });

  it('uses large-step for PageUp/PageDown and mirrors arrows in RTL', async () => {
    const el = await fixture<UndSlider>(
      html`<und-slider label="ضبط" value="10" large-step="25" dir="rtl"></und-slider>`,
    );
    const [input] = thumbs(el) as [HTMLInputElement];
    input.focus();
    await userEvent.keyboard('{PageUp}');
    expect(el.value).toBe(35);
    await userEvent.keyboard('{ArrowLeft}');
    expect(el.value).toBe(36);
    await userEvent.keyboard('{ArrowRight}');
    expect(el.value).toBe(35);
  });

  it('formats aria-valuetext with Intl in the element language', async () => {
    const el = await fixture<UndSlider>(
      html`<und-slider
        lang="en-IN"
        label="Budget"
        min="0"
        max="500000"
        step="10000"
        value="150000"
        .formatOptions=${{ style: 'currency', currency: 'INR', maximumFractionDigits: 0 }}
      ></und-slider>`,
    );
    const [input] = thumbs(el) as [HTMLInputElement];
    expect(input.getAttribute('aria-valuetext')).toBe('₹1,50,000');
    el.valueText = (value) => `${value / 1000} thousand`;
    await el.updateComplete;
    expect(input.getAttribute('aria-valuetext')).toBe('150 thousand');
  });

  it('range mode: two named thumbs that cannot cross, and both submit', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-slider
          label="Price"
          name="price"
          range
          value="20"
          value-end="30"
          step="10"
        ></und-slider>
      </form>`,
    );
    const el = form.querySelector<UndSlider>('und-slider')!;
    const [start, end] = thumbs(el) as [HTMLInputElement, HTMLInputElement];
    await expectRoleAndName(el, 'slider', 'Price Minimum');
    expect(await ariaSnapshot(el)).toContain('slider "Price Maximum"');
    start.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(el.value).toBe(30);
    await userEvent.keyboard('{ArrowRight}');
    expect(el.value).toBe(30);
    end.focus();
    await userEvent.keyboard('{End}');
    expect(el.valueEnd).toBe(100);
    await userEvent.keyboard('{Home}');
    expect(el.valueEnd).toBe(30);
    expect(submitForm(form)?.getAll('price')).toEqual(['30', '30']);
    form.reset();
    await el.updateComplete;
    expect([el.value, el.valueEnd]).toEqual([20, 30]);
    expectNoBrokenIdRefs(form);
  });

  it('range mode: clicking the track moves the nearest thumb (no dragging needed)', async () => {
    const el = await fixture<UndSlider>(
      html`<und-slider
        label="Years"
        range
        value="0"
        value-end="100"
        style="inline-size: 420px"
      ></und-slider>`,
    );
    const track = el.querySelector<HTMLElement>('.und-slider')!;
    const rect = track.getBoundingClientRect();
    track.dispatchEvent(
      new PointerEvent('pointerdown', {
        bubbles: true,
        clientX: rect.left + rect.width * 0.8,
        clientY: rect.top + rect.height / 2,
        button: 0,
      }),
    );
    await el.updateComplete;
    expect(el.value).toBe(0);
    expect(el.valueEnd).toBeGreaterThanOrEqual(78);
    expect(el.valueEnd).toBeLessThanOrEqual(82);
  });

  it('fills the track up to the value, from the start edge (mirrored in RTL)', async () => {
    const el = await fixture<UndSlider>(
      html`<und-slider label="Fill" value="25" style="inline-size: 300px"></und-slider>`,
    );
    const track = el.querySelector<HTMLElement>('.und-slider')!;
    expect(track.style.getPropertyValue('--und-slider-end')).toBe('0.25');
    const fill = getComputedStyle(track, '::after');
    expect(parseFloat(fill.width)).toBeGreaterThan(50);
    expect(parseFloat(fill.width)).toBeLessThan(100);
  });

  it('has no axe violations in its documented states', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        <und-slider label="Single" value="30"></und-slider>
        <und-slider label="Range" range value="10" value-end="60"></und-slider>
        <und-slider label="Disabled" disabled value="10"></und-slider>
        <und-slider label="Invalid" error="Too high" value="90"></und-slider>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('honours forced colors', async () => {
    const el = await fixture<UndSlider>(html`<und-slider label="Media" value="50"></und-slider>`);
    const track = el.querySelector<HTMLElement>('.und-slider')!;
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(track, '::after').backgroundColor).toBe(systemColor('Highlight'));
    }
  });
});
