/**
 * Runtime of the autoloader (`@und-ui/core/autoloader.js`, generated at build
 * time from the Custom Elements Manifest by `scripts/build-autoloader.mjs`).
 *
 * It finds `<und-*>` elements that are not defined yet and imports only their
 * modules. The generated file passes one loader per tag, each a static
 * `import('./<name>.js')`, so nothing is ever loaded from a URL built out of
 * page content (CSP-safe; bundlers can split each module into its own chunk).
 *
 * Deliberately standalone: no Lit, no UndElement, so the autoloader itself
 * stays a few hundred bytes.
 */

/** One loader per tag name: `{ 'und-button': () => import('./button.js') }`. */
export type ElementLoaders = Readonly<Record<string, () => Promise<unknown>>>;

/** A tree the autoloader can scan and watch. */
export type AutoloadRoot = Document | DocumentFragment | Element;

export interface Autoloader {
  /**
   * Loads the modules of every undefined `<und-*>` element in `root`
   * (including `root` itself), then watches `root` for new ones. Call it for
   * your own shadow roots; the document is scanned on startup. Resolves when
   * the modules found in this pass have loaded.
   */
  discover(root?: AutoloadRoot): Promise<void>;
}

const ELEMENT_NODE = 1;

export function createAutoloader(loaders: ElementLoaders): Autoloader {
  const total = Object.keys(loaders).length;
  const started = new Map<string, Promise<unknown>>();
  let loaded = 0;
  let observer: MutationObserver | undefined;

  /** Starts loading every undefined `und-*` element in `node`'s tree. */
  const scan = (node: AutoloadRoot, pending: Promise<unknown>[]): void => {
    const elements = [...node.querySelectorAll(':not(:defined)')];
    if (node.nodeType === ELEMENT_NODE) elements.push(node as Element);
    for (const { localName: tag } of elements) {
      if (!tag.startsWith('und-') || customElements.get(tag)) continue;
      let loading = started.get(tag);
      if (!loading) {
        // Tags start with `und-`, so no Object.prototype key can match.
        const loader = loaders[tag];
        loading = loader
          ? loader().then(
              () => void (loaded += 1),
              (error: unknown) => {
                // Let a later discover() or mutation retry (flaky network).
                started.delete(tag);
                console.error(`[und-ui] Could not load <${tag}>`, error);
              },
            )
          : // A typo, or an element from a newer version: warn once.
            Promise.resolve(
              (globalThis as { undUiDevMode?: boolean }).undUiDevMode === false ||
                console.warn(`[und-ui] Unknown element <${tag}>`),
            );
        started.set(tag, loading);
      }
      pending.push(loading);
    }
  };

  const onMutations = (records: MutationRecord[]): void => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === ELEMENT_NODE) scan(node as Element, []);
      }
    }
    // Every module has loaded: nothing left to watch for.
    if (loaded >= total) {
      observer?.disconnect();
      observer = undefined;
    }
  };

  return {
    discover(root = globalThis.document): Promise<void> {
      if (!root || typeof customElements === 'undefined') return Promise.resolve();
      const pending: Promise<unknown>[] = [];
      scan(root, pending);
      if (loaded < total) {
        observer ??= new MutationObserver(onMutations);
        observer.observe(root, { childList: true, subtree: true });
      }
      return Promise.all(pending).then(() => undefined);
    },
  };
}
