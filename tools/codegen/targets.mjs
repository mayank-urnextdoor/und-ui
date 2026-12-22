// @ts-check
/**
 * One generator per framework. Each returns `{ [relativePath]: contents }`
 * for the package's `src/generated/` directory. Output is deterministic so the
 * drift check can compare it byte for byte.
 */

/** @typedef {import('./manifest.mjs').Component} Component */
/** @typedef {import('./manifest.mjs').ComponentProp} ComponentProp */

/**
 * Options of one generator run. The main entry wraps @und-ui/core; an extra entry
 * (`charts`, `richtext`) wraps an optional package into `src/generated/<entry>/`,
 * shipped as the `@und-ui/<framework>/<entry>` subpath.
 * @typedef {object} GenerateOptions
 * @property {string} [entry]        Extra entry name; undefined for the main entry
 * @property {string} [packageName]  Package the manifest belongs to (header text)
 */

/** @param {string} [packageName] */
export const header = (packageName = '@und-ui/core') => `// GENERATED FILE. DO NOT EDIT.
// Source: ${packageName} custom-elements.json, via tools/codegen/wrappers.mjs.
// Run \`pnpm codegen\` (or \`pnpm build\`) after changing a component.`;

export const HEADER = header();

/**
 * Names that differ per entry, so a subpath never shadows the main entry's exports.
 * @param {GenerateOptions} options
 */
function entryNames(options) {
  const e = options.entry;
  const pascal = e ? `${e[0]?.toUpperCase()}${e.slice(1)}` : '';
  const upper = e ? `_${e.toUpperCase()}` : '';
  return {
    HEADER: header(options.packageName),
    /** Relative path from the generated files to the main entry's shared files. */
    up: e ? '../' : './',
    owner: e && options.packageName ? options.packageName : 'UND UI',
    tagNames: `und${pascal}TagNames`,
    plugin: `UndUi${pascal}`,
    intrinsic: `Und${pascal}IntrinsicElements`,
    components: `UND_UI${upper}_COMPONENTS`,
    forms: `UND_UI${upper}_FORMS`,
  };
}

/** @param {string} text */
const doc = (text, indent = '  ') =>
  text ? `${indent}/** ${text.replace(/\*\//g, '*\\/').replace(/\s*\n\s*/g, ' ')} */\n` : '';

/** @param {string} name */
const quoteKey = (name) => (/^[A-Za-z_$][\w$]*$/.test(name) ? name : `'${name}'`);

/** @param {Component} c */
const elementAlias = (c) => `${c.className}Element`;

/** @param {Component[]} components */
const importElementTypes = (components) =>
  `import type { ${components.map((c) => `${c.className} as ${elementAlias(c)}`).join(', ')} } from '${components[0]?.packageName ?? '@und-ui/core'}';`;

/**
 * @param {Component} c
 * @param {ComponentProp} p
 */
const propType = (c, p) => `${elementAlias(c)}['${p.name}']`;

/**
 * Event names the browser itself dispatches on elements. Wrappers must not
 * re-declare them as framework outputs/emits under the same name, or a
 * framework that also binds the native event (Angular `(input)`) runs the
 * handler twice.
 */
export const NATIVE_EVENTS = new Set([
  'beforeinput',
  'beforetoggle',
  'blur',
  'cancel',
  'change',
  'click',
  'close',
  'compositionend',
  'compositionstart',
  'contextmenu',
  'dblclick',
  'focus',
  'focusin',
  'focusout',
  'input',
  'invalid',
  'keydown',
  'keyup',
  'mousedown',
  'mouseup',
  'pointerdown',
  'pointerup',
  'reset',
  'scroll',
  'select',
  'submit',
  'toggle',
]);

// ---------------------------------------------------------------- React 19

