---
'@und-ui/core': minor
'@und-ui/css': minor
---

Astryx parity for overlays, navigation and data components. New: `und-resize-handle` grab pill and `reverse`; `und-layout` `start-resizable` and `end-resizable` panels; `und-hover-card` dashed `indication`; `und-nav-menu` `heading`; `und-breadcrumb` slash `separator`; `und-pagination` `variant` (`dots`, `compact`, `count`); `und-chat-layout` `density`; headless column visibility on `und-table` (`hidden-columns`, `columns`, `setColumnHidden()`); `und-scroll-area` scroll-state container. Hover, pressed, radius and element-size values now come from the `--und-bg-hover`, `--und-bg-pressed`, `--und-radius-element`, `--und-radius-container` and `--und-size-element-*` tokens.

Also: `und-table` renders in a rounded card (`bare` attribute and `.und-table-scroll--bare` opt out); stepper and tab indicators are neutral by default; `und-select` custom mode fires `input` and `change` on the inner select so both modes bubble identically; CSS twins gain the pagination dots/status markup; command palette, menu, side-nav, top-nav, markdown, tree-list and metadata-list match Astryx geometry and type.
