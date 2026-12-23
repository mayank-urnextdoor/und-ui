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
import '../src/segmented-control.js';
import type { UndSegmentedControl } from '../src/segmented-control.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

async function settle(control: UndSegmentedControl): Promise<void> {
  await control.updateComplete;
  await Promise.all(control.radios.map((radio) => radio.updateComplete));
  await control.updateComplete;
}

const view = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <button
        type="button"
        id="before"
        style="min-inline-size: 24px; min-block-size: 24px; margin: 4px"
      >
        Before
      </button>
      <und-segmented-control label="View" name="view" value="list">
        <und-segmented-control-item value="list">List</und-segmented-control-item>
        <und-segmented-control-item value="grid">Grid</und-segmented-control-item>
        <und-segmented-control-item value="map" disabled>Map</und-segmented-control-item>
        <und-segmented-control-item value="board">Board</und-segmented-control-item>
      </und-segmented-control>
      <button
        type="button"
        id="after"
        style="min-inline-size: 24px; min-block-size: 24px; margin: 4px"
      >
        After
      </button>
    </form>`,
  );

const indicator = (control: UndSegmentedControl): HTMLElement =>
  control.shadowRoot!.querySelector<HTMLElement>('.indicator')!;

describe('und-segmented-control', () => {
  it('is a labelled radiogroup of native radios', async () => {
    const form = await view();
    const control = form.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    expect(control.getAttribute('role')).toBe('radiogroup');
    expect(control.orientation).toBe('horizontal');
    expect(control.getAttribute('aria-orientation')).toBe('horizontal');
    await expectRoleAndName(control, 'radiogroup', 'View');
    await expectRoleAndName(control, 'radio', 'List');
    expect(control.radios.map((radio) => radio.input!.type)).toEqual([
      'radio',
      'radio',
      'radio',
      'radio',
    ]);
    expect(await ariaSnapshot(control)).toContain('radio "Grid"');
    expectNoBrokenIdRefs(form);
    await expectNoAxeViolations(form);
  });

  it('has one tab stop and moves and selects with arrow keys, skipping disabled segments', async () => {
    const onChange = vi.fn();
    const form = await view();
    const control = form.querySelector<UndSegmentedControl>('und-segmented-control')!;
    control.addEventListener('change', onChange);
    await settle(control);
    form.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(control.radios[0]!.input);
    await userEvent.keyboard('{ArrowRight}');
    expect(control.value).toBe('grid');
    await userEvent.keyboard('{ArrowRight}');
    expect(control.value).toBe('board');
    await userEvent.keyboard('{ArrowRight}');
    expect(control.value).toBe('list');
    await userEvent.keyboard('{ArrowLeft}');
    expect(control.value).toBe('board');
    expect(onChange).toHaveBeenCalledTimes(4);
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('after');
  });

  it('mirrors the arrow keys in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-segmented-control label="العرض" value="a">
          <und-segmented-control-item value="a">أ</und-segmented-control-item>
          <und-segmented-control-item value="b">ب</und-segmented-control-item>
        </und-segmented-control>
      </div>`,
    );
    const control = wrapper.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    control.radios[0]!.input!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(control.value).toBe('b');
  });

  it('selects by click, submits the value and resets', async () => {
    const form = await view();
    const control = form.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    expect(submitForm(form)?.get('view')).toBe('list');
    await userEvent.click(control.radios[3]!.input!);
    await settle(control);
    expect(submitForm(form)?.get('view')).toBe('board');
    form.reset();
    await settle(control);
    expect(control.value).toBe('list');
  });

  it('slides the indicator behind the checked segment', async () => {
    const form = await view();
    const control = form.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    const first = indicator(control);
    expect(first.hidden).toBe(false);
    expect(control.hasAttribute('data-und-indicator')).toBe(true);
    const label = (index: number): DOMRect =>
      control.radios[index]!.querySelector('label')!.getBoundingClientRect();
    expect(Math.abs(first.getBoundingClientRect().left - label(0).left)).toBeLessThan(2);
    await userEvent.click(control.radios[1]!.input!);
    await settle(control);
    await vi.waitFor(() =>
      expect(
        Math.abs(indicator(control).getBoundingClientRect().left - label(1).left),
      ).toBeLessThan(2),
    );
    expect(
      Math.abs(indicator(control).getBoundingClientRect().width - label(1).width),
    ).toBeLessThan(2);
  });

  it('places the indicator correctly in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-segmented-control label="العرض" value="b">
          <und-segmented-control-item value="a">أولاً</und-segmented-control-item>
          <und-segmented-control-item value="b">ثانياً</und-segmented-control-item>
        </und-segmented-control>
      </div>`,
    );
    const control = wrapper.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    const label = control.radios[1]!.querySelector('label')!.getBoundingClientRect();
    await vi.waitFor(() =>
      expect(Math.abs(indicator(control).getBoundingClientRect().left - label.left)).toBeLessThan(
        2,
      ),
    );
  });

  it('skips the slide under reduced motion and paints a border under forced colors', async () => {
    const form = await view();
    const control = form.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => {
      indicator(control).classList.add('animate');
      expect(getComputedStyle(indicator(control)).transitionDuration).toBe('0s');
    });
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      const track = control.shadowRoot!.querySelector('.items')!;
      expect(getComputedStyle(track).borderTopColor).toBe(systemColor('CanvasText'));
    }
  });

  it('keeps segments reachable at 320 px with long Hindi labels', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="inline-size: 320px">
        <und-segmented-control label="दृश्य" value="a">
          <und-segmented-control-item value="a">सूची दृश्य</und-segmented-control-item>
          <und-segmented-control-item value="b">ग्रिड दृश्य</und-segmented-control-item>
        </und-segmented-control>
      </div>`,
    );
    const control = wrapper.querySelector<UndSegmentedControl>('und-segmented-control')!;
    await settle(control);
    expect(control.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
  });

  it('hides item labels with label-hidden, also at size sm', async () => {
    const control = await fixture<UndSegmentedControl>(
      html`<und-segmented-control aria-label="View" size="sm" value="grid">
        <und-segmented-control-item
          value="grid"
          label="Grid"
          label-hidden
        ></und-segmented-control-item>
        <und-segmented-control-item
          value="list"
          label="List"
          label-hidden
        ></und-segmented-control-item>
      </und-segmented-control>`,
    );
    await settle(control);
    const label = control.querySelector<HTMLElement>('.und-segmented-item__label')!;
    expect(getComputedStyle(label).fontSize).toBe('0px');
  });
});