const REACT_SHARED = `'use client';
${HEADER}
import { useCallback, useLayoutEffect, useRef, type Ref, type RefCallback } from 'react';

/**
 * A DOM event whose \`currentTarget\` is the UND UI element the handler is on,
 * so \`event.currentTarget.value\` needs no cast.
 */
export type UndEvent<E extends Event, T extends EventTarget> = E & { currentTarget: T };

function assignRef<T>(ref: Ref<T> | undefined, value: T): () => void {
  if (typeof ref === 'function') {
    const cleanup = ref(value);
    return typeof cleanup === 'function' ? cleanup : () => ref(null);
  }
  if (ref) {
    ref.current = value;
    return () => {
      ref.current = null;
    };
  }
  return () => {};
}

/**
 * @internal Makes \`prop\` controlled, like \`value\` on a React \`<input>\`: after
 * the handler of a user change has run (\`settle\`) and after every render, the
 * element is put back to the latest \`value\` prop when they differ. A handler
 * that rejects the change (does not update state) therefore leaves the element
 * showing the state. \`undefined\` leaves the element uncontrolled.
 */
export function useControlledProp<E extends HTMLElement, K extends keyof E>(
  prop: K,
  value: E[K] | undefined,
  ref: Ref<E> | undefined,
): { ref: RefCallback<E>; settle: () => void } {
  const latest = useRef(value);
  const node = useRef<E | null>(null);
  const restore = useCallback((): void => {
    const el = node.current;
    const current = latest.current;
    if (el && current !== undefined && el[prop] !== current) el[prop] = current;
  }, [prop]);
  useLayoutEffect(() => {
    latest.current = value;
    restore();
  });
  const refCallback = useCallback(
    (el: E | null) => {
      if (!el) return;
      node.current = el;
      const release = assignRef(ref, el);
      return () => {
        node.current = null;
        release();
      };
    },
    [ref],
  );
  // Called after the user's handler: React flushes the state updates of a
  // discrete event in a microtask the handler queued, so this one runs after
  // that render has committed.
  const settle = useCallback((): void => queueMicrotask(restore), [restore]);
  return { ref: refCallback, settle };
}
`;

/**
 * @param {import('./manifest.mjs').ComponentEvent} e
 * @param {Component} c
 */
const reactHandler = (e, c) => `(event: UndEvent<${e.type}, ${elementAlias(c)}>) => void`;

/**
 * @param {Component[]} components
 * @param {GenerateOptions} [options]
 */
