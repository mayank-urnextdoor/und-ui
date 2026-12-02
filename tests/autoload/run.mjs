/**
 * Autoloader browser suite (Chromium, Firefox, WebKit).
 *
 * Serves packages/core/dist/cdn (the CDN build) and tests/autoload/page under
 * the same strict CSP + Trusted Types policy as tests/csp, then checks that:
 *
 * - a page with only <und-button> loads only the button module (no other
 *   element entry is requested, no other element is defined);
 * - an element added later (<und-dialog>) is loaded by the MutationObserver;
 * - discover(shadowRoot) loads elements inside a shadow root and watches it;
 * - nothing violates the CSP and nothing is logged.
 *
 * Needs `pnpm --filter @und-ui/core build` first (turbo does it for `pnpm test`).
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { startStaticServer } from '../dist/static-server.js';

const here = dirname(fileURLToPath(import.meta.url));
const cdn = join(here, '../../packages/core/dist/cdn');
const TIMEOUT = 10_000;

/** The policy of tests/csp/run.mjs: no inline script, no eval, Trusted Types. */
const STRICT_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "require-trusted-types-for 'script'",
  'trusted-types lit-html',
].join('; ');

/** Element entry modules requested from /cdn/ (chunks and the autoloader excluded). */
const elementRequests = (urls) =>
  urls
    .map((url) => new URL(url).pathname)
    .filter((path) => path.startsWith('/cdn/') && !path.startsWith('/cdn/chunks/'))
    .map((path) => path.slice('/cdn/'.length))
    .filter((file) => file !== 'autoloader.js')
    .sort();

const definedTags = () =>
  [
    'und-button',
    'und-dialog',
    'und-badge',
    'und-select',
    'und-tabs',
    'und-tooltip',
    'und-text-field',
    'und-menu',
  ].filter((tag) => customElements.get(tag) !== undefined);

async function runPass(server, name, browserType) {
  const browser = await browserType.launch();
  const problems = [];
  const expect = (label, actual, expected) => {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      problems.push(
        `${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
      );
    }
  };
  try {
    const page = await browser.newPage({ baseURL: server.origin });
    const urls = [];
    page.on('request', (request) => urls.push(request.url()));
    page.on('console', (message) => problems.push(`console ${message.type()}: ${message.text()}`));
    page.on('pageerror', (error) => problems.push(`page error: ${error.message}`));
    try {
      await page.goto('/');
      await page.waitForFunction(() => customElements.get('und-button') !== undefined, null, {
        timeout: TIMEOUT,
      });
      await page.evaluate(() => window.undShadowReady);
      // Let any stray request start before counting.
      await page.waitForTimeout(300);
      expect('element modules after load', elementRequests(urls), ['button.js']);
      expect('defined after load', await page.evaluate(definedTags), ['und-button']);
      expect(
        'und-button rendered',
        await page.evaluate(() => document.querySelector('#save').shadowRoot !== null),
        true,
      );

      // Added later, in the document.
      await page.evaluate(() => {
        const dialog = document.createElement('und-dialog');
        dialog.setAttribute('label', 'Later');
        document.querySelector('main').append(dialog);
      });
      await page.waitForFunction(() => customElements.get('und-dialog') !== undefined, null, {
        timeout: TIMEOUT,
      });
      // Added later, inside a shadow root handed to discover().
      await page.evaluate(() => window.undAddToShadow());
      await page.waitForFunction(() => customElements.get('und-badge') !== undefined, null, {
        timeout: TIMEOUT,
      });
      await page.waitForTimeout(300);
      expect('element modules at the end', elementRequests(urls), [
        'badge.js',
        'button.js',
        'dialog.js',
      ]);
      expect('defined at the end', await page.evaluate(definedTags), [
        'und-button',
        'und-dialog',
        'und-badge',
      ]);
    } catch (error) {
      problems.push(`scenario failed: ${error.message}`);
    }
    const violations = await page.evaluate(() => window.undCspViolations ?? []).catch(() => []);
    for (const v of violations) problems.push(`CSP violation: ${v.directive} blocked ${v.blocked}`);
  } finally {
    await browser.close();
  }
  console.log(`[autoload] ${name} (${browser.version()}): ${problems.length ? 'FAILED' : 'ok'}`);
  for (const problem of problems) console.log(`  - ${problem}`);
  return problems.length === 0;
}

async function main() {
  if (!existsSync(join(cdn, 'autoloader.js'))) {
    throw new Error('packages/core/dist/cdn is missing; build @und-ui/core first.');
  }
  const server = await startStaticServer({
    mounts: { '/cdn/': cdn, '/': join(here, 'page') },
    headers: { 'Content-Security-Policy': STRICT_CSP },
  });
  try {
    let ok = true;
    for (const [name, type] of [
      ['chromium', chromium],
      ['firefox', firefox],
      ['webkit', webkit],
    ]) {
      ok = (await runPass(server, name, type)) && ok;
    }
    if (!ok) process.exitCode = 1;
  } finally {
    await server.close();
  }
}

await main();
