/**
 * The invoker commands fallback (utils/invoker-commands-fallback.ts, loaded
 * lazily by utils/invoker-commands.ts). The test engines
 * support invoker commands natively, so these tests drive the fallback
 * directly (`invoke()`, `handleInvokerClick()`) without a real click, which
 * would also trigger the native behaviour. The strict-CSP browser suite in
 * tests/ runs it end to end in Firefox with native support turned off.
 */
import { cleanupFixtures, fixture } from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import loaderSource from '../src/utils/invoker-commands.ts?raw';
import fallbackSource from '../src/utils/invoker-commands-fallback.ts?raw';
import '../src/button.js';
import type { UndButton } from '../src/components/button/button.js';
import {
  commandTargetOf,
  setCommandForElement,
  type InvokerCommandEvent,
} from '../src/utils/invoker-commands.js';
import {
  handleInvokerClick,
  invoke,
  normalizeCommand,
} from '../src/utils/invoker-commands-fallback.js';

afterEach(() => {
  cleanupFixtures();
  delete (globalThis as { undPwned?: boolean }).undPwned;
});

/** Records `command` events fired at `target`. */
function recordCommands(target: Element, cancel = false): InvokerCommandEvent[] {
  const events: InvokerCommandEvent[] = [];
  target.addEventListener('command', (event) => {
    events.push(event as InvokerCommandEvent);
    if (cancel) event.preventDefault();
  });
  return events;
}

type FakeClick = Event & { preventDefault: ReturnType<typeof vi.fn> };

/** A click-like event whose composed path starts at `path[0]`. */
function fakeClick(path: EventTarget[], defaultPrevented = false): FakeClick {
  return {
    defaultPrevented,
    composedPath: () => path,
    preventDefault: vi.fn(),
  } as unknown as FakeClick;
}

