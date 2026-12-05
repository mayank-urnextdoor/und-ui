#!/usr/bin/env node
// @ts-check
/**
 * Validates specs/components/*.yaml against the JSON Schema and cross-checks
 * the web API against the Custom Elements Manifest.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020Module from 'ajv/dist/2020.js';
import { parse } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * @param {{ specsDir?: string, manifestPath?: string }} [options]
 * @returns {string[]} problems
 */
export function validateSpecs(options = {}) {
  const specsDir = options.specsDir ?? join(root, 'specs/components');
  const schema = JSON.parse(readFileSync(join(root, 'specs/schema/component.schema.json'), 'utf8'));
  const Ajv2020 = /** @type {typeof Ajv2020Module.default} */ (
    /** @type {unknown} */ (Ajv2020Module.default ?? Ajv2020Module)
  );
  const ajv = new Ajv2020({
    allErrors: true,
    strict: true,
    strictRequired: false,
    allowUnionTypes: true,
    validateFormats: false,
  });
  /** @type {import('ajv').ValidateFunction<any>} */
  const validate = ajv.compile(schema);

  // Elements live in @und-ui/core plus the optional element packages.
  const manifestPaths = options.manifestPath
    ? [options.manifestPath]
    : ['core', 'charts', 'richtext'].map((p) => join(root, `packages/${p}/custom-elements.json`));
  const manifests = manifestPaths
    .filter((path) => existsSync(path))
    .map((path) => JSON.parse(readFileSync(path, 'utf8')));
  const manifest = manifests[0];
  /** @type {Map<string, any>} */
  const declarations = new Map();
  for (const mod of manifests.flatMap((m) => m.modules ?? [])) {
    for (const declaration of mod.declarations ?? []) {
      if (declaration.customElement) declarations.set(declaration.tagName, declaration);
    }
  }

  /** @type {string[]} */
  const problems = [];
  const files = readdirSync(specsDir).filter((file) => file.endsWith('.yaml'));
  if (files.length === 0) problems.push(`no specs found in ${specsDir}`);
  for (const file of files) {
    const spec = /** @type {any} */ (parse(readFileSync(join(specsDir, file), 'utf8')));
    if (!validate(spec)) {
      for (const error of validate.errors ?? []) {
        problems.push(`${file}: ${error.instancePath || '/'} ${error.message}`);
      }
      continue;
    }
    if (`${spec.id}.yaml` !== file)
      problems.push(`${file}: id "${spec.id}" must match the file name`);
    if (!manifest) continue;
    const declaration = declarations.get(spec.tag);
    if (!declaration) {
      if (spec.status.web !== 'planned')
        problems.push(`${file}: <${spec.tag}> is not in the manifest`);
      continue;
    }
    /** @type {Map<string, any>} */
    const attributes = new Map(
      (declaration.attributes ?? []).map((/** @type {any} */ a) => [a.name, a]),
    );
    /** @type {Set<string>} */
    const specAttributes = new Set();
    for (const [name, prop] of Object.entries(spec.props ?? {})) {
      const platforms = /** @type {string[] | undefined} */ (prop.platforms);
      if (platforms && !platforms.includes('web')) continue;
      if (prop.attribute === null) continue;
      const attribute = prop.attribute ?? name;
      specAttributes.add(attribute);
      const fromManifest = attributes.get(attribute);
      if (!fromManifest) {
        problems.push(
          `${file}: prop "${name}" (attribute "${attribute}") is missing from the manifest`,
        );
        continue;
      }
      if (fromManifest.fieldName && fromManifest.fieldName !== name) {
        problems.push(
          `${file}: attribute "${attribute}" maps to field "${fromManifest.fieldName}", spec says "${name}"`,
        );
      }
      if (prop.type === 'enum') {
        const text = String(fromManifest.type?.text ?? '');
        for (const value of prop.values ?? []) {
          if (!text.includes(`'${value}'`)) {
            problems.push(
              `${file}: enum value "${value}" of "${name}" is not in the manifest type ${text}`,
            );
          }
        }
      }
    }
    for (const attribute of attributes.keys()) {
      if (!specAttributes.has(/** @type {string} */ (attribute))) {
        problems.push(`${file}: manifest attribute "${attribute}" is not described in the spec`);
      }
    }
  }
  return problems;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const problems = validateSpecs();
  if (problems.length > 0) {
    console.error(`Spec validation failed:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
    process.exit(1);
  }
  console.log('Specs valid and in sync with the Custom Elements Manifest.');
}
