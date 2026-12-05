---
'@und-ui/core': minor
'@und-ui/css': minor
---

New components ported from Astryx (visual design MIT, (c) Meta Platforms, Inc.):

- `und-indicator` (`.und-indicator`): the decorative checkbox box, radio circle or check mark, for building custom selectable rows with the same visuals as the built-in controls. Always `aria-hidden`; the owning control keeps role, name and state.
- `und-item` (`.und-item`): the universal row of marker, start content, label, description and end content; static, a button or a link, with selected, highlighted and disabled looks, densities, truncation and first-line alignment.
- `und-layout` (`.und-layout`): header, start panel, content, end panel and footer regions with scroll containment, `content-width` alignment and dividers.
- `und-nav-icon` (`.und-nav-icon`): the circular accent badge around a navigation logo icon.
- `und-nav-item` (`.und-nav-item`): a navigation link or button row with the current-page state.
- `und-nav-menu` and `und-nav-menu-item`: the menu inside a navigation heading popover, with roving focus, typeahead and `und-close`.
- `und-toggle-button` (`.und-toggle-button` modifier of `.und-button`): a ghost button with a pressed state; `und-toggle-button-group` now accepts it as an item.
- `und-snap-paging` (`.und-snap-paging`): a scrolling row that moves one view or one item per flick.
- `und-swipe` and `und-swipe-action`: a row that uncovers actions on a touch or trackpad swipe.
