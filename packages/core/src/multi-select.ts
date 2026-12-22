/**
 * Side-effect entry: registers <und-multi-select> (and <und-token>, which it renders).
 * Import `@und-ui/core/multi-select.js` to use the element.
 */
import './token.js';
import { UndMultiSelect } from './components/multi-select/multi-select.js';
import { sheetSupport } from './components/listbox/field-extras.js';

export * from './components/multi-select/multi-select.js';

UndMultiSelect.define();

// The bottom-sheet presentation loads und-bottom-sheet the first time a sheet opens.
sheetSupport.load ??= () => import('./bottom-sheet.js');
