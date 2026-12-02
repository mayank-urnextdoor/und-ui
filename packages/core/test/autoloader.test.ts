/**
 * The autoloader runtime (src/internal/autoload.ts) with fake loaders. The
 * built file (dist/cdn/autoloader.js, real modules, strict CSP) is covered by
 * tests/autoload/run.mjs; the generated map by tools/test.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createAutoloader } from '../src/internal/autoload.js';

let counter = 0;
const hosts: Element[] = [];

/** Unique tag names per test: a tag can be defined only once per page. */
function tags(...names: string[]): string[] {
  counter += 1;
  return names.map((name) => `und-lean${counter}-${name}`);
}

function loaderFor(tag: string, calls: string[]): () => Promise<void> {
  return async () => {
    calls.push(tag);
    if (!customElements.get(tag)) customElements.define(tag, class extends HTMLElement {});
  };
}

function mount(markup?: (root: HTMLElement) => void): HTMLElement {
  const host = document.createElement('div');
  markup?.(host);
  document.body.append(host);
  hosts.push(host);
  return host;
}

const nextMutation = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

afterEach(() => {
  for (const host of hosts.splice(0)) host.remove();
});

describe('autoloader runtime', () => {
  it('loads only the elements present, once each', async () => {
    const [a, b] = tags('a', 'b') as [string, string];
    const calls: string[] = [];
    const host = mount((root) => {
      root.append(document.createElement(a), document.createElement(a));
    });
    const autoloader = createAutoloader({ [a]: loaderFor(a, calls), [b]: loaderFor(b, calls) });
    await autoloader.discover(host);
    expect(calls).toEqual([a]);
    expect(customElements.get(a)).toBeDefined();
    expect(customElements.get(b)).toBeUndefined();
  });

  it('loads elements added later, also deep inside added subtrees', async () => {
    const [a, b] = tags('a', 'b') as [string, string];
    const calls: string[] = [];
    const host = mount();
    const autoloader = createAutoloader({ [a]: loaderFor(a, calls), [b]: loaderFor(b, calls) });
    await autoloader.discover(host);
    expect(calls).toEqual([]);
    const wrapper = document.createElement('section');
    wrapper.append(document.createElement('p'), document.createElement(b));
    host.append(wrapper);
    await nextMutation();
    expect(calls).toEqual([b]);
    host.append(document.createElement(a));
    await nextMutation();
    expect(calls).toEqual([b, a]);
  });

  it('scans and watches a shadow root passed to discover()', async () => {
    const [a, b] = tags('a', 'b') as [string, string];
    const calls: string[] = [];
    const host = mount();
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.append(document.createElement(a));
    const autoloader = createAutoloader({ [a]: loaderFor(a, calls), [b]: loaderFor(b, calls) });
    await autoloader.discover(document);
    expect(calls).toEqual([]);
    await autoloader.discover(shadow);
    expect(calls).toEqual([a]);
    shadow.append(document.createElement(b));
    await nextMutation();
    expect(calls).toEqual([a, b]);
  });

  it('ignores elements that are already defined and tags without the und- prefix', async () => {
    const [a] = tags('a') as [string];
    customElements.define(a, class extends HTMLElement {});
    const calls: string[] = [];
    const host = mount((root) => {
      root.append(document.createElement(a), document.createElement('other-thing'));
    });
    await createAutoloader({ [a]: loaderFor(a, calls) }).discover(host);
    expect(calls).toEqual([]);
  });

  it('warns once about an unknown und- tag', async () => {
    const [known, unknown] = tags('known', 'unknown') as [string, string];
    const host = mount((root) => {
      root.append(document.createElement(unknown), document.createElement(unknown));
    });
    const autoloader = createAutoloader({ [known]: loaderFor(known, []) });
    await autoloader.discover(host);
    await autoloader.discover(host);
    const warn = vi.mocked(console.warn);
    expect(warn.mock.calls.map((args) => String(args[0]))).toEqual([
      `[und-ui] Unknown element <${unknown}>`,
    ]);
    warn.mockClear();
  });

  it('retries a module that failed to load', async () => {
    const [a] = tags('a') as [string];
    let attempts = 0;
    const host = mount((root) => root.append(document.createElement(a)));
    const autoloader = createAutoloader({
      [a]: async () => {
        attempts += 1;
        if (attempts === 1) throw new Error('offline');
        customElements.define(a, class extends HTMLElement {});
      },
    });
    await autoloader.discover(host);
    expect(customElements.get(a)).toBeUndefined();
    const error = vi.mocked(console.error);
    expect(error).toHaveBeenCalledTimes(1);
    error.mockClear();
    await autoloader.discover(host);
    expect(attempts).toBe(2);
    expect(customElements.get(a)).toBeDefined();
  });
});
