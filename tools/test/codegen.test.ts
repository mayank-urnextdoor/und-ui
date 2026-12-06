import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { findModel, getComponents, pascalCase, safeEventType } from '../codegen/manifest.mjs';
import { angular, react, solid, svelte, vue } from '../codegen/targets.mjs';
import { MANIFESTS, run } from '../codegen/wrappers.mjs';
import { validateSpecs } from '../validate-specs.mjs';

/** A manifest with an event, so event mapping is covered before a real component emits one. */
const fixture = {
  schemaVersion: '1.0.0',
  modules: [
    {
      kind: 'javascript-module',
      path: 'src/components/switch/switch.ts',
      declarations: [
        {
          kind: 'class',
          name: 'UndSwitch',
          tagName: 'und-switch',
          customElement: true,
          summary: 'A switch.',
          members: [
            { kind: 'field', name: 'checked', type: { text: 'boolean' }, description: 'On.' },
            { kind: 'field', name: 'size', type: { text: "'sm' | 'md'" } },
            { kind: 'field', name: 'tagName', static: true, type: { text: 'string' } },
            { kind: 'field', name: 'form', readonly: true },
            { kind: 'field', name: 'secret', privacy: 'private' },
          ],
          attributes: [
            { name: 'checked', fieldName: 'checked' },
            { name: 'size', fieldName: 'size' },
          ],
          events: [
            {
              name: 'und-change',
              type: { text: 'CustomEvent<{ checked: boolean }>' },
              description: 'Toggled.',
            },
            { name: 'und-before-change', type: { text: 'CustomEvent<UndChangeDetail>' } },
          ],
        },
      ],
    },
  ],
};

const components = getComponents(fixture);

describe('manifest model', () => {
  it('keeps public writable fields only and maps events', () => {
    const [component] = components;
    expect(component?.entry).toBe('@und-ui/core/switch.js');
    expect(component?.props.map((p) => p.name)).toEqual(['checked', 'size']);
    expect(component?.events.map((e) => [e.name, e.handler, e.type])).toEqual([
      ['und-change', 'UndChange', 'CustomEvent<{ checked: boolean }>'],
      ['und-before-change', 'UndBeforeChange', 'CustomEvent<unknown>'],
    ]);
  });

  it('normalises names and unsafe event types', () => {
    expect(pascalCase('und-value-change')).toBe('UndValueChange');
    expect(safeEventType('KeyboardEvent')).toBe('KeyboardEvent');
    expect(safeEventType('CustomEvent')).toBe('CustomEvent<unknown>');
    expect(safeEventType('MyDetailEvent')).toBe('CustomEvent<unknown>');
  });
});

