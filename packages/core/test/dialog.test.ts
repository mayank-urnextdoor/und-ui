import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { commands, server, userEvent } from 'vitest/browser';
import { defaultMotion, instantMotion } from './motion.js';
import '../src/dialog.js';
import '../src/drawer.js';
import '../src/popover.js';
import type { UndDialog } from '../src/dialog.js';
import type { UndDrawer } from '../src/drawer.js';
import type { UndPopover } from '../src/popover.js';
import { deepActiveElement } from '../src/utils/ssr-safe.js';

beforeEach(instantMotion);

afterEach(async () => {
  cleanupFixtures();
  await commands.undEmulateMedia({ reducedMotion: null });
});

const native = (el: UndDialog): HTMLDialogElement => el.shadowRoot!.querySelector('dialog')!;

const settled = (el: UndDialog, event: 'und-after-open' | 'und-after-close') =>
  new Promise<void>((resolve) => el.addEventListener(event, () => resolve(), { once: true }));

/**
 * A click on the ::backdrop targets the <dialog> itself, outside its box. It
 * is dispatched directly: a forced Playwright click on the page behind a modal
 * dialog crashes Firefox's test session after a few repetitions.
 */
function clickBackdrop(el: UndDialog): void {
  const init = { bubbles: true, composed: true, cancelable: true, clientX: 2, clientY: 2 };
  native(el).dispatchEvent(new PointerEvent('pointerdown', init));
  native(el).dispatchEvent(new MouseEvent('click', init));
}

async function openDialog(el: UndDialog): Promise<void> {
  const done = settled(el, 'und-after-open');
  el.open = true;
  await done;
}

const page = (dialogAttrs = html``) =>
  html`<div>
    <button type="button" id="before">Before</button>
    <button type="button" id="opener" commandfor="dlg" command="--und-open">Edit profile</button>
    ${dialogAttrs}
  </div>`;

