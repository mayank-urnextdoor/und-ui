/**
 * Side-effect entry: registers <und-icon> and exports the icon registry
 * (`registerIcons`). Import `@und-ui/core/icon.js` to use the element.
 */
import { UndIcon } from './components/icon/icon.js';

export * from './components/icon/icon.js';
export * from './components/icon/icon-registry.js';

UndIcon.define();
