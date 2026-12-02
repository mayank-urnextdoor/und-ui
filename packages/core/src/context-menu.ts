/**
 * Side-effect entry: registers <und-context-menu> and the menu elements it uses.
 * Import `@und-ui/core/context-menu.js` to use the element.
 */
import { UndContextMenu } from './components/context-menu/context-menu.js';
import './menu.js';

export * from './components/context-menu/context-menu.js';

UndContextMenu.define();
