#!/usr/bin/env node
// Checks a release tag against the package versions before anything is
// packed or published. JS tags are `npm-vX.Y.Z` (never bare `vX.Y.Z`: SwiftPM
// reads those as Swift package versions). X.Y.Z must equal the version of the
// Changesets "fixed" group (tokens, core, css, tailwind, charts, richtext,
// the framework wrappers, the cli and react-native); fonts and email version
// on their own and ship at whatever version they are at.
//
//   node tools/release/check-tag.mjs npm-v0.1.0
//
// Prints `version=X.Y.Z` and `prerelease=true|false` (for $GITHUB_OUTPUT).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listPublishable, repoRoot } from './packages.mjs';

const tag = process.argv[2] ?? '';
const match = /^npm-v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/.exec(tag);
if (!match?.[1]) {
  console.error(`"${tag}" is not an npm-vX.Y.Z tag`);
  process.exit(1);
}
const version = match[1];

const config = JSON.parse(readFileSync(join(repoRoot, '.changeset/config.json'), 'utf8'));
/** @type {string[]} */
const fixed = config.fixed?.[0] ?? [];
const pkgs = listPublishable();
const wrong = pkgs
  .filter((p) => fixed.includes(p.name) && p.version !== version)
  .map((p) => `${p.name}@${p.version}`);
if (wrong.length) {
  console.error(`tag ${tag} does not match: ${wrong.join(', ')}`);
  process.exit(1);
}
console.log(`version=${version}`);
console.log(`prerelease=${version.includes('-')}`);