export function react(components, options = {}) {
  const { HEADER, up, intrinsic: intrinsicName } = entryNames(options);
  /** @type {Record<string, string>} */
  const files = {};
  for (const c of components) {
    const omitted = [...c.props.map((p) => p.name), ...c.events.map((e) => `on${e.handler}`)];
    const props = c.props
      .map((p) => `${doc(p.description)}  ${p.name}?: ${propType(c, p)};\n`)
      .join('');
    const events = c.events
      .map(
        (e) =>
          `${doc(e.description || `Fires on \`${e.name}\`.`)}  on${e.handler}?: ${reactHandler(e, c)};\n`,
      )
      .join('');
    const model = c.model;
    const destructure = [...c.events.map((e) => `on${e.handler}`), ...(model ? ['ref'] : [])].join(
      ', ',
    );
    const eventProps = c.events
      .map((e) =>
        model && e.name === model.event
          ? `    'on${e.name}': (event: UndEvent<${e.type}, ${elementAlias(c)}>) => {
      on${e.handler}?.(event);
      controlled.settle();
    },\n`
          : `    'on${e.name}': on${e.handler},\n`,
      )
      .join('');
    const sharedImports = [
      ...(model ? ['useControlledProp'] : []),
      ...(c.events.length > 0 ? ['type UndEvent'] : []),
    ];
    const body = model
      ? `  const { ${destructure}, ...rest } = props;
  // Controlled when \`${model.prop}\` is set: a change the handler rejects is undone.
  const controlled = useControlledProp<${elementAlias(c)}, '${model.prop}'>('${model.prop}', props.${model.prop}, ref);
  return createElement('${c.tagName}', {
    ...rest,
    ref: controlled.ref,
${eventProps}  });`
      : c.events.length > 0
        ? `  const { ${destructure}, ...rest } = props;
  return createElement('${c.tagName}', {
    ...rest,
${eventProps}  });`
        : `  return createElement('${c.tagName}', props);`;
    files[`${c.tagName}.ts`] = `'use client';
${HEADER}
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '${c.entry}';
${importElementTypes([c])}
${sharedImports.length > 0 ? `import { ${sharedImports.join(', ')} } from '${up}shared.js';\n` : ''}
export interface ${c.className}Props
  extends Omit<HTMLAttributes<${elementAlias(c)}>, ${omitted.map((name) => `'${name}'`).join(' | ') || 'never'}> {
${props}${events}  ref?: Ref<${elementAlias(c)}>;
}

${doc(c.summary, '')}export function ${c.className}(props: ${c.className}Props): ReactElement {
${body}
}
`;
  }
  if (!options.entry) files['shared.ts'] = REACT_SHARED;
  // Raw `<und-*>` tags in TSX. React 19 sets known properties on custom
  // elements and listens to `on<exact-event-name>` props; native events keep
  // React's own synthetic handler types.
  const intrinsic = components
    .map((c) => {
      const handlers = c.events.map((e) => `'on${e.handler}'`);
      const native = c.events.filter((e) => NATIVE_EVENTS.has(e.name));
      const custom = c.events.filter((e) => !NATIVE_EVENTS.has(e.name));
      const base = handlers.length
        ? `Omit<${c.className}Props, ${handlers.join(' | ')}>`
        : `${c.className}Props`;
      const nativePick = native.length
        ? ` &\n    Pick<HTMLAttributes<${elementAlias(c)}>, ${native.map((e) => `'on${e.handler}'`).join(' | ')}>`
        : '';
      const customProps = custom.length
        ? ` & {\n${custom.map((e) => `${doc(e.description || `Fires on \`${e.name}\`.`, '    ')}    'on${e.name}'?: ${reactHandler(e, c)};\n`).join('')}  }`
        : '';
      return `  '${c.tagName}': ${base}${nativePick}${customProps};\n`;
    })
    .join('');
  files['jsx.ts'] = `${HEADER}
// Types for the raw \`<und-*>\` tags in TSX. The wrappers are still preferred:
// they map \`onUndOpenChange\` to \`und-open-change\` and support controlled props.
import type { HTMLAttributes } from 'react';
${importElementTypes(components)}
import type { UndEvent } from '${up}shared.js';
${components.map((c) => `import type { ${c.className}Props } from './${c.tagName}.js';`).join('\n')}

/** Props of every raw \`<und-*>\` tag, merged into \`React.JSX.IntrinsicElements\`. */
export interface ${intrinsicName} {
${intrinsic}}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ${intrinsicName} {}
  }
}
`;
  files['index.ts'] = `${HEADER}
${components.map((c) => `export * from './${c.tagName}.js';`).join('\n')}
export type { UndEvent } from '${up}shared.js';
export type { ${intrinsicName} } from './jsx.js';
`;
  return files;
}

// ------------------------------------------------------------------- Vue 3

/** @param {string} type */
function vueRuntimeType(type) {
  if (type === 'boolean' || type === 'boolean | undefined') return 'Boolean';
  if (type === 'number' || type === 'number | undefined') return 'Number';
  const parts = type.split('|').map((part) => part.trim());
  if (parts.every((part) => part === 'string' || part === 'undefined' || /^'.*'$/.test(part))) {
    return 'String';
  }
  return 'null';
}

/**
 * Vue runtime prop type with its TypeScript type; `null` (any) needs a cast
 * through `unknown` for object and function types.
 * @param {string} type
 * @param {string} tsType
 */
const vuePropType = (type, tsType) => {
  const runtime = vueRuntimeType(type);
  return `${runtime}${runtime === 'null' ? ' as unknown' : ''} as PropType<${tsType}>`;
};

/**
 * Native DOM listeners declared as optional props on every Vue wrapper, so
 * `@click` type-checks under `vueCompilerOptions.strictTemplates` even when the
 * wrapper declares its own `emits`. Declared listener props are forwarded to
 * the element with the other defined props.
 */
