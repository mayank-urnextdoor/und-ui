/**
 * Resolves the effective text direction and language for a host, following
 * the composed tree (through shadow roots), and re-renders the host when
 * `dir`/`lang` attributes change anywhere in the document. Components use it
 * for RTL arrow-key mirroring and for `Intl` formatting.
 */
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import { isServer } from '../utils/ssr-safe.js';

export type Direction = 'ltr' | 'rtl';
type Host = ReactiveControllerHost & HTMLElement;

const controllers = new Set<LocaleDirController>();
let observer: MutationObserver | undefined;

function closestAttribute(start: Element, attribute: string): string | null {
  let node: Node | null = start;
  while (node) {
    if (node instanceof Element && node.hasAttribute(attribute)) {
      return node.getAttribute(attribute);
    }
    node = node.parentNode ?? (node instanceof ShadowRoot ? node.host : null);
  }
  return null;
}

export class LocaleDirController implements ReactiveController {
  dir: Direction = 'ltr';
  lang = '';
  readonly #host: Host;

  constructor(host: Host) {
    this.#host = host;
    host.addController(this);
  }

  get isRtl(): boolean {
    return this.dir === 'rtl';
  }

  hostConnected(): void {
    if (isServer) return;
    controllers.add(this);
    if (!observer) {
      observer = new MutationObserver(() => {
        for (const controller of controllers) controller.refresh();
      });
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['dir', 'lang'],
        subtree: true,
      });
    }
    this.refresh();
  }

  hostDisconnected(): void {
    controllers.delete(this);
    if (controllers.size === 0) {
      observer?.disconnect();
      observer = undefined;
    }
  }

  /** Recomputes direction and language and re-renders the host on change. */
  refresh(): void {
    const attr = closestAttribute(this.#host, 'dir');
    let dir: Direction;
    if (attr === 'rtl' || attr === 'ltr') dir = attr;
    else dir = getComputedStyle(this.#host).direction === 'rtl' ? 'rtl' : 'ltr';
    const lang = closestAttribute(this.#host, 'lang') ?? globalThis.navigator?.language ?? '';
    if (dir !== this.dir || lang !== this.lang) {
      this.dir = dir;
      this.lang = lang;
      this.#host.requestUpdate();
    }
  }
}
