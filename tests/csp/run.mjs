/**
 * Strict CSP + Trusted Types browser suite.
 *
 * Serves tests/csp/page with
 *
 *   default-src 'self'; script-src 'self'; style-src 'self';
 *   require-trusted-types-for 'script'; trusted-types lit-html
 *
 * loads every component (@und-ui/core/all.js, bundled with Lit), opens and
 * closes the overlays and drives progress, slider, toast, select and
 * combobox in Chromium, Firefox and WebKit. Any `securitypolicyviolation`
 * event, CSP or Trusted Types console message, console error or page error
 * fails the run.
 *
 * A fourth pass runs Chromium with native invoker commands stubbed out (the
 * `command`/`commandForElement` properties removed and trusted native
 * `command` events swallowed), so the built-in fallback does the work.
 *
 * Needs `pnpm --filter @und-ui/core build` first (turbo does it for
 * `pnpm test`).
 */
import { existsSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit } from 'playwright';
import { rolldown } from 'rolldown';
import { startStaticServer } from '../dist/static-server.js';

const here = dirname(fileURLToPath(import.meta.url));
const pageDir = join(here, 'page');
const coreDist = join(here, '../../packages/core/dist/all.js');

export const STRICT_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "require-trusted-types-for 'script'",
  'trusted-types lit-html',
].join('; ');

const TIMEOUT = 10_000;

/** Removes native invoker support so the UND UI fallback handles commands. */
function stubNativeInvokers() {
  const proto = HTMLButtonElement.prototype;
  delete proto.command;
  delete proto.commandForElement;
  window.undNativeCommandsBlocked = 0;
  window.addEventListener(
    'command',
    (event) => {
      if (!event.isTrusted) return;
      window.undNativeCommandsBlocked += 1;
      event.stopImmediatePropagation();
      event.preventDefault();
    },
    true,
  );
}

/** Waits for `predicate(arg)` in the page, with a readable failure. */
async function waitFor(page, label, predicate, arg) {
  try {
    await page.waitForFunction(predicate, arg, { timeout: TIMEOUT });
  } catch {
    throw new Error(`timed out waiting for: ${label}`);
  }
}

const isOpen = (selector) => document.querySelector(selector)?.open === true;
const isClosed = (selector) => document.querySelector(selector)?.open === false;
const popoverOpen = ([selector, part]) => {
  const host = document.querySelector(selector);
  const el = part ? host?.shadowRoot?.querySelector(part) : host;
  return el?.matches(':popover-open') === true;
};
const popoverClosed = ([selector, part]) => {
  const host = document.querySelector(selector);
  const el = part ? host?.shadowRoot?.querySelector(part) : host;
  return el?.matches(':popover-open') === false;
};

// The predicates above run in the page (serialized), so each is self-contained.

