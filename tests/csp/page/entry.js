// Bundled with @und-ui/core/all.js (and Lit) into /bundle/entry.js.
import * as und from '../../../packages/core/dist/all.js';

document.querySelector('#toast-trigger')?.addEventListener('click', () => {
  und.toast({ label: 'Saved', description: 'Your draft is safe.', duration: 0 });
});

window.und = und;
window.undReady = true;
