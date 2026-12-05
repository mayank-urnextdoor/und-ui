/**
 * Side-effect entry: registers <und-nav-menu> and <und-nav-menu-item>.
 * Import `@und-ui/core/nav-menu.js` to use the elements.
 */
import { UndNavMenu } from './components/nav-menu/nav-menu.js';
import { UndNavMenuItem } from './components/nav-menu/nav-menu-item.js';

export * from './components/nav-menu/nav-menu.js';
export * from './components/nav-menu/nav-menu-item.js';

UndNavMenu.define();
UndNavMenuItem.define();
