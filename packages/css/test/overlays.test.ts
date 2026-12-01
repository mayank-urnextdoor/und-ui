/**
 * The CSS-only overlay twins (.und-dialog, .und-popover, .und-tooltip) must
 * look like their components: same custom property API and the same computed
 * styles, in every engine. The twins work without script through native
 * <dialog>, [popover] and invoker commands.
 */
import { cleanupFixtures, expectNoAxeViolations, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { commands, userEvent } from 'vitest/browser';
import '@und-ui/core/dialog.js';
import '@und-ui/core/popover.js';
import '@und-ui/core/tooltip.js';
import type { UndDialog, UndPopover, UndTooltip } from '@und-ui/core';
import dialogCss from '../src/components/dialog.css?raw';
import popoverCss from '../src/components/popover.css?raw';
import tooltipCss from '../src/components/tooltip.css?raw';
import undefinedCss from '../src/undefined.css?raw';
import dialogStyles from '../../core/src/components/dialog/dialog.styles.ts?raw';
import popoverStyles from '../../core/src/components/popover/popover.styles.ts?raw';
import tooltipStyles from '../../core/src/components/tooltip/tooltip.styles.ts?raw';

const sheet = new CSSStyleSheet();

// Parity is about static styles; motion is tested with the components. Reduced
// motion makes every duration zero, so nothing waits on an animation timeline
// (WebKit's stalls when several browser suites run at once).
beforeAll(async () => {
  await commands.undEmulateMedia({ reducedMotion: 'reduce' });
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${undefinedCss}\n${dialogCss}\n${popoverCss}\n${tooltipCss}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(async () => {
  await commands.undEmulateMedia({ reducedMotion: null });
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

afterEach(cleanupFixtures);

const publicProperties = (css: string): string[] =>
  [...new Set(css.match(/--und-[a-z0-9-]+/g) ?? [])].sort();

const SURFACE = [
  'background-color',
  'color',
  'border-top-color',
  'border-top-width',
  'border-top-left-radius',
  'box-shadow',
  'padding-top',
  'padding-left',
  'line-height',
  'max-height',
] as const;

function expectSameStyles(a: Element, b: Element, properties: readonly string[]): void {
  const left = getComputedStyle(a);
  const right = getComputedStyle(b);
  for (const property of properties) {
    expect.soft(right.getPropertyValue(property), property).toBe(left.getPropertyValue(property));
  }
}

// WebKit can end an eased fade a hair below 1.
const settled = (el: Element) =>
  vi.waitFor(() => expect(Number(getComputedStyle(el).opacity)).toBeGreaterThan(0.99));

describe('@und-ui/css overlays', () => {
  it.each([
    ['dialog', dialogCss, dialogStyles],
    ['popover', popoverCss, popoverStyles],
    ['tooltip', tooltipCss, tooltipStyles],
  ])('.und-%s reads exactly the same --und-* properties as the component', (_, twin, component) => {
    expect(publicProperties(twin)).toEqual(publicProperties(component));
  });

  it.each(['sm', 'md', 'lg'])('matches <und-dialog size=%s>', async (size) => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-dialog size=${size} label="Title" modal="false">
          <p>Body</p>
          <button slot="footer" type="button">OK</button>
        </und-dialog>
        <dialog class="und-dialog ${size === 'md' ? '' : `und-dialog--${size}`}" aria-label="Title">
          <div class="und-dialog__header">
            <h2 class="und-dialog__title">Title</h2>
            <button type="button" class="und-dialog__close" aria-label="Close">×</button>
          </div>
          <div class="und-dialog__body"><p>Body</p></div>
          <div class="und-dialog__footer"><button type="button">OK</button></div>
        </dialog>
      </div>`,
    );
    const component = wrapper.querySelector<UndDialog>('und-dialog')!;
    component.show();
    await component.updateComplete;
    const plain = wrapper.querySelector<HTMLDialogElement>('dialog.und-dialog')!;
    plain.show();
    const inner = component.shadowRoot!.querySelector('dialog')!;
    await settled(inner);
    await settled(plain);
    expectSameStyles(inner, plain, [...SURFACE, 'width']);
    const part = (name: string) => component.shadowRoot!.querySelector(`[part="${name}"]`)!;
    expectSameStyles(part('title'), plain.querySelector('.und-dialog__title')!, [
      'font-size',
      'font-weight',
      'line-height',
    ]);
    for (const name of ['header', 'body', 'footer']) {
      expectSameStyles(part(name), plain.querySelector(`.und-dialog__${name}`)!, [
        'padding-top',
        'padding-bottom',
        'padding-left',
      ]);
    }
    expectSameStyles(part('close-button'), plain.querySelector('.und-dialog__close')!, [
      'width',
      'height',
      'color',
      'border-top-left-radius',
    ]);
  });

  it('opens and closes the CSS-only dialog with invoker commands, no script', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" commandfor="css-dlg" command="show-modal">Edit</button>
        <dialog id="css-dlg" class="und-dialog" aria-labelledby="css-dlg-title">
          <div class="und-dialog__header">
            <h2 id="css-dlg-title" class="und-dialog__title">Edit profile</h2>
            <button
              type="button"
              class="und-dialog__close"
              commandfor="css-dlg"
              command="close"
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <div class="und-dialog__body"><p>Body</p></div>
        </dialog>
      </div>`,
    );
    const dialog = wrapper.querySelector('dialog')!;
    await userEvent.click(wrapper.querySelector('button')!);
    expect(dialog.matches(':modal')).toBe(true);
    await settled(dialog);
    await expectNoAxeViolations(wrapper);
    await userEvent.click(dialog.querySelector('.und-dialog__close')!);
    expect(dialog.open).toBe(false);
  });

  it('matches <und-popover>', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif">
        <und-popover id="a" label="Info"><p>Text</p></und-popover>
        <div id="b" popover class="und-popover" role="dialog" aria-label="Info"><p>Text</p></div>
      </div>`,
    );
    const component = wrapper.querySelector<UndPopover>('und-popover')!;
    const plain = wrapper.querySelector<HTMLElement>('#b')!;
    component.showPopover();
    await settled(component);
    expectSameStyles(component, plain, ['background-color', 'color', 'padding-top', 'max-width']);
    plain.showPopover();
    await settled(plain);
    expectSameStyles(component, plain, [...SURFACE, 'max-width']);
    await expectNoAxeViolations(wrapper);
  });

  it('matches <und-tooltip>', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="font: 16px/1.5 system-ui, sans-serif; display: flex; gap: 2rem">
        <button type="button" id="t1" aria-label="Save" style="min-inline-size: 2rem">S</button>
        <und-tooltip for="t1">Saves a draft</und-tooltip>
        <button type="button" aria-label="Save" aria-describedby="t2" style="min-inline-size: 2rem">
          S
        </button>
        <div id="t2" popover="manual" class="und-tooltip" role="tooltip">Saves a draft</div>
      </div>`,
    );
    const component = wrapper.querySelector<UndTooltip>('und-tooltip')!;
    const plain = wrapper.querySelector<HTMLElement>('#t2')!;
    component.open = true;
    await component.updateComplete;
    plain.showPopover();
    await vi.waitFor(() => expect(component.getAnimations()).toHaveLength(0));
    await vi.waitFor(() => expect(plain.getAnimations()).toHaveLength(0));
    expectSameStyles(component, plain, [
      'background-color',
      'color',
      'padding-top',
      'padding-left',
      'border-top-left-radius',
      'font-size',
      'line-height',
      'max-width',
    ]);
    await expectNoAxeViolations(wrapper);
  });

  it('hides overlay elements before they upgrade (:not(:defined))', () => {
    // <und-drawer> and <und-menu> are not registered in this test file.
    const pending = document.createElement('und-drawer');
    pending.textContent = 'Drawer content';
    const menu = document.createElement('und-menu');
    const trigger = document.createElement('button');
    trigger.slot = 'trigger';
    trigger.textContent = 'File';
    const item = document.createElement('und-menu-item');
    item.textContent = 'New';
    menu.append(trigger, item);
    document.body.append(pending, menu);
    try {
      expect(getComputedStyle(pending).display).toBe('none');
      expect(getComputedStyle(trigger).display).not.toBe('none');
      expect(getComputedStyle(item).display).toBe('none');
    } finally {
      pending.remove();
      menu.remove();
    }
  });
});