describe('framework generators', () => {
  it('react maps onUndChange to the exact DOM event name', () => {
    const file = react(components)['und-switch.ts'];
    expect(file).toMatch(/^'use client';/);
    expect(file).toContain("'onund-change': onUndChange");
    expect(file).toContain(
      'onUndChange?: (event: UndEvent<CustomEvent<{ checked: boolean }>, UndSwitchElement>) => void;',
    );
  });

  it('react types raw <und-*> tags with exact event names', () => {
    const jsx = react(components)['jsx.ts'];
    expect(jsx).toContain(
      "'und-switch': Omit<UndSwitchProps, 'onUndChange' | 'onUndBeforeChange'>",
    );
    expect(jsx).toContain("'onund-change'?: (event: UndEvent<");
    expect(jsx).toContain('interface IntrinsicElements extends UndIntrinsicElements {}');
  });

  it('vue declares emits and forwards the listener', () => {
    const file = vue(components)['und-switch.ts'];
    expect(file).toContain("'und-change': (_event: CustomEvent<{ checked: boolean }>) => true");
    expect(file).toContain(
      "onUndChange: (event: CustomEvent<{ checked: boolean }>) => emit('und-change', event)",
    );
    expect(file).toContain('checked: { type: Boolean');
    expect(file).toContain('...nativeListenerProps,');
    expect(vue(components)['native-listeners.ts']).toContain('onClick: listener<MouseEvent>()');
  });

  it('vue refuses an event that clashes with a native listener prop', () => {
    const [c] = components;
    const clash = { name: 'click', type: 'MouseEvent', handler: 'Click', description: '' };
    expect(() => vue([{ ...c!, events: [clash] }])).toThrow(/clashes/);
  });

  it('angular emits through an @Output inside the zone', () => {
    const file = angular(components)['und-switch.ts'];
    expect(file).toContain(
      '@Output() readonly undChange = new EventEmitter<CustomEvent<{ checked: boolean }>>();',
    );
    expect(file).toContain('@Input({ transform: booleanAttribute })');
    expect(file).toContain("addEventListener('und-change'");
  });

  it('svelte and solid type the event handler props', () => {
    expect(svelte(components)['elements.ts']).toContain("'onund-change'?: (event:");
    expect(solid(components)['elements.ts']).toContain("'onUnd-change'?: (event:");
    expect(solid(components)['elements.ts']).toContain("'prop:checked'?:");
  });

  it('is deterministic and supports --check against an output directory', () => {
    const manifestPath = join(mkdtempSync(join(tmpdir(), 'und-cem-')), 'custom-elements.json');
    const outRoot = mkdtempSync(join(tmpdir(), 'und-out-'));
    writeFileSync(manifestPath, JSON.stringify(fixture));
    expect(run({ targets: ['react'], check: true, manifestPath, outRoot }).length).toBeGreaterThan(
      0,
    );
    run({ targets: ['react'], check: false, manifestPath, outRoot });
    expect(run({ targets: ['react'], check: true, manifestPath, outRoot })).toEqual([]);
    expect(readFileSync(join(outRoot, 'react/src/generated/und-switch.ts'), 'utf8')).toContain(
      'UndSwitch',
    );
  });
});

describe('optional packages (subpath entries)', () => {
  const extra = getComponents(fixture, { packageName: '@und-ui/extra' });
  const options = { entry: 'extra', packageName: '@und-ui/extra' };

  it('imports the element and its types from the optional package', () => {
    expect(extra[0]?.entry).toBe('@und-ui/extra/switch.js');
    const file = react(extra, options)['und-switch.ts'];
    expect(file).toContain("import '@und-ui/extra/switch.js';");
    expect(file).toContain("from '@und-ui/extra';");
    expect(file).toContain("from '../shared.js';");
    expect(file).toContain('Source: @und-ui/extra custom-elements.json');
  });

  it('reuses the main entry shared files and names its exports per entry', () => {
    const r = react(extra, options);
    expect(r['shared.ts']).toBeUndefined();
    expect(r['jsx.ts']).toContain('export interface UndExtraIntrinsicElements');
    const v = vue(extra, options);
    expect(v['native-listeners.ts']).toBeUndefined();
    expect(v['und-switch.ts']).toContain("from '../native-listeners.js';");
    expect(v['index.ts']).toContain('export const undExtraTagNames');
    expect(v['index.ts']).toContain('export const UndUiExtra: Plugin');
    expect(v['index.ts']).not.toContain('isUndCustomElement');
    const a = angular(extra, options);
    expect(a['index.ts']).toContain('export const UND_UI_EXTRA_COMPONENTS');
    expect(svelte(extra, options)['elements.ts']).toContain('export const undExtraTagNames');
    expect(solid(extra, options)['elements.ts']).toContain('export const undExtraTagNames');
  });

  it('writes each optional package to src/generated/<entry> and keeps it on cleanup', () => {
    const dir = mkdtempSync(join(tmpdir(), 'und-cem-'));
    const core = join(dir, 'core.json');
    const other = join(dir, 'extra.json');
    writeFileSync(core, JSON.stringify(fixture));
    writeFileSync(other, JSON.stringify(fixture));
    const outRoot = mkdtempSync(join(tmpdir(), 'und-out-'));
    const sources = [
      { packageName: '@und-ui/core', manifest: core },
      { packageName: '@und-ui/charts', manifest: other, entry: 'charts' },
    ];
    run({ targets: ['vue'], check: false, outRoot, sources });
    expect(readFileSync(join(outRoot, 'vue/src/generated/charts/index.ts'), 'utf8')).toContain(
      'UndUiCharts',
    );
    expect(run({ targets: ['vue'], check: true, outRoot, sources })).toEqual([]);
  });

  it('covers charts and richtext (with its Angular forms accessor)', () => {
    expect(MANIFESTS.map((m) => m.entry)).toEqual([undefined, 'charts', 'richtext']);
    const forms = readFileSync(
      join(__dirname, '../../packages/angular/src/generated/richtext/forms.ts'),
      'utf8',
    );
    expect(forms).toContain('export const UND_UI_RICHTEXT_FORMS');
    expect(forms).toContain('UndRichTextEditorValueAccessor');
  });
});

