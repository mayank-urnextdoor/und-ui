// Type-level checks for the generated Solid JSX typings (run by `pnpm typecheck`).
import '../src/index.js';

export const valid = (
  <und-button variant="outline" tone="primary" full-width prop:loading={true}>
    Save
  </und-button>
);

export const hidden = <und-visually-hidden focusable>Only for screen readers</und-visually-hidden>;

// @ts-expect-error: not a ButtonVariant
export const invalid = <und-button variant="primary">Save</und-button>;
