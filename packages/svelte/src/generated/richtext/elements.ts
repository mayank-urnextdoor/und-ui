// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Svelte 5 sets props on custom elements as properties when the element
// defines them, so both camelCase properties and kebab-case attributes are typed.
// The import is aliased: inside the augmentation an unaliased name resolves to
// the augmented module, so tsc drops the import from the emitted .d.ts.
import type { HTMLAttributes as SvelteHTMLAttributes } from 'svelte/elements';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';

declare module 'svelte/elements' {
  export interface SvelteHTMLElements {
    'und-rich-text-editor': Omit<SvelteHTMLAttributes<UndRichTextEditorElement>, 'label' | 'description' | 'placeholder' | 'name' | 'markdownName' | 'markdown-name' | 'disabled' | 'readOnly' | 'readonly' | 'required' | 'noToolbar' | 'no-toolbar' | 'value'> & {
      /** Accessible name (and visible label) of the editing area. */
      label?: UndRichTextEditorElement['label'];
      /** Help text under the label (read as the editing area's description). */
      description?: UndRichTextEditorElement['description'];
      /** Text shown while the editor is empty. */
      placeholder?: UndRichTextEditorElement['placeholder'];
      /** Form field name for the sanitized HTML. */
      name?: UndRichTextEditorElement['name'];
      /** Form field name for the Markdown version (optional). */
      markdownName?: UndRichTextEditorElement['markdownName'];
      /** Disables editing and the toolbar. A disabled ancestor fieldset also disables it. */
      disabled?: UndRichTextEditorElement['disabled'];
      /** Shows the content without allowing edits. */
      readOnly?: UndRichTextEditorElement['readOnly'];
      /** Requires some text before the form submits. */
      required?: UndRichTextEditorElement['required'];
      /** Hides the toolbar (keyboard shortcuts and Markdown shortcuts still work). */
      noToolbar?: UndRichTextEditorElement['noToolbar'];
      /** The content as sanitized HTML. Setting it sanitizes the input (never trust it), so assigning user or server HTML is safe. */
      value?: UndRichTextEditorElement['value'];
      'markdown-name'?: UndRichTextEditorElement['markdownName'];
      readonly?: boolean;
      'no-toolbar'?: boolean;
      'oninput'?: (event: Event) => void;
      'onchange'?: (event: CustomEvent<unknown>) => void;
    };
  }
}

/** Tag names of every @und-ui/richtext element. */
export const undRichtextTagNames = ['und-rich-text-editor'] as const;