describe('repository state', () => {
  // Compiles the schema and parses every spec; slow on loaded hosts.
  it('specs validate and match the committed manifest', () => {
    expect(validateSpecs()).toEqual([]);
  }, 30_000);

  it('committed wrappers match the committed manifest', () => {
    expect(run({ targets: ['react', 'vue', 'angular', 'svelte', 'solid'], check: true })).toEqual(
      [],
    );
  });
});

describe('two-way binding (form controls)', () => {
  const prop = (name: string, type = 'string') => ({
    name,
    attribute: name,
    type,
    isBoolean: type === 'boolean',
    description: '',
  });
  const event = (name: string, type = 'Event') => ({
    name,
    type,
    handler: pascalCase(name),
    description: '',
  });

  it('detects checked/change, value/input and value/change; buttons get none', () => {
    expect(findModel([prop('checked', 'boolean'), prop('value')], [event('change')])).toEqual({
      prop: 'checked',
      event: 'change',
      isBoolean: true,
    });
    expect(findModel([prop('value')], [event('input', 'InputEvent'), event('change')])).toEqual({
      prop: 'value',
      event: 'input',
      isBoolean: false,
    });
    expect(findModel([prop('value')], [event('change')])?.event).toBe('change');
    expect(findModel([prop('value')], [])).toBeUndefined();
  });

  const field = {
    tagName: 'und-text-field',
    className: 'UndTextField',
    packageName: '@und-ui/core',
    entry: '@und-ui/core/text-field.js',
    summary: 'A text field.',
    props: [prop('value'), prop('disabled', 'boolean')],
    events: [event('input', 'InputEvent'), event('change')],
    slots: [],
    model: { prop: 'value', event: 'input', isBoolean: false },
  };

  it('Vue: v-model via modelValue / update:modelValue, skipping IME composition', () => {
    const out = vue([field])['und-text-field.ts']!;
    expect(out).toContain("'update:modelValue'");
    expect(out).toContain('modelValue: {');
    expect(out).toContain('isComposing) return;');
    expect(out).toContain('onCompositionend');
  });

  it('Angular: a ControlValueAccessor directive per form control', () => {
    const files = angular([field]);
    const forms = files['forms.ts']!;
    expect(forms).toContain('NG_VALUE_ACCESSOR');
    expect(forms).toContain(
      "selector: 'und-text-field[ngModel], und-text-field[formControl], und-text-field[formControlName]'",
    );
    expect(forms).toContain(
      'export class UndTextFieldValueAccessor implements ControlValueAccessor',
    );
    expect(forms).toContain('this.#el.disabled = disabled;');
    expect(angular([{ ...field, model: undefined }])['forms.ts']).toBeUndefined();
  });

  it('Angular: no @Output for native events, so (input) runs once', () => {
    const out = angular([field])['und-text-field.ts']!;
    expect(out).not.toContain('@Output');
    expect(out).not.toContain('addEventListener');
    expect(out).toContain('Native events (`input`, `change`) are not outputs');
  });

  it('Angular: UndControlError only for controls with an `error` property', () => {
    expect(angular([field])['forms.ts']).not.toContain('UndControlError');
    const forms = angular([{ ...field, props: [...field.props, prop('error')] }])['forms.ts']!;
    expect(forms).toContain("selector: 'und-text-field[undControlError]'");
    expect(forms).toContain('UndTextFieldValueAccessor, UndControlError] as const');
  });

  it('React: form controls are controlled through useControlledProp', () => {
    const out = react([field])['und-text-field.ts']!;
    expect(out).toContain("useControlledProp<UndTextFieldElement, 'value'>(");
    expect(out).toContain('controlled.settle();');
    expect(react([field])['shared.ts']).toContain('queueMicrotask(restore)');
  });
});
