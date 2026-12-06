/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-work-item-detail');
if (root) {
  const $ = (s) => root.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v === true ? '' : v); n.append(...kids); return n; };
  const toast = (t, undo) => {
    const n = el('und-toast', {}, t);
    if (undo) { const b = el('und-button', { slot: 'action', variant: 'link' }, 'Undo'); b.addEventListener('click', () => { undo(); n.remove(); }); n.append(b); }
    $('und-toaster').append(n);
  };
  const subs = [['Draft the GST export spec', true], ['Review the spec with finance', true], ['Build the CSV export', false], ['Write tests for rounding', false]];
  const files = [['gst-report-sample.csv', '14 KB'], ['rounding-rules.pdf', '212 KB']];
  const labels = ['Billing', 'Q4 goal', 'Finance'];
  const FEED = [['Ravi Menon', 'Yesterday', 'Spec approved by finance with one change: include the cess column.'], ['Meera Iyer', '2 hours ago', 'The sample file matches the October return. Moving on to the rounding tests.']];
  const feed = $('[data-feed]');
  const note = (who, when, text) => { const li = el('li', {}, el('und-avatar', { name: who, size: 'sm' }), el('div', {}, el('strong', {}, who), ' ', el('und-text', { size: 'xs', tone: 'muted' }, when), el('p', {}, text))); feed.append(li); };
  const system = (text) => feed.append(el('li', { 'data-system': true }, `${text}, just now`));
  FEED.forEach((f) => note(...f));

  const renderSubs = () => {
    const list = $('[data-subs]'); list.replaceChildren();
    subs.forEach(([name, done], i) => {
      const cb = el('und-checkbox', { label: name, 'data-sub': i }); if (done) cb.setAttribute('checked', '');
      list.append(el('li', {}, cb, el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Remove ${name}`, 'data-sub-remove': i }, el('und-icon', { name: 'x' }))));
    });
    const d = subs.filter((s) => s[1]).length;
    $('[data-progress]').max = Math.max(1, subs.length); $('[data-progress]').value = d;
    $('[data-sub-count]').textContent = `${d} of ${subs.length}`;
  };
  const renderFiles = () => {
    const list = $('[data-files]'); list.replaceChildren();
    files.forEach(([n, s], i) => list.append(el('li', {}, el('und-icon', { name: 'file-text', 'aria-hidden': 'true' }), n, el('und-text', { size: 'xs', tone: 'muted' }, s), el('und-button', { variant: 'ghost', tone: 'neutral', size: 'sm', 'icon-only': true, label: `Remove ${n}`, 'data-file-remove': i }, el('und-icon', { name: 'x' })))));
  };
  const renderLabels = () => {
    const box = $('[data-labels]'); box.replaceChildren();
    labels.forEach((l, i) => box.append(el('und-token', { size: 'sm', removable: true, 'data-label': i }, l)));
  };
  renderSubs(); renderFiles(); renderLabels();

  root.addEventListener('change', (e) => {
    const sub = e.target.closest?.('[data-sub]');
    if (sub) { const i = Number(sub.dataset.sub); subs[i][1] = sub.checked; renderSubs(); system(`Subtask "${subs[i][0]}" marked ${sub.checked ? 'done' : 'not done'}`); return; }
    const p = e.target.closest?.('[data-prop]');
    if (p && p.localName !== 'und-date-input' && p.value != null) system(`${p.dataset.prop} changed to ${p.value || 'none'} by Asha Rao`);
  });
  $('.tpl-work-item-detail__side').addEventListener('und-change', (e) => { const p = e.target.closest('[data-prop]'); if (p) system(`${p.dataset.prop} changed to ${e.detail.value || 'none'} by Asha Rao`); });
  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-sub-remove], [data-file-remove], [data-sub-add], [data-attach], [data-label-add], [data-share], [data-title-save], [data-title-cancel], [data-restore]');
    if (!t) return;
    if (t.matches('[data-sub-remove]')) { const [r] = subs.splice(Number(t.dataset.subRemove), 1); renderSubs(); toast('Subtask removed', () => { subs.push(r); renderSubs(); }); }
    else if (t.matches('[data-file-remove]')) { const [r] = files.splice(Number(t.dataset.fileRemove), 1); renderFiles(); toast(`${r[0]} removed`, () => { files.push(r); renderFiles(); }); }
    else if (t.matches('[data-sub-add]')) { const f = $('[data-sub-input]'); const v = (f.value ?? '').trim(); if (!v) { f.error = 'Enter a name'; return; } f.error = ''; subs.push([v, false]); f.value = ''; renderSubs(); system(`Subtask "${v}" added by Asha Rao`); }
    else if (t.matches('[data-attach]')) { const n = `screenshot-${files.length + 1}.png`; files.push([n, `${40 + files.length * 17} KB`]); renderFiles(); system(`${n} attached by Asha Rao`); }
    else if (t.matches('[data-label-add]')) { const f = $('[data-label-input]'); const v = (f.value ?? '').trim(); if (!v || labels.includes(v)) return; labels.push(v); f.value = ''; renderLabels(); }
    else if (t.matches('[data-share]')) { navigator.clipboard?.writeText('https://tracker.example.in/BIL-482').then(() => toast('Link copied'), () => toast('Could not copy the link')); }
    else if (t.matches('[data-title-save]')) { const v = ($('[data-title-input]').value ?? '').trim(); if (v) { $('[data-title]').textContent = v; system(`Title changed by Asha Rao`); } $('[data-rename]').hidden = true; }
    else if (t.matches('[data-title-cancel]')) $('[data-rename]').hidden = true;
    else if (t.matches('[data-restore]')) { $('[data-deleted]').hidden = true; for (const s of root.querySelectorAll('.tpl-work-item-detail__main > section')) s.hidden = false; }
  });
  $('[data-labels]').addEventListener('und-remove', (e) => { labels.splice(Number(e.target.closest('[data-label]').dataset.label), 1); renderLabels(); });
  $('[data-watch]').addEventListener('und-pressed-change', (e) => toast(e.detail.pressed ? 'You are watching this item' : 'You stopped watching this item'));
  $('.tpl-work-item-detail__head').addEventListener('und-select', (e) => {
    const v = e.detail.value;
    if (v === 'edit') { $('[data-title-input]').value = $('[data-title]').textContent; $('[data-rename]').hidden = false; $('[data-title-input]').focus(); }
    else if (v === 'duplicate') toast('BIL-483 created as a copy');
    else { $('[data-deleted]').hidden = false; for (const s of root.querySelectorAll('.tpl-work-item-detail__main > section')) s.hidden = true; }
  });
  $('[data-comment]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = $('[data-comment] und-textarea'); const text = (f.value ?? '').trim();
    if (!text) return;
    note('Asha Rao', 'just now', text); f.value = '';
  });
}
