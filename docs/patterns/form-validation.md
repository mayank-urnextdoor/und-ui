# Form validation and the error summary

UND UI form controls (`und-text-field`, `und-textarea`, `und-checkbox`, `und-radio-group`, `und-switch`, `und-slider`, and any control wrapped in `und-form-field`) keep the native `<input>`, its `<label>`, the description and the error message in the light DOM ([ADR 0002](../adr/0002-light-dom-first-forms.md)). Validation is the browser's own constraint validation, so `required`, `type="email"`, `pattern`, `minlength` and `setCustomValidity()` all work as on plain HTML.

## How errors appear

| Source                                                 | When it shows                                                                                                                                       | When it clears                      |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `error` attribute or property                          | Immediately. It also calls `setCustomValidity()`, so the form will not submit.                                                                      | When you clear `error`.             |
| Native validation (`required`, `type`, `pattern`, ...) | After a failed submit, `form.checkValidity()` or `reportValidity()` (the `invalid` event). The text is the browser's localised `validationMessage`. | As soon as the value becomes valid. |

An error message is:

- referenced by the control's `aria-describedby`, after the description, so it is read on focus;
- prefixed with a visually hidden "Error:" (change it with `setFieldStrings({ errorPrefix: 'त्रुटि:' })`);
- paired with `aria-invalid="true"` on the control and the `:state(invalid)` custom state on the host.

Errors are not live regions. Announcing every keystroke is noisy; instead, focus moves to the error summary after a submit.

## The error summary (GOV.UK pattern)

On submit, list every problem at the top of the form as links to the fields, and move focus to that list. Screen-reader users hear the heading and the number of problems straight away, and every link takes them to the field.

```html
<form id="signup" novalidate>
  <div id="signup-errors" hidden></div>

  <und-text-field
    label="Email"
    name="email"
    type="email"
    autocomplete="email"
    required
  ></und-text-field>
  <und-radio-group label="Plan" name="plan" required>
    <und-radio value="free">Free</und-radio>
    <und-radio value="pro">Pro</und-radio>
  </und-radio-group>
  <und-checkbox name="terms" required>I accept the <a href="/terms">terms</a></und-checkbox>

  <und-button type="submit">Create account</und-button>
</form>

<script type="module">
  import '@und-ui/core/all.js';
  import { validateForm } from '@und-ui/core/form-field.js';

  const form = document.querySelector('#signup');
  const summary = document.querySelector('#signup-errors');
  form.addEventListener('submit', (event) => {
    if (!validateForm(form, summary, { title: 'There is a problem' })) event.preventDefault();
  });
</script>
```

`validateForm(form, summary, options)`:

1. runs `form.checkValidity()`, which fires `invalid` on every invalid control, so each field shows its inline message;
2. collects the problems with `collectFormErrors(form)` (one entry per radio group);
3. renders `showErrorSummary(summary, errors)`: an `<h2>` and a list of links whose text is the error message, `aria-labelledby` pointing at the heading, and focus on the summary (`tabindex="-1"`);
4. returns `true` when the form is valid (the summary is hidden again).

Clicking a link scrolls the field's label into view and focuses the control, so the label and the question stay visible.

Use `novalidate` on the form so the browser's own bubbles do not compete with the summary. Without `novalidate`, inline messages still appear after the browser's first bubble.

### Server-side errors

When the server rejects a submission, set `error` on each field and call `showErrorSummary()` with your own list:

```js
import { showErrorSummary } from '@und-ui/core/form-field.js';

emailField.error = 'An account with this email already exists';
showErrorSummary(summary, [
  { control: emailField.input, id: emailField.input.id, message: emailField.error },
]);
```

### Without JavaScript

The CSS-only layer styles the same markup (`.und-error-summary`, `.und-error-summary__title`, `.und-error-summary__list`, `.und-field__error`, `.und-field__error-prefix`), so a server-rendered page can output the summary and inline errors directly. Put `tabindex="-1"` and `autofocus` on the summary so focus lands there after the page loads.

## Writing good messages

- Say what to do, not what went wrong: "Enter an email address like name@example.com", not "Invalid input".
- Use the same text inline and in the summary.
- Do not rely on colour: every message is text, and invalid fields also get a thicker border.
- Keep the label visible; never use a placeholder as the only label.

## IME and Indic input

`change` never fires in the middle of IME composition (it is native), and Enter during composition does not submit the form. The `input` event carries `event.isComposing`. The generated Vue `v-model` and Angular `ControlValueAccessor` skip composing `input` events and commit on `compositionend`, so bound values never contain half-composed syllables.
