/**
 * Side-effect entry: registers <und-menu> and its parts (<und-menu-item>,
 * <und-menu-group>, <und-menu-separator>).
 * Import `@und-ui/core/menu.js` to use the elements.
 */
import { UndMenu } from './components/menu/menu.js';
import { sheetSupport } from './components/listbox/sheet-support.js';
import './menu-group.js';
import './menu-item.js';
import './menu-separator.js';

export * from './components/menu/menu.js';

UndMenu.define();

// The bottom-sheet presentation loads und-bottom-sheet the first time a sheet opens.
sheetSupport.load ??= () => import('./bottom-sheet.js');
