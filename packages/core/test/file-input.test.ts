import {
  cleanupFixtures,
  emulateMedia,
  expectNoAxeViolations,
  expectNoBrokenIdRefs,
  fixture,
  resetMedia,
} from '@und-ui/test-utils';
import { html } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import '../src/file-input.js';
import { formatFileSize, matchesAccept, type UndFileInput } from '../src/file-input.js';
import { submitForm, systemColor } from './helpers.js';

afterEach(async () => {
  cleanupFixtures();
  await resetMedia();
});

const file = (name: string, size = 10, type = 'application/pdf'): File =>
  new File([new Uint8Array(size)], name, { type, lastModified: 1_700_000_000_000 });

/** Sets the picked files like the native dialog does, then fires `change`. */
function pick(el: UndFileInput, files: File[]): void {
  const transfer = new DataTransfer();
  for (const entry of files) transfer.items.add(entry);
  el.input!.files = transfer.files;
  el.input!.dispatchEvent(new Event('change', { bubbles: true }));
}

function drop(el: UndFileInput, files: File[]): void {
  const transfer = new DataTransfer();
  for (const entry of files) transfer.items.add(entry);
  const zone = el.querySelector('.und-file-input')!;
  zone.dispatchEvent(
    new DragEvent('dragenter', { dataTransfer: transfer, bubbles: true, cancelable: true }),
  );
  zone.dispatchEvent(
    new DragEvent('drop', { dataTransfer: transfer, bubbles: true, cancelable: true }),
  );
}

const mount = () =>
  fixture<HTMLFormElement>(
    html`<form>
      <und-file-input
        name="cv"
        label="CV"
        description="PDF, up to 1 kB."
        accept=".pdf,image/*"
        max-size="1000"
      ></und-file-input>
    </form>`,
  );

describe('file helpers', () => {
  it('matches extensions, wildcards and MIME types', () => {
    expect(matchesAccept({ name: 'a.PDF', type: '' }, '.pdf')).toBe(true);
    expect(matchesAccept({ name: 'a.png', type: 'image/png' }, 'image/*')).toBe(true);
    expect(matchesAccept({ name: 'a.txt', type: 'text/plain' }, '.pdf,image/*')).toBe(false);
    expect(matchesAccept({ name: 'a.txt', type: 'text/plain' }, '')).toBe(true);
  });

  it('formats sizes with unit names', () => {
    expect(formatFileSize(0, 'en')).toMatch(/0\s?byte/);
    expect(formatFileSize(1500, 'en')).toMatch(/1\.5\s?kB/);
    expect(formatFileSize(2_000_000, 'en')).toMatch(/2\s?MB/);
  });
});

