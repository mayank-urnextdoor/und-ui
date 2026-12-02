import { cleanupFixtures, expectNoAxeViolations, fixture, ariaSnapshot } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { instantMotion } from './motion.js';
import { undAlert, undConfirm } from '../src/alert-dialog.js';

beforeEach(instantMotion);

afterEach(() => {
  cleanupFixtures();
  for (const dialog of document.querySelectorAll('und-dialog')) dialog.remove();
});

const dialog = (): HTMLElement | null => document.querySelector('und-dialog');
const buttons = (): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>('und-dialog und-button'),
];
const waitOpen = () => vi.waitFor(() => expect(dialog()?.hasAttribute('open')).toBe(true));
const waitGone = () => vi.waitFor(() => expect(dialog()).toBeNull());

describe('undConfirm() and undAlert()', () => {
  it('shows an alert dialog and resolves true on Confirm', async () => {
    const opener = await fixture<HTMLButtonElement>(html`<button type="button">Delete</button>`);
    opener.focus();
    const result = undConfirm({
      title: 'Delete this draft?',
      message: 'This cannot be undone.',
      confirmLabel: 'Delete',
      tone: 'danger',
    });
    await waitOpen();
    const el = dialog()!;
    const native = el.shadowRoot!.querySelector('dialog')!;
    expect(native.getAttribute('role')).toBe('alertdialog');
    expect(native.matches(':modal')).toBe(true);
    expect(await ariaSnapshot(document.body)).toMatch(/- alertdialog "Delete this draft\?"/);
    // axe-core on this dialog (it holds und-button controls) crashes the Firefox
    // test page on the shared runner, so Firefox is checked by the roles above.
    if (!navigator.userAgent.includes('Firefox')) await expectNoAxeViolations(el);
    // Cancel has focus first; Confirm is the second button.
    expect(buttons().map((b) => b.textContent)).toEqual(['Cancel', 'Delete']);
    expect(document.activeElement).toBe(buttons()[0]);
    await userEvent.click(buttons()[1]!);
    await expect(result).resolves.toBe(true);
    await waitGone();
    expect(document.activeElement).toBe(opener);
  });

  it('resolves false on Cancel and on Escape', async () => {
    const first = undConfirm({ title: 'Leave page?' });
    await waitOpen();
    await userEvent.click(buttons()[0]!);
    await expect(first).resolves.toBe(false);
    await waitGone();

    const second = undConfirm({ title: 'Leave page?' });
    await waitOpen();
    await userEvent.keyboard('{Escape}');
    await expect(second).resolves.toBe(false);
    await waitGone();
  });

  it('does not close on a backdrop click, and treats text as plain text', async () => {
    const result = undConfirm({ title: '<img src=x onerror=alert(1)>', message: '<b>bold</b>' });
    await waitOpen();
    const el = dialog()!;
    expect(el.querySelector('img, b')).toBeNull();
    expect(el.querySelector('[slot="description"]')!.textContent).toBe('<b>bold</b>');
    const native = el.shadowRoot!.querySelector('dialog')!;
    const init = { bubbles: true, composed: true, clientX: 1, clientY: 1 };
    native.dispatchEvent(new PointerEvent('pointerdown', init));
    native.dispatchEvent(new MouseEvent('click', init));
    expect(el.hasAttribute('open')).toBe(true);
    await userEvent.keyboard('{Escape}');
    await expect(result).resolves.toBe(false);
  });

  it('undAlert resolves once acknowledged, with focus on OK', async () => {
    const done = undAlert({ title: 'Saved', message: 'Your changes are safe.' });
    await waitOpen();
    expect(buttons().map((b) => b.textContent)).toEqual(['OK']);
    expect(document.activeElement).toBe(buttons()[0]);
    await userEvent.keyboard('{Enter}');
    await expect(done).resolves.toBeUndefined();
    await waitGone();
  });

  it('can be aborted with a signal', async () => {
    const controller = new AbortController();
    const result = undConfirm({ title: 'Still there?', signal: controller.signal });
    await waitOpen();
    controller.abort();
    await expect(result).resolves.toBe(false);
    await waitGone();
  });
});
