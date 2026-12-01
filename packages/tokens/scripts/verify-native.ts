/**
 * Compiles the generated native outputs with real toolchains where available:
 *   Dart    flutter analyze (local Flutter SDK)
 *   Swift   swiftc -typecheck in the swift:6.1 Docker image (Foundation layer;
 *           the SwiftUI layer is #if canImport(SwiftUI) and needs macOS CI)
 *   Kotlin  kotlinc against scripts/native-stubs (Compose API stand-ins) in Docker
 * Missing toolchains are reported as SKIPPED, not failures. Run after `pnpm build`.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const work = join(root, '.native-check');
const results: [string, string][] = [];
const shell = process.platform === 'win32';

function has(cmd: string, args: string[]): boolean {
  return spawnSync(cmd, args, { stdio: 'ignore', shell }).status === 0;
}

rmSync(work, { recursive: true, force: true });

// Dart
if (has('flutter', ['--version'])) {
  const dir = join(work, 'dart');
  mkdirSync(join(dir, 'lib'), { recursive: true });
  writeFileSync(
    join(dir, 'pubspec.yaml'),
    'name: und_tokens_check\npublish_to: none\nenvironment:\n  sdk: ^3.9.0\ndependencies:\n  flutter:\n    sdk: flutter\n',
  );
  cpSync(join(root, 'dist/dart/und_tokens.dart'), join(dir, 'lib/und_tokens.dart'));
  execFileSync('flutter', ['pub', 'get'], { cwd: dir, stdio: 'ignore', shell });
  const r = spawnSync('flutter', ['analyze'], { cwd: dir, encoding: 'utf8', shell });
  results.push([
    'Dart (flutter analyze)',
    r.status === 0 ? 'PASS' : `FAIL\n${r.stdout}${r.stderr}`,
  ]);
} else results.push(['Dart (flutter analyze)', 'SKIPPED: flutter not found']);

const docker = has('docker', ['info']);
const mount = (p: string) => `${p.replace(/\\/g, '/')}:/src`;

// Swift
if (docker) {
  const dir = join(work, 'swift');
  mkdirSync(dir, { recursive: true });
  cpSync(join(root, 'dist/swift/UndTokens.swift'), join(dir, 'UndTokens.swift'));
  const r = spawnSync(
    'docker',
    [
      'run',
      '--rm',
      '-v',
      mount(dir),
      'swift:6.1',
      'swiftc',
      '-typecheck',
      '-swift-version',
      '6',
      '/src/UndTokens.swift',
    ],
    { encoding: 'utf8' },
  );
  results.push([
    'Swift (swiftc -typecheck, Linux)',
    r.status === 0 ? 'PASS' : `FAIL\n${r.stdout}${r.stderr}`,
  ]);
} else
  results.push([
    'Swift (swiftc -typecheck)',
    'SKIPPED: Docker daemon not running (CI: macOS runner)',
  ]);

// Kotlin
if (docker) {
  const dir = join(work, 'kotlin');
  mkdirSync(dir, { recursive: true });
  cpSync(join(root, 'scripts/native-stubs'), dir, { recursive: true });
  cpSync(join(root, 'dist/kotlin/UndTokens.kt'), join(dir, 'UndTokens.kt'));
  const r = spawnSync(
    'docker',
    [
      'run',
      '--rm',
      '-v',
      mount(dir),
      '-w',
      '/src',
      'zenika/kotlin:latest',
      'sh',
      '-c',
      'kotlinc *.kt -d /tmp/out',
    ],
    { encoding: 'utf8' },
  );
  results.push([
    'Kotlin (kotlinc + Compose stubs)',
    r.status === 0 ? 'PASS' : `FAIL\n${r.stdout}${r.stderr}`,
  ]);
} else
  results.push(['Kotlin (kotlinc)', 'SKIPPED: Docker daemon not running (CI: Gradle + Compose)']);

for (const [name, status] of results) console.log(`${name}: ${status}`);
process.exit(results.some(([, s]) => s.startsWith('FAIL')) ? 1 : 0);
