/**
 * Side-effect entry: registers <und-stepper> and <und-step>.
 * Import `@und-ui/core/stepper.js` to use the elements.
 */
import { UndStepper, UndStep } from './components/stepper/stepper.js';

export * from './components/stepper/stepper.js';

UndStepper.define();
UndStep.define();
