/**
 * Third-party names stay out of what we publish. The visual design of many
 * components is ported from an MIT project whose name may appear only in the
 * required license attribution: the per-file header ("<what> ported from
 * <name> (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md") and
 * THIRD_PARTY_NOTICES.md itself. Docs, JSDoc, the manifest, the generated
 * wrappers, the specs, the native packages and the built files describe the
 * behaviour on its own terms.
 *
 * Reads the built packages (turbo builds them first); a missing dist is skipped.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { repoRoot } from '../release/packages.mjs';

const NAME = /astryx/i;
/** The license attribution, the one place the name may stand (any comment style around it). */
const ATTRIBUTION =
  / (?:ported from|after) Astryx \(MIT, \(c\) Meta Platforms, Inc\.\); see THIRD_PARTY_NOTICES\.md/g;
const SKIP_DIRS = new Set(['node_modules', '.build', 'build', '.gradle', '.dart_tool', '.swiftpm']);

/** Lines that mention the name outside the attribution. */
function leaks(file: string): string[] {
  if (basename(file).startsWith('THIRD_PARTY_NOTICES')) return [];
  const text = readFileSync(file, 'utf8');
  if (!NAME.test(text)) return [];
  const out: string[] = [];
  text.split('\n').forEach((line, i) => {
    if (NAME.test(line) && NAME.test(line.replace(ATTRIBUTION, ''))) {
      out.push(
        `${relative(repoRoot, file).replaceAll('\\', '/')}:${i + 1}: ${line.trim().slice(0, 160)}`,
      );
    }
  });
  return out;
}

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

/** Tracked files under the given pathspecs. */
function tracked(...pathspecs: string[]): string[] {
  return execFileSync('git', ['ls-files', '-z', '--', ...pathspecs], {
    cwd: repoRoot,
    encoding: 'utf8',
  })
    .split('\0')
    .filter(Boolean)
    .map((f) => join(repoRoot, f));
}

const packages = join(repoRoot, 'packages');
const pkgDirs = readdirSync(packages).filter((p) => statSync(join(packages, p)).isDirectory());

describe('third-party name only in the license attribution', () => {
  it('source, manifests, specs and native packages', { timeout: 60_000 }, () => {
    const files = tracked('packages/*/src', 'packages/*/custom-elements.json', 'specs', 'native');
    expect(files.length).toBeGreaterThan(100);
    expect(files.flatMap(leaks)).toEqual([]);
  });

  it('built dist files', { timeout: 60_000 }, () => {
    const files = pkgDirs
      .map((p) => join(packages, p, 'dist'))
      .filter((d) => existsSync(d))
      .flatMap((d) => walk(d));
    expect(files.flatMap(leaks)).toEqual([]);
  });

  it('keeps the attribution header itself', () => {
    const header =
      '/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */';
    expect(header.replace(ATTRIBUTION, '')).not.toMatch(NAME);
    expect('Neutral (the Astryx look)'.replace(ATTRIBUTION, '')).toMatch(NAME);
  });
});