describe('und-file-input', () => {
  it('keeps a native visible file input in the light DOM with label and description', async () => {
    const form = await mount();
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    await el.updateComplete;
    const input = el.input!;
    expect(input.type).toBe('file');
    expect(input.name).toBe('cv');
    expect(input.accept).toBe('.pdf,image/*');
    expect(input.labels?.[0]?.textContent).toBe('CV');
    expect(document.getElementById(input.getAttribute('aria-describedby')!)?.textContent).toBe(
      'PDF, up to 1 kB.',
    );
    expect(input.parentElement?.classList.contains('und-file-input')).toBe(true);
    expectNoBrokenIdRefs(el);
    await expectNoAxeViolations(form);
  });

  it('lists accepted files and removes one with its button', async () => {
    const onChange = vi.fn();
    const form = await fixture<HTMLFormElement>(
      html`<form><und-file-input name="docs" label="Docs" multiple></und-file-input></form>`,
    );
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    el.addEventListener('change', onChange);
    await el.updateComplete;
    pick(el, [file('a.pdf', 1200), file('b.pdf', 30)]);
    await el.updateComplete;
    const items = [...el.querySelectorAll('.und-file-input__item')];
    expect(items.map((item) => item.querySelector('.und-file-input__name')?.textContent)).toEqual([
      'a.pdf',
      'b.pdf',
    ]);
    expect(items[0]!.querySelector('.und-file-input__size')?.textContent).toMatch(/1\.2\s?kB/);
    const remove = items[0]!.querySelector<HTMLButtonElement>('button')!;
    expect(remove.getAttribute('aria-label')).toBe('Remove a.pdf');
    await userEvent.click(remove);
    await el.updateComplete;
    expect(el.files.map((entry) => entry.name)).toEqual(['b.pdf']);
    expect(el.querySelectorAll('.und-file-input__item')).toHaveLength(1);
    expect(onChange).toHaveBeenCalled();
    expect(
      submitForm(form)
        ?.getAll('docs')
        .map((entry) => (entry as File).name),
    ).toEqual(['b.pdf']);
  });

  it('leaves out files that are too large or the wrong type and says why', async () => {
    const onReject = vi.fn();
    const form = await mount();
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    el.addEventListener('und-reject', (event) => onReject((event as CustomEvent).detail));
    await el.updateComplete;
    pick(el, [file('big.pdf', 5000)]);
    await el.updateComplete;
    expect(el.files).toHaveLength(0);
    const error = el.querySelector<HTMLElement>('.und-field__error')!;
    expect(error.hidden).toBe(false);
    expect(error.textContent).toContain('big.pdf is larger than');
    expect(el.input!.getAttribute('aria-invalid')).toBe('true');
    pick(el, [file('notes.txt', 10, 'text/plain')]);
    await el.updateComplete;
    expect(error.textContent).toContain('notes.txt is not an accepted file type.');
    expect(onReject).toHaveBeenCalledTimes(2);
    expect(onReject.mock.calls[1]![0]).toEqual({
      rejections: [{ name: 'notes.txt', reason: 'type' }],
    });
    pick(el, [file('ok.pdf', 10)]);
    await el.updateComplete;
    expect(el.files.map((entry) => entry.name)).toEqual(['ok.pdf']);
    expect(error.hidden).toBe(true);
  });

  it('enforces max-files and single mode', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form>
        <und-file-input name="a" label="A" multiple max-files="2"></und-file-input>
        <und-file-input name="b" label="B"></und-file-input>
      </form>`,
    );
    const [multi, single] = [...form.querySelectorAll<UndFileInput>('und-file-input')] as [
      UndFileInput,
      UndFileInput,
    ];
    await Promise.all([multi.updateComplete, single.updateComplete]);
    pick(multi, [file('1.pdf'), file('2.pdf'), file('3.pdf')]);
    await multi.updateComplete;
    expect(multi.files).toHaveLength(2);
    expect(multi.querySelector('.und-field__error')?.textContent).toContain(
      'Choose at most 2 files.',
    );
    drop(single, [file('x.pdf'), file('y.pdf')]);
    await single.updateComplete;
    expect(single.files.map((entry) => entry.name)).toEqual(['x.pdf']);
    expect(single.querySelector('.und-field__error')?.textContent).toContain(
      'Choose at most 1 files.',
    );
  });

  it('accepts dropped files, marks the zone while dragging and merges in multiple mode', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><und-file-input name="d" label="Drop" multiple></und-file-input></form>`,
    );
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    await el.updateComplete;
    const zone = el.querySelector('.und-file-input')!;
    const transfer = new DataTransfer();
    transfer.items.add(file('one.pdf'));
    zone.dispatchEvent(
      new DragEvent('dragenter', { dataTransfer: transfer, bubbles: true, cancelable: true }),
    );
    expect(zone.classList.contains('und-file-input--dragging')).toBe(true);
    zone.dispatchEvent(new DragEvent('dragleave', { dataTransfer: transfer, bubbles: true }));
    expect(zone.classList.contains('und-file-input--dragging')).toBe(false);
    drop(el, [file('one.pdf')]);
    drop(el, [file('two.pdf'), file('one.pdf')]);
    await el.updateComplete;
    expect(el.files.map((entry) => entry.name)).toEqual(['one.pdf', 'two.pdf']);
    expect(zone.classList.contains('und-file-input--dragging')).toBe(false);
  });

  it('validates required natively and resets', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><und-file-input name="r" label="Required" required></und-file-input></form>`,
    );
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    await el.updateComplete;
    expect(form.checkValidity()).toBe(false);
    pick(el, [file('a.pdf')]);
    await el.updateComplete;
    expect(form.checkValidity()).toBe(true);
    form.reset();
    await el.updateComplete;
    expect(el.files).toHaveLength(0);
    expect(el.querySelectorAll('.und-file-input__item')).toHaveLength(0);
  });

  it('disables the picker, the drop and the remove buttons together', async () => {
    const form = await fixture<HTMLFormElement>(
      html`<form><und-file-input name="x" label="Off" multiple></und-file-input></form>`,
    );
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    await el.updateComplete;
    pick(el, [file('a.pdf')]);
    el.disabled = true;
    await el.updateComplete;
    expect(el.input!.disabled).toBe(true);
    expect(el.querySelector<HTMLButtonElement>('.und-file-input__remove')!.disabled).toBe(true);
    drop(el, [file('b.pdf')]);
    expect(el.files.map((entry) => entry.name)).toEqual(['a.pdf']);
  });

  it('works in RTL with Hindi names, reduced motion, forced colors and 320 px', async () => {
    const wrapper = await fixture<HTMLDivElement>(
      html`<div dir="rtl" style="inline-size: 320px; background:#fff; color:#111">
        <und-file-input label="दस्तावेज़" multiple></und-file-input>
      </div>`,
    );
    const el = wrapper.querySelector<UndFileInput>('und-file-input')!;
    await el.updateComplete;
    pick(el, [file('रिपोर्ट-बहुत-लंबा-नाम-वाली-फ़ाइल.pdf', 2000)]);
    await el.updateComplete;
    const item = el.querySelector<HTMLElement>('.und-file-input__item')!;
    expect(item.getBoundingClientRect().right).toBeLessThanOrEqual(
      wrapper.getBoundingClientRect().right + 1,
    );
    const zone = el.querySelector<HTMLElement>('.und-file-input')!;
    await emulateMedia({ reducedMotion: 'reduce' });
    await vi.waitFor(() => expect(getComputedStyle(zone).transitionDuration).toBe('0s'));
    await emulateMedia({ forcedColors: 'active' });
    if (matchMedia('(forced-colors: active)').matches) {
      expect(getComputedStyle(zone).borderTopColor).toBe(systemColor('CanvasText'));
    }
    await expectNoAxeViolations(wrapper);
  });

  it('uses placeholder as the drop zone prompt', async () => {
    const form = await mount();
    const el = form.querySelector<UndFileInput>('und-file-input')!;
    el.placeholder = 'Click to browse';
    await el.updateComplete;
    expect(el.querySelector('.und-file-input__prompt')!.textContent).toBe('Click to browse');
  });
});
