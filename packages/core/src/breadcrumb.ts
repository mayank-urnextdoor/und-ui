/**
 * Side-effect entry: registers <und-breadcrumb> and <und-breadcrumb-item>.
 * Import `@und-ui/core/breadcrumb.js` to use the elements.
 */
import './menu.js';
import { UndBreadcrumb, UndBreadcrumbItem } from './components/breadcrumb/breadcrumb.js';

export * from './components/breadcrumb/breadcrumb.js';

UndBreadcrumb.define();
UndBreadcrumbItem.define();