/** Every scenario. Each step must leave the page in its starting state. */
async function exercise(page) {
  await page.goto('/');
  await waitFor(page, 'all.js loaded', () => window.undReady === true);
  await waitFor(page, 'elements upgraded', () =>
    [...document.querySelectorAll('*')]
      .filter((el) => el.localName.startsWith('und-'))
      .every((el) => customElements.get(el.localName) !== undefined),
  );

  // Progress: the fill width comes from the CSSOM, not a style attribute.
  await waitFor(page, 'progress fills to 50%', () => {
    const root = document.querySelector('#progress').shadowRoot;
    const fill = root.querySelector('[part="indicator"]').getBoundingClientRect().width;
    const track = root.querySelector('[role="progressbar"]').getBoundingClientRect().width;
    return track > 0 && Math.abs(fill / track - 0.5) < 0.02;
  });

  // und-dialog through a custom invoker command on und-button.
  await page.click('#open-dialog');
  await waitFor(page, 'und-dialog open', isOpen, '#dialog');
  // A toast raised under a modal waits until the modal closes.
  await page.evaluate(() => window.und.toast({ label: 'Queued', duration: 0 }));
  await waitFor(page, 'toaster hidden behind the modal', popoverClosed, ['und-toaster']);
  await page.click('#close-dialog');
  await waitFor(page, 'und-dialog closed', isClosed, '#dialog');
  await waitFor(page, 'toaster shown after the modal', popoverOpen, ['und-toaster']);
  await page.evaluate(() => {
    for (const toast of document.querySelectorAll('und-toast')) void toast.dismiss();
  });
  await waitFor(page, 'toasts removed', () => !document.querySelector('und-toast'));

  // Built-in show-modal / close on a light-DOM <dialog>.
  await page.click('#open-native');
  await waitFor(page, 'native dialog open', isOpen, '#native-dialog');
  await page.click('#close-native');
  await waitFor(page, 'native dialog closed', isClosed, '#native-dialog');

  // Drawer: --und-toggle, then Escape.
  await page.click('#open-drawer');
  await waitFor(page, 'drawer open', isOpen, '#drawer');
  await page.keyboard.press('Escape');
  await waitFor(page, 'drawer closed', isClosed, '#drawer');

  // Popover linked with `for`.
  await page.click('#popover-trigger');
  await waitFor(page, 'popover open', popoverOpen, ['#popover']);
  await page.keyboard.press('Escape');
  await waitFor(page, 'popover closed', popoverClosed, ['#popover']);

  // Menu.
  await page.click('#menu-trigger');
  await waitFor(page, 'menu open', popoverOpen, ['#menu', '[part="menu"]']);
  await page.keyboard.press('Escape');
  await waitFor(page, 'menu closed', popoverClosed, ['#menu', '[part="menu"]']);

  // Tooltip on hover.
  await page.hover('#tooltip-trigger');
  await waitFor(page, 'tooltip open', popoverOpen, ['und-tooltip']);
  await page.mouse.move(0, 0);
  await page.keyboard.press('Escape');
  await waitFor(page, 'tooltip closed', popoverClosed, ['und-tooltip']);

  // Toast from a page button.
  await page.click('#toast-trigger');
  await waitFor(page, 'toast shown', () => {
    const toaster = document.querySelector('und-toaster');
    return toaster?.matches(':popover-open') && toaster.querySelector('und-toast') !== null;
  });
  await page.evaluate(() => void document.querySelector('und-toast').dismiss());
  await waitFor(page, 'toast removed', () => !document.querySelector('und-toast'));

  // Slider: keyboard changes the value (track styles go through the CSSOM).
  await page.focus('#slider input[type="range"], #slider [role="slider"]');
  await page.keyboard.press('ArrowRight');
  await waitFor(page, 'slider value changed', () => {
    const value = Number(document.querySelector('#slider').value);
    return value > 40;
  });

  // Select (custom mode): open, pick Delhi.
  await page.click('#select [part="trigger"]');
  await waitFor(page, 'select listbox open', popoverOpen, ['#select', '[part="listbox"]']);
  await page.click('#select [role="option"]:has-text("Delhi")');
  await waitFor(page, 'select value', () => document.querySelector('#city').value === 'delhi');

  // Combobox: type, pick Delhi.
  await page.click('#combobox input');
  await page.keyboard.type('Del');
  await waitFor(page, 'combobox popup open', () =>
    [...document.querySelector('#combobox').shadowRoot.querySelectorAll('[popover]')].some((el) =>
      el.matches(':popover-open'),
    ),
  );
  await page.click('#combobox [role="option"]:has-text("Delhi")');
  await waitFor(
    page,
    'combobox value',
    () => document.querySelector('#combobox').value === 'delhi',
  );

  // Wave 2 inputs. Indicator, number and stepper state go through the CSSOM,
  // adopted style sheets and ElementInternals: no inline styles, no HTML sinks.
  await page.click('#segmented und-segmented-control-item:nth-of-type(2) input');
  await waitFor(page, 'segmented control value', () => {
    const control = document.querySelector('#segmented');
    const indicator = control.shadowRoot.querySelector('.indicator');
    return (
      control.value === 'grid' &&
      indicator.hidden === false &&
      indicator.style.getPropertyValue('--_w') !== ''
    );
  });

  await page.focus('#number input');
  await page.keyboard.press('ArrowUp');
  await waitFor(page, 'number input stepped', () => {
    const el = document.querySelector('#number');
    return el.value === 1501 && el.querySelector('input').value === '1,501';
  });
  await page.keyboard.press('Tab');

  await page.setInputFiles('#file input[type="file"]', [
    { name: 'a.pdf', mimeType: 'application/pdf', buffer: Buffer.from('x') },
  ]);
  await waitFor(
    page,
    'file listed',
    () => document.querySelectorAll('#file .und-file-input__item').length === 1,
  );
  await page.click('#file .und-file-input__remove');
  await waitFor(
    page,
    'file removed',
    () => document.querySelectorAll('#file .und-file-input__item').length === 0,
  );

  await page.click('#toggles und-button:first-of-type');
  await waitFor(page, 'toggle pressed', () => {
    const group = document.querySelector('#toggles');
    return group.value.length === 1 && group.value[0] === 'bold';
  });

  await page.evaluate(() =>
    document.querySelector('#stepper').steps[0].shadowRoot.querySelector('button').click(),
  );
  await waitFor(page, 'stepper moved', () => document.querySelector('#stepper').current === 0);

  await page.click('#checks und-checkbox:first-of-type label');
  await waitFor(
    page,
    'checkbox list value',
    () => document.querySelector('#checks').value.join() === 'mail',
  );

  await page.click('#radios und-radio:nth-of-type(2) label');
  await waitFor(page, 'radio list value', () => document.querySelector('#radios').value === 'team');

  await page.focus('#tool-1');
  await page.keyboard.press('ArrowRight');
  await waitFor(page, 'toolbar moved focus', () => document.activeElement?.id === 'tool-2');
}

