/**
 * Side-effect entry: registers <und-radio-list> and the <und-radio> options it holds.
 * Import `@und-ui/core/radio-list.js` to use the elements.
 */
import { UndRadio } from './components/radio-group/radio.js';
import { UndRadioList } from './components/radio-list/radio-list.js';

export * from './components/radio-group/radio.js';
export * from './components/radio-list/radio-list.js';

UndRadio.define();
UndRadioList.define();
