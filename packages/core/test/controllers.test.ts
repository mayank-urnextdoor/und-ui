import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html, type TemplateResult } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { UndElement } from '../src/base/UndElement.js';
import { DismissableLayerController } from '../src/controllers/dismissable-layer.js';
import { FocusScopeController, getTabbables } from '../src/controllers/focus-scope.js';
import { createId, IdController, resetIdCounter } from '../src/controllers/id.js';
import { announce, destroyLiveRegions } from '../src/controllers/live-announcer.js';
import { LocaleDirController } from '../src/controllers/locale-dir.js';
import {
  PositionerController,
  supportsAnchorPositioning,
  toPositionArea,
} from '../src/controllers/positioner.js';
import { RovingTabindexController } from '../src/controllers/roving-tabindex.js';
import { TypeaheadController } from '../src/controllers/typeahead.js';
import { installInvokerCommands, supportsInvokerCommands } from '../src/utils/invoker-commands.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

class TestComposite extends UndElement {
  static override tagName = 'test-composite';
  readonly locale = new LocaleDirController(this);
  readonly roving = new RovingTabindexController(this, {
    getItems: () => [...this.querySelectorAll('button')],
    getDirection: () => this.locale.dir,
  });
  readonly typeahead = new TypeaheadController(this, {
    getItems: () => [...this.querySelectorAll('button')],
    getActiveIndex: () => this.roving.activeIndex,
    onMatch: (index) => this.roving.focusItem(index),
  });
  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
TestComposite.define();

class TestLayer extends UndElement {
  static override tagName = 'test-layer';
  readonly dismissed: string[] = [];
  readonly layer = new DismissableLayerController(this, {
    onDismiss: (reason) => this.dismissed.push(reason),
  });
  readonly scope = new FocusScopeController(this, { trap: true });
  readonly positioner = new PositionerController(this, {
    getAnchor: () => this.querySelector('#anchor'),
    getFloating: () => this.querySelector('#floating'),
    placement: 'bottom-start',
  });
  readonly ids = new IdController(this, 'test');
  protected override render(): TemplateResult {
    return html`<slot></slot>`;
  }
}
TestLayer.define();

const composite = (dir = 'ltr') =>
  fixture<TestComposite>(
    html`<test-composite dir=${dir}>
      <button type="button">Apple</button>
      <button type="button" disabled>Banana</button>
      <button type="button">Cherry</button>
      <button type="button">Cranberry</button>
    </test-composite>`,
  );

describe('RovingTabindexController', () => {
  it('keeps one tab stop and moves with arrows, Home and End, skipping disabled', async () => {
    const el = await composite();
    const items = [...el.querySelectorAll('button')];
    expect(items.map((item) => item.tabIndex)).toEqual([0, -1, -1, -1]);

    items[0]!.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(items[2]);
    await userEvent.keyboard('{End}');
    expect(document.activeElement).toBe(items[3]);
    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement).toBe(items[0]);
    await userEvent.keyboard('{Home}');
    expect(document.activeElement).toBe(items[0]);
    expect(items.map((item) => item.tabIndex)).toEqual([0, -1, -1, -1]);
  });

  it('mirrors horizontal arrows in RTL', async () => {
    const el = await composite('rtl');
    const items = [...el.querySelectorAll('button')];
    items[0]!.focus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(document.activeElement).toBe(items[2]);
  });
});

describe('TypeaheadController', () => {
  it('jumps to matching items and cycles on repeated characters', async () => {
    const el = await composite();
    const items = [...el.querySelectorAll('button')];
    items[0]!.focus();
    await userEvent.keyboard('c');
    expect(document.activeElement).toBe(items[2]);
    el.typeahead.reset();
    await userEvent.keyboard('c');
    expect(document.activeElement).toBe(items[3]);
    el.typeahead.reset();
    await userEvent.keyboard('cr');
    expect(document.activeElement).toBe(items[3]);
  });
});

describe('DismissableLayerController and FocusScopeController', () => {
  it('dismisses the top layer on Escape and outside pointer-down', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="outside">Outside</button>
        <test-layer><button type="button">Inside</button></test-layer>
      </div>`,
    );
    const layer = wrapper.querySelector<TestLayer>('test-layer')!;
    layer.layer.activate();
    await userEvent.click(layer.querySelector('button')!);
    expect(layer.dismissed).toEqual([]);
    await userEvent.keyboard('{Escape}');
    expect(layer.dismissed).toEqual(['escape']);
    await userEvent.click(wrapper.querySelector('#outside')!);
    expect(layer.dismissed).toEqual(['escape', 'outside-pointer']);
    layer.layer.deactivate();
  });

  it('marks the handled Escape as default-prevented', async () => {
    const layer = await fixture<TestLayer>(
      html`<test-layer><button type="button">Inside</button></test-layer>`,
    );
    let prevented: boolean | undefined;
    const button = layer.querySelector('button')!;
    button.addEventListener('keydown', (event) => (prevented = event.defaultPrevented));
    layer.layer.activate();
    button.focus();
    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    button.dispatchEvent(event);
    layer.layer.deactivate();
    expect(event.defaultPrevented).toBe(true);
    // The layer handles Escape in the capture phase and stops it there.
    expect(prevented).toBeUndefined();
  });

  it('traps Tab inside and restores focus on deactivate', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="opener">Open</button>
        <test-layer>
          <button type="button" id="first">First</button>
          <button type="button" id="last">Last</button>
        </test-layer>
      </div>`,
    );
    const opener = wrapper.querySelector<HTMLButtonElement>('#opener')!;
    const layer = wrapper.querySelector<TestLayer>('test-layer')!;
    expect(getTabbables(layer.shadowRoot!).map((el) => el.id)).toEqual(['first', 'last']);
    opener.focus();
    layer.scope.activate();
    expect(document.activeElement?.id).toBe('first');
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('last');
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('first');
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    expect(document.activeElement?.id).toBe('last');
    layer.scope.deactivate();
    expect(document.activeElement).toBe(opener);
  });
});

