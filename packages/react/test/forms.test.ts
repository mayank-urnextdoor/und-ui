/**
 * Wrapper smoke test for the light-DOM form controls: React 19 sets value and
 * checked as properties, receives native input/change events, and keeps its
 * label children working after the element adopts them into its <label>.
 */
import { cleanupFixtures, expectRoleAndName } from '@und-ui/test-utils';
import { act, createElement, useState, type ReactElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { UndCheckbox, UndSlider, UndTextField } from '../src/index.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let container: HTMLElement | undefined;

async function mount(element: ReactElement): Promise<HTMLElement> {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
  await act(async () => root!.render(element));
  return container;
}

afterEach(() => {
  act(() => root?.unmount());
  container?.remove();
  cleanupFixtures();
});

describe('@und-ui/react form controls', () => {
  it('controls a text field with value + onInput', async () => {
    const seen: string[] = [];
    function Form(): ReactElement {
      const [value, setValue] = useState('Pune');
      return createElement(UndTextField, {
        label: 'City',
        value,
        onInput: (event: InputEvent) => {
          const next = (event.currentTarget as HTMLElement & { value: string }).value;
          seen.push(next);
          setValue(next.toUpperCase());
        },
      });
    }
    const host = await mount(createElement(Form));
    const el = host.querySelector('und-text-field')!;
    await el.updateComplete;
    const input = el.querySelector('input')!;
    expect(input.value).toBe('Pune');
    input.focus();
    input.setSelectionRange(4, 4);
    await act(async () => {
      await userEvent.keyboard('x');
    });
    await el.updateComplete;
    expect(seen).toEqual(['Punex']);
    expect(input.value).toBe('PUNEX');
    await expectRoleAndName(el, 'textbox', 'City');
  });

  it('toggles a checkbox with children as its label and reports change', async () => {
    const onChange = vi.fn();
    const host = await mount(createElement(UndCheckbox, { onChange }, 'Send me updates'));
    const el = host.querySelector('und-checkbox')!;
    await el.updateComplete;
    await expectRoleAndName(el, 'checkbox', 'Send me updates');
    await userEvent.click(el.querySelector('input')!);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(el.checked).toBe(true);
  });

  it('passes object properties (formatOptions) to the slider', async () => {
    const host = await mount(
      createElement(UndSlider, {
        label: 'Budget',
        value: 5000,
        max: 10000,
        lang: 'en-IN',
        formatOptions: { style: 'currency', currency: 'INR', maximumFractionDigits: 0 },
      }),
    );
    const el = host.querySelector('und-slider')!;
    await el.updateComplete;
    expect(el.querySelector('input')!.getAttribute('aria-valuetext')).toBe('₹5,000');
  });
});
