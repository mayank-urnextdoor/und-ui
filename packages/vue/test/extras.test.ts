/**
 * The optional subpath entries: `@und-ui/vue/charts` and `@und-ui/vue/richtext`
 * wrap @und-ui/charts and @und-ui/richtext (optional peers).
 */
import { cleanupFixtures } from '@und-ui/test-utils';
import { createApp, h, nextTick, ref, type App, type Component } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { UndChart, UndUiCharts, undChartsTagNames } from '../src/charts.js';
import { UndRichTextEditor } from '../src/richtext.js';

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

describe('@und-ui/vue subpath entries', () => {
  it('charts: forwards data and emits und-legend-change', async () => {
    expect(undChartsTagNames).toEqual(['und-chart']);
    expect(typeof UndUiCharts.install).toBe('function');
    const onLegend = vi.fn();
    const data = { labels: ['Jan', 'Feb'], series: [{ name: 'Visits', data: [3, 5] }] };
    const root = await mount({
      render: () =>
        h(UndChart, { type: 'line', label: 'Visits', data, onUndLegendChange: onLegend }),
    });
    const el = root.querySelector('und-chart')!;
    await el.updateComplete;
    expect(el.data).toEqual(data);
    el.dispatchEvent(new CustomEvent('und-legend-change', { detail: { hidden: [0] } }));
    expect(onLegend).toHaveBeenCalledTimes(1);
  });

  it('richtext: v-model follows typing', async () => {
    const notes = ref('');
    const root = await mount({
      render: () =>
        h(UndRichTextEditor, {
          label: 'Notes',
          modelValue: notes.value,
          'onUpdate:modelValue': (value: string) => (notes.value = value),
        }),
    });
    const el = root.querySelector('und-rich-text-editor')!;
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard('Hi');
    expect(notes.value).toContain('Hi');
  });
});