const VUE_NATIVE_LISTENERS = /** @type {const} */ ([
  ['click', 'MouseEvent'],
  ['dblclick', 'MouseEvent'],
  ['contextmenu', 'MouseEvent'],
  ['mouseenter', 'MouseEvent'],
  ['mouseleave', 'MouseEvent'],
  ['pointerdown', 'PointerEvent'],
  ['pointerup', 'PointerEvent'],
  ['pointerenter', 'PointerEvent'],
  ['pointerleave', 'PointerEvent'],
  ['focus', 'FocusEvent'],
  ['blur', 'FocusEvent'],
  ['focusin', 'FocusEvent'],
  ['focusout', 'FocusEvent'],
  ['keydown', 'KeyboardEvent'],
  ['keyup', 'KeyboardEvent'],
]);

const VUE_SHARED = `${HEADER}
import type { PropType } from 'vue';

const listener = <E extends Event>() => ({
  type: null as unknown as PropType<(event: E) => void>,
  default: undefined,
});

/**
 * Native DOM listeners (\`@click\`, \`@focus\`, \`@keydown\`, ...) typed as optional
 * props, so they type-check with \`strictTemplates\`. They are forwarded to the
 * element as ordinary listeners.
 */
export const nativeListenerProps = {
${VUE_NATIVE_LISTENERS.map(([name, type]) => `  on${name[0]?.toUpperCase()}${name.slice(1)}: listener<${type}>(),`).join('\n')}
};
`;

/**
 * @param {Component[]} components
 * @param {GenerateOptions} [options]
 */
export function vue(components, options = {}) {
  const { HEADER, up, owner, tagNames, plugin } = entryNames(options);
  /** @type {Record<string, string>} */
  const files = {};
  for (const c of components) {
    const clash = c.events.find((e) => VUE_NATIVE_LISTENERS.some(([name]) => name === e.name));
    if (clash) {
      throw new Error(
        `${c.tagName} declares a \`${clash.name}\` event, which clashes with the native listener props of the Vue wrappers.`,
      );
    }
    const props = c.props
      .map(
        (p) =>
          `${doc(p.description, '    ')}    ${p.name}: { type: ${vuePropType(p.type, propType(c, p))}, default: undefined },\n`,
      )
      .join('');
    const emits = c.events.map((e) => `    '${e.name}': (_event: ${e.type}) => true,\n`).join('');
    const model = c.model;
    const listeners = c.events
      .filter((e) => !model || e.name !== model.event)
      .map((e) => `        on${e.handler}: (event: ${e.type}) => emit('${e.name}', event),\n`)
      .join('');
    const modelEvent = model ? c.events.find((e) => e.name === model.event) : undefined;
    // IME: skip composing input events and commit on compositionend instead.
    const modelListeners =
      model && modelEvent
        ? `        on${modelEvent.handler}: (event: ${modelEvent.type}) => {
          emit('${modelEvent.name}', event);
          if ((event as InputEvent).isComposing) return;
          emit('update:modelValue', (event.currentTarget as ${elementAlias(c)}).${model.prop});
        },
${
  model.event === 'input'
    ? `        onCompositionend: (event: CompositionEvent) =>
          emit('update:modelValue', (event.currentTarget as ${elementAlias(c)}).${model.prop}),
`
    : ''
}`
        : '';
    const modelProp = model
      ? `    /** \`v-model\` value, bound to \`${model.prop}\`. */
    modelValue: { type: ${vuePropType(c.props.find((p) => p.name === model.prop)?.type ?? 'unknown', `${elementAlias(c)}['${model.prop}']`)}, default: undefined },
`
      : '';
    const modelEmit = model
      ? `    'update:modelValue': (_value: ${elementAlias(c)}['${model.prop}']) => true,\n`
      : '';
    files[`${c.tagName}.ts`] = `${HEADER}
import { defineComponent, h, type PropType } from 'vue';
import '${c.entry}';
${importElementTypes([c])}
import { nativeListenerProps } from '${up}native-listeners.js';

${doc(c.summary, '')}export const ${c.className} = defineComponent({
  name: '${c.className}',
  props: {
    ...nativeListenerProps,
${props}${modelProp}  },
  emits: {
${emits}${modelEmit}  },
  setup(props, { slots${c.events.length > 0 ? ', emit' : ''} }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(${model ? "([key, value]) => value !== undefined && key !== 'modelValue'" : '([, value]) => value !== undefined'}),
      );
${model ? `      if (props.modelValue !== undefined) defined['${model.prop}'] = props.modelValue;\n` : ''}      return h(
        '${c.tagName}',
        {
          ...defined,
${listeners}${modelListeners}        },
        slots.default?.(),
      );
    };
  },
});
`;
  }
  if (!options.entry) files['native-listeners.ts'] = VUE_SHARED;
  const isCustom = options.entry
    ? ''
    : `
/**
 * For \`compilerOptions.isCustomElement\` (Vite: \`vue({ template: { compilerOptions } })\`)
 * when you use the raw \`<und-*>\` tags in templates.
 */
export const isUndCustomElement = (tag: string): boolean => tag.startsWith('und-');
`;
  files['index.ts'] = `${HEADER}
import type { App, Plugin } from 'vue';
${components.map((c) => `import { ${c.className} } from './${c.tagName}.js';`).join('\n')}

${components.map((c) => `export { ${c.className} } from './${c.tagName}.js';`).join('\n')}

/** Tag names of every ${owner} element. */
export const ${tagNames} = [${components.map((c) => `'${c.tagName}'`).join(', ')}] as const;
${isCustom}
/** Registers every wrapper globally: \`app.use(${plugin})\`. */
export const ${plugin}: Plugin = {
  install(app: App) {
${components.map((c) => `    app.component('${c.className}', ${c.className});`).join('\n')}
  },
};

declare module 'vue' {
  export interface GlobalComponents {
${components.map((c) => `    ${c.className}: typeof ${c.className};`).join('\n')}
  }
}
`;
  return files;
}