describe('und-dialog', () => {
  it('opens as a modal native dialog named by its label', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      page(
        html`<und-dialog id="dlg" label="Edit profile">
          <span slot="description">Changes are visible to everyone.</span>
          <label>Name <input /></label>
          <button slot="footer" type="button">Save</button>
        </und-dialog>`,
      ),
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    expect(native(el).open).toBe(false);
    await openDialog(el);
    expect(native(el).matches(':modal')).toBe(true);
    await expectRoleAndName(el, 'dialog', 'Edit profile');
    const dialog = native(el);
    expect(dialog.getAttribute('aria-labelledby')).toBe('title');
    expect(dialog.getAttribute('aria-describedby')).toBe('description');
    expect(await ariaSnapshot(el)).toContain('Changes are visible to everyone.');
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(el);
  });

  it('opens from an invoker command, focuses an autofocus field and returns focus on Escape', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      page(
        html`<und-dialog id="dlg" label="Edit profile">
          <label>Name <input id="name" autofocus /></label>
          <button type="button">Save</button>
        </und-dialog>`,
      ),
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    const opener = wrapper.querySelector<HTMLButtonElement>('#opener')!;
    const changes: unknown[] = [];
    el.addEventListener('und-open-change', (event) => changes.push((event as CustomEvent).detail));

    const opened = settled(el, 'und-after-open');
    await userEvent.click(opener);
    await opened;
    expect(el.open).toBe(true);
    expect(document.activeElement?.id).toBe('name');

    // The page behind a modal dialog is inert.
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    expect(document.activeElement?.id).toBe('name');

    const closed = settled(el, 'und-after-close');
    await userEvent.keyboard('{Escape}');
    await closed;
    expect(el.open).toBe(false);
    expect(document.activeElement).toBe(opener);
    expect(changes).toEqual([
      { open: true, reason: 'command' },
      { open: false, reason: 'escape' },
    ]);
  });

  it('focuses the title by default, as Astryx does, then Tab reaches the controls', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      page(
        html`<und-dialog id="dlg" label="Edit profile">
          <label>Name <input id="name" /></label>
        </und-dialog>`,
      ),
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    await openDialog(el);
    expect(el.shadowRoot!.activeElement?.getAttribute('part')).toBe('title');
    await userEvent.keyboard('{Tab}');
    expect(el.shadowRoot!.activeElement?.getAttribute('part')).toBe('close-button');
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('name');
  });

  it('keeps Tab inside the dialog', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      page(
        html`<und-dialog id="dlg" label="Tabbing">
          <button type="button" id="a" autofocus>A</button>
          <button type="button" id="b">B</button>
        </und-dialog>`,
      ),
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    await openDialog(el);
    expect(document.activeElement?.id).toBe('a');
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('b');
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    expect(document.activeElement?.id).toBe('a');
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    // Before the content comes the close button, still inside the dialog.
    expect(el.shadowRoot!.activeElement?.getAttribute('part')).toBe('close-button');
  });

  it('lets und-open-change cancel a user close', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Unsaved changes"><button type="button">Stay</button></und-dialog>`,
    );
    await openDialog(el);
    el.addEventListener('und-open-change', (event) => event.preventDefault());
    await userEvent.keyboard('{Escape}');
    await userEvent.click(el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!);
    expect(el.open).toBe(true);
    expect(native(el).open).toBe(true);
  });

  it('closes on a backdrop click and on the close button', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Backdrop"><p>Body</p></und-dialog>`,
    );
    const reasons: string[] = [];
    el.addEventListener('und-open-change', (event) =>
      reasons.push((event as CustomEvent<{ reason: string }>).detail.reason),
    );
    await openDialog(el);
    // A click inside the panel does not close it.
    await userEvent.click(el.querySelector('p')!);
    expect(el.open).toBe(true);
    clickBackdrop(el);
    expect(el.open).toBe(false);
    await el.updateComplete;
    expect(native(el).open).toBe(false);

    await openDialog(el);
    await userEvent.click(el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!);
    expect(el.open).toBe(false);
    expect(reasons).toEqual(['backdrop', 'close-button']);
  });

  it('closedby="none" ignores Escape and the backdrop', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Required" closedby="none" no-close-button>
        <button type="button">OK</button>
      </und-dialog>`,
    );
    await openDialog(el);
    await userEvent.keyboard('{Escape}');
    clickBackdrop(el);
    expect(el.open).toBe(true);
    expect(el.shadowRoot!.querySelector('.close')).toBeNull();
  });

  it('renders an alert dialog: alertdialog role, no close button, no backdrop dismiss', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog variant="alert" label="Delete project?">
        <span slot="description">This cannot be undone.</span>
        <button slot="footer" type="button" autofocus>Cancel</button>
        <button slot="footer" type="button">Delete</button>
      </und-dialog>`,
    );
    await openDialog(el);
    await expectRoleAndName(el, 'alertdialog', 'Delete project?');
    // axe-core on this open alert dialog crashes Firefox's test page (a page
    // crash inside axe, not an assertion failure); Firefox still runs every
    // behavioural check below, and Chromium and WebKit run axe.
    if (server.browser !== 'firefox') await expectNoAxeViolations(el);
    expect(el.shadowRoot!.querySelector('.close')).toBeNull();
    // The least destructive action gets focus.
    expect(document.activeElement?.textContent).toBe('Cancel');
    clickBackdrop(el);
    expect(el.open).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(el.open).toBe(false);
  });

  it('stays open when reopened right after closing (stale close event)', async () => {
    const el = await fixture<UndDialog>(html`<und-dialog label="Again"><p>Body</p></und-dialog>`);
    await openDialog(el);
    el.close();
    await el.updateComplete;
    await openDialog(el);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(el.open).toBe(true);
    expect(native(el).open).toBe(true);
  });

  it('shows no focus ring on the element focused by a pointer or programmatic open', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      page(html`<und-dialog id="dlg" label="Quiet open"><p>Body</p></und-dialog>`),
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    const opened = settled(el, 'und-after-open');
    await userEvent.click(wrapper.querySelector<HTMLButtonElement>('#opener')!);
    await opened;
    const focused = el.shadowRoot!.activeElement as HTMLElement | null;
    expect(focused).not.toBeNull();
    expect(focused!.matches(':focus-visible')).toBe(false);
    expect(getComputedStyle(focused!).outlineStyle).toBe('none');
  });

  it('honours initial-focus', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Focus" initial-focus="#second">
        <button type="button">First</button>
        <button type="button" id="second">Second</button>
      </und-dialog>`,
    );
    await openDialog(el);
    expect(document.activeElement?.id).toBe('second');
  });

  it('locks page scrolling while modal and restores it', async () => {
    const el = await fixture<UndDialog>(html`<und-dialog label="Scroll"><p>Body</p></und-dialog>`);
    const root = document.documentElement;
    await openDialog(el);
    expect(root.style.overflow).toBe('hidden');
    const closed = settled(el, 'und-after-close');
    el.close();
    await closed;
    expect(root.style.overflow).toBe('');
  });

  it('closes inner layers first: a popover, then a nested dialog, then the dialog', async () => {
    const outer = await fixture<UndDialog>(
      html`<und-dialog label="Outer">
        <button type="button" id="pop-trigger" popovertarget="pop">More</button>
        <und-popover id="pop" label="More options"
          ><button type="button">Inside</button></und-popover
        >
        <und-dialog id="inner" label="Inner"
          ><button type="button">Inner button</button></und-dialog
        >
      </und-dialog>`,
    );
    const inner = outer.querySelector<UndDialog>('#inner')!;
    const popover = outer.querySelector<UndPopover>('und-popover')!;
    await openDialog(outer);

    await userEvent.click(outer.querySelector('#pop-trigger')!);
    expect(popover.open).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(popover.open).toBe(false);
    expect(outer.open).toBe(true);

    await openDialog(inner);
    expect(native(inner).matches(':modal')).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(inner.open).toBe(false);
    expect(outer.open).toBe(true);
    // Focus went back into the outer dialog.
    expect(outer.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(outer.open).toBe(false);
  });

  it('closes from a method="dialog" form with its return value', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Confirm">
        <form method="dialog">
          <button value="cancel">Cancel</button>
          <button value="ok">OK</button>
        </form>
      </und-dialog>`,
    );
    await openDialog(el);
    await userEvent.click(el.querySelector('button[value="ok"]')!);
    expect(el.open).toBe(false);
    expect(el.returnValue).toBe('ok');
  });

  it('supports a non-modal dialog that leaves the page usable', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="outside">Outside</button>
        <und-dialog modal="false" label="Side note"
          ><button type="button">Inside</button></und-dialog
        >
      </div>`,
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    expect(el.modal).toBe(false);
    await openDialog(el);
    expect(native(el).matches(':modal')).toBe(false);
    expect(document.documentElement.style.overflow).toBe('');
    const outside = wrapper.querySelector<HTMLButtonElement>('#outside')!;
    outside.focus();
    expect(document.activeElement).toBe(outside);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!.focus();
    await userEvent.keyboard('{Escape}');
    expect(el.open).toBe(false);

    await openDialog(el);
    await userEvent.click(outside);
    expect(el.open).toBe(false);
  });

  it('animates with token durations and drops movement under reduced motion', async () => {
    defaultMotion();
    const el = await fixture<UndDialog>(html`<und-dialog label="Motion"><p>Body</p></und-dialog>`);
    await openDialog(el);
    const style = getComputedStyle(native(el));
    // WebKit re-evaluates media queries in adopted sheets lazily: poll.
    await vi.waitFor(() => expect(style.transitionDuration.split(',')[0]?.trim()).toBe('0.55s'));

    await commands.undEmulateMedia({ reducedMotion: 'reduce' });
    const reduced = getComputedStyle(native(el));
    expect(reduced.transitionDuration.split(',').every((d) => d.trim() === '0s')).toBe(true);
    expect(reduced.getPropertyValue('--_spatial').trim()).toBe('0');
  });

  it('fires und-after-open even with an endless animation inside (a spinner)', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Loading">
        <style>
          @keyframes und-test-spin {
            to {
              rotate: 1turn;
            }
          }
        </style>
        <div role="status" style="animation: und-test-spin 1s linear infinite">Loading</div>
      </und-dialog>`,
    );
    await openDialog(el);
    expect(el.querySelector('[role="status"]')!.getAnimations()).toHaveLength(1);
  });

  it('fires und-after-close only after the exit finishes', async () => {
    const el = await fixture<UndDialog>(html`<und-dialog label="Exit"><p>Body</p></und-dialog>`);
    await openDialog(el);
    const afterClose = vi.fn();
    el.addEventListener('und-after-close', afterClose);
    const closed = settled(el, 'und-after-close');
    el.open = false;
    await el.updateComplete;
    expect(afterClose).not.toHaveBeenCalled();
    await closed;
    expect(afterClose).toHaveBeenCalledTimes(1);
    expect(deepActiveElement()).not.toBe(el);
  });
});

