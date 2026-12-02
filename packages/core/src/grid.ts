/**
 * Side-effect entry: registers <und-grid> and <und-grid-item>.
 * Import `@und-ui/core/grid.js` to use the elements.
 */
import { UndGrid } from './components/grid/grid.js';
import { UndGridItem } from './components/grid/grid-item.js';

export * from './components/grid/grid.js';
export * from './components/grid/grid-item.js';

UndGrid.define();
UndGridItem.define();
