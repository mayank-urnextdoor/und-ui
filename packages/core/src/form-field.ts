/**
 * Side-effect entry: registers <und-form-field> and exports the error
 * summary helpers and the shared field strings.
 * Import `@und-ui/core/form-field.js` to use the element.
 */
import { UndFormField } from './components/form-field/form-field.js';

export * from './components/form-field/form-field.js';
export * from './components/form-field/error-summary.js';
export {
  getFieldStrings,
  setFieldStrings,
  type FieldStrings,
} from './components/form-field/field-helpers.js';

UndFormField.define();
