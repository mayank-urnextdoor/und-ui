---
'@und-ui/core': minor
'@und-ui/css': minor
---

Add overlays and menus: `und-more-menu`, `und-context-menu` (right-click, long press, Shift+F10 and the Menu key), `und-hover-card`, `und-command-palette` (filtered command list with an opt-in Ctrl or Cmd+K), `und-bottom-sheet` (snap points, swipe to dismiss, modal or non-modal), `und-lightbox`, and the promise helpers `undConfirm()` and `undAlert()` (`@und-ui/core/alert-dialog.js`). `und-menu` gains hover intent for submenus (a safe triangle toward an open submenu), and `und-dialog` gains overridable `renderContent()` and `requestOpen()` hooks for subclasses.
