/**
 * Side-effect entry: registers <und-checkbox-list> and the <und-checkbox> options it holds.
 * Import `@und-ui/core/checkbox-list.js` to use the elements.
 */
import { UndCheckbox } from './components/checkbox/checkbox.js';
import { UndCheckboxList } from './components/checkbox-list/checkbox-list.js';

export * from './components/checkbox/checkbox.js';
export * from './components/checkbox-list/checkbox-list.js';

UndCheckbox.define();
UndCheckboxList.define();
