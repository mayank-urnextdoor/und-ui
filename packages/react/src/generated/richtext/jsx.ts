// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
// Types for the raw `<und-*>` tags in TSX. The wrappers are still preferred:
// they map `onUndOpenChange` to `und-open-change` and support controlled props.
import type { HTMLAttributes } from 'react';
import type { UndRichTextEditor as UndRichTextEditorElement } from '@und-ui/richtext';
import type { UndEvent } from '../shared.js';
import type { UndRichTextEditorProps } from './und-rich-text-editor.js';

/** Props of every raw `<und-*>` tag, merged into `React.JSX.IntrinsicElements`. */
export interface UndRichtextIntrinsicElements {
  'und-rich-text-editor': Omit<UndRichTextEditorProps, 'onInput' | 'onChange'> &
    Pick<HTMLAttributes<UndRichTextEditorElement>, 'onInput' | 'onChange'>;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends UndRichtextIntrinsicElements {}
  }
}
