/**
 * Side-effect entry: registers <und-mobile-nav> and the <und-drawer> it uses.
 * Import `@und-ui/core/mobile-nav.js` to use the element.
 */
import { UndDrawer } from './components/drawer/drawer.js';
import { UndMobileNav } from './components/mobile-nav/mobile-nav.js';

export * from './components/mobile-nav/mobile-nav.js';

UndDrawer.define();
UndMobileNav.define();
