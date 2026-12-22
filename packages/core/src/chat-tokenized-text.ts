/**
 * Side-effect entry: registers <und-chat-tokenized-text>.
 * Import `@und-ui/core/chat-tokenized-text.js` to use the element.
 */
import { UndChatTokenizedText } from './components/chat/chat-tokenized-text.js';
import { UndBadge } from './components/badge/badge.js';

export * from './components/chat/chat-tokenized-text.js';

UndBadge.define();
UndChatTokenizedText.define();
