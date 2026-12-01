---
'@und-ui/core': patch
---

Toasts reserve scroll space so focused elements are not hidden under them, anchored overlays hand over to Floating UI (size and flip) when CSS anchoring would leave them outside the viewport, and modal dialogs wrap Tab explicitly so Firefox reaches the close button and WebKit skips the dialog element.
