// @ts-check
/**
 * Reads the Custom Elements Manifest (the public API contract) and normalises
 * it into a small component model that every wrapper generator consumes.
 */
import { readFileSync } from 'node:fs';

/**
 * @typedef {object} ComponentProp
 * @property {string} name          JS property name (camelCase)
 * @property {string | undefined} attribute  HTML attribute name, if any
 * @property {string} type          TypeScript type text from the CEM
 * @property {boolean} isBoolean
 * @property {string} description
 *
 * @typedef {object} ComponentEvent
 * @property {string} name          DOM event name, e.g. `und-change`
 * @property {string} type          Safe TypeScript type for the event object
 * @property {string} handler       camelCase handler suffix, e.g. `UndChange`
 * @property {string} description
 *
 * @typedef {object} Component
 * @property {string} tagName
 * @property {string} className
 * @property {string} entry          Side-effect module that defines the element
 * @property {string} summary
 * @property {ComponentProp[]} props
 * @property {ComponentEvent[]} events
 * @property {string[]} slots
 */

/** DOM event interfaces that are safe to reference from generated code. */
const DOM_EVENTS = new Set([
  'Event',
  'CustomEvent',
  'FocusEvent',
  'InputEvent',
  'KeyboardEvent',
  'MouseEvent',
  'PointerEvent',
  'SubmitEvent',
  'ToggleEvent',
]);

/**
 * Converts `und-value-change` to `UndValueChange`.
 * @param {string} value
 */
export function pascalCase(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join('');
}

/**
 * Keeps event types that generated code can reference without imports;
 * anything else becomes `CustomEvent<unknown>`.
 * @param {string | undefined} text
 */
export function safeEventType(text) {
  const value = text?.trim();
  if (!value) return 'CustomEvent<unknown>';
  if (DOM_EVENTS.has(value)) return value === 'CustomEvent' ? 'CustomEvent<unknown>' : value;
  const custom = /^CustomEvent<(.+)>$/.exec(value);
  // Detail types made only of primitives and literals are self-contained.
  if (custom && /^[\s\w'"|{}:;,?[\]]+$/.test(custom[1] ?? '') && !/[A-Z]/.test(custom[1] ?? '')) {
    return value;
  }
  return 'CustomEvent<unknown>';
}

/**
 * @param {string} path
 * @returns {any}
 */
export function readManifest(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

/**
 * @param {any} manifest
 * @param {{ packageName?: string }} [options]
 * @returns {Component[]}
 */
export function getComponents(manifest, options = {}) {
  const packageName = options.packageName ?? '@und-ui/core';
  /** @type {Component[]} */
  const components = [];
  for (const mod of manifest.modules ?? []) {
    for (const declaration of mod.declarations ?? []) {
      if (!declaration.customElement || !declaration.tagName) continue;
      const tagName = /** @type {string} */ (declaration.tagName);
      /** @type {Map<string, string>} */
      const attributeByField = new Map();
      for (const attribute of declaration.attributes ?? []) {
        if (attribute.fieldName) attributeByField.set(attribute.fieldName, attribute.name);
      }
      /** @type {ComponentProp[]} */
      const props = [];
      for (const member of declaration.members ?? []) {
        if (member.kind !== 'field' || member.static || member.readonly) continue;
        if (member.privacy === 'private' || member.privacy === 'protected') continue;
        if (member.name.startsWith('_') || member.name.startsWith('#')) continue;
        const type = member.type?.text ?? 'unknown';
        props.push({
          name: member.name,
          attribute: attributeByField.get(member.name),
          type,
          isBoolean: type === 'boolean',
          description: member.description ?? '',
        });
      }
      /** @type {ComponentEvent[]} */
      const events = (declaration.events ?? [])
        .filter((/** @type {any} */ event) => event.name)
        .map((/** @type {any} */ event) => ({
          name: event.name,
          type: safeEventType(event.type?.text),
          handler: pascalCase(event.name),
          description: event.description ?? '',
        }));
      components.push({
        tagName,
        className: declaration.name,
        entry: `${packageName}/${tagName.replace(/^und-/, '')}.js`,
        summary: declaration.summary ?? declaration.description ?? '',
        props,
        events,
        slots: (declaration.slots ?? []).map((/** @type {any} */ slot) => slot.name),
      });
    }
  }
  return components.sort((a, b) => a.tagName.localeCompare(b.tagName));
}
