// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/richtext custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import type { App, Plugin } from 'vue';
import { UndRichTextEditor } from './und-rich-text-editor.js';

export { UndRichTextEditor } from './und-rich-text-editor.js';

/** Tag names of every @und-ui/richtext element. */
export const undRichtextTagNames = ['und-rich-text-editor'] as const;

/** Registers every wrapper globally: `app.use(UndUiRichtext)`. */
export const UndUiRichtext: Plugin = {
  install(app: App) {
    app.component('UndRichTextEditor', UndRichTextEditor);
  },
};

declare module 'vue' {
  export interface GlobalComponents {
    UndRichTextEditor: typeof UndRichTextEditor;
  }
}
