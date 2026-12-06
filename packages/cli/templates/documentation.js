/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const outline = document.querySelector('.tpl-documentation und-outline');
if (outline) {
  outline.items = [...document.querySelectorAll('.tpl-documentation__group > und-heading[id]')].map((h) => ({ id: h.id, label: h.textContent.trim(), level: 2 }));
}