// ----------------------------------------------------------------- Angular

/**
 * @param {Component[]} components
 * @param {GenerateOptions} [options]
 */
export function angular(components, options = {}) {
  const { HEADER, owner, components: listName, forms: formsName } = entryNames(options);
  /** @type {Record<string, string>} */
  const files = {};
  for (const c of components) {
    const inputs = c.props
      .map((p) => {
        const options = p.isBoolean ? '{ transform: booleanAttribute }' : '';
        const valueType = p.isBoolean ? 'boolean' : propType(c, p);
        return `${doc(p.description)}  @Input(${options})
  set ${p.name}(value: ${valueType}) {
    this.#el.${p.name} = value;
  }
  get ${p.name}(): ${propType(c, p)} {
    return this.#el.${p.name};
  }
`;
      })
      .join('\n');
    // Native events (`input`, `change`) bubble through the host, so Angular's
    // `(input)` already binds them; an @Output of the same name would make
    // every handler run twice.
    const native = c.events.filter((e) => NATIVE_EVENTS.has(e.name));
    const custom = c.events.filter((e) => !NATIVE_EVENTS.has(e.name));
    const nativeDoc = native.length
      ? `\n *\n * Native events (${native.map((e) => `\`${e.name}\``).join(', ')}) are not outputs: bind them on the\n * element as usual, for example \`(${native[0]?.name})="..."\`.`
      : '';
    const summary = c.summary
      ? `/** ${c.summary.replace(/\*\//g, '*\\/').replace(/\s*\n\s*/g, ' ')}${nativeDoc} */\n`
      : '';
    const outputs = custom
      .map(
        (e) =>
          `${doc(e.description || `Emits on \`${e.name}\`.`)}  @Output() readonly ${e.handler[0]?.toLowerCase()}${e.handler.slice(1)} = new EventEmitter<${e.type}>();\n`,
      )
      .join('');
    const listen = custom
      .map(
        (e) =>
          `    this.#el.addEventListener('${e.name}', (event) =>
      zone.run(() => this.${e.handler[0]?.toLowerCase()}${e.handler.slice(1)}.emit(event as ${e.type})),
    );\n`,
      )
      .join('');
    const coreImports = [
      ...(c.props.some((p) => p.isBoolean) ? ['booleanAttribute'] : []),
      'ChangeDetectionStrategy',
      'Component',
      'ElementRef',
      ...(custom.length > 0 ? ['EventEmitter'] : []),
      'Input',
      ...(custom.length > 0 ? ['NgZone', 'Output'] : []),
      'inject',
    ];
    files[`${c.tagName}.ts`] = `${HEADER}