describe('und-dialog presentation', () => {
  it('shows as a bottom sheet with a grab handle and no close button', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Edit profile" presentation="bottom-sheet"><p>Body</p></und-dialog>`,
    );
    el.open = true;
    await el.updateComplete;
    const dialog = el.shadowRoot!.querySelector('dialog')!;
    expect(dialog.classList.contains('sheet')).toBe(true);
    expect(el.shadowRoot!.querySelector('[part="handle"]')).not.toBeNull();
    expect(el.shadowRoot!.querySelector('.close')).toBeNull();
    const rect = dialog.getBoundingClientRect();
    expect(Math.round(rect.bottom)).toBe(window.innerHeight);
    expect(getComputedStyle(dialog).borderBottomLeftRadius).toBe('0px');
  });

  it('stays a centred dialog for adaptive on a fine pointer', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog label="Edit profile" presentation="adaptive"><p>Body</p></und-dialog>`,
    );
    el.open = true;
    await el.updateComplete;
    const sheet = matchMedia('(max-width: 1024px) and (pointer: coarse) and (hover: none)').matches;
    expect(el.shadowRoot!.querySelector('dialog')!.classList.contains('sheet')).toBe(sheet);
    expect(Boolean(el.shadowRoot!.querySelector('.close'))).toBe(!sheet);
  });
});

describe('und-drawer', () => {
  it('slides from the inline end, which is the left edge in RTL', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-drawer label="Filters"><button type="button">Apply</button></und-drawer>
        <div dir="rtl">
          <und-drawer label="فلاتر"><button type="button">تطبيق</button></und-drawer>
        </div>
      </div>`,
    );
    const [ltr, rtl] = [...wrapper.querySelectorAll<UndDrawer>('und-drawer')] as [
      UndDrawer,
      UndDrawer,
    ];
    expect(ltr.placement).toBe('end');
    await openDialog(ltr);
    const ltrRect = native(ltr).getBoundingClientRect();
    // The scroll lock keeps a stable scrollbar gutter: the edge is clientWidth.
    expect(Math.round(ltrRect.right)).toBe(document.documentElement.clientWidth);
    await expectRoleAndName(ltr, 'dialog', 'Filters');
    await expectNoAxeViolations(ltr);
    const closed = settled(ltr, 'und-after-close');
    ltr.open = false;
    await closed;

    await openDialog(rtl);
    expect(Math.round(native(rtl).getBoundingClientRect().left)).toBe(0);
    await userEvent.keyboard('{Escape}');
    expect(rtl.open).toBe(false);
  });

  it('attaches to the top and bottom edges', async () => {
    const el = await fixture<UndDrawer>(
      html`<und-drawer placement="bottom" label="Share"><p>Options</p></und-drawer>`,
    );
    await openDialog(el);
    const rect = native(el).getBoundingClientRect();
    expect(Math.round(rect.bottom)).toBe(window.innerHeight);
    expect(Math.round(rect.width)).toBe(document.documentElement.clientWidth);
  });

  it('purpose sets dismissal: form keeps the backdrop, required has no close button and ignores Escape', async () => {
    const form = await fixture<UndDialog>(
      html`<und-dialog label="Edit" purpose="form"
        ><button type="button">Save</button></und-dialog
      >`,
    );
    await openDialog(form);
    clickBackdrop(form);
    expect(form.open).toBe(true);
    await userEvent.keyboard('{Escape}');
    expect(form.open).toBe(false);

    const required = await fixture<UndDialog>(
      html`<und-dialog label="Accept" purpose="required"
        ><button type="button">OK</button></und-dialog
      >`,
    );
    await openDialog(required);
    expect(required.shadowRoot!.querySelector('.close')).toBeNull();
    await userEvent.keyboard('{Escape}');
    expect(required.open).toBe(true);
  });

  it('width and max-height take pixels or CSS lengths; inline renders in the page flow', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="display:flex;justify-content:center;padding:40px">
        <und-dialog open inline width="240" max-height="10rem" label="Preview">
          <p style="block-size:400px">Long</p>
        </und-dialog>
      </div>`,
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    await vi.waitFor(() => expect(native(el).open).toBe(true));
    const rect = native(el).getBoundingClientRect();
    expect(Math.round(rect.width)).toBe(240);
    expect(Math.round(rect.height)).toBe(160);
    expect(native(el).matches(':modal')).toBe(false);
    const box = wrapper.getBoundingClientRect();
    expect(Math.round(rect.top - box.top)).toBe(40);
    // An inline preview does not take focus.
    expect(deepActiveElement()).not.toBe(el.shadowRoot!.querySelector('#title'));
  });

  it('variant="fullscreen" fills the viewport; description and header-end render', async () => {
    const el = await fixture<UndDialog>(
      html`<und-dialog variant="fullscreen" label="Docs" description="Everything" header-divider>
        <span slot="header-end" id="badge">Beta</span>
        <p>Body</p>
      </und-dialog>`,
    );
    await openDialog(el);
    const rect = native(el).getBoundingClientRect();
    expect(Math.round(rect.width)).toBe(document.documentElement.clientWidth);
    const description = el.shadowRoot!.querySelector<HTMLElement>('[part="description"]')!;
    expect(getComputedStyle(description).fontSize).toBe('12px');
    const body = el.shadowRoot!.querySelector<HTMLElement>('[part="body"]')!;
    expect(getComputedStyle(body).borderTopWidth).toBe('1px');
    expect(el.querySelector('#badge')!.assignedSlot?.name).toBe('header-end');
  });
});
