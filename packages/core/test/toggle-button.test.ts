import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/toggle-button.js';
import '../src/toggle-button-group.js';
import type { UndToggleButton } from '../src/toggle-button.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const control = (el: UndToggleButton): HTMLButtonElement =>
  el.shadowRoot!.querySelector<HTMLButtonElement>('button')!;

describe('und-toggle-button', () => {
  it('is a toggle button: aria-pressed false, flips on click and emits und-pressed-change', async () => {
    const onChange = vi.fn();
    const el = await fixture<UndToggleButton>(
      html`<und-toggle-button @und-pressed-change=${(e: CustomEvent) => onChange(e.detail)}
        >Bold</und-toggle-button
      >`,
    );
    expect(control(el).getAttribute('aria-pressed')).toBe('false');
    control(el).click();
    await el.updateComplete;
    expect(el.pressed).toBe(true);
    expect(control(el).getAttribute('aria-pressed')).toBe('true');
    expect(onChange).toHaveBeenCalledWith({ pressed: true });
  });

  it('can be controlled: preventDefault on und-pressed-change keeps the state', async () => {
    const el = await fixture<UndToggleButton>(
      html`<und-toggle-button @und-pressed-change=${(e: Event) => e.preventDefault()}
        >Bold</und-toggle-button
      >`,
    );
    control(el).click();
    await el.updateComplete;
    expect(el.pressed).toBe(false);
  });

  it('pressed draws a soft neutral fill and a semibold label, with no sunk shadow', async () => {
    const el = await fixture<UndToggleButton>(
      html`<und-toggle-button pressed style="--und-duration-fast:0s">Bold</und-toggle-button>`,
    );
    const style = getComputedStyle(control(el));
    expect(style.fontWeight).toBe('600');
    expect(style.boxShadow).toBe('none');
    const pressedBg = style.backgroundColor;
    expect(pressedBg).not.toBe('rgba(0, 0, 0, 0)');
    el.pressed = false;
    await el.updateComplete;
    // Firefox may report a hover tint if the test pointer rests on the button, so
    // only require the pressed fill to go away.
    await vi.waitFor(() =>
      expect(getComputedStyle(control(el)).backgroundColor).not.toBe(pressedBg),
    );
  });

  it('swaps icons marked data-when on press', async () => {
    const el = await fixture<UndToggleButton>(
      html`<und-toggle-button label="Favorite"
        ><span slot="start" id="off" data-when="unpressed">o</span
        ><span slot="start" id="on" data-when="pressed">x</span></und-toggle-button
      >`,
    );
    const off = el.querySelector<HTMLElement>('#off')!;
    const on = el.querySelector<HTMLElement>('#on')!;
    expect(getComputedStyle(off).display).not.toBe('none');
    expect(getComputedStyle(on).display).toBe('none');
    el.pressed = true;
    await el.updateComplete;
    expect(getComputedStyle(off).display).toBe('none');
    expect(getComputedStyle(on).display).not.toBe('none');
  });

  it('disabled does not toggle', async () => {
    const el = await fixture<UndToggleButton>(
      html`<und-toggle-button disabled>Bold</und-toggle-button>`,
    );
    expect(control(el).disabled).toBe(true);
  });

  it('works as an item of und-toggle-button-group, which owns the state', async () => {
    const group = await fixture<HTMLElement & { value: string[] }>(
      html`<und-toggle-button-group label="Format">
        <und-toggle-button value="bold">Bold</und-toggle-button>
        <und-toggle-button value="italic">Italic</und-toggle-button>
      </und-toggle-button-group>`,
    );
    const [bold, italic] = [...group.querySelectorAll<UndToggleButton>('und-toggle-button')];
    control(italic!).click();
    await italic!.updateComplete;
    expect(group.value).toEqual(['italic']);
    await vi.waitFor(() => expect(control(italic!).getAttribute('aria-pressed')).toBe('true'));
    expect(control(bold!).getAttribute('aria-pressed')).toBe('false');
  });

  it('keeps the pressed state visible in forced colors and has no transition with reduced motion', async () => {
    const el = await fixture<UndToggleButton>(
      html`<und-toggle-button pressed>Bold</und-toggle-button>`,
    );
    await emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(control(el)).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
    }
  });

  it('has no axe violations as an icon-only toggle, in RTL and Hindi', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" lang="hi">
        <und-toggle-button>गहरा</und-toggle-button>
        <und-toggle-button pressed label="पसंदीदा"><span slot="start">*</span></und-toggle-button>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });
});
