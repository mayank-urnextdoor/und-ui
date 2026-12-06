/**
 * The optional subpath entries: `@und-ui/angular/charts`, `@und-ui/angular/richtext`
 * and `@und-ui/angular/richtext/forms` wrap @und-ui/charts and @und-ui/richtext
 * (optional peers).
 */
import '@angular/compiler';
import {
  Component,
  provideZonelessChangeDetection,
  type ApplicationRef,
  type ComponentRef,
  type Type,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { createApplication } from '@angular/platform-browser';
import { cleanupFixtures } from '@und-ui/test-utils';
import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { UND_UI_CHARTS_COMPONENTS, UndChart } from '../src/charts.js';
import { UndRichTextEditor } from '../src/richtext.js';
import { UND_UI_RICHTEXT_FORMS } from '../src/richtext-forms.js';

let app: ApplicationRef | undefined;
let host: HTMLElement | undefined;

async function mount<T>(component: Type<T>): Promise<ComponentRef<T>> {
  host = document.createElement('app-host');
  document.body.append(host);
  app = await createApplication({ providers: [provideZonelessChangeDetection()] });
  const ref = app.bootstrap(component, host);
  await app.whenStable();
  return ref;
}

afterEach(() => {
  app?.destroy();
  app = undefined;
  host?.remove();
  cleanupFixtures();
});

describe('@und-ui/angular subpath entries', () => {
  it('charts: binds inputs and emits outputs', async () => {
    expect(UND_UI_CHARTS_COMPONENTS).toEqual([UndChart]);
    @Component({
      selector: 'app-host',
      imports: [UndChart],
      template: `<und-chart
        type="bar"
        label="Visits"
        [data]="data"
        (undLegendChange)="hidden = $event.detail.hidden"
      ></und-chart>`,
    })
    class Host {
      data = { labels: ['Jan', 'Feb'], series: [{ name: 'Visits', data: [3, 5] }] };
      hidden: number[] = [];
    }
    const ref = await mount(Host);
    const el = host!.querySelector('und-chart')!;
    await el.updateComplete;
    expect(el.data).toEqual(ref.instance.data);
    el.dispatchEvent(new CustomEvent('und-legend-change', { detail: { hidden: [0] } }));
    expect(ref.instance.hidden).toEqual([0]);
  });

  it('richtext: formControl follows typing', async () => {
    @Component({
      selector: 'app-host',
      imports: [UndRichTextEditor, ReactiveFormsModule, ...UND_UI_RICHTEXT_FORMS],
      template: `<und-rich-text-editor label="Notes" [formControl]="notes"></und-rich-text-editor>`,
    })
    class Host {
      notes = new FormControl('', { nonNullable: true });
    }
    const ref = await mount(Host);
    const el = host!.querySelector('und-rich-text-editor')!;
    await el.updateComplete;
    el.focus();
    await userEvent.keyboard('Hi');
    expect(ref.instance.notes.value).toContain('Hi');
  });
});