async function runPass(server, name, browserType, { stubInvokers = false } = {}) {
  const browser = await browserType.launch();
  const problems = [];
  try {
    const context = await browser.newContext({ baseURL: server.origin });
    const page = await context.newPage();
    if (stubInvokers) await page.addInitScript(stubNativeInvokers);
    page.on('console', (message) => {
      const text = message.text();
      const csp = /content[- ]security[- ]policy|trusted ?type|refused to/i.test(text);
      if (message.type() === 'error' || message.type() === 'warning' || csp) {
        problems.push(`console ${message.type()}: ${text}`);
      }
    });
    page.on('pageerror', (error) => problems.push(`page error: ${error.message}`));
    try {
      await exercise(page);
    } catch (error) {
      problems.push(`scenario failed: ${error.message}`);
    }
    const violations = await page.evaluate(() => window.undCspViolations ?? []).catch(() => []);
    for (const v of violations) {
      problems.push(
        `CSP violation: ${v.directive} blocked ${v.blocked} (${v.sample}) at ${v.source}`,
      );
    }
    if (stubInvokers) {
      const state = await page.evaluate(() => ({
        native: 'command' in HTMLButtonElement.prototype,
        blocked: window.undNativeCommandsBlocked,
      }));
      if (state.native) problems.push('native invoker commands were not stubbed out');
      if (!(state.blocked > 0)) {
        problems.push('no native command event was intercepted; the stub did not take effect');
      }
    }
  } finally {
    await browser.close();
  }
  const status = problems.length === 0 ? 'ok' : 'FAILED';
  console.log(`[csp] ${name} (${browser.version()}): ${status}`);
  for (const problem of problems) console.log(`  - ${problem}`);
  return problems.length === 0;
}

async function main() {
  if (!existsSync(coreDist)) {
    throw new Error('packages/core/dist/all.js is missing; build @und-ui/core first.');
  }
  const out = await mkdtemp(join(tmpdir(), 'und-ui-csp-'));
  let server;
  try {
    const bundle = await rolldown({ input: join(pageDir, 'entry.js'), platform: 'browser' });
    await bundle.write({ dir: out, format: 'es', entryFileNames: 'entry.js' });
    await bundle.close();

    server = await startStaticServer({
      mounts: { '/bundle/': out, '/': pageDir },
      headers: { 'Content-Security-Policy': STRICT_CSP },
    });
    const passes = [
      ['chromium', chromium],
      ['firefox', firefox],
      ['webkit', webkit],
      ['chromium, invoker fallback', chromium, { stubInvokers: true }],
    ];
    let ok = true;
    for (const [name, type, options] of passes) {
      ok = (await runPass(server, name, type, options)) && ok;
    }
    if (!ok) process.exitCode = 1;
  } finally {
    await server?.close();
    await rm(out, { recursive: true, force: true });
  }
}

await main();
