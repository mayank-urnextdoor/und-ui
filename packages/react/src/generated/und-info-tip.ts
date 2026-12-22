'use client';
// GENERATED FILE. DO NOT EDIT.
// Source: @und-ui/core custom-elements.json, via tools/codegen/wrappers.mjs.
// Run `pnpm codegen` (or `pnpm build`) after changing a component.
import { createElement, type HTMLAttributes, type ReactElement, type Ref } from 'react';
import '@und-ui/core/info-tip.js';
import type { UndInfoTip as UndInfoTipElement } from '@und-ui/core';
import { type UndEvent } from './shared.js';

export interface UndInfoTipProps
  extends Omit<HTMLAttributes<UndInfoTipElement>, 'label' | 'placement' | 'size' | 'open' | 'onUndOpenChange'> {
  /** Accessible name of the button and the popover (localise it). */
  label?: UndInfoTipElement['label'];
  /** Preferred side of the bubble relative to the button (default `top`). */
  placement?: UndInfoTipElement['placement'];
  /** Icon size: `xsm` (12px), `sm` (16px, default), `md` (20px), `lg` (24px). The hit area stays at least 24px. */
  size?: UndInfoTipElement['size'];
  /** Whether the popover is open. */
  open?: UndInfoTipElement['open'];
  /** The popover is about to open or close (from `und-popover`). */
  onUndOpenChange?: (event: UndEvent<CustomEvent<{ open: boolean; reason: string }>, UndInfoTipElement>) => void;
  ref?: Ref<UndInfoTipElement>;
}

/** An "i" button that opens a help popover. */
export function UndInfoTip(props: UndInfoTipProps): ReactElement {
  const { onUndOpenChange, ...rest } = props;
  return createElement('und-info-tip', {
    ...rest,
    'onund-open-change': onUndOpenChange,
  });
}
