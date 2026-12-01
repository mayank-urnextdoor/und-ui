import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { commands, page, userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import '../src/dialog.js';
import '../src/drawer.js';
import '../src/menu.js';
import '../src/popover.js';
import { toast, type UndToaster } from '../src/toast.js';
import type { UndDialog } from '../src/dialog.js';
import type { UndMenu } from '../src/menu.js';
import type { UndPopover } from '../src/popover.js';
import { deepActiveElement } from '../src/utils/ssr-safe.js';

beforeEach(instantMotion);

afterEach(async () => {
  cleanupFixtures();
  for (const region of document.querySelectorAll('und-toaster')) region.remove();
  await commands.undEmulateMedia({ reducedMotion: null });
  await page.viewport(414, 896);
});

const lines = (n: number, text: string) => `${text} `.repeat(n);

describe('toast does not hide keyboard focus (WCAG 2.4.11)', () => {
  it('keeps every focused element at least partly clear of a visible toast at 320 px', async () => {
    await page.viewport(320, 640);
    await vi.waitFor(() => expect(window.innerHeight).toBe(640));
    const buttons = Array.from(
      { length: 24 },
      (_, i) => html`<p><button type="button" id=${`b${i}`}>Button ${i}</button></p>`,
    );
    await fixture<HTMLDivElement>(html`<div>${buttons}</div>`);
    const toaster = document.createElement('und-toaster') as UndToaster;
    document.body.append(toaster);
    const el = toast(
      {
        label: 'Profile saved',
        description: lines(3, 'Your draft is safe.'),
        action: { label: 'Undo', onAction: () => undefined },
      },
      toaster,
    );
    await el.updateComplete;
    await vi.waitFor(() => expect(toaster.matches(':popover-open')).toBe(true));
    await vi.waitFor(() => expect(toaster.getAnimations({ subtree: true })).toHaveLength(0));
    document.querySelector<HTMLElement>('#b0')!.focus();
    for (let i = 1; i < 24; i++) {
      await userEvent.keyboard('{Tab}');
      const active = deepActiveElement()!;
      if (toaster.contains(active) || toaster.shadowRoot?.contains(active)) continue;
      const a = active.getBoundingClientRect();
      const t = toaster.getBoundingClientRect();
      const covered =
        a.top >= t.top && a.bottom <= t.bottom && a.left >= t.left && a.right <= t.right;
      expect(covered, `#${active.id} fully under the toast`).toBe(false);
    }
  });
});

describe('anchored overlays fit the viewport at 400% zoom', () => {
  it('keeps a long popover visible inside a 320x256 viewport', async () => {
    await page.viewport(320, 256);
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <div style="height: 200px"></div>
        <button type="button" id="t" popovertarget="pop">Open</button>
        <und-popover id="pop" label="Long"><p>${lines(40, 'Popover text.')}</p></und-popover>
        <div style="height: 40px"></div>
      </div>`,
    );
    const el = wrapper.querySelector<UndPopover>('und-popover')!;
    const trigger = wrapper.querySelector<HTMLElement>('#t')!;
    trigger.scrollIntoView({ block: 'end' });
    await userEvent.click(trigger);
    await vi.waitFor(() => expect(el.matches(':popover-open')).toBe(true));
    await new Promise((r) => setTimeout(r, 200));
    const r = el.getBoundingClientRect();
    console.log(
      'DBG',
      JSON.stringify(r),
      el.getAttribute('style'),
      trigger.getBoundingClientRect().top,
      innerHeight,
      el.scrollHeight,
    );
    expect(r.top).toBeGreaterThanOrEqual(-0.5);
    expect(r.bottom).toBeLessThanOrEqual(window.innerHeight + 0.5);
    expect(r.height).toBeGreaterThan(60);
  });

  it('keeps a menu visible inside a 320x120 viewport', async () => {
    await page.viewport(320, 120);
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <div style="height: 60px"></div>
        <und-menu>
          <button slot="trigger" type="button" id="t">Open</button>
          ${Array.from({ length: 8 }, (_, i) => html`<und-menu-item value=${i}>Item ${i}</und-menu-item>`)}
        </und-menu>
        <div style="height: 20px"></div>
      </div>`,
    );
    const menu = wrapper.querySelector<UndMenu>('und-menu')!;
    const t = wrapper.querySelector<HTMLElement>('#t')!;
    t.scrollIntoView({ block: 'end' });
    await userEvent.click(t);
    const surface = menu.shadowRoot!.querySelector<HTMLElement>('[part="menu"]')!;
    await vi.waitFor(() => expect(surface.matches(':popover-open')).toBe(true));
    await vi.waitFor(
      () => {
        const r = surface.getBoundingClientRect();
        expect(r.top).toBeGreaterThanOrEqual(-0.5);
        expect(r.bottom).toBeLessThanOrEqual(window.innerHeight + 0.5);
        expect(r.height).toBeGreaterThan(40);
      },
      { timeout: 10_000 },
    );
  });
});

describe('modal dialog Tab order', () => {
  it('reaches the close button going forwards and never lands on the <dialog> itself', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-dialog label="Edit profile">
          <label>Name <input id="name" /></label>
          <button type="button" id="save" slot="footer">Save</button>
        </und-dialog>
      </div>`,
    );
    const el = wrapper.querySelector<UndDialog>('und-dialog')!;
    el.show();
    await vi.waitFor(() => expect(el.shadowRoot!.querySelector('dialog')!.open).toBe(true));
    await vi.waitFor(() => expect(document.activeElement).toBe(el.querySelector('#name')));
    const seen: string[] = [];
    for (let i = 0; i < 4; i++) {
      await userEvent.keyboard('{Tab}');
      const active = deepActiveElement();
      seen.push(
        active instanceof HTMLDialogElement
          ? 'dialog'
          : active?.id || active?.getAttribute('part') || active?.localName || '?',
      );
    }
    expect(seen).not.toContain('dialog');
    expect(seen).toContain('close-button');
  });
});
