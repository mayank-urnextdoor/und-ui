import { dialogStyles } from '../dialog/dialog.styles.js';
import { UndDialog } from '../dialog/dialog.js';
import { drawerStyles } from './drawer.styles.js';

export type DrawerPlacement = 'start' | 'end' | 'top' | 'bottom';

/**
 * A panel that slides in from an edge of the viewport. It is a dialog
 * (`<dialog>` with `showModal()`), so it has the same keyboard, focus and
 * dismissal behaviour as `und-dialog`. `start` and `end` are logical: in a
 * right-to-left page, `end` is the left edge.
 *
 * @summary A dialog that slides in from an edge of the screen.
 * @tag und-drawer
 *
 * @slot - The drawer body.
 * @slot label - The title (overrides the `label` attribute).
 * @slot description - A short description, announced with the title.
 * @slot footer - Actions.
 *
 * @csspart dialog - The native `<dialog>` element (the panel).
 * @csspart header - Wraps the title and the close button.
 * @csspart title - The title heading.
 * @csspart description - Wraps the description slot.
 * @csspart body - The scrollable body.
 * @csspart footer - Wraps the footer slot.
 * @csspart close-button - The close button.
 *
 * @cssprop [--und-drawer-size] - Inline size (start/end) or block size (top/bottom).
 *
 * @cssstate open - The drawer is open.
 *
 * @fires {CustomEvent<{ open: boolean; reason: string }>} und-open-change - The user asked to open or close the drawer. Cancelable.
 * @fires {CustomEvent<undefined>} und-after-open - The drawer opened and its entry animation finished.
 * @fires {CustomEvent<undefined>} und-after-close - The drawer closed and its exit animation finished.
 */
export class UndDrawer extends UndDialog {
  static override tagName = 'und-drawer';
  static override styles = [dialogStyles, drawerStyles];

  static override properties = {
    ...UndDialog.properties,
    placement: { reflect: true },
  };

  /**
   * The edge the drawer is attached to. `start` and `end` follow the text
   * direction.
   * @attr placement
   */
  declare placement: DrawerPlacement;

  constructor() {
    super();
    this.placement = 'end';
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-drawer': UndDrawer;
  }
}
