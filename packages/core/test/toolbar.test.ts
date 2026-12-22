import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/icon-button.js';
import '../src/toolbar.js';
import type { UndToolbar } from '../src/toolbar.js';
import { systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const editor = () =>
  fixture<HTMLDivElement>(
    html`<div>
      <button
        type="button"
        id="before"
        style="min-inline-size: 24px; min-block-size: 24px; margin: 4px"
      >
        Before
      </button>
      <und-toolbar label="Formatting">
        <und-button variant="ghost" id="b1">Bold</und-button>
        <und-button variant="ghost" id="b2">Italic</und-button>
        <und-button variant="ghost" id="b3" disabled>Underline</und-button>
        <select id="size" aria-label="Size">
          <option>12</option>
          <option>14</option>
        </select>
        <a href="#help" id="help">Help</a>
        <input id="find" aria-label="Find" value="abc" />
      </und-toolbar>
      <button
        type="button"
        id="after"
        style="min-inline-size: 24px; min-block-size: 24px; margin: 4px"
      >
        After
      </button>
    </div>`,
  );

/** Waits for the toolbar and the buttons in it to render, so `focus()` reaches the inner buttons. */
async function ready(toolbar: UndToolbar): Promise<void> {
  await toolbar.updateComplete;
  await Promise.all(
    [
      ...toolbar.querySelectorAll<HTMLElement & { updateComplete?: Promise<unknown> }>(
        'und-button',
      ),
    ].map((button) => button.updateComplete),
  );
}

const active = (): string => (document.activeElement as HTMLElement | null)?.id ?? '';
const byId = (root: ParentNode, id: string): HTMLElement =>
  root.querySelector<HTMLElement>(`#${id}`)!;

describe('und-toolbar', () => {
  it('is a named toolbar and one tab stop', async () => {
    const root = await editor();
    const toolbar = root.querySelector<UndToolbar>('und-toolbar')!;
    await ready(toolbar);
    expect(toolbar.getAttribute('role')).toBe('toolbar');
    await expectRoleAndName(toolbar, 'toolbar', 'Formatting');
    expect(toolbar.hasAttribute('aria-orientation')).toBe(false);
    byId(root, 'before').focus();
    await userEvent.keyboard('{Tab}');
    expect(active()).toBe('b1');
    await userEvent.keyboard('{Tab}');
    expect(active()).toBe('after');
    await expectNoAxeViolations(root);
  });

  it('moves with arrow keys, Home and End, skipping disabled controls and wrapping', async () => {
    const root = await editor();
    const toolbar = root.querySelector<UndToolbar>('und-toolbar')!;
    await ready(toolbar);
    byId(root, 'b1').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('b2');
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('size');
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('size');
  });

  it('leaves arrow keys to selects and text inputs, and returns to the last focused control', async () => {
    const root = await editor();
    const toolbar = root.querySelector<UndToolbar>('und-toolbar')!;
    await ready(toolbar);
    byId(root, 'help').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('find');
    await userEvent.keyboard('{ArrowLeft}');
    expect(active()).toBe('find');
    await userEvent.keyboard('{Tab}');
    expect(active()).toBe('after');
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    expect(active()).toBe('find');
    byId(root, 'help').focus();
    await userEvent.keyboard('{Home}');
    expect(active()).toBe('b1');
    await userEvent.keyboard('{End}');
    expect(active()).toBe('find');
  });

  it('mirrors horizontal arrows in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl">
        <und-toolbar label="עיצוב">
          <und-button id="r1" variant="ghost">א</und-button>
          <und-button id="r2" variant="ghost">ב</und-button>
        </und-toolbar>
      </div>`,
    );
    await ready(wrapper.querySelector<UndToolbar>('und-toolbar')!);
    byId(wrapper, 'r1').focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(active()).toBe('r2');
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('r1');
  });

  it('supports the vertical orientation with Up and Down', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<und-toolbar label="Tools" orientation="vertical">
        <und-button id="v1" variant="ghost">One</und-button>
        <und-button id="v2" variant="ghost">Two</und-button>
      </und-toolbar>`,
    );
    const toolbar = wrapper as unknown as UndToolbar;
    await ready(toolbar);
    expect(toolbar.getAttribute('aria-orientation')).toBe('vertical');
    byId(toolbar, 'v1').focus();
    await vi.waitFor(() => expect(active()).toBe('v1'));
    // The cross-axis arrow does not move the tab stop.
    await userEvent.keyboard('{ArrowRight}');
    expect(toolbar.items.map((item) => item.tabIndex)).toEqual([0, -1]);
    byId(toolbar, 'v1').focus();
    await vi.waitFor(() => expect(active()).toBe('v1'));
    await userEvent.keyboard('{ArrowDown}');
    await vi.waitFor(() => expect(active()).toBe('v2'));
    await userEvent.keyboard('{ArrowUp}');
    expect(active()).toBe('v1');
  });

  it('keeps one tab stop when controls are added, removed or disabled later', async () => {
    const root = await editor();
    const toolbar = root.querySelector<UndToolbar>('und-toolbar')!;
    await ready(toolbar);
    const extra = document.createElement('und-button');
    extra.id = 'late';
    extra.textContent = 'Late';
    toolbar.prepend(extra);
    await new Promise((resolve) => setTimeout(resolve, 50));
    const stops = toolbar.items.filter((item) => item.tabIndex === 0);
    expect(stops).toHaveLength(1);
    byId(root, 'late').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('b1');
    byId(root, 'b2').toggleAttribute('disabled', true);
    await new Promise((resolve) => setTimeout(resolve, 50));
    byId(root, 'b1').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(active()).toBe('size');
  });

  it('honours forced colors', async () => {
    const root = await editor();
    const toolbar = root.querySelector<UndToolbar>('und-toolbar')!;
    await ready(toolbar);
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(toolbar).borderTopColor).toBe(systemColor('CanvasText'));
    }
  });
});

describe('und-toolbar slots', () => {
  it('places start, center and end content and honours size and dividers', async () => {
    const el = await fixture<UndToolbar>(
      html`<und-toolbar label="Doc" size="sm" dividers="bottom">
        <und-button slot="start" variant="ghost">Back</und-button>
        <span slot="center">Title</span>
        <und-button slot="end">Save</und-button>
      </und-toolbar>`,
    );
    await el.updateComplete;
    const start = el.querySelector('[slot="start"]')!.getBoundingClientRect();
    const end = el.querySelector('[slot="end"]')!.getBoundingClientRect();
    expect(start.left).toBeLessThan(end.left);
    expect(el.hasAttribute('has-center')).toBe(true);
    expect(getComputedStyle(el).borderBottomWidth).toBe('1px');
  });
});
