/**
 * Side-effect entry: registers <und-tabs>, <und-tab> and <und-tab-panel>.
 * Import `@und-ui/core/tabs.js` to use the elements.
 */
import { UndTab, UndTabPanel, UndTabs } from './components/tabs/tabs.js';

export * from './components/tabs/tabs.js';

UndTab.define();
UndTabPanel.define();
UndTabs.define();
