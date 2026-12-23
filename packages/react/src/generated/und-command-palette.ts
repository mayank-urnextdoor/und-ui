'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/command-palette.js';
import type { UndCommandPalette as UndCommandPaletteElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndCommandPaletteProps
  extends Omit<HTMLAttributes<UndCommandPaletteElement>, 'highlightFirst' | 'inline' | 'value' | 'commands' | 'filter' | 'hints' | 'hintItems' | 'resultCountLabel' | 'placeholder' | 'searchLabel' | 'emptyLabel' | 'hotkey' | 'hotkeyCombo' | 'label' | 'open' | 'modal' | 'variant' | 'purpose' | 'headerDivider' | 'presentation' | 'width' | 'maxHeight' | 'size' | 'closedBy' | 'description' | 'initialFocus' | 'closeLabel' | 'noCloseButton' | 'labelHidden' | 'returnValue' | 'onUndSelect' | 'onUndQueryChange' | 'onUndOpenChange' | 'onUndAfterOpen' | 'onUndAfterClose'> {
  /** Inline: starts with the first command active, so Enter runs it straight away (a modal palette always does). */
  highlightFirst?: UndCommandPaletteElement['highlightFirst'];
  /** Renders the palette in the page flow, always open, instead of as a modal dialog. Choosing a command fires `und-select` and keeps it open. */
  inline?: UndCommandPaletteElement['inline'];
  /** The current choice in picker mode: the command with this value shows a check mark and is active when the palette opens. */
  value?: UndCommandPaletteElement['value'];
  /** The commands, instead of `<option>` children. */
  commands?: UndCommandPaletteElement['commands'];
  /** Decides which commands match the typed text. Defaults to defaultPaletteFilter. */
  filter?: UndCommandPaletteElement['filter'];
  /** Texts of the footer hints. */
  hints?: UndCommandPaletteElement['hints'];
  /** Replaces the footer hints with your own key caps and labels, such as `[{ keys: ['↵'], label: 'Ask' }]`. */
  hintItems?: UndCommandPaletteElement['hintItems'];
  /** Builds the spoken result count ("3 results"), announced as the search text changes. */
  resultCountLabel?: UndCommandPaletteElement['resultCountLabel'];
  /** Placeholder of the search field. */
  placeholder?: UndCommandPaletteElement['placeholder'];
  /** Accessible name of the search field. */
  searchLabel?: UndCommandPaletteElement['searchLabel'];
  /** Text shown (and announced) when nothing matches. */
  emptyLabel?: UndCommandPaletteElement['emptyLabel'];
  /** Opens and closes the palette with a keyboard shortcut anywhere on the page. Off unless set. */
  hotkey?: UndCommandPaletteElement['hotkey'];
  /** The shortcut used when `hotkey` is set. `mod` is Ctrl or Cmd. */
  hotkeyCombo?: UndCommandPaletteElement['hotkeyCombo'];
  /** The title, rendered as the heading that names the dialog. Use the `label` slot for rich content. */
  label?: UndCommandPaletteElement['label'];
  /** Whether the dialog is open. Setting it opens or closes the dialog without firing `und-open-change`. */
  open?: UndCommandPaletteElement['open'];
  /** Modal (default): the page behind is inert and scrolling is locked. Set `modal="false"` for a non-modal dialog that leaves the page usable. */
  modal?: UndCommandPaletteElement['modal'];
  /** `alert` renders an alert dialog (`role="alertdialog"`) for confirmations: no close button, and the backdrop does not dismiss it. `fullscreen` fills the viewport (the same as `size="full"`). */
  variant?: UndCommandPaletteElement['variant'];
  /** What the dialog asks of the user, which sets how it can be dismissed: `info` (default: Escape, backdrop and close button), `form` (Escape and the close button; a stray backdrop click does not lose the input) or `required` (no close button, Escape and backdrop do nothing: the user must pick an action). An explicit `closedby` wins. */
  purpose?: UndCommandPaletteElement['purpose'];
  /** Draws a hairline between the header (title and description) and the body. */
  headerDivider?: UndCommandPaletteElement['headerDivider'];
  /** `dialog` (default) is a centred window. `bottom-sheet` rises from the bottom edge with a grab handle; `adaptive` is a bottom sheet on touch-first screens up to 1024px wide (coarse pointer, no hover) and a dialog elsewhere. As a sheet the close button is left out: Escape and, unless `purpose` blocks it, a press on the scrim close it. */
  presentation?: UndCommandPaletteElement['presentation'];
  /** Preferred width: a CSS length, or a number of pixels (`width="480"`). Overrides `size`; never wider than the viewport less 2rem. */
  width?: UndCommandPaletteElement['width'];
  /** Maximum height before the body scrolls: a CSS length or a number of pixels. Defaults to 75dvh. */
  maxHeight?: UndCommandPaletteElement['maxHeight'];
  /** Preferred width: `sm` 320px, `md` 400px (default), `lg` 640px, or `full` for a full-screen dialog that fades in without moving. */
  size?: UndCommandPaletteElement['size'];
  /** Which user actions close the dialog, as on the native attribute: `any` (Escape, backdrop click or outside click), `closerequest` (Escape only) or `none`. Defaults to `any`, or `closerequest` for `variant="alert"`. */
  closedBy?: UndCommandPaletteElement['closedBy'];
  /** A short plain-text description shown under the title and announced with it. Use the `description` slot for rich content. */
  description?: UndCommandPaletteElement['description'];
  /** CSS selector (inside the dialog content) of the element to focus on open. Defaults to an `[autofocus]` element, then the title. */
  initialFocus?: UndCommandPaletteElement['initialFocus'];
  /** Accessible name of the close button. */
  closeLabel?: UndCommandPaletteElement['closeLabel'];
  /** Hides the close button. Make sure another way to close remains. */
  noCloseButton?: UndCommandPaletteElement['noCloseButton'];
  /** Keeps the title as the accessible name but hides it from view, for content that brings its own heading. Without a close button the header then takes no space. */
  labelHidden?: UndCommandPaletteElement['labelHidden'];
  /** The value passed to `close(value)` or submitted by a `method="dialog"` form. */
  returnValue?: UndCommandPaletteElement['returnValue'];
  /** A command was chosen. Cancelable: `preventDefault()` keeps the palette open. */
  onUndSelect?: (event: UndEvent<CustomEvent<{ value: string; label: string }>, UndCommandPaletteElement>) => void;
  /** The search text changed. */
  onUndQueryChange?: (event: UndEvent<CustomEvent<{ query: string }>, UndCommandPaletteElement>) => void;
  /** The user asked to open or close the palette. Cancelable. */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndCommandPaletteElement>) => void;
  /** The dialog opened and its entry animation finished. */
  onUndAfterOpen?: (event: UndEvent<CustomEvent<undefined>, UndCommandPaletteElement>) => void;
  /** The dialog closed and its exit animation finished. */
  onUndAfterClose?: (event: UndEvent<CustomEvent<undefined>, UndCommandPaletteElement>) => void;
  ref?: Ref<UndCommandPaletteElement>;
}

/** A searchable list of commands in a modal dialog. */
export function UndCommandPalette(props: UndCommandPaletteProps): ReactElement {
  const { onUndSelect, onUndQueryChange, onUndOpenChange, onUndAfterOpen, onUndAfterClose, ...rest } = props;
  return createElement('und-command-palette', {
    ...rest,
    'onund-select': onUndSelect,
    'onund-query-change': onUndQueryChange,
    'onund-open-change': onUndOpenChange,
    'onund-after-open': onUndAfterOpen,
    'onund-after-close': onUndAfterClose,
  });
}
