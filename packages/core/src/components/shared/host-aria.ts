/**
 * `und-form-field` labels a custom element control by setting
 * `aria-labelledby` and `aria-describedby` on the element itself. A generic
 * host cannot be named by ARIA, so the date and time fields move those two
 * attributes to their real light-DOM input. That keeps the field named and
 * described when it sits inside `und-form-field` or has a hand-written
 * `aria-labelledby`.
 */
import { idList } from '../form-field/field-helpers.js';

export const HOST_ARIA_ATTRIBUTES = ['aria-labelledby', 'aria-describedby'] as const;

export class HostAria {
  #labelledBy = '';
  #describedBy = '';

  /** Takes the attributes off the host (call from `updated` and on attribute changes). */
  absorb(host: Element): void {
    const labelled = host.getAttribute('aria-labelledby');
    if (labelled !== null) {
      this.#labelledBy = labelled;
      host.removeAttribute('aria-labelledby');
    }
    const described = host.getAttribute('aria-describedby');
    if (described !== null) {
      this.#describedBy = described;
      host.removeAttribute('aria-describedby');
    }
  }

  /** Adds the absorbed references to `input` (after the field wrote its own). */
  applyTo(input: HTMLInputElement): void {
    if (this.#labelledBy) {
      input.setAttribute('aria-labelledby', this.#labelledBy);
    }
    if (this.#describedBy) {
      input.setAttribute(
        'aria-describedby',
        idList(input.getAttribute('aria-describedby'), this.#describedBy),
      );
    }
  }

  /**
   * Inside `und-form-field` the wrapper names the field only after its own
   * first update. Until then a plain `aria-label` stands in (the wrapper's
   * `aria-labelledby` wins once it arrives), so the field is never nameless.
   */
  static fallbackName(
    host: Element,
    input: HTMLInputElement,
    name: string,
    hasLabel: boolean,
  ): void {
    if (hasLabel || input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby'))
      return;
    if (host.closest('und-form-field')) input.setAttribute('aria-label', name);
  }
}