describe('invoker commands fallback', () => {
  it('normalizes commands: built-ins case-insensitively, custom commands as written', () => {
    expect(normalizeCommand('Show-Modal')).toBe('show-modal');
    expect(normalizeCommand('TOGGLE-POPOVER')).toBe('toggle-popover');
    expect(normalizeCommand('--Und-Open')).toBe('--Und-Open');
    expect(normalizeCommand('open')).toBeUndefined();
    expect(normalizeCommand('')).toBeUndefined();
    expect(normalizeCommand(null)).toBeUndefined();
  });

  it('dispatches a cancelable, non-bubbling custom command with command and source', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" command="--go" commandfor="t1">Go</button>
        <div id="t1"></div>
      </div>`,
    );
    const button = wrapper.querySelector('button')!;
    const target = wrapper.querySelector('#t1')!;
    const events = recordCommands(target);
    const bubbled = vi.fn();
    wrapper.addEventListener('command', bubbled);
    expect(invoke(button)).toBe(true);
    expect(events).toHaveLength(1);
    expect(events[0]!.command).toBe('--go');
    expect(events[0]!.source).toBe(button);
    expect(events[0]!.cancelable).toBe(true);
    expect(events[0]!.bubbles).toBe(false);
    expect(bubbled).not.toHaveBeenCalled();
  });

  it('runs show-modal, close (with the button value) and request-close on a dialog', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="open" command="show-modal" commandfor="d1">Open</button>
        <dialog id="d1" aria-label="Test">
          <button type="button" id="close" command="close" commandfor="d1" value="ok">Close</button>
          <button type="button" id="request" command="request-close" commandfor="d1">
            Request close
          </button>
        </dialog>
      </div>`,
    );
    const dialog = wrapper.querySelector('dialog')!;
    invoke(wrapper.querySelector<HTMLButtonElement>('#open')!);
    expect(dialog.open).toBe(true);
    invoke(wrapper.querySelector<HTMLButtonElement>('#close')!);
    expect(dialog.open).toBe(false);
    expect(dialog.returnValue).toBe('ok');
    dialog.showModal();
    invoke(wrapper.querySelector<HTMLButtonElement>('#request')!);
    await vi.waitFor(() => expect(dialog.open).toBe(false));
  });

  it('does not run the built-in command when the event is cancelled', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" command="show-modal" commandfor="d2">Open</button>
        <dialog id="d2" aria-label="Test"></dialog>
      </div>`,
    );
    const dialog = wrapper.querySelector('dialog')!;
    const events = recordCommands(dialog, true);
    invoke(wrapper.querySelector('button')!);
    expect(events).toHaveLength(1);
    expect(dialog.open).toBe(false);
  });

  it('toggles, shows and hides popovers', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="toggle" command="toggle-popover" commandfor="p1">T</button>
        <button type="button" id="show" command="show-popover" commandfor="p1">S</button>
        <button type="button" id="hide" command="hide-popover" commandfor="p1">H</button>
        <div id="p1" popover>Panel</div>
      </div>`,
    );
    const popover = wrapper.querySelector('#p1')!;
    const run = (id: string): boolean => invoke(wrapper.querySelector<HTMLButtonElement>(id)!);
    run('#toggle');
    expect(popover.matches(':popover-open')).toBe(true);
    run('#toggle');
    expect(popover.matches(':popover-open')).toBe(false);
    run('#show');
    run('#show');
    expect(popover.matches(':popover-open')).toBe(true);
    run('#hide');
    expect(popover.matches(':popover-open')).toBe(false);
  });

  it('fires nothing for unknown commands, mismatched targets or disabled buttons', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="unknown" command="open" commandfor="t2">A</button>
        <button type="button" id="mismatch" command="show-modal" commandfor="t2">B</button>
        <button type="button" id="popover" command="toggle-popover" commandfor="t2">C</button>
        <button type="button" id="missing" command="--go" commandfor="nope">D</button>
        <button type="button" id="disabled" command="--go" commandfor="t2" disabled>E</button>
        <div id="t2"></div>
      </div>`,
    );
    const events = recordCommands(wrapper.querySelector('#t2')!);
    for (const id of ['#unknown', '#mismatch', '#popover', '#missing', '#disabled']) {
      expect(invoke(wrapper.querySelector<HTMLButtonElement>(id)!)).toBe(false);
    }
    expect(events).toHaveLength(0);
  });

  it('never executes an oncommand attribute and has no code-from-string paths', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" command="--go" commandfor="t3">Go</button>
        <div id="t3" oncommand="globalThis.undPwned = true"></div>
      </div>`,
    );
    const events = recordCommands(wrapper.querySelector('#t3')!);
    invoke(wrapper.querySelector('button')!);
    expect(events).toHaveLength(1);
    // Where the engine itself implements `oncommand`, running it is the
    // browser's doing; the fallback never compiles or calls attribute text.
    if (!('oncommand' in HTMLElement.prototype)) {
      expect((globalThis as { undPwned?: boolean }).undPwned).toBeUndefined();
    }
    const code = (loaderSource + fallbackSource)
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
    expect(code).not.toMatch(/\beval\b|\bFunction\s*\(|oncommand|getAttribute\('on|innerHTML/);
    expect(code).not.toMatch(/\.prototype\s*[.[][^;]*=|defineProperty\(\s*globalThis/);
  });

  it('handles clicks: finds the button on the composed path and respects preventDefault', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" command="--go" commandfor="t4"><span>Go</span></button>
        <div id="t4"></div>
      </div>`,
    );
    const button = wrapper.querySelector('button')!;
    const span = button.querySelector('span')!;
    const events = recordCommands(wrapper.querySelector('#t4')!);
    handleInvokerClick(fakeClick([span, button, wrapper, document]));
    expect(events).toHaveLength(1);
    handleInvokerClick(fakeClick([span, button], true));
    expect(events).toHaveLength(1);
  });

  it('keeps a typeless command button in a form from submitting and skips submit buttons', async () => {
    const wrapper = await fixture<HTMLFormElement>(
      html`<form>
        <button id="typeless" command="--go" commandfor="t5">Go</button>
        <button id="submit" type="submit" command="--go" commandfor="t5">Send</button>
        <div id="t5"></div>
      </form>`,
    );
    const events = recordCommands(wrapper.querySelector('#t5')!);
    const typeless = fakeClick([wrapper.querySelector('#typeless')!]);
    handleInvokerClick(typeless);
    expect(typeless.preventDefault).toHaveBeenCalled();
    expect(events).toHaveLength(1);
    const submit = fakeClick([wrapper.querySelector('#submit')!]);
    handleInvokerClick(submit);
    expect(submit.preventDefault).not.toHaveBeenCalled();
    expect(events).toHaveLength(1);
  });

  it('retargets the source to the und-button host across the shadow boundary', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-button command="--und-open" commandfor="t6">Open</und-button>
        <div id="t6"></div>
      </div>`,
    );
    const host = wrapper.querySelector<UndButton>('und-button')!;
    const target = wrapper.querySelector('#t6')!;
    const inner = host.shadowRoot!.querySelector('button')!;
    await vi.waitFor(() => expect(commandTargetOf(inner)).toBe(target));
    const events = recordCommands(target);
    invoke(inner);
    expect(events[0]!.source).toBe(host);
    setCommandForElement(inner, null);
    expect(commandTargetOf(inner)).toBeNull();
  });
});
