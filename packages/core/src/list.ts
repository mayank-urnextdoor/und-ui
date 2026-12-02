/**
 * Side-effect entry: registers <und-list> and <und-list-item>.
 * Import `@und-ui/core/list.js` to use the elements.
 */
import { UndList } from './components/list/list.js';
import { UndListItem } from './components/list/list-item.js';

export * from './components/list/list.js';
export * from './components/list/list-item.js';

UndList.define();
UndListItem.define();
