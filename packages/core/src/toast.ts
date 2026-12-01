/**
 * Side-effect entry: registers <und-toast> and <und-toaster>, and exports the
 * imperative `toast()` helper (with the `UndToaster` class).
 * Import `@und-ui/core/toast.js` to use them.
 */
import { UndToast } from './components/toast/toast.js';
import './toaster.js';

export * from './components/toast/toast.js';
export * from './components/toast/toaster.js';

UndToast.define();
