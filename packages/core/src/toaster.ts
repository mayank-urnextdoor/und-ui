/**
 * Side-effect entry: registers <und-toaster> and <und-toast>.
 * Import `@und-ui/core/toaster.js` to use the element.
 */
import { UndToast } from './components/toast/toast.js';
import { UndToaster } from './components/toast/toaster.js';

export * from './components/toast/toaster.js';

UndToaster.define();
UndToast.define();
