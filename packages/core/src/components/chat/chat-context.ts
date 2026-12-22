/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
import { css } from 'lit';

/** Who a part of a message belongs to. */
export type ChatSender = 'user' | 'assistant' | 'system';

/** Spacing preset shared by `und-chat-message-list` and `und-chat-message`. */
export type ChatDensity = 'compact' | 'balanced' | 'spacious';

/**
 * The sender of the message an element sits in: the `sender` (or `variant`)
 * of the closest `und-chat-message`, else `assistant`.
 */
export function chatSenderOf(element: Element): ChatSender {
  const message = element.closest('und-chat-message');
  const value = message?.getAttribute('sender') ?? message?.getAttribute('variant');
  return value === 'user' || value === 'system' ? value : 'assistant';
}

/**
 * Density presets as inherited custom properties. A list sets them for its
 * messages, a message with its own `density` overrides them; bubbles and
 * metadata read them with the balanced values as fallbacks.
 */
export const chatDensityVars = css`
  :host([density='compact']) {
    --_und-chat-row-gap: var(--und-space-2, 0.5rem);
    --_und-chat-list-pad-block: var(--und-space-2, 0.5rem);
    --_und-chat-list-pad-inline: var(--und-space-3, 0.75rem);
    --_und-chat-avatar-gap: var(--und-space-1-5, 0.375rem);
    --_und-chat-child-gap: var(--und-space-0-5, 0.125rem);
    --_und-chat-pad-block: var(--und-space-3, 0.75rem);
    --_und-chat-pad-inline: var(--und-space-4, 1rem);
    --_und-chat-bubble-radius: var(--und-radius-container, 0.75rem);
  }

  :host([density='balanced']) {
    --_und-chat-row-gap: var(--und-space-4, 1rem);
    --_und-chat-list-pad-block: var(--und-space-4, 1rem);
    --_und-chat-list-pad-inline: var(--und-space-4, 1rem);
    --_und-chat-avatar-gap: var(--und-space-2, 0.5rem);
    --_und-chat-child-gap: var(--und-space-1, 0.25rem);
    --_und-chat-pad-block: var(--und-space-3, 0.75rem);
    --_und-chat-pad-inline: var(--und-space-4, 1rem);
    --_und-chat-bubble-radius: var(--und-radius-chat, 1.25rem);
  }

  :host([density='spacious']) {
    --_und-chat-row-gap: var(--und-space-6, 1.5rem);
    --_und-chat-list-pad-block: var(--und-space-6, 1.5rem);
    --_und-chat-list-pad-inline: var(--und-space-6, 1.5rem);
    --_und-chat-avatar-gap: var(--und-space-3, 0.75rem);
    --_und-chat-child-gap: var(--und-space-1-5, 0.375rem);
    --_und-chat-pad-block: var(--und-space-4, 1rem);
    --_und-chat-pad-inline: var(--und-space-5, 1.25rem);
    --_und-chat-bubble-radius: var(--und-radius-chat, 1.25rem);
  }
`;
