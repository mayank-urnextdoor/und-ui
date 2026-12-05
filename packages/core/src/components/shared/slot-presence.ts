import type { ReactiveController, ReactiveControllerHost } from 'lit';

/**
 * Tracks which named slots of an element have content (`''` is the default
 * slot) so a wrapper can collapse when its slot is empty. Wire it up with
 * `@slotchange=${presence.onSlotChange}` on each slot.
 */
export class SlotPresenceController implements ReactiveController {
  readonly #host: ReactiveControllerHost;
  readonly #present = new Set<string>();

  constructor(host: ReactiveControllerHost) {
    this.#host = host;
    host.addController(this);
  }

  hostConnected(): void {
    // Nothing to set up: slots report through onSlotChange.
  }

  has(name = ''): boolean {
    return this.#present.has(name);
  }

  onSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    const filled = slot
      .assignedNodes({ flatten: true })
      .some((node) => node.nodeType === Node.ELEMENT_NODE || !!node.textContent?.trim());
    if (filled === this.#present.has(slot.name)) return;
    if (filled) this.#present.add(slot.name);
    else this.#present.delete(slot.name);
    this.#host.requestUpdate();
  };
}
