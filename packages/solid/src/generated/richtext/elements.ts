// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Solid 2: plain keys set attributes, `prop:` keys set properties, and
// `on` + capitalised event name (`onUnd-change`) listens to `und-change`.
// The import is aliased: inside the augmentation an unaliased JSX resolves to
// the augmenting namespace, so tsc drops the import from the emitted .d.ts.
import type { JSX as SolidJSX } from '@solidjs/web/jsx-runtime';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';

declare module '@solidjs/web/jsx-runtime' {
  namespace JSX {
    interface IntrinsicElements {
      'und-rich-text-editor': SolidJSX.HTMLAttributes<UndRichTextEditorElement> & {
        /** Accessible name (and visible label) of the editing area. */
        label?: UndRichTextEditorElement['label'];
        'prop:label'?: UndRichTextEditorElement['label'];
        /** Help text under the label (read as the editing area's description). */
        description?: UndRichTextEditorElement['description'];
        'prop:description'?: UndRichTextEditorElement['description'];
        /** Text shown while the editor is empty. */
        placeholder?: UndRichTextEditorElement['placeholder'];
        'prop:placeholder'?: UndRichTextEditorElement['placeholder'];
        /** Form field name for the sanitized HTML. */
        name?: UndRichTextEditorElement['name'];
        'prop:name'?: UndRichTextEditorElement['name'];
        /** Form field name for the Markdown version (optional). */
        'markdown-name'?: UndRichTextEditorElement['markdownName'];
        'prop:markdownName'?: UndRichTextEditorElement['markdownName'];
        /** Disables editing and the toolbar. A disabled ancestor fieldset also disables it. */
        disabled?: boolean;
        'prop:disabled'?: UndRichTextEditorElement['disabled'];
        /** Shows the content without allowing edits. */
        readonly?: boolean;
        'prop:readOnly'?: UndRichTextEditorElement['readOnly'];
        /** Requires some text before the form submits. */
        required?: boolean;
        'prop:required'?: UndRichTextEditorElement['required'];
        /** Hides the toolbar (keyboard shortcuts and Markdown shortcuts still work). */
        'no-toolbar'?: boolean;
        'prop:noToolbar'?: UndRichTextEditorElement['noToolbar'];
        /** The content as sanitized HTML. Setting it sanitizes the input (never trust it), so assigning user or server HTML is safe. */
        value?: UndRichTextEditorElement['value'];
        'prop:value'?: UndRichTextEditorElement['value'];
        'onInput'?: (event: Event) => void;
        'onChange'?: (event: CustomEvent<unknown>) => void;
      };
    }
  }
}

/** Tag names of every @und-ui/richtext element. */
export const undRichtextTagNames = ['und-rich-text-editor'] as const;
