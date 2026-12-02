/**
 * Side-effect entry: registers <und-side-nav>, <und-side-nav-section>,
 * <und-side-nav-heading> and <und-side-nav-item>.
 * Import `@und-ui/core/side-nav.js` to use the elements.
 */
import {
  UndSideNav,
  UndSideNavHeading,
  UndSideNavItem,
  UndSideNavSection,
} from './components/side-nav/side-nav.js';

export * from './components/side-nav/side-nav.js';

UndSideNavHeading.define();
UndSideNavItem.define();
UndSideNavSection.define();
UndSideNav.define();
