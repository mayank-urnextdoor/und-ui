/**
 * Pages without JavaScript: the CSS is loaded, no component is defined.
 * Light-DOM controls must stay visible, focusable and named, and text that
 * lives in attributes must be readable (docs/no-js.md).
 *
 * The no-JS tests run first. The last test registers the components to check
 * that the same markup still upgrades cleanly.
 */
import { axeViolations } from '@und-ui/test-utils';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import undefinedCss from '../src/undefined.css?raw';
import fieldCss from '../src/components/form-field.css?raw';
import textFieldCss from '../src/components/text-field.css?raw';
import textareaCss from '../src/components/textarea.css?raw';
import checkboxCss from '../src/components/checkbox.css?raw';
import switchCss from '../src/components/switch.css?raw';
import radioCss from '../src/components/radio.css?raw';
import sliderCss from '../src/components/slider.css?raw';
import selectCss from '../src/components/select.css?raw';

const sheet = new CSSStyleSheet();

beforeAll(() => {
  sheet.replaceSync(
    `@layer und.tokens, und.base, und.components, und.utilities;\n${[
      undefinedCss,
      fieldCss,
      textFieldCss,
      textareaCss,
      checkboxCss,
      switchCss,
      radioCss,
      sliderCss,
      selectCss,
    ].join('\n')}`,
  );
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
});

afterAll(() => {
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => s !== sheet);
});

const containers: HTMLElement[] = [];

afterEach(() => {
  for (const container of containers.splice(0)) container.remove();
});

/** Mounts markup without waiting for custom elements (they never upgrade). */
function mount(markup: string): HTMLElement {
  const container = document.createElement('div');
  container.setAttribute('data-und-fixture', '');
  container.style.cssText = 'font: 16px/1.5 system-ui, sans-serif; background: #fff';
  const parsed = new DOMParser().parseFromString(markup, 'text/html');
  container.append(...document.adoptNode(parsed.body).childNodes);
  document.body.append(container);
  containers.push(container);
  return container;
}

function expectUsable(control: HTMLElement): void {
  expect(control.checkVisibility(), `${control.localName} is rendered`).toBe(true);
  const box = control.getBoundingClientRect();
  expect(box.width).toBeGreaterThan(8);
  expect(box.height).toBeGreaterThan(8);
  control.focus();
  expect(document.activeElement, `${control.localName} takes focus`).toBe(control);
}

function pseudoText(element: Element, pseudo: '::before' | '::after'): string {
  // Engines serialise joined content differently, e.g. `"a" "b"`.
  return getComputedStyle(element, pseudo).content.replace(/"/g, '').replace(/\s+/g, ' ').trim();
}

describe('no JavaScript: pre-upgrade rendering', () => {
  it('leaves the elements undefined', () => {
    const el = mount('<und-text-field label="x"></und-text-field>').firstElementChild!;
    expect(customElements.get('und-text-field')).toBeUndefined();
    expect(el.matches(':not(:defined)')).toBe(true);
  });

  it('keeps nested native inputs visible, focusable and named', async () => {
    const root = mount(`
      <und-text-field label="Email" description="Used for receipts.">
        <input id="email" name="email" type="email" aria-label="Email" />
      </und-text-field>
      <und-textarea label="About you">
        <textarea id="about" name="about" aria-label="About you"></textarea>
      </und-textarea>
      <und-checkbox label="Subscribe">
        <input id="sub" type="checkbox" name="sub" aria-label="Subscribe" />
      </und-checkbox>
      <und-switch label="Wi-Fi">
        <input id="wifi" type="checkbox" role="switch" name="wifi" aria-label="Wi-Fi" />
      </und-switch>
      <und-form-field required>
        <label slot="label" for="state">State</label>
        <select id="state" name="state"><option value="">Choose</option><option>Kerala</option></select>
      </und-form-field>`);
    for (const id of ['email', 'about', 'sub', 'wifi', 'state']) {
      const control = root.querySelector<HTMLElement>(`#${id}`)!;
      expectUsable(control);
      const name =
        control.getAttribute('aria-label') ??
        (control as HTMLInputElement).labels?.[0]?.textContent?.trim();
      expect(name, `${id} has a name`).toBeTruthy();
    }
    const violations = await axeViolations(root);
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    // axe is slow in WebKit on a busy machine.
  }, 90_000);

  it('shows label, description and error text from attributes', () => {
    const root = mount(`
      <und-text-field id="a" label="Phone" description="Ten digits."></und-text-field>
      <und-text-field id="b" label="Phone" description="Ten digits." error="Enter 10 digits"></und-text-field>
      <und-radio-group id="c" label="Delivery"><und-radio value="s">Standard</und-radio></und-radio-group>
      <und-progress id="d" label="Uploading" value="40"></und-progress>`);
    const get = (id: string) => root.querySelector(`#${id}`)!;
    expect(pseudoText(get('a'), '::before')).toBe('Phone');
    expect(pseudoText(get('a'), '::after')).toBe('Ten digits.');
    expect(pseudoText(get('b'), '::after')).toMatch(/^Error:\s*Enter 10 digits$/);
    expect(pseudoText(get('c'), '::before')).toBe('Delivery');
    expect(get('c').textContent).toContain('Standard');
    expect(pseudoText(get('d'), '::before')).toMatch(/^Uploading\s*:\s*40\s*%$/);
  });

  it('does not repeat a label the author wrote as a <label>', () => {
    const root = mount(
      '<und-text-field label="Email"><label for="e2">Email</label><input id="e2" /></und-text-field>',
    );
    expect(pseudoText(root.firstElementChild!, '::before')).not.toBe('Email');
  });

  it('keeps the light-DOM text of buttons, links and tabs readable', () => {
    const root = mount(`
      <und-button>Save</und-button>
      <und-link href="#docs">Read the docs</und-link>
      <und-tabs><und-tab>One</und-tab><und-tab-panel>Panel one</und-tab-panel></und-tabs>`);
    for (const el of root.children) {
      expect(el.checkVisibility()).toBe(true);
      expect(el.textContent?.trim().length).toBeGreaterThan(0);
    }
    expect(getComputedStyle(root.querySelector('und-link')!).textDecorationLine).toBe('underline');
  });
});

describe('no JavaScript: upgrade of the same markup', () => {
  it('adopts the nested input once the components load', async () => {
    const root = mount(
      '<und-text-field label="Email"><input id="up" name="email" aria-label="Email" /></und-text-field>',
    );
    const input = root.querySelector<HTMLInputElement>('#up')!;
    await import('@und-ui/core/text-field.js');
    await customElements.whenDefined('und-text-field');
    await (root.firstElementChild as unknown as { updateComplete: Promise<unknown> })
      .updateComplete;
    expect(root.querySelectorAll('input')).toHaveLength(1);
    expect(root.querySelector('#up')).toBe(input);
    expect(input.labels?.length).toBeGreaterThan(0);
    expect(input.labels?.[0]?.textContent).toContain('Email');
    expectUsable(input);
  });
});
