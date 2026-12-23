// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { defineComponent, h, type PropType } from 'vue';
import '@und-ui/core/table.js';
import type { UndTable as UndTableElement } from '@und-ui/core';
import { nativeListenerProps } from './native-listeners.js';

/** A styled native table with responsive overflow, sorting, selection, resizing and expandable rows. */
export const UndTable = defineComponent({
  name: 'UndTable',
  props: {
    ...nativeListenerProps,
    /** Accessible name of the scroll region. Defaults to the caption text. */
    label: { type: String as PropType<UndTableElement['label']>, default: undefined },
    /** Cell spacing: `compact` (4/8 px), `balanced` or `comfortable` (8/12 px, the default) and `spacious` (12/16 px). */
    density: { type: String as PropType<UndTableElement['density']>, default: undefined },
    /** Shades every other body row. */
    striped: { type: Boolean as PropType<UndTableElement['striped']>, default: undefined },
    /** Tints the body row under the pointer. */
    hoverable: { type: Boolean as PropType<UndTableElement['hoverable']>, default: undefined },
    /** Draws a divider between columns. */
    columnDividers: { type: Boolean as PropType<UndTableElement['columnDividers']>, default: undefined },
    /** Keeps the header row visible while the region scrolls vertically. Set a maximum height with `--und-table-max-height`. */
    stickyHeader: { type: Boolean as PropType<UndTableElement['stickyHeader']>, default: undefined },
    /** Keeps the table without a card even when `framed` is set (the default look since 0.5). */
    bare: { type: Boolean as PropType<UndTableElement['bare']>, default: undefined },
    /** Draws a rounded card (border, radius, surface) around the table. Off by default: the table sits on its container. */
    framed: { type: Boolean as PropType<UndTableElement['framed']>, default: undefined },
    /** Keeps the first column visible while the region scrolls horizontally. */
    stickyFirstColumn: { type: Boolean as PropType<UndTableElement['stickyFirstColumn']>, default: undefined },
    /** Adds a keyboard- and pointer-operable resize handle to each header cell (cells with `data-resize="false"` or a column span are skipped). */
    resizable: { type: Boolean as PropType<UndTableElement['resizable']>, default: undefined },
    /** Zero-based indexes of columns to hide, comma separated (`1,3`). Build your own column picker with `columns` and `setColumnHidden()`; this stays headless. */
    hiddenColumns: { type: String as PropType<UndTableElement['hiddenColumns']>, default: undefined },
    /** Hides the built-in selection bar, for a table whose bulk actions live in your own toolbar. Rows still get `data-selected` and the count is still announced. */
    selectionBarHidden: { type: Boolean as PropType<UndTableElement['selectionBarHidden']>, default: undefined },
    /** Text of the selected-count status; `{count}` is replaced. */
    selectionMessage: { type: String as PropType<UndTableElement['selectionMessage']>, default: undefined },
    /** Accessible name of a resize handle; `{column}` is replaced by the header text. */
    resizeLabel: { type: String as PropType<UndTableElement['resizeLabel']>, default: undefined },
    /** Announcement after sorting; `{column}` and `{direction}` are replaced. */
    sortMessage: { type: String as PropType<UndTableElement['sortMessage']>, default: undefined },
    /** Word used for `{direction}` when sorting ascending. */
    ascendingLabel: { type: String as PropType<UndTableElement['ascendingLabel']>, default: undefined },
    /** Word used for `{direction}` when sorting descending. */
    descendingLabel: { type: String as PropType<UndTableElement['descendingLabel']>, default: undefined },
  },
  emits: {
    'und-sort': (_event: CustomEvent<unknown>) => true,
    'und-selection-change': (_event: CustomEvent<unknown>) => true,
    'und-column-resize': (_event: CustomEvent<unknown>) => true,
    'und-expand-change': (_event: CustomEvent<unknown>) => true,
    'und-columns-change': (_event: CustomEvent<{ hidden: number[] }>) => true,
  },
  setup(props, { slots, emit }) {
    return () => {
      // Only defined props are forwarded, so element defaults still apply.
      const defined = Object.fromEntries(
        Object.entries(props).filter(([, value]) => value !== undefined),
      );
      return h(
        'und-table',
        {
          ...defined,
        onUndSort: (event: CustomEvent<unknown>) => emit('und-sort', event),
        onUndSelectionChange: (event: CustomEvent<unknown>) => emit('und-selection-change', event),
        onUndColumnResize: (event: CustomEvent<unknown>) => emit('und-column-resize', event),
        onUndExpandChange: (event: CustomEvent<unknown>) => emit('und-expand-change', event),
        onUndColumnsChange: (event: CustomEvent<{ hidden: number[] }>) => emit('und-columns-change', event),
        },
        slots.default?.(),
      );
    };
  },
});
