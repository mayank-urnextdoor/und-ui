/**
 * Side-effect entry: registers <und-more-menu> and the menu elements it uses.
 * Import `@und-ui/core/more-menu.js` to use the element.
 */
import { UndMoreMenu } from './components/more-menu/more-menu.js';
import './menu.js';

export * from './components/more-menu/more-menu.js';

UndMoreMenu.define();
