/**
 * Side-effect entry: registers <und-tree-list> and <und-tree-item>.
 * Import `@und-ui/core/tree-list.js` to use the elements.
 */
import { UndTreeItem, UndTreeList } from './components/tree-list/tree-list.js';

export * from './components/tree-list/tree-list.js';

UndTreeItem.define();
UndTreeList.define();
