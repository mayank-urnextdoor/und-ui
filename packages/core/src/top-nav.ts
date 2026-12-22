/**
 * Side-effect entry: registers <und-top-nav>, <und-top-nav-item> and
 * <und-top-nav-menu>. Import `@und-ui/core/top-nav.js` to use the elements.
 */
import {
  UndTopNav,
  UndTopNavFeaturedCard,
  UndTopNavHeading,
  UndTopNavItem,
  UndTopNavMenu,
  UndTopNavMenuItem,
} from './components/top-nav/top-nav.js';

export * from './components/top-nav/top-nav.js';

UndTopNav.define();
UndTopNavItem.define();
UndTopNavMenu.define();
UndTopNavHeading.define();
UndTopNavMenuItem.define();
UndTopNavFeaturedCard.define();