import { ${coreImports.join(', ')} } from '@angular/core';
import '${c.entry}';
${importElementTypes([c])}

${summary}@Component({
  selector: '${c.tagName}',
  template: '<ng-content></ng-content>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ${c.className} {
  readonly #el: ${elementAlias(c)} = inject<ElementRef<${elementAlias(c)}>>(ElementRef).nativeElement;

${inputs}${outputs ? `\n${outputs}` : ''}${
      listen
        ? `
  constructor() {
    const zone = inject(NgZone);
${listen}  }
`
        : ''
    }}
`;
  }
  const models = components.filter((c) => c.model);
  // Form controls with an `error` property can show the control's validation state.
  const withError = models.filter((c) => c.props.some((p) => p.name === 'error'));
  const errorDirective =
    withError.length > 0
      ? `
/**
 * Messages for \`undControlError\`: one message for any error, a message per
 * validator key (\`required\`, \`minlength\`, ...), or a function of the errors.
 */
export type UndControlErrorMessages =
  | string
  | Readonly<Record<string, string>>
  | ((errors: ValidationErrors) => string);

/**
 * Opt-in: shows the Angular control's validation state on the UND UI element.
 * While the control is invalid and touched (or its form was submitted), the
 * element's \`error\` is set to the message, which marks it invalid
 * (\`aria-invalid\`) and shows the text; otherwise \`error\` is cleared. Do not
 * also bind \`[error]\` on the same element.
 *
 * \`\`\`html
 * <und-text-field formControlName="name" [undControlError]="{ required: 'Enter your name' }" />
 * \`\`\`
 *
 * Without the directive, bind the message yourself:
 * \`[error]="name.invalid && name.touched ? 'Enter your name' : ''"\`.
 */
@Directive({
  selector: '${withError.map((c) => `${c.tagName}[undControlError]`).join(', ')}',
})
export class UndControlError implements DoCheck {
  /** The message(s) to show; keys without a message fall back to "Invalid value". */
  @Input() undControlError: UndControlErrorMessages = '';

  readonly #el = inject<ElementRef<HTMLElement & { error: string }>>(ElementRef).nativeElement;
  readonly #ngControl = inject(NgControl, { self: true, optional: true });
  readonly #container = inject(ControlContainer, { optional: true });
  #watched: AbstractControl | null = null;
  #unsubscribe: (() => void) | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.#unsubscribe?.());
  }

  ngDoCheck(): void {
    const control = this.#ngControl?.control ?? null;
    if (control !== this.#watched) {
      this.#unsubscribe?.();
      this.#watched = control;
      // Status and touched changes made outside a change detection pass.
      const subscription = control?.events.subscribe(() => this.#sync());
      this.#unsubscribe = subscription && (() => subscription.unsubscribe());
    }
    this.#sync();
  }

  #sync(): void {
    const control = this.#watched;
    if (!control) return;
    const form = this.#container?.formDirective as { submitted?: boolean } | null | undefined;
    const show = control.invalid && (control.touched || form?.submitted === true);
    const message = show ? this.#message(control.errors ?? {}) : '';
    if (this.#el.error !== message) this.#el.error = message;
  }

  #message(errors: ValidationErrors): string {
    const messages = this.undControlError;
    let message: string | undefined;
    if (typeof messages === 'function') message = messages(errors);
    else if (typeof messages === 'string') message = messages;
    else message = Object.keys(errors).map((key) => messages[key]).find(Boolean);
    return message || 'Invalid value';
  }
}
`
      : '';
  if (models.length > 0)
    files['forms.ts'] = `${HEADER}
