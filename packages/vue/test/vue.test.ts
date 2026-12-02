/**
 * Wrapper smoke test: the generated Vue components forward native listeners
 * once, emit custom events and drive v-model.
 */
import { cleanupFixtures } from '@und-ui/test-utils';
import { createApp, h, nextTick, ref, type App, type Component } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { UndButton, UndTextField } from '../src/index.js';

let app: App | undefined;
let host: HTMLElement | undefined;

async function mount(component: Component): Promise<HTMLElement> {
  host = document.createElement('div');
  document.body.append(host);
  app = createApp(component);
  app.mount(host);
  await nextTick();
  return host;
}

afterEach(() => {
  app?.unmount();
  host?.remove();
  cleanupFixtures();
});

describe('@und-ui/vue', () => {
  it('forwards @click once on a wrapper with its own emits', async () => {
    const onClick = vi.fn();
    const onPressed = vi.fn();
    const root = await mount({
      render: () =>
        h(UndButton, { toggle: true, onClick, onUndPressedChange: onPressed }, () => 'Bold'),
    });
    const el = root.querySelector('und-button')!;
    await el.updateComplete;
    await userEvent.click(el);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick.mock.calls[0]?.[0]).toBeInstanceOf(MouseEvent);
    expect(onPressed).toHaveBeenCalledTimes(1);
  });

  it('updates v-model and runs @input once per keystroke', async () => {
    const name = ref('Asha');
    const onInput = vi.fn();
    const root = await mount({
      render: () =>
        h(UndTextField, {
          label: 'Name',
          modelValue: name.value,
          'onUpdate:modelValue': (value: string) => (name.value = value),
          onInput,
        }),
    });
    const el = root.querySelector('und-text-field')!;
    await el.updateComplete;
    await userEvent.fill(el.querySelector('input')!, 'Ravi');
    expect(name.value).toBe('Ravi');
    expect(onInput).toHaveBeenCalledTimes(1);
  });
});
