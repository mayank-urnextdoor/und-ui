/**
 * Side-effect entry: registers <und-complex-select>.
 * Import `@und-ui/core/complex-select.js` to use the element.
 */
import { UndComplexSelect } from './components/complex-select/complex-select.js';
import { sheetSupport } from './components/listbox/field-extras.js';

export * from './components/complex-select/complex-select.js';

UndComplexSelect.define();

// The bottom-sheet presentation loads und-bottom-sheet the first time a sheet opens.
sheetSupport.load ??= () => import('./bottom-sheet.js');
