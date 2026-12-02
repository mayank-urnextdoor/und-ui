/**
 * Side-effect entry: registers <und-typeahead> (and <und-combobox>, which it extends).
 * Import `@und-ui/core/typeahead.js` to use the element.
 */
import { UndTypeahead } from './components/typeahead/typeahead.js';

export * from './components/typeahead/typeahead.js';

UndTypeahead.define();
