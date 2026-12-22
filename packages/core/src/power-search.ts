/**
 * Side-effect entry: registers <und-power-search>.
 * Import `@und-ui/core/power-search.js` to use the element.
 */
import { UndPowerSearch } from './components/power-search/power-search.js';

export * from './components/power-search/power-search.js';

// The filter editor's controls load the first time it opens.
UndPowerSearch.editorLoader ??= () =>
  Promise.all([import('./select.js'), import('./text-field.js'), import('./button.js')]);

UndPowerSearch.define();