describe('PositionerController', () => {
  it('maps placements to position-area values', () => {
    expect(toPositionArea('bottom')).toBe('bottom');
    expect(toPositionArea('bottom-start')).toBe('bottom span-right');
    expect(toPositionArea('left-end')).toBe('left span-top');
  });

  it('does not start the lazy fallback after stop()', async () => {
    const layer = await fixture<TestLayer>(
      html`<test-layer>
        <button type="button" id="anchor">Anchor</button>
        <div id="floating">Floating</div>
      </test-layer>`,
    );
    const floating = layer.querySelector<HTMLElement>('#floating')!;
    const positioner = new PositionerController(layer, {
      getAnchor: () => layer.querySelector('#anchor'),
      getFloating: () => floating,
      strategy: 'js',
    });
    const started = positioner.start();
    positioner.stop();
    await started;
    expect(positioner.mode).toBeUndefined();
    expect(floating.style.position).toBe('');
  });

  it('uses Floating UI for right-to-left contexts in auto mode', async () => {
    const layer = await fixture<TestLayer>(
      html`<test-layer dir="rtl">
        <button type="button" id="anchor" style="margin:40px">Anchor</button>
        <div id="floating" style="width:80px;height:20px">Floating</div>
      </test-layer>`,
    );
    const positioner = new PositionerController(layer, {
      getAnchor: () => layer.querySelector('#anchor'),
      getFloating: () => layer.querySelector('#floating'),
      placement: 'bottom-start',
      getDirection: () => 'rtl',
    });
    await positioner.start();
    expect(positioner.mode).toBe('js');
    const anchor = layer.querySelector('#anchor')!.getBoundingClientRect();
    await vi.waitFor(() => {
      const floating = layer.querySelector('#floating')!.getBoundingClientRect();
      // -start aligns with the inline start, which is the right edge in RTL.
      expect(Math.abs(floating.right - anchor.right)).toBeLessThan(2);
    });
    positioner.stop();
  });

  it.each(['css', 'js'] as const)(
    'places the floating element below the anchor (%s)',
    async (strategy) => {
      if (strategy === 'css' && !supportsAnchorPositioning()) return;
      const layer = await fixture<TestLayer>(
        html`<test-layer>
          <button type="button" id="anchor" style="margin:40px">Anchor</button>
          <div id="floating" style="width:80px;height:20px">Floating</div>
        </test-layer>`,
      );
      const positioner = new PositionerController(layer, {
        getAnchor: () => layer.querySelector('#anchor'),
        getFloating: () => layer.querySelector('#floating'),
        placement: 'bottom-start',
        strategy,
      });
      await positioner.start();
      expect(positioner.mode).toBe(strategy);
      const anchor = layer.querySelector('#anchor')!.getBoundingClientRect();
      await vi.waitFor(() => {
        const floating = layer.querySelector('#floating')!.getBoundingClientRect();
        expect(Math.round(floating.top)).toBeGreaterThanOrEqual(Math.round(anchor.bottom));
        expect(Math.abs(floating.left - anchor.left)).toBeLessThan(2);
      });
      positioner.stop();
      expect(positioner.mode).toBeUndefined();
    },
  );
});

describe('ids, live announcer, locale, invokers', () => {
  it('creates unique, resettable ids', () => {
    resetIdCounter();
    expect(createId('und-field')).toBe('und-field-1');
    expect(createId()).toBe('und-2');
    resetIdCounter(10);
    expect(createId()).toBe('und-11');
  });

  it('announces through a shared light-DOM live region', async () => {
    await announce('3 results available');
    await announce('Saved', { politeness: 'assertive' });
    const polite = document.querySelector('[data-und-live-region="polite"]')!;
    const assertive = document.querySelector('[data-und-live-region="assertive"]')!;
    expect(polite.getAttribute('aria-live')).toBe('polite');
    expect(polite.textContent).toBe('3 results available');
    expect(assertive.textContent).toBe('Saved');
    expect(document.querySelectorAll('[data-und-live-region]')).toHaveLength(2);
  });

  it('follows dir and lang changes through ancestors', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div lang="hi-IN">
        <test-composite><button type="button">A</button></test-composite>
      </div>`,
    );
    const el = wrapper.querySelector<TestComposite>('test-composite')!;
    expect(el.locale.lang).toBe('hi-IN');
    expect(el.locale.dir).toBe('ltr');
    wrapper.setAttribute('dir', 'rtl');
    await vi.waitFor(() => expect(el.locale.isRtl).toBe(true));
  });

  it('installs the invoker fallback without patching built-ins', async () => {
    const before = Object.getOwnPropertyNames(HTMLButtonElement.prototype).sort();
    const commandEvent = (globalThis as { CommandEvent?: unknown }).CommandEvent;
    await installInvokerCommands();
    expect(typeof supportsInvokerCommands()).toBe('boolean');
    expect(Object.getOwnPropertyNames(HTMLButtonElement.prototype).sort()).toEqual(before);
    expect((globalThis as { CommandEvent?: unknown }).CommandEvent).toBe(commandEvent);
  });
});
