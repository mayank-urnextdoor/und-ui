/**
 * Side-effect entry: registers <und-select>.
 * Import `@und-ui/core/select.js` to use the element.
 */
import { UndSelect } from './components/select/select.js';
import { sheetSupport } from './components/listbox/field-extras.js';

export * from './components/select/select.js';

UndSelect.define();

// The bottom-sheet presentation loads und-bottom-sheet the first time a sheet opens.
sheetSupport.load ??= () => import('./bottom-sheet.js');
