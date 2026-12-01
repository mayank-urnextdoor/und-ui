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
import { UndCheckbox, UndSlider, UndSwitch, UndTextField } from '../src/index.js';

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
        onInput: (event) => {
          const next = event.currentTarget.value;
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

  it('keeps a controlled switch on when the handler rejects the change', async () => {
    const onChange = vi.fn();
    const host = await mount(createElement(UndSwitch, { label: 'Lock', checked: true, onChange }));
    const el = host.querySelector('und-switch')!;
    await el.updateComplete;
    for (let i = 0; i < 2; i++) {
      await act(async () => {
        await userEvent.click(el.querySelector('input')!);
      });
      await el.updateComplete;
      expect(el.checked).toBe(true);
      expect(el.querySelector('input')!.checked).toBe(true);
    }
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('follows React state when a controlled switch accepts the change', async () => {
    const states: boolean[] = [];
    function Settings(): ReactElement {
      const [on, setOn] = useState(true);
      states.push(on);
      return createElement(UndSwitch, {
        label: 'Wi-Fi',
        checked: on,
        onChange: (event) => setOn(event.currentTarget.checked),
      });
    }
    const host = await mount(createElement(Settings));
    const el = host.querySelector('und-switch')!;
    await el.updateComplete;
    for (const expected of [false, true, false]) {
      await act(async () => {
        await userEvent.click(el.querySelector('input')!);
      });
      await el.updateComplete;
      expect(states.at(-1)).toBe(expected);
      expect(el.checked).toBe(expected);
      expect(el.querySelector('input')!.checked).toBe(expected);
    }
  });

  it('undoes typing into a controlled text field whose state does not change', async () => {
    const onInput = vi.fn();
    const host = await mount(createElement(UndTextField, { label: 'PIN', value: '1234', onInput }));
    const el = host.querySelector('und-text-field')!;
    await el.updateComplete;
    const input = el.querySelector('input')!;
    input.focus();
    await act(async () => {
      await userEvent.keyboard('5');
    });
    await el.updateComplete;
    expect(onInput).toHaveBeenCalledTimes(1);
    expect(el.value).toBe('1234');
    expect(input.value).toBe('1234');
  });

  it('leaves an uncontrolled switch alone and still forwards a ref', async () => {
    let refEl: HTMLElement | null = null;
    const host = await mount(
      createElement(UndSwitch, { label: 'Free', ref: (node) => void (refEl = node) }),
    );
    const el = host.querySelector('und-switch')!;
    await el.updateComplete;
    expect(refEl).toBe(el);
    await act(async () => {
      await userEvent.click(el.querySelector('input')!);
    });
    expect(el.checked).toBe(true);
  });
});
