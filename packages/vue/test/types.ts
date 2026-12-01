// Type-level checks for the generated Vue wrappers (run by `pnpm typecheck`).
import { h } from 'vue';
import { isUndCustomElement, UndButton, UndUi, undTagNames } from '../src/index.js';

export const valid = h(
  UndButton,
  { variant: 'outline', tone: 'danger', loading: true },
  () => 'Delete',
);
export const plugin = UndUi;
export const tags: readonly string[] = undTagNames;
export const isCustom: boolean = isUndCustomElement('und-button');

// @ts-expect-error: not a ButtonVariant
export const invalid = h(UndButton, { variant: 'primary' });
