/**
 * The optional subpath entries: `@und-ui/react/charts` and `@und-ui/react/richtext`
 * wrap @und-ui/charts and @und-ui/richtext (optional peers), with the same
 * prop, event and controlled-value mapping as the core wrappers.
 */
import { cleanupFixtures } from '@und-ui/test-utils';
import { act, createElement, createRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import type { UndChart as UndChartElement } from '@und-ui/charts';
import { UndChart } from '../src/charts.js';
import { UndRichTextEditor } from '../src/richtext.js';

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

describe('@und-ui/react subpath entries', () => {
  it('charts: sets data as a property and maps onUndLegendChange', async () => {
    const ref = createRef<UndChartElement>();
    const onLegend = vi.fn();
    const data = { labels: ['Jan', 'Feb'], series: [{ name: 'Visits', data: [3, 5] }] };
    const host = await mount(
      createElement(UndChart, {
        type: 'bar',
        label: 'Visits',
        data,
        ref,
        onUndLegendChange: onLegend,
      }),
    );
    const el = host.querySelector('und-chart')!;
    await el.updateComplete;
    expect(ref.current).toBe(el);
    expect(el.data).toEqual(data);
    expect(el.type).toBe('bar');
    el.dispatchEvent(new CustomEvent('und-legend-change', { detail: { hidden: [0] } }));
    expect(onLegend).toHaveBeenCalledTimes(1);
  });

  it('richtext: reports typing through onInput and keeps the value', async () => {
    const onInput = vi.fn();
    const host = await mount(createElement(UndRichTextEditor, { label: 'Notes', onInput }));
    const el = host.querySelector('und-rich-text-editor')!;
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard('Hi');
    expect(onInput).toHaveBeenCalled();
    expect(el.value).toContain('Hi');
  });
});
