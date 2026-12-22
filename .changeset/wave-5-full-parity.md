---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/tokens': minor
'@und-ui/richtext': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
'@und-ui/svelte': minor
'@und-ui/solid': minor
---

**Wave 5: full Astryx parity across every docs example, light and dark; new components `und-code-diff`, `und-comment-pin`, `und-avatar-group-overflow`, `und-overlay`, `und-selectable-card-group`, `und-list-input`, `und-complex-select`, `und-transfer-list` and the chat parts (`und-chat-message-bubble`, `und-chat-message-list`, `und-chat-message-metadata`, `und-chat-system-message`, `und-chat-tool-calls`, `und-chat-tokenized-text`, `und-chat-send-button`, `und-chat-dictation-button`, `und-chat-composer-drawer`, `und-chat-layout-scroll-button`, `und-chat-suggestions`), `und-top-nav-heading`, `und-top-nav-menu-item` and `und-top-nav-featured-card`.**

- Every existing component gains the Astryx options its docs examples use (density, clearable, status, formats, padding, framing and more); see each spec for the new attributes.
- `label-hidden` now also hides the label of `und-checkbox`, `und-radio` and `und-switch`.
- `und-text` and `und-heading` `display-1..3` use the fixed `--und-type-display-{1,2,3}-size` tokens (42/35/29px).
- Svelte and Solid element types merge a property and an attribute that share a name (such as `value`) into one union-typed prop.
