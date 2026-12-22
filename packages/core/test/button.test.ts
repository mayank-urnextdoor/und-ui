import {
  ariaSnapshot,
  cleanupFixtures,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  expectRoleAndName,
  fixture,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/button.js';
import type { ButtonTone, ButtonVariant, UndButton } from '../src/button.js';
import { destroyLiveRegions } from '../src/controllers/live-announcer.js';

afterEach(() => {
  cleanupFixtures();
  destroyLiveRegions();
});

const inner = (el: UndButton): HTMLButtonElement => el.shadowRoot!.querySelector('button')!;

describe('und-button', () => {
  it('renders a native button named by its slotted label', async () => {
    const el = await fixture<UndButton>(html`<und-button>Save changes</und-button>`);
    expect(inner(el).localName).toBe('button');
    expect(el.getAttribute('variant')).toBe('secondary');
    expect(el.getAttribute('tone')).toBe('primary');
    expect(el.getAttribute('size')).toBe('md');
    await expectRoleAndName(el, 'button', 'Save changes');
    expect(await ariaSnapshot(el)).toContain('button "Save changes"');
  });

  it('has no axe violations in any variant and tone', async () => {
    const variants: ButtonVariant[] = ['secondary', 'solid', 'soft', 'outline', 'ghost', 'link'];
    const tones: ButtonTone[] = ['neutral', 'primary', 'danger', 'success', 'warning'];
    const wrapper = await fixture<HTMLDivElement>(
      html`<div style="background:#fff;color:#111">
        ${variants.flatMap((variant) =>
          tones.map(
            (tone) =>
              html`<und-button variant=${variant} tone=${tone}>${variant} ${tone}</und-button>`,
          ),
        )}
        <und-button disabled>Disabled</und-button>
        <und-button loading>Loading</und-button>
      </div>`,
    );
    await expectNoAxeViolations(wrapper);
  });

  it('activates with Enter and Space (real key events)', async () => {
    const onClick = vi.fn();
    const el = await fixture<UndButton>(html`<und-button @click=${onClick}>Go</und-button>`);
    el.focus();
    expect(el.shadowRoot!.activeElement).toBe(inner(el));

    await userEvent.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{ }');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('shows a 2px focus-visible ring after keyboard focus', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-button>Focus me</und-button>
      </div>`,
    );
    const el = wrapper.querySelector<UndButton>('und-button')!;
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).toBe(el);
    const style = getComputedStyle(inner(el));
    expect(inner(el).matches(':focus-visible')).toBe(true);
    expect(style.outlineStyle).toBe('solid');
    expect(style.outlineWidth).toBe('2px');
  });

  it('is skipped by Tab and ignores clicks when disabled', async () => {
    const onClick = vi.fn();
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <button type="button" id="before">Before</button>
        <und-button disabled @click=${onClick}>Disabled</und-button>
        <button type="button" id="after">After</button>
      </div>`,
    );
    const el = wrapper.querySelector<UndButton>('und-button')!;
    expect(inner(el).disabled).toBe(true);
    wrapper.querySelector<HTMLButtonElement>('#before')!.focus();
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement?.id).toBe('after');
    el.click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('keeps focus, sets aria-busy and announces while loading', async () => {
    const onClick = vi.fn();
    const el = await fixture<UndButton>(
      html`<und-button loading-label="Saving" @click=${onClick}>Save</und-button>`,
    );
    el.focus();
    el.loading = true;
    await el.updateComplete;

    const button = inner(el);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(el.shadowRoot!.activeElement).toBe(button);
    expect(el.shadowRoot!.querySelector('[part="spinner"]')).not.toBeNull();

    await userEvent.keyboard('{Enter}');
    expect(onClick).not.toHaveBeenCalled();

    await vi.waitFor(() => {
      const region = document.querySelector('[data-und-live-region="polite"]');
      expect(region?.textContent).toBe('Saving');
    });
  });

  it('uses the label attribute as the accessible name for icon-only buttons', async () => {
    const el = await fixture<UndButton>(
      html`<und-button label="Close"><span aria-hidden="true">×</span></und-button>`,
    );
    await expectRoleAndName(el, 'button', 'Close');
  });

  it('submits its form with name/value through ElementInternals', async () => {
    let submitted: FormData | undefined;
    const form = await fixture<HTMLFormElement>(
      html`<form
        @submit=${(event: SubmitEvent) => {
          event.preventDefault();
          submitted = new FormData(event.target as HTMLFormElement, event.submitter);
        }}
      >
        <input name="q" value="lit" aria-label="Query" />
        <und-button type="submit" name="intent" value="save">Save</und-button>
      </form>`,
    );
    const el = form.querySelector<UndButton>('und-button')!;
    expect(el.form).toBe(form);
    el.focus();
    await userEvent.keyboard('{Enter}');
    expect(submitted?.get('q')).toBe('lit');
    expect(submitted?.get('intent')).toBe('save');
    expect(form.querySelectorAll('button')).toHaveLength(0);
  });

  it('resets its form', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <input name="q" value="initial" aria-label="Query" />
        <und-button type="reset">Reset</und-button>
      </form>`,
    );
    const input = form.querySelector('input')!;
    await userEvent.fill(input, 'changed');
    expect(input.value).toBe('changed');
    await userEvent.click(form.querySelector('und-button')!);
    expect(input.value).toBe('initial');
  });

  it('is disabled by a disabled fieldset', async () => {
    const onSubmit = vi.fn((event: Event) => event.preventDefault());
    const form = await fixture<HTMLFormElement>(
      html`<form @submit=${onSubmit}>
        <fieldset disabled>
          <legend>Group</legend>
          <und-button type="submit">Send</und-button>
        </fieldset>
      </form>`,
    );
    const el = form.querySelector<UndButton>('und-button')!;
    await el.updateComplete;
    expect(el.matches(':disabled')).toBe(true);
    expect(inner(el).disabled).toBe(true);
    el.click();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('keeps every ID reference inside its own tree', async () => {
    const el = await fixture<UndButton>(html`<und-button loading>Save</und-button>`);
    expectNoBrokenIdRefs(el);
  });

  it('raises a floating button with elevation and draws icon-only buttons square', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div>
        <und-button elevation="med">Add</und-button>
        <und-button icon-only label="Add">+</und-button>
      </div>`,
    );
    const [raised, square] = wrapper.querySelectorAll<UndButton>('und-button');
    await raised!.updateComplete;
    expect(getComputedStyle(inner(raised!)).boxShadow).not.toBe('none');
    const box = inner(square!).getBoundingClientRect();
    expect(Math.round(box.width)).toBe(Math.round(box.height));
    await expectRoleAndName(square!, 'button', 'Add');
  });

  it('keeps the label as the name while loading and shows a centred spinner', async () => {
    const el = await fixture<UndButton>(html`<und-button loading>Save</und-button>`);
    await expectRoleAndName(el, 'button', 'Save');
    const spinner = el.shadowRoot!.querySelector<HTMLElement>('.spinner')!;
    expect(getComputedStyle(spinner).position).toBe('absolute');
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
  });

  it('dims a disabled button to half opacity', async () => {
    const el = await fixture<UndButton>(
      html`<und-button disabled variant="primary">Save</und-button>`,
    );
    expect(getComputedStyle(inner(el)).opacity).toBe('0.5');
  });
});
