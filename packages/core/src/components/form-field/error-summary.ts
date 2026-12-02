/**
 * Error summary (GOV.UK pattern): after a failed submit, list every problem
 * at the top of the form as links to the fields, and move focus to the list
 * so screen-reader users hear how many problems there are.
 *
 *   <form novalidate>
 *     <div id="summary" hidden></div>
 *     <und-text-field label="Email" name="email" type="email" required></und-text-field>
 *     <und-button type="submit">Continue</und-button>
 *   </form>
 *
 *   form.addEventListener('submit', (event) => {
 *     if (!validateForm(form, summary)) event.preventDefault();
 *   });
 *
 * Inline messages come from each field: `validateForm()` runs native
 * validation, which fires `invalid` on every invalid control, and UND UI
 * fields show the message next to the control.
 */
import { adoptLightStyles } from '../shared/light-styles.js';
import { errorSummaryStyles } from './error-summary.styles.js';

/** One problem found in a form. */
export interface FormError {
  /** The invalid native control. */
  control: HTMLElement;
  /** Id of the control (generated when missing), the link target. */
  id: string;
  /** Message for the control (custom error or native validation message). */
  message: string;
}

export interface ErrorSummaryOptions {
  /** Heading of the summary (default "There is a problem"). */
  title?: string;
  /** Move focus to the summary when it shows errors (default `true`). */
  focus?: boolean;
}

type Validatable = HTMLElement & {
  validity: ValidityState;
  validationMessage: string;
  willValidate: boolean;
  type?: string;
  name?: string;
};

let summaryCount = 0;

/** Every invalid control in `form`, in DOM order (one entry per radio group). */
export function collectFormErrors(form: HTMLFormElement): FormError[] {
  const errors: FormError[] = [];
  const seenRadioNames = new Set<string>();
  for (const element of Array.from(form.elements) as Validatable[]) {
    if (!element.willValidate || element.validity?.valid !== false) continue;
    if (element.type === 'radio' && element.name) {
      if (seenRadioNames.has(element.name)) continue;
      seenRadioNames.add(element.name);
    }
    summaryCount += 1;
    element.id ||= `und-invalid-${summaryCount}`;
    errors.push({ control: element, id: element.id, message: element.validationMessage });
  }
  return errors;
}

/**
 * Renders `errors` into `summary` (a container you place at the top of the
 * form) and focuses it. Hides the summary when there are no errors.
 */
export function showErrorSummary(
  summary: HTMLElement,
  errors: readonly FormError[],
  options: ErrorSummaryOptions = {},
): void {
  // The fields adopt these styles too; this covers a form with only und-select
  // or und-combobox, which adopt the field parts only.
  adoptLightStyles(summary, errorSummaryStyles);
  summary.classList.add('und-error-summary');
  summary.replaceChildren();
  summary.hidden = errors.length === 0;
  if (errors.length === 0) return;
  summaryCount += 1;
  const title = document.createElement('h2');
  title.className = 'und-error-summary__title';
  title.id = summary.id ? `${summary.id}-title` : `und-error-summary-${summaryCount}-title`;
  title.textContent = options.title ?? 'There is a problem';
  const list = document.createElement('ul');
  list.className = 'und-error-summary__list';
  for (const error of errors) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${error.id}`;
    link.textContent = error.message;
    link.addEventListener('click', (event) => {
      event.preventDefault();
      // Show the label too, then focus the control (GOV.UK behaviour).
      const label = (error.control as HTMLInputElement).labels?.[0];
      (label ?? error.control).scrollIntoView({ block: 'center' });
      error.control.focus({ preventScroll: true });
    });
    item.append(link);
    list.append(item);
  }
  summary.setAttribute('aria-labelledby', title.id);
  summary.tabIndex = -1;
  summary.append(title, list);
  if (options.focus !== false) summary.focus();
}

/**
 * Validates `form`, shows inline errors on every field and the summary in
 * `summary`. Returns `true` when the form is valid.
 */
export function validateForm(
  form: HTMLFormElement,
  summary: HTMLElement,
  options?: ErrorSummaryOptions,
): boolean {
  form.checkValidity();
  const errors = collectFormErrors(form);
  showErrorSummary(summary, errors, options);
  return errors.length === 0;
}
