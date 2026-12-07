/**
 * `UndElement` is the only place UND UI touches Lit's base class directly.
 * Components extend it, so a future Lit major (or a different base) is a
 * contained migration rather than a library-wide rewrite.
 */
import { LitElement } from 'lit';
import type { CSSResultGroup, CSSResultOrNative } from 'lit';
import { hostTypeStyles } from '../components/shared/host-type.js';
import { isServer } from '../utils/ssr-safe.js';

/** Custom events emitted by UND UI components are always `und-` prefixed. */
export type UndEventName = `und-${string}`;

const warned = new Set<string>();

/**
 * Logs a development warning once per key. Silence all UND UI dev warnings with
 * `globalThis.undUiDevMode = false`.
 */
export function warnOnce(key: string, message: string): void {
  if ((globalThis as { undUiDevMode?: boolean }).undUiDevMode === false) return;
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(`[und-ui] ${message}`);
}

export class UndElement extends LitElement {
  /** The tag the element registers under. Every concrete component overrides it. */
  static tagName = '';

  /**
   * Id of the element inside the shadow root that ID references to the host
   * should resolve to. Applied only where `ShadowRoot.referenceTarget` exists
   * (progressive enhancement; Chromium 152+ at the time of writing).
   */
  static referenceTarget: string | undefined = undefined;

  /**
   * Inline text elements and layout primitives set this to keep inheriting the type around
   * them instead of the shared host type. A per-class flag rather than a central list of tags,
   * so one component's bundle never carries the names of others.
   */
  protected static inheritsType = false;

  #internals: ElementInternals | undefined;

  /**
   * Prepends the shared host type (body face, size, line height and text colour, in
   * `@layer und.base`) to every component's styles, except those with `inheritsType`
   * (see `shared/host-type.ts`).
   */
  protected static override finalizeStyles(styles?: CSSResultGroup): CSSResultOrNative[] {
    const list = super.finalizeStyles(styles);
    return this.inheritsType ? list : [hostTypeStyles, ...list];
  }

  /**
   * Registers the element. Safe to call more than once: a second call with the
   * same constructor is a no-op, and a clash with a different constructor
   * warns instead of throwing (two copies of UND UI on one page).
   */
  static define(this: typeof UndElement, tagName: string = this.tagName): void {
    const registry = globalThis.customElements as CustomElementRegistry | undefined;
    if (!tagName || !registry) return;
    const existing = registry.get(tagName);
    if (existing) {
      if (existing !== this) {
        warnOnce(
          `define:${tagName}`,
          `<${tagName}> is already defined by another constructor; skipping.`,
        );
      }
      return;
    }
    registry.define(tagName, this as unknown as CustomElementConstructor);
  }

  /** Lazily attached `ElementInternals` (ARIA reflection, custom states, forms). */
  protected get internals(): ElementInternals {
    this.#internals ??= this.attachInternals();
    return this.#internals;
  }

  /** Toggles a CSS custom state, exposed to authors as `:state(name)`. */
  protected setCustomState(name: string, on: boolean): void {
    if (isServer) return;
    const states = this.internals.states as Set<string> | undefined;
    if (!states) return;
    try {
      if (on) states.add(name);
      else states.delete(name);
    } catch {
      // Older engines only accepted the legacy `--name` syntax. Custom states
      // are a styling convenience, so failing quietly is fine.
    }
  }

  /** Dispatches a bubbling, composed, typed custom event. */
  protected emit<T = undefined>(
    name: UndEventName,
    detail?: T,
    init: Omit<CustomEventInit<T>, 'detail'> = {},
  ): boolean {
    return this.dispatchEvent(
      new CustomEvent<T>(name, {
        bubbles: true,
        composed: true,
        cancelable: false,
        ...init,
        detail: detail as T,
      }),
    );
  }

  protected override createRenderRoot(): HTMLElement | DocumentFragment {
    const root = super.createRenderRoot();
    const target = (this.constructor as typeof UndElement).referenceTarget;
    if (target && root instanceof ShadowRoot && 'referenceTarget' in root) {
      (root as ShadowRoot & { referenceTarget: string }).referenceTarget = target;
    }
    return root;
  }
}
