/**
 * Wrapper smoke test: React 19 renders the generated <UndButton>, passes
 * props through as element properties/attributes and receives events.
 */
import { cleanupFixtures, expectRoleAndName } from '@und-ui/test-utils';
import { act, createElement, createRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import type { UndButton as UndButtonElement } from '@und-ui/core';
import { UndButton, UndVisuallyHidden } from '../src/index.js';

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let container: HTMLElement | undefined;

async function mount(element: ReturnType<typeof createElement>): Promise<HTMLElement> {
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

describe('@und-ui/react', () => {
  it('renders und-button with typed props and a forwarded ref', async () => {
    const ref = createRef<UndButtonElement>();
    const host = await mount(
      createElement(UndButton, { variant: 'outline', tone: 'danger', ref }, 'Delete'),
    );
    const el = host.querySelector('und-button')!;
    await el.updateComplete;
    expect(ref.current).toBe(el);
    expect(el.variant).toBe('outline');
    expect(el.getAttribute('tone')).toBe('danger');
    await expectRoleAndName(el, 'button', 'Delete');
  });

  it('receives click events from a real keyboard activation', async () => {
    const onClick = vi.fn();
    const host = await mount(createElement(UndButton, { onClick }, 'Save'));
    const el = host.querySelector('und-button')!;
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('sets boolean properties and updates them on re-render', async () => {
    const host = await mount(createElement(UndButton, { loading: true }, 'Busy'));
    const el = host.querySelector('und-button')!;
    await el.updateComplete;
    expect(el.loading).toBe(true);
    expect(el.shadowRoot!.querySelector('button')!.getAttribute('aria-busy')).toBe('true');

    await act(async () => root!.render(createElement(UndButton, { loading: false }, 'Idle')));
    await el.updateComplete;
    expect(el.loading).toBe(false);
    expect(el.shadowRoot!.querySelector('button')!.hasAttribute('aria-busy')).toBe(false);
  });

  it('submits a form through the wrapper', async () => {
    const onSubmit = vi.fn((event: SubmitEvent) => {
      event.preventDefault();
      return new FormData(event.target as HTMLFormElement, event.submitter).get('intent');
    });
    const host = await mount(
      createElement(
        'form',
        { onSubmit: (event: { nativeEvent: SubmitEvent }) => onSubmit(event.nativeEvent) },
        createElement(UndButton, { type: 'submit', name: 'intent', value: 'publish' }, 'Publish'),
        createElement(UndVisuallyHidden, null, 'Publishes immediately'),
      ),
    );
    const el = host.querySelector('und-button')!;
    await el.updateComplete;
    await userEvent.click(el);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.results[0]?.value).toBe('publish');
  });
});
