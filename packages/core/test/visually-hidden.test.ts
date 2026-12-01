import {
  cleanupFixtures,
  expectNoAxeViolations,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/visually-hidden.js';
import type { UndVisuallyHidden } from '../src/visually-hidden.js';

afterEach(cleanupFixtures);

describe('und-visually-hidden', () => {
  it('is clipped to 1px but stays in the accessibility tree', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button">
          <span aria-hidden="true">×</span>
          <und-visually-hidden>Close dialog</und-visually-hidden>
        </button>
      </div>`,
    );
    const hidden = wrapper.querySelector('und-visually-hidden')!;
    const rect = hidden.getBoundingClientRect();
    expect(rect.width).toBeLessThanOrEqual(1);
    expect(rect.height).toBeLessThanOrEqual(1);
    expect(getComputedStyle(hidden).clipPath).toBe('inset(50%)');
    await expectRoleAndName(wrapper, 'button', 'Close dialog');
    await expectNoAxeViolations(wrapper);
  });

  it('becomes visible while focus is inside when focusable (skip link)', async () => {
    // A button rather than a link: WebKit on macOS skips links on Tab by default.
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-visually-hidden focusable
          ><button type="button">Skip to content</button></und-visually-hidden
        >
      </div>`,
    );
    const hidden = wrapper.querySelector<UndVisuallyHidden>('und-visually-hidden')!;
    expect(hidden.getBoundingClientRect().width).toBeLessThanOrEqual(1);

    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.textContent).toBe('Skip to content');
    expect(hidden.getBoundingClientRect().width).toBeGreaterThan(1);
    expect(getComputedStyle(hidden).clipPath).toBe('none');
  });
});
