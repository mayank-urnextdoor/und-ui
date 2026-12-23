import { html, type TemplateResult } from 'lit';
import { UndMenu } from '../menu/menu.js';
import { menuStyles } from '../menu/menu.styles.js';
import { moreMenuStyles } from './more-menu.styles.js';

/**
 * An icon button ("More actions", three dots) that opens a menu. It is an
 * `und-menu` with a built-in trigger, so the keyboard, focus, submenu and
 * checkbox behaviour is the menu's own. Put `und-menu-item`s inside it.
 *
 * The trigger needs an accessible name: it defaults to "More actions"; set
 * `trigger-label` to say more ("More actions for Asha Rao").
 *
 * On small touch screens, `presentation="bottom-sheet"` (or `adaptive`) opens
 * the actions in a bottom sheet titled with the menu's `label`.
 *
 * @summary An icon button that opens a menu of extra actions.
 * @tag und-more-menu
 *
 * @slot - `und-menu-item`, `und-menu-group` and `und-menu-separator` elements.
 *
 * @csspart trigger - The icon button.
 * @csspart menu - The menu surface (`role="menu"`).
 * @csspart sheet - The bottom sheet that holds the menu (`presentation="bottom-sheet"`).
 * @csspart sheet-title - The sheet's visible title (the menu's name).
 *
 * @cssprop [--und-menu-min-width] - Minimum inline size of the menu.
 * @cssprop [--und-menu-radius] - Corner radius of the menu.
 * @cssprop [--und-more-menu-size] - Size of the trigger button.
 * @cssprop [--und-more-menu-radius] - Corner radius of the trigger button.
 * @cssprop [--und-more-menu-pressed-bg] - Trigger background while pressed.
 *
 * @cssstate open - The menu is open.
 *
 * @fires {CustomEvent<{ open: boolean }>} und-open-change - The menu opened or closed.
 * @fires {CustomEvent<{ value: string; checked: boolean }>} und-select - An item was chosen (dispatched on the item, bubbles). Cancelable.
 */
export class UndMoreMenu extends UndMenu {
  static override tagName = 'und-more-menu';
  static override styles = [menuStyles, moreMenuStyles];

  static override properties = {
    ...UndMenu.properties,
    triggerLabel: { attribute: 'trigger-label' },
    variant: { reflect: true },
  };

  /**
   * Trigger style: `ghost` (default, no fill) or `secondary` (a muted fill,
   * like a secondary button).
   * @attr variant
   */
  declare variant: 'ghost' | 'secondary';

  /**
   * Accessible name of the icon button.
   * @attr trigger-label
   */
  declare triggerLabel: string;

  constructor() {
    super();
    this.triggerLabel = 'More actions';
    this.variant = 'ghost';
    this.placement = 'bottom-end';
  }

  protected override resolveTrigger(): Element | null {
    return this.renderRoot.querySelector('.trigger');
  }

  protected override renderTrigger(): TemplateResult {
    return html`<button
      type="button"
      part="trigger"
      class="trigger"
      aria-label=${this.triggerLabel}
    >
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <circle cx="4.5" cy="10" r="1.6" />
        <circle cx="10" cy="10" r="1.6" />
        <circle cx="15.5" cy="10" r="1.6" />
      </svg>
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-more-menu': UndMoreMenu;
  }
}
