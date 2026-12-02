/**
 * Side-effect entry: registers <und-tokenizer> (and <und-token>, which it renders).
 * Import `@und-ui/core/tokenizer.js` to use the element.
 */
import './token.js';
import { UndTokenizer } from './components/tokenizer/tokenizer.js';

export * from './components/tokenizer/tokenizer.js';

UndTokenizer.define();
