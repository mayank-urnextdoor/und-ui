// Type-level checks for the generated wrappers (run by `pnpm typecheck`).
import { createRef } from 'react';
import type { UndButton as UndButtonElement } from '@und-ui/core';
import { UndButton } from '../src/index.js';

const ref = createRef<UndButtonElement>();

export const valid = (
  <UndButton variant="soft" tone="success" size="lg" type="submit" loading ref={ref}>
    Save
  </UndButton>
);

// @ts-expect-error: not a ButtonVariant
export const invalidVariant = <UndButton variant="primary">Save</UndButton>;

// @ts-expect-error: `disabled` is a boolean
export const invalidDisabled = <UndButton disabled="yes">Save</UndButton>;
