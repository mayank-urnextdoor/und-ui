/**
 * Side-effect entry: registers <und-segmented-control> and <und-segmented-control-item>.
 * Import `@und-ui/core/segmented-control.js` to use the elements.
 */
import {
  UndSegmentedControl,
  UndSegmentedControlItem,
} from './components/segmented-control/segmented-control.js';

export * from './components/segmented-control/segmented-control.js';

UndSegmentedControl.define();
UndSegmentedControlItem.define();
