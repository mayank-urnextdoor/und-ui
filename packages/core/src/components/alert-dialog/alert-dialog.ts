/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { isServer } from '../../utils/ssr-safe.js';
import type { UndButton, ButtonTone } from '../button/button.js';
import type { UndDialog } from '../dialog/dialog.js';

export interface AlertDialogOptions {
  /** The question or the heading ("Delete this draft?"). It names the dialog. */
  title: string;
  /** More detail, announced with the title. Plain text. */
  message?: string;
  /** Label of the confirming button. Default "OK" (alert) or "Confirm" (confirm). */
  confirmLabel?: string;
  /** Label of the cancelling button (confirm only). Default "Cancel". */
  cancelLabel?: string;
  /** `danger` styles the confirming button as a destructive action. */
  tone?: 'default' | 'danger';
  /** Where to insert the dialog (default `document.body`). */
  container?: HTMLElement;
  /** Aborts the dialog: it closes and the promise settles as if dismissed. */
  signal?: AbortSignal;
}

function button(label: string, variant: string, tone: ButtonTone, value: string): UndButton {
  const element = document.createElement('und-button') as UndButton;
  element.variant = variant as UndButton['variant'];
  element.tone = tone;
  element.textContent = label;
  element.dataset['choice'] = value;
  return element;
}

function ask(options: AlertDialogOptions, withCancel: boolean): Promise<boolean> {
  if (isServer || typeof document === 'undefined') return Promise.resolve(false);
  return new Promise<boolean>((resolve) => {
    const dialog = document.createElement('und-dialog') as UndDialog;
    dialog.variant = 'alert';
    dialog.label = options.title;
    if (options.message) {
      // A div, not a p: the page's paragraph margins would push the message
      // away from the title (the dialog's description part sets the spacing).
      const message = document.createElement('div');
      message.slot = 'description';
      message.textContent = options.message;
      dialog.append(message);
    }
    const danger = options.tone === 'danger';
    const confirm = button(
      options.confirmLabel ?? (withCancel ? 'Confirm' : 'OK'),
      danger ? 'soft' : 'solid',
      danger ? 'danger' : 'primary',
      'confirm',
    );
    confirm.slot = 'footer';
    const footer: UndButton[] = [confirm];
    // The safe choice takes focus first: Cancel for a question, OK for a notice.
    if (withCancel) {
      const cancel = button(options.cancelLabel ?? 'Cancel', 'ghost', 'neutral', 'cancel');
      cancel.slot = 'footer';
      cancel.setAttribute('autofocus', '');
      footer.unshift(cancel);
    } else {
      confirm.setAttribute('autofocus', '');
    }
    dialog.append(...footer);

    let result = false;
    const onClick = (event: Event): void => {
      const choice = (event.target as HTMLElement).closest<HTMLElement>('[data-choice]');
      if (!choice) return;
      result = choice.dataset['choice'] === 'confirm';
      dialog.close();
    };
    const onAbort = (): void => dialog.close();
    dialog.addEventListener('click', onClick);
    options.signal?.addEventListener('abort', onAbort, { once: true });
    dialog.addEventListener(
      'und-after-close',
      () => {
        options.signal?.removeEventListener('abort', onAbort);
        dialog.remove();
        resolve(result);
      },
      { once: true },
    );
    (options.container ?? document.body).append(dialog);
    void dialog.updateComplete.then(() => {
      if (options.signal?.aborted) {
        dialog.remove();
        resolve(false);
        return;
      }
      dialog.show();
    });
  });
}

/**
 * Asks a yes/no question in a modal alert dialog (`role="alertdialog"`) and
 * resolves `true` when the confirming button is pressed, `false` for Cancel,
 * Escape or an aborted `signal`. Focus starts on Cancel and returns to what
 * had it. Texts are set as plain text, never parsed as HTML.
 */
export function undConfirm(options: AlertDialogOptions): Promise<boolean> {
  return ask(options, true);
}

/** Shows a notice the user must acknowledge. Resolves once it is closed. */
export async function undAlert(options: AlertDialogOptions): Promise<void> {
  await ask(options, false);
}
