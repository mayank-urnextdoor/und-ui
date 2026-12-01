import { html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { UndElement } from '../../base/UndElement.js';
import { isServer } from '../../utils/ssr-safe.js';
import { defaultRole, syncLabel } from '../../internal/overlay.js';
import { menuGroupStyles } from './menu.styles.js';

/**
 * Groups related `und-menu-item`s under a label (`role="group"`). Radio items
 * in one group form a single choice.
 *
 * @summary A labelled group of menu items.
 * @tag und-menu-group
 *
 * @slot - The items.
 *
 * @csspart label - The visible group label.
 */
export class UndMenuGroup extends UndElement {
  static override tagName = 'und-menu-group';
  static override styles = menuGroupStyles;

  static override properties = {
    label: {},
  };

  /**
   * The group label, shown above the items and used as the group's name.
   * @attr label
   */
  declare label: string | undefined;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!isServer) defaultRole(this, 'group');
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('label')) syncLabel(this, this.label, changed.get('label'));
  }

  protected override render(): TemplateResult {
    return html`${
        this.label
          ? html`<div part="label" class="label" aria-hidden="true">${this.label}</div>`
          : nothing
      }<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'und-menu-group': UndMenuGroup;
  }
}
