import {
  ariaSnapshot,
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/resize-handle.js';
import type { UndResizeHandle } from '../src/resize-handle.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const split = async (attrs: { dir?: string; extra?: string } = {}) => {
  const wrapper = await fixture<HTMLElement>(
    html`<div dir=${attrs.dir ?? 'ltr'} style="display:flex;inline-size:1000px;block-size:200px">
      <div id="side" style="inline-size:30%;min-inline-size:0">Sidebar</div>
      <und-resize-handle label="Resize sidebar" collapsible></und-resize-handle>
      <div id="content" style="flex:1 1 0;min-inline-size:0">Content</div>
    </div>`,
  );
  const handle = wrapper.querySelector<UndResizeHandle>('und-resize-handle')!;
  const side = wrapper.querySelector<HTMLElement>('#side')!;
  await handle.updateComplete;
  return { wrapper, handle, side };
};
const aria = (el: UndResizeHandle, name: string): string | null => el.getAttribute(name);
const pct = (el: HTMLElement): number =>
  Math.round(
    (el.getBoundingClientRect().width / el.parentElement!.getBoundingClientRect().width) * 100,
  );

describe('und-resize-handle', () => {
  it('is a focusable separator with a name and a value range', async () => {
    const { handle } = await split();
    expect(handle.tabIndex).toBe(0);
    const tree = await ariaSnapshot(handle);
    expect(tree).toContain('separator "Resize sidebar"');
    expect(aria(handle, 'aria-valuenow')).toBe('30');
    expect(aria(handle, 'aria-valuemin')).toBe('0');
    expect(aria(handle, 'aria-valuemax')).toBe('90');
  });

  it('measures the starting size from the layout', async () => {
    const { handle } = await split();
    expect(Math.round(handle.value ?? 0)).toBe(30);
  });

  it('resizes with the arrow keys (vertical bar)', async () => {
    const { handle, side } = await split();
    const onResize = vi.fn();
    handle.addEventListener('und-resize', onResize);
    handle.focus();
    await userEvent.keyboard('{ArrowRight}');
    await handle.updateComplete;
    expect(pct(side)).toBe(35);
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await handle.updateComplete;
    expect(pct(side)).toBe(25);
    expect(onResize.mock.calls.at(-1)![0].detail).toEqual({ value: 25, collapsed: false });
    // Up and Down do nothing for a vertical bar.
    await userEvent.keyboard('{ArrowDown}');
    expect(pct(side)).toBe(25);
  });

  it('jumps to the limits with Home and End', async () => {
    const { handle, side } = await split();
    handle.focus();
    await userEvent.keyboard('{End}');
    await handle.updateComplete;
    expect(pct(side)).toBe(90);
    await userEvent.keyboard('{Home}');
    await handle.updateComplete;
    expect(pct(side)).toBe(10);
  });

  it('never goes past min or max', async () => {
    const { handle } = await split();
    handle.focus();
    for (let i = 0; i < 20; i += 1) await userEvent.keyboard('{ArrowRight}');
    await handle.updateComplete;
    expect(handle.value).toBe(90);
  });

  it('collapses and restores with Enter', async () => {
    const { handle, side } = await split();
    handle.focus();
    await userEvent.keyboard('{Enter}');
    await handle.updateComplete;
    expect(handle.collapsed).toBe(true);
    expect(side.getBoundingClientRect().width).toBe(0);
    expect(aria(handle, 'aria-valuenow')).toBe('0');
    await userEvent.keyboard('{Enter}');
    await handle.updateComplete;
    expect(handle.collapsed).toBe(false);
    expect(pct(side)).toBe(30);
  });

  it('mirrors the arrow keys in right-to-left', async () => {
    const { handle, side } = await split({ dir: 'rtl' });
    handle.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await handle.updateComplete;
    expect(pct(side)).toBe(35);
    await userEvent.keyboard('{ArrowRight}');
    await handle.updateComplete;
    expect(pct(side)).toBe(30);
  });

  it('resizes by dragging with the pointer', async () => {
    const { wrapper, handle, side } = await split();
    const box = handle.getBoundingClientRect();
    const start = wrapper.getBoundingClientRect();
    const y = box.top + 50;
    handle.dispatchEvent(
      new PointerEvent('pointerdown', {
        button: 0,
        pointerId: 1,
        clientX: box.left + 1,
        clientY: y,
        bubbles: true,
      }),
    );
    handle.dispatchEvent(
      new PointerEvent('pointermove', {
        pointerId: 1,
        clientX: start.left + 500,
        clientY: y,
        bubbles: true,
      }),
    );
    await handle.updateComplete;
    expect(pct(side)).toBe(50);
    handle.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, bubbles: true }));
    handle.dispatchEvent(
      new PointerEvent('pointermove', {
        pointerId: 1,
        clientX: start.left + 700,
        clientY: y,
        bubbles: true,
      }),
    );
    expect(pct(side)).toBe(50);
  });

  it('resizes the element named by for, and a horizontal bar uses Up and Down', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="display:flex;flex-direction:column;inline-size:300px;block-size:400px">
        <und-resize-handle
          for="top"
          orientation="horizontal"
          label="Resize editor"
        ></und-resize-handle>
        <div id="top" style="block-size:50%">Top</div>
        <div style="flex:1 1 0">Bottom</div>
      </div>`,
    );
    const handle = wrapper.querySelector<UndResizeHandle>('und-resize-handle')!;
    await handle.updateComplete;
    handle.focus();
    await userEvent.keyboard('{ArrowDown}');
    await handle.updateComplete;
    expect(wrapper.querySelector<HTMLElement>('#top')!.style.blockSize).toBe('55%');
    await userEvent.keyboard('{ArrowUp}{ArrowUp}');
    await handle.updateComplete;
    expect(wrapper.querySelector<HTMLElement>('#top')!.style.blockSize).toBe('45%');
    expect(await ariaSnapshot(handle)).toContain('separator "Resize editor"');
  });

  it('has a hit area of at least 24 px and a visible focus ring', async () => {
    const { handle } = await split();
    const after = getComputedStyle(handle.shadowRoot!.querySelector('.line')!, '::after');
    expect(parseFloat(after.width)).toBeGreaterThanOrEqual(24);
    handle.focus();
    await userEvent.keyboard('{ArrowRight}');
    const style = getComputedStyle(handle);
    expect(style.outlineStyle).toBe('solid');
  });

  it('is not the only way to resize: every size is reachable by key (WCAG 2.5.7)', async () => {
    const { handle } = await split();
    handle.focus();
    await userEvent.keyboard('{End}');
    expect(handle.value).toBe(90);
  });

  it('passes axe', async () => {
    const { wrapper } = await split();
    await expectNoAxeViolations(wrapper);
  });

  it('honours forced colors and reduced motion', async () => {
    const { handle } = await split();
    await emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    if (matchMedia('(forced-colors: active)').matches) {
      const line = handle.shadowRoot!.querySelector('.line')!;
      expect(getComputedStyle(line).backgroundColor).toBe(systemColor('ButtonBorder'));
    }
    expect(parseFloat(getComputedStyle(handle).transitionDuration)).toBe(0);
  });
});

describe('und-resize-handle pill and reverse', () => {
  it('shows the grab pill at rest by default', async () => {
    const { handle } = await split();
    const pill = handle.shadowRoot!.querySelector<HTMLElement>('.pill')!;
    expect(getComputedStyle(pill).opacity).toBe('1');
  });

  it('hover-pill shows the grab pill on hover and focus, hidden otherwise', async () => {
    const { handle } = await split();
    handle.hoverPill = true;
    await handle.updateComplete;
    // Let the fade-out transition finish.
    await new Promise((resolve) => setTimeout(resolve, 250));
    const pill = handle.shadowRoot!.querySelector<HTMLElement>('.pill')!;
    expect(getComputedStyle(pill).opacity).toBe('0');
    await userEvent.hover(handle);
    await new Promise((resolve) => setTimeout(resolve, 250));
    expect(getComputedStyle(pill).opacity).toBe('1');
  });

  it('reverse resizes the element after the handle and flips the arrow keys', async () => {
    const wrapper = await fixture<HTMLElement>(
      html`<div style="display:flex;inline-size:1000px;block-size:200px">
        <div style="flex:1 1 0;min-inline-size:0">Content</div>
        <und-resize-handle label="Resize end" reverse value="30"></und-resize-handle>
        <div id="end" style="min-inline-size:0">End</div>
      </div>`,
    );
    const handle = wrapper.querySelector<UndResizeHandle>('und-resize-handle')!;
    await handle.updateComplete;
    const end = wrapper.querySelector<HTMLElement>('#end')!;
    expect(handle.target).toBe(end);
    handle.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await handle.updateComplete;
    expect(handle.value).toBe(35);
    expect(pct(end)).toBe(35);
  });
});

describe('und-resize-handle pane after the handle', () => {
  it.each(['ltr', 'rtl'])('for + reverse resizes the later pane in %s', async (dir) => {
    const wrapper = await fixture<HTMLElement>(
      html`<div dir=${dir} style="display:flex;inline-size:1000px;block-size:200px">
        <div style="flex:1 1 0;min-inline-size:0">Content</div>
        <und-resize-handle label="Resize end" for="end" reverse value="30"></und-resize-handle>
        <div id="end" style="min-inline-size:0">End</div>
      </div>`,
    );
    const handle = wrapper.querySelector<UndResizeHandle>('und-resize-handle')!;
    await handle.updateComplete;
    handle.focus();
    // Toward the end pane's own edge shrinks it: Right in LTR, Left in RTL.
    await userEvent.keyboard(dir === 'rtl' ? '{ArrowLeft}' : '{ArrowRight}');
    await handle.updateComplete;
    expect(handle.value).toBe(25);
    await userEvent.keyboard(dir === 'rtl' ? '{ArrowRight}' : '{ArrowLeft}');
    await handle.updateComplete;
    expect(handle.value).toBe(30);
  });
});
