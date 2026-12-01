---
'@und-ui/core': minor
'@und-ui/css': minor
'@und-ui/react': minor
'@und-ui/vue': minor
'@und-ui/angular': minor
'@und-ui/svelte': minor
'@und-ui/solid': minor
---

Phase D overlays.

- `und-dialog` (modal and non-modal, alert variant) and `und-drawer` on the native `<dialog>`, with `--und-open`/`--und-close`/`--und-toggle` invoker commands.
- `und-popover` on the Popover API (native `popovertarget` and `commandfor` invokers), with CSS anchor positioning and a lazy Floating UI fallback.
- `und-tooltip` on hover and keyboard focus (WCAG 1.4.13), added to the trigger's description.
- `und-menu` with `und-menu-item`, `und-menu-group` and `und-menu-separator`: APG menu button with checkbox and radio items and submenus.
- `und-toast` and `und-toaster` with the `toast()` helper, an F8 hotkey and live-region announcements.
- CSS-only `.und-dialog`, `.und-popover` and `.und-tooltip`.
- Fixes: Escape in a nested layer no longer closes the layer below; positioning follows RTL and recovers from engine placement bugs.
