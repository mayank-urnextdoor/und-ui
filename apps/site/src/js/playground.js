// Playground editor: examples, run, copy, share link. Posts the markup to the sandboxed frame.
const $ = (sel) => document.querySelector(sel);
const code = $('[data-pg-code]');
const frame = $('[data-pg-frame]');

if (code && frame) {
  const examples = JSON.parse($('#pg-examples')?.textContent || '{}');
  const picker = $('[data-pg-example]');
  const theme = $('[data-pg-theme]');
  const mode = $('[data-pg-mode]');
  const status = $('[data-pg-status]');
  const MAX_HASH = 60000;
  const MAX_TEXT = 200000;

  let timer = 0;
  let tabEscape = false;

  const say = (text) => { if (status) status.textContent = text; };

  const send = () => {
    if (!frame.contentWindow) return;
    // The frame is sandboxed without allow-same-origin: its origin is opaque, so "*" is the only target.
    frame.contentWindow.postMessage({ type: 'und-playground', html: code.value, theme: theme.value, mode: mode.value }, '*');
  };
  const run = () => { clearTimeout(timer); send(); };
  const schedule = () => { clearTimeout(timer); timer = setTimeout(send, 500); };

  addEventListener('message', (event) => {
    if (event.source !== frame.contentWindow) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'und-playground-ready') send();
    if (data.type === 'und-playground-result') {
      say(data.removed > 0 ? `Preview updated. ${data.removed} unsafe item${data.removed === 1 ? '' : 's'} removed (scripts, event handlers or unsafe URLs).` : 'Preview updated.');
    }
  });

  // base64url of UTF-8, optionally deflated.
  const toB64 = (bytes) => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  };
  const fromB64 = (text) => {
    const bin = atob(text.replaceAll('-', '+').replaceAll('_', '/'));
    return Uint8Array.from(bin, (c) => c.charCodeAt(0));
  };
  const pipe = async (bytes, stream) => {
    const out = await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer();
    if (out.byteLength > MAX_TEXT * 4) throw new Error('too large');
    return new Uint8Array(out);
  };
  const pack = async () => {
    const bytes = new TextEncoder().encode(JSON.stringify({ h: code.value, t: theme.value, m: mode.value }));
    if (typeof CompressionStream === 'function') return 'z.' + toB64(await pipe(bytes, new CompressionStream('deflate-raw')));
    return 'u.' + toB64(bytes);
  };
  const unpack = async (hash) => {
    const m = /^#?([zu])\.([A-Za-z0-9_-]+)$/.exec(hash);
    if (!m || hash.length > MAX_HASH) return null;
    let bytes = fromB64(m[2]);
    if (m[1] === 'z') {
      if (typeof DecompressionStream !== 'function') return null;
      bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
    }
    const data = JSON.parse(new TextDecoder().decode(bytes));
    return typeof data?.h === 'string' ? data : null;
  };

  const optionHas = (select, value) => Array.from(select.options).some((o) => o.value === value);
  const loadExample = (id) => {
    if (!Object.hasOwn(examples, id)) return;
    code.value = examples[id].html;
    run();
  };

  picker.addEventListener('change', () => loadExample(picker.value));
  theme.addEventListener('change', run);
  mode.addEventListener('change', run);
  code.addEventListener('input', schedule);

  code.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); run(); return; }
    if (event.key === 'Escape') { tabEscape = true; return; } // Escape then Tab leaves the editor (keyboard users)
    if (event.key === 'Tab' && !event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey) {
      if (tabEscape) { tabEscape = false; return; }
      event.preventDefault();
      code.setRangeText('  ', code.selectionStart, code.selectionEnd, 'end');
      schedule();
      return;
    }
    tabEscape = false;
  });

  $('[data-pg-run]')?.addEventListener('click', run);
  $('[data-pg-reset]')?.addEventListener('click', () => { history.replaceState(null, '', location.pathname); loadExample(picker.value); say('Reset to the example.'); });
  $('[data-pg-copy]')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(code.value); say('HTML copied.'); } catch { code.select(); say('Press Ctrl+C to copy the selected HTML.'); }
  });
  $('[data-pg-share]')?.addEventListener('click', async () => {
    try {
      const packed = await pack();
      if (packed.length > MAX_HASH) { say('This snippet is too long for a share link. Use Copy HTML instead.'); return; }
      history.replaceState(null, '', `${location.pathname}#${packed}`);
      try { await navigator.clipboard.writeText(location.href); say('Share link copied to the clipboard.'); } catch { say('Share link is in the address bar.'); }
    } catch { say('Could not build a share link.'); }
  });

  for (const el of document.querySelectorAll('[data-pg-js]')) el.hidden = false;
  for (const el of document.querySelectorAll('[data-pg-nojs]')) el.hidden = true;

  (async () => {
    try {
      const data = await unpack(location.hash);
      if (data) {
        code.value = data.h.slice(0, MAX_TEXT);
        if (optionHas(theme, data.t)) theme.value = data.t;
        if (optionHas(mode, data.m)) mode.value = data.m;
      }
    } catch { /* ignore a bad hash and keep the default example */ }
    // Deep links from the themes and component pages: /playground?theme=kesar&mode=dark&example=form
    const q = new URLSearchParams(location.search);
    if (q.get('example') && optionHas(picker, q.get('example')) && !location.hash) { picker.value = q.get('example'); code.value = examples[picker.value].html; }
    if (q.get('theme') && optionHas(theme, q.get('theme'))) theme.value = q.get('theme');
    if (q.get('mode') && optionHas(mode, q.get('mode'))) mode.value = q.get('mode');
    send(); // the frame may already be listening; if not, its ready message triggers send()
  })();
}