// ControlValueAccessor directives: ngModel, formControl and formControlName on
// UND UI form controls. Import from \`@und-ui/angular/${options.entry ? `${options.entry}/` : ''}forms\` (needs @angular/forms).
import { ${withError.length > 0 ? 'DestroyRef, Directive, type DoCheck, ElementRef, forwardRef, inject, Input' : 'Directive, ElementRef, forwardRef, inject'} } from '@angular/core';
import { ${withError.length > 0 ? 'ControlContainer, NG_VALUE_ACCESSOR, NgControl, type AbstractControl, type ControlValueAccessor, type ValidationErrors' : 'NG_VALUE_ACCESSOR, type ControlValueAccessor'} } from '@angular/forms';
${importElementTypes(models)}
${models
  .map((c) => {
    const model = /** @type {import('./manifest.mjs').ComponentModel} */ (c.model);
    const selector = ['ngModel', 'formControl', 'formControlName']
      .map((attr) => `${c.tagName}[${attr}]`)
      .join(', ');
    const valueType = String(c.props.find((p) => p.name === model.prop)?.type ?? '');
    const empty = model.isBoolean
      ? 'false'
      : valueType.includes('null')
        ? 'null'
        : valueType.endsWith('[]')
          ? '[]'
          : model.prop === 'value' && valueType === 'number'
            ? '0'
            : "''";
    return `
/** Connects \`<${c.tagName}>\` to Angular forms through \`${model.prop}\`. */
@Directive({
  selector: '${selector}',
  host: {
    '(${model.event})': 'onUserChange($event)',${model.event === 'input' ? `\n    '(compositionend)': 'onUserChange($event)',` : ''}
    '(focusout)': 'onTouched()',
  },
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => ${c.className}ValueAccessor), multi: true },
  ],
})
export class ${c.className}ValueAccessor implements ControlValueAccessor {
  readonly #el: ${elementAlias(c)} = inject<ElementRef<${elementAlias(c)}>>(ElementRef).nativeElement;
  #onChange: (value: ${elementAlias(c)}['${model.prop}']) => void = () => {};
  onTouched: () => void = () => {};

  writeValue(value: ${elementAlias(c)}['${model.prop}'] | null): void {
    this.#el.${model.prop} = value ?? ${empty};
  }

  registerOnChange(fn: (value: ${elementAlias(c)}['${model.prop}']) => void): void {
    this.#onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(${
    c.props.some((p) => p.name === 'disabled')
      ? 'disabled: boolean): void {\n    this.#el.disabled = disabled;'
      : '_disabled: boolean): void {'
  }
  }

  /** @internal IME: composing input events are skipped; compositionend commits. */
  onUserChange(event: Event): void {
    if ((event as InputEvent).isComposing) return;
    this.#onChange(this.#el.${model.prop});
  }
}
`;
  })
  .join('')}${errorDirective}
/** Every value accessor${withError.length > 0 ? ' and `UndControlError`' : ''}, for a standalone component's \`imports\`. */
export const ${formsName} = [${[...models.map((c) => `${c.className}ValueAccessor`), ...(withError.length > 0 ? ['UndControlError'] : [])].join(', ')}] as const;
`;
  files['index.ts'] = `${HEADER}
${components.map((c) => `import { ${c.className} } from './${c.tagName}.js';`).join('\n')}

${components.map((c) => `export { ${c.className} } from './${c.tagName}.js';`).join('\n')}

