/**
 * Wrapper smoke test: the generated Angular components and forms directives in
 * a real (JIT-compiled, zoneless) Angular app.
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
import { UndTextFieldValueAccessor } from '../src/forms.js';
import { UndButton, UndSwitch, UndTextField } from '../src/index.js';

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

describe('@und-ui/angular', () => {
  it('runs (input) and (change) handlers once per native event', async () => {
    @Component({
      selector: 'app-host',
      imports: [UndTextField, UndSwitch, ReactiveFormsModule, UndTextFieldValueAccessor],
      template: `
        <und-text-field
          label="Name"
          [formControl]="name"
          (input)="inputs = inputs + 1"
          (change)="changes = changes + 1"
        ></und-text-field>
        <und-switch label="Wi-Fi" (change)="toggles = toggles + 1"></und-switch>
      `,
    })
    class Host {
      name = new FormControl('', { nonNullable: true });
      inputs = 0;
      changes = 0;
      toggles = 0;
    }
    const ref = await mount(Host);
    const field = host!.querySelector('und-text-field')!;
    await field.updateComplete;
    const input = field.querySelector('input')!;
    await userEvent.fill(input, 'Ravi');
    expect(ref.instance.inputs).toBe(1);
    expect(ref.instance.name.value).toBe('Ravi');
    input.dispatchEvent(new Event('change', { bubbles: true }));
    expect(ref.instance.changes).toBe(1);

    const sw = host!.querySelector('und-switch')!;
    await sw.updateComplete;
    await userEvent.click(sw.querySelector('input')!);
    expect(ref.instance.toggles).toBe(1);
  });

  it('still emits custom events as outputs', async () => {
    @Component({
      selector: 'app-host',
      imports: [UndButton],
      template: `<und-button
        toggle
        (undPressedChange)="pressed.push($event.detail.pressed)"
        (click)="clicks = clicks + 1"
        >Bold</und-button
      >`,
    })
    class Host {
      pressed: boolean[] = [];
      clicks = 0;
    }
    const ref = await mount(Host);
    const button = host!.querySelector('und-button')!;
    await button.updateComplete;
    await userEvent.click(button);
    expect(ref.instance.clicks).toBe(1);
    expect(ref.instance.pressed).toEqual([true]);
  });
});
