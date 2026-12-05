/**
 * Side-effect entry: registers <und-swipe> and <und-swipe-action>.
 * Import `@und-ui/core/swipe.js` to use the elements.
 */
import { UndSwipe } from './components/swipe/swipe.js';
import { UndSwipeAction } from './components/swipe/swipe-action.js';

export * from './components/swipe/swipe.js';
export * from './components/swipe/swipe-action.js';

UndSwipe.define();
UndSwipeAction.define();
