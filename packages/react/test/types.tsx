// Type-level checks for the generated wrappers (run by `pnpm typecheck`).
import { createRef } from 'react';
import type { UndButton as UndButtonElement } from '@und-ui/core';
import { UndButton, UndDialog, UndSwitch, UndTextField, type UndEvent } from '../src/index.js';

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

// Handlers get the element as `currentTarget`, without casts.
export const typedHandlers = (
  <>
    <UndTextField label="Name" onInput={(event) => event.currentTarget.value.trim()} />
    <UndSwitch label="Wi-Fi" onChange={(event) => event.currentTarget.checked} />
    <UndDialog
      label="Hi"
      onUndOpenChange={(event) => event.detail.open && event.currentTarget.open}
    />
  </>
);

// A handler typed with the plain DOM event still fits (backward compatible).
const legacy = (event: InputEvent): string | null => event.data;
export const legacyHandler = <UndTextField label="Name" onInput={legacy} />;

export const eventType: UndEvent<InputEvent, HTMLElement> | undefined = undefined;

// Raw tags are typed too.
export const rawTags = (
  <>
    <und-button variant="outline">Save</und-button>
    <und-dialog label="Hi" onund-open-change={(event) => event.detail.open} />
  </>
);

// @ts-expect-error: not a ButtonVariant on the raw tag either
export const rawInvalid = <und-button variant="primary">Save</und-button>;
