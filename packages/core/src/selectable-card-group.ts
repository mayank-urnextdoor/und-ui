/**
 * Side-effect entry: registers <und-selectable-card-group> and the <und-selectable-card> options it holds.
 * Import `@und-ui/core/selectable-card-group.js` to use the elements.
 */
import { UndSelectableCard } from './components/selectable-card/selectable-card.js';
import { UndSelectableCardGroup } from './components/selectable-card-group/selectable-card-group.js';

export * from './components/selectable-card/selectable-card.js';
export * from './components/selectable-card-group/selectable-card-group.js';

UndSelectableCard.define();
UndSelectableCardGroup.define();