/** Every ${owner} component, for a standalone component's \`imports\`. */
export const ${listName} = [${components.map((c) => c.className).join(', ')}] as const;
`;
  return files;
}

// -------------------------------------------------- Svelte 5 (types only)

/**
 * Renders typed members, merging entries that share a key (a `value`
 * property next to a `value` attribute reflecting another property) into one
 * member typed as the union, since a type literal cannot repeat a key.
 * @param {{ key: string, type: string, doc?: string }[]} entries
 * @param {string} indent
 */
function memberEntries(entries, indent) {
  /** @type {Map<string, { types: string[], doc: string }>} */
  const merged = new Map();
  for (const { key, type, doc: d = '' } of entries) {
    const seen = merged.get(key);
    if (!seen) merged.set(key, { types: [type], doc: d });
    else if (!seen.types.includes(type)) seen.types.push(type);
  }
  return [...merged]
    .map(([key, { types, doc: d }]) => `${d}${indent}${key}?: ${types.join(' | ')};\n`)
    .join('');
}

/** @param {Component} c */
function attributeEntries(c) {
  return c.props
    .filter((p) => p.attribute && p.attribute !== p.name)
    .map((p) => ({
      key: quoteKey(/** @type {string} */ (p.attribute)),
      type: p.isBoolean ? 'boolean' : propType(c, p),
    }));
}

/**
 * @param {Component[]} components
 * @param {GenerateOptions} [options]
 */
export function svelte(components, options = {}) {
  const { HEADER, owner, tagNames } = entryNames(options);
  const omitted = (/** @type {Component} */ c) =>
    [...new Set(c.props.flatMap((p) => [p.name, p.attribute ?? p.name]))]
      .map((n) => `'${n}'`)
      .join(' | ') || 'never';
  const elements = components
    .map(
      (c) => `    '${c.tagName}': Omit<SvelteHTMLAttributes<${elementAlias(c)}>, ${omitted(c)}> & {
${memberEntries(
  [
    ...c.props.map((p) => ({
      key: p.name,
      type: propType(c, p),
      doc: doc(p.description, '      '),
    })),
    ...attributeEntries(c),
  ],
  '      ',
)}${c.events.map((e) => `      'on${e.name}'?: (event: ${e.type}) => void;\n`).join('')}    };`,
    )
    .join('\n');
  return {
    'elements.ts': `${HEADER}
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
// The import is aliased: inside the augmentation an unaliased name resolves to
// the augmented module, so tsc drops the import from the emitted .d.ts.
import type { HTMLAttributes as SvelteHTMLAttributes } from 'svelte/elements';
${importElementTypes(components)}

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
${elements}
  }
}

/** Tag names of every ${owner} element. */
export const ${tagNames} = [${components.map((c) => `'${c.tagName}'`).join(', ')}] as const;
`,
  };
}

// ---------------------------------------------------- Solid 2 (types only)

/**
 * @param {Component[]} components
 * @param {GenerateOptions} [options]
 */
export function solid(components, options = {}) {
  const { HEADER, owner, tagNames } = entryNames(options);
  const elements = components
    .map(
      (c) => `      '${c.tagName}': SolidJSX.HTMLAttributes<${elementAlias(c)}> & {
${memberEntries(
  c.props.flatMap((p) => [
    {
      key: quoteKey(p.attribute ?? p.name),
      type: p.isBoolean ? 'boolean' : propType(c, p),
      doc: doc(p.description, '        '),
    },
    { key: `'prop:${p.name}'`, type: propType(c, p) },
  ]),
  '        ',
)}${c.events.map((e) => `        'on${e.handler[0]}${e.name.slice(1)}'?: (event: ${e.type}) => void;\n`).join('')}      };`,
    )
    .join('\n');
  return {
    'elements.ts': `${HEADER}
// Solid 2: plain keys set attributes, \`prop:\` keys set properties, and
// \`on\` + capitalised event name (\`onUnd-change\`) listens to \`und-change\`.
// The import is aliased: inside the augmentation an unaliased JSX resolves to
// the augmenting namespace, so tsc drops the import from the emitted .d.ts.
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';
${importElementTypes(components)}

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
${elements}
    }
  }
}

/** Tag names of every ${owner} element. */
export const ${tagNames} = [${components.map((c) => `'${c.tagName}'`).join(', ')}] as const;
`,
  };
}

export const generators = { react, vue, angular, svelte, solid };
