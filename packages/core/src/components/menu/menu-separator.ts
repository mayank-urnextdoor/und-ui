import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { defaultRole } from '../../internal/overlay.js';
import { menuSeparatorStyles } from './menu.styles.js';

/**
 * A divider between groups of menu items (`role="separator"`).
 *
 * @summary A divider between menu items.
 * @tag und-menu-separator
 */
export class UndMenuSeparator extends UndElement {
  static override tagName = 'und-menu-separator';
  static override styles = menuSeparatorStyles;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!isServer) defaultRole(this, 'separator');
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-menu-separator': UndMenuSeparator;
  }
}
