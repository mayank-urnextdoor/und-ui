/**
 * Side-effect entry: registers <und-list-input> with the button and icon button it draws.
 * Import `@und-ui/core/list-input.js` to use the element; register the controls you
 * put in its template (text field, select, date input) from their own entries.
 */
import { UndButton } from './components/button/button.js';
import { UndIconButton } from './components/icon-button/icon-button.js';
import { UndListInput } from './components/list-input/list-input.js';

export * from './components/list-input/list-input.js';

UndButton.define();
UndIconButton.define();
UndListInput.define();
