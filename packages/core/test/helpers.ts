/** Helpers shared by the form-control tests. */

/** Resolves a CSS system color (`CanvasText`, `Highlight`) in the current media. */
export function systemColor(name: string): string {
  const probe = document.createElement('span');
  probe.style.color = name;
  document.body.append(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}

/** Submits `form` with `requestSubmit()` and returns its FormData (submission is cancelled). */
export function submitForm(form: HTMLFormElement): FormData | undefined {
  let data: FormData | undefined;
  const onSubmit = (event: SubmitEvent): void => {
    event.preventDefault();
    data = new FormData(form, event.submitter);
  };
  form.addEventListener('submit', onSubmit, { once: true });
  form.requestSubmit();
  form.removeEventListener('submit', onSubmit);
  return data;
}
