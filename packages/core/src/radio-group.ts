/**
 * Side-effect entry: registers <und-radio-group> and <und-radio>.
 * Import `@und-ui/core/radio-group.js` to use the elements.
 */
import { UndRadio } from './components/radio-group/radio.js';
import { UndRadioGroup } from './components/radio-group/radio-group.js';

export * from './components/radio-group/radio-group.js';
export * from './components/radio-group/radio.js';

UndRadio.define();
UndRadioGroup.define();
