/**
 * Side-effect entry: registers <und-dialog> and <und-button> and exports the
 * promise helpers `undConfirm()` and `undAlert()`.
 * Import `@und-ui/core/alert-dialog.js` to use them.
 */
import './dialog.js';
import './button.js';

export * from './components/alert-dialog/alert-dialog.js';
