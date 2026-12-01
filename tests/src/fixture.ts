/**
 * Mounts Lit templates into the test document and waits until every custom
 * element inside has upgraded and finished its first render.
 */
import { render, type TemplateResult } from 'lit';

const containers = new Set<HTMLElement>();

interface Updatable {
  updateComplete?: Promise<unknown>;
}

/** Waits for every custom element under `root` (and `root` itself) to settle. */
export async function settle(root: Element): Promise<void> {
  const elements = [root, ...root.querySelectorAll('*')].filter((el) =>
    el.localName.includes('-'),
  );
  await Promise.all(elements.map((el) => customElements.whenDefined(el.localName)));
  await Promise.all(elements.map((el) => (el as Updatable).updateComplete));
}

/** Renders `template` into a fresh container and returns its first element. */
export async function fixture<T extends Element = HTMLElement>(
  template: TemplateResult,
): Promise<T> {
  const container = document.createElement('div');
  container.setAttribute('data-und-fixture', '');
  document.body.append(container);
  containers.add(container);
  render(template, container);
  const element = container.firstElementChild;
  if (!element) throw new Error('fixture(): template rendered no element');
  await settle(container);
  return element as T;
}

/** Removes every fixture container. Call from `afterEach`. */
export function cleanupFixtures(): void {
  for (const container of containers) container.remove();
  containers.clear();
}

/** Resolves after the next animation frame (layout and style are current). */
export function nextFrame(): Promise<void> {
  return new Promise((resolve) => requestAnimationFrame(() => resolve()));
}
