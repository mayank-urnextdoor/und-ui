/**
 * Side-effect entry: registers <und-chat-composer> and <und-chat-suggestions>
 * (its trigger configuration; the token editor itself loads on demand).
 * Import `@und-ui/core/chat-composer.js` to use the element.
 */
import { UndChatComposer } from './components/chat/chat-composer.js';
import { UndChatSuggestions } from './components/chat/chat-suggestions.js';

export * from './components/chat/chat-composer.js';

UndChatComposer.define();
UndChatSuggestions.define();
