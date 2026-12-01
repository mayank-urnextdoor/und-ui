/**
 * Cross-root accessibility helpers.
 *
 * ID references (`for`, `aria-labelledby`, `aria-describedby`, ...) do not
 * cross shadow boundaries: a reference resolves only inside the referencing
 * element's own tree. `findBrokenIdRefs()` walks the composed tree and reports
 * every reference that does not resolve in its own tree, flagging the ones
 * whose target exists in a *different* tree (the classic shadow DOM bug).
 *
 * `ariaSnapshot()` asks the real browser engine (through Playwright) for the
 * accessibility tree of an element, so role and name assertions run against
 * what each engine actually computes, in Chromium, Firefox and WebKit.
 */
import { commands } from 'vitest/browser';

export const ID_REFERENCE_ATTRIBUTES = [
  'aria-activedescendant',
  'aria-controls',
  'aria-describedby',
  'aria-details',
  'aria-errormessage',
  'aria-flowto',
  'aria-labelledby',
  'aria-owns',
  'anchor',
  'commandfor',
  'for',
  'form',
  'headers',
  'interestfor',
  'list',
  'popovertarget',
] as const;

export interface BrokenIdRef {
  element: Element;
  attribute: string;
  id: string;
  /** The id exists, but in another tree (light DOM vs a shadow root). */
  crossesRoot: boolean;
}

type TreeRoot = Document | ShadowRoot | DocumentFragment;

/** Every element in the composed tree under `root`, including shadow roots. */
export function composedElements(root: Element | TreeRoot): Element[] {
  const result: Element[] = [];
  const visit = (node: Element): void => {
    result.push(node);
    if (node.shadowRoot) for (const child of node.shadowRoot.children) visit(child);
    for (const child of node.children) visit(child);
  };
  if (root instanceof Element) visit(root);
  else for (const child of root.children) visit(child);
  return result;
}

function lookup(scope: Node, id: string): Element | null {
  const root = scope.getRootNode();
  return root instanceof Document || root instanceof DocumentFragment
    ? root.getElementById(id)
    : null;
}

/** Finds ID references that do not resolve within their own tree. */
export function findBrokenIdRefs(root: Element | TreeRoot = document): BrokenIdRef[] {
  const all = composedElements(root);
  const broken: BrokenIdRef[] = [];
  for (const element of all) {
    for (const attribute of ID_REFERENCE_ATTRIBUTES) {
      const value = element.getAttribute(attribute);
      if (!value) continue;
      for (const id of value.split(/\s+/).filter(Boolean)) {
        if (lookup(element, id)) continue;
        const crossesRoot = all.some((candidate) => candidate.id === id);
        broken.push({ element, attribute, id, crossesRoot });
      }
    }
  }
  return broken;
}

/** Throws when any ID reference under `root` is broken. */
export function expectNoBrokenIdRefs(root: Element | TreeRoot = document): void {
  const broken = findBrokenIdRefs(root);
  if (broken.length === 0) return;
  const lines = broken.map(
    ({ element, attribute, id, crossesRoot }) =>
      `  <${element.localName}> ${attribute}="${id}"${crossesRoot ? ' (target is in another tree: shadow boundary)' : ' (no such id)'}`,
  );
  throw new Error(`Broken ID references:\n${lines.join('\n')}`);
}

let testIdCounter = 0;

function selectorFor(element: Element): string {
  let id = element.getAttribute('data-und-test-id');
  if (!id) {
    testIdCounter += 1;
    id = `t${testIdCounter}`;
    element.setAttribute('data-und-test-id', id);
  }
  return `[data-und-test-id="${id}"]`;
}

/**
 * The engine's accessibility tree for `element` as a Playwright ARIA snapshot
 * (YAML-like text such as `- button "Save"`).
 */
export function ariaSnapshot(element: Element): Promise<string> {
  return commands.undAriaSnapshot(selectorFor(element));
}

/** Asserts that the engine exposes `role` with accessible `name` inside `element`. */
export async function expectRoleAndName(
  element: Element,
  role: string,
  name: string,
): Promise<void> {
  const snapshot = await ariaSnapshot(element);
  const pattern = new RegExp(
    `^\\s*- ${role} "${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`,
    'm',
  );
  if (!pattern.test(snapshot)) {
    throw new Error(`Expected ${role} "${name}" in the accessibility tree, got:\n${snapshot}`);
  }
}

/** The engine-computed accessible description of `element`. */
export function accessibleDescription(element: Element): Promise<string> {
  return commands.undAccessibleDescription(selectorFor(element));
}
