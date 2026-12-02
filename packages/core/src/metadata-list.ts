/**
 * Side-effect entry: registers <und-metadata-list> and <und-metadata-item>.
 * Import `@und-ui/core/metadata-list.js` to use the elements.
 */
import { UndMetadataItem } from './components/metadata-list/metadata-item.js';
import { UndMetadataList } from './components/metadata-list/metadata-list.js';

export * from './components/metadata-list/metadata-item.js';
export * from './components/metadata-list/metadata-list.js';

UndMetadataItem.define();
UndMetadataList.define();
