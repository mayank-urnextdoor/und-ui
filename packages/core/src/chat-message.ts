/**
 * Side-effect entry: registers <und-chat-message> (and <und-markdown>, which
 * it renders text with).
 * Import `@und-ui/core/chat-message.js` to use the element.
 */
import { UndChatMessage } from './components/chat/chat-message.js';
import { UndMarkdown } from './components/markdown/markdown.js';

export * from './components/chat/chat-message.js';

UndMarkdown.define();
UndChatMessage.define();
