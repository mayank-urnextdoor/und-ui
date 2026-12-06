/**
 * Regression: a button that is disabled and then re-enabled must be clickable
 * and focusable again (icon-only, every variant, toggle).
 */
import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import '../src/icon-button.js';
import '../src/toggle-button.js';
import type { UndButton } from '../src/button.js';

afterEach(cleanupFixtures);

const cases: [string, ReturnType<typeof html>][] = [
  ['und-button', html`<und-button>Save</und-button>`],
  ['und-button outline', html`<und-button variant="outline">Save</und-button>`],
  [
    'und-icon-button',
    html`<und-icon-button label="Close"
      ><svg aria-hidden="true" viewBox="0 0 8 8"></svg
    ></und-icon-button>`,
  ],
  [
    'und-icon-button ghost',
    html`<und-icon-button variant="ghost" label="Close"
      ><svg aria-hidden="true" viewBox="0 0 8 8"></svg
    ></und-icon-button>`,
  ],
  ['und-toggle-button', html`<und-toggle-button>Bold</und-toggle-button>`],
];

describe('re-enabling a disabled button', () => {
  it.each(cases)('%s is clickable and focusable again', async (_name, template) => {
    const el = await fixture<UndButton>(template);
    const onClick = vi.fn();
    el.addEventListener('click', onClick);
    el.disabled = true;
    await el.updateComplete;
    await userEvent.click(el, { force: true }).catch(() => undefined);
    expect(onClick).not.toHaveBeenCalled();
    el.disabled = false;
    await el.updateComplete;
    const inner = el.shadowRoot!.querySelector<HTMLButtonElement>('#control')!;
    expect(inner.disabled).toBe(false);
    expect(el.hasAttribute('disabled')).toBe(false);
    await userEvent.click(el);
    expect(onClick).toHaveBeenCalledTimes(1);
    el.focus();
    expect(el.matches(':focus-within') || document.activeElement === el).toBe(true);
    el.disabledFocusable = true;
    await el.updateComplete;
    el.disabledFocusable = false;
    await el.updateComplete;
    await userEvent.click(el);
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
