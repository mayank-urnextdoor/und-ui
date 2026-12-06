/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const root = document.querySelector('.tpl-ai-chat');
if (root) {
  const $ = (s) => root.querySelector(s);
  const layout = $('und-chat-layout');
  const panel = $('[data-panel]');
  const handle = $('und-resize-handle');
  const reopen = $('[data-reopen]');
  const doc = $('[data-doc]');
  const versionLabel = $('[data-version-label]');
  const composer = $('und-chat-composer');
  const toaster = $('und-toaster');
  const toast = (text) => { const n = document.createElement('und-toast'); n.textContent = text; toaster.append(n); };
  const DOCS = {
    v2: `## Overview\nWhen a UPI payment fails after the bank has already debited the customer, the order stays unpaid and the money is stuck. This note describes an **automatic refund flow** that closes the gap without a support ticket.\n\n## The problem\n1. The customer pays through UPI and the bank debits the account\n2. The gateway callback times out, so the order is marked \`unpaid\`\n3. Nothing reconciles the debit, and the customer writes to support\n\nIn the last 7 days, 212 orders were debited without a confirmation. 187 were reversed by the bank within 3 days. 25 needed a manual refund, about 61,400 INR.\n\n## The fix\nA reconciliation job runs every 15 minutes, asks the gateway for the real status of each unpaid order and acts on the answer.\n\n- **Captured**: mark the order paid and send the confirmation\n- **Failed**: no refund is needed, release the stock\n- **Debited, not captured**: raise a refund through the gateway and tell the customer\n\n## Edge cases\n| Case | Behaviour |\n|------|-----------|\n| Callback arrives late | The job sees "captured" and confirms the order |\n| Gateway is down | Retry with backoff, alert after 3 attempts |\n| Customer retries the payment | Refund the first debit, keep the second |\n| Amount above 50,000 INR | Hold for a manual check |\n\n## Rollout and monitoring\n1. Ship behind the \`auto_refund\` flag for 5% of orders\n2. Watch the \`refund.created\` and \`refund.failed\` counters\n3. Alert when the failure rate is above **2%** over any 15-minute window\n4. Ramp to 100% after 7 clean days`,
    v1: `## Overview\nA first draft of the UPI refund flow. It covers the problem and the fix but not the edge cases or the rollout plan.\n\n## The problem\nCustomers are debited for payments that the gateway reports as failed. 25 orders last week needed a manual refund.\n\n## The fix\nRun a reconciliation job every 15 minutes and raise a refund for any order that is debited but not captured.`,
  };
  let version = 'v2';
  const showDoc = (v) => { version = v; doc.value = DOCS[v]; versionLabel.textContent = v; };
  showDoc('v2');
  const setPanel = (open) => { panel.hidden = !open; handle.hidden = !open; reopen.hidden = open; };

  const TOOLS = [
    ['query_payments', '{"window":"7d","status":"debited_unconfirmed"}', '{"orders":212,"amount_inr":516800}'],
    ['check_bank_reversals', '{"orders":212}', '{"reversed":187,"pending":25,"pending_inr":61400}'],
  ];
  for (const [name, input, output] of TOOLS) {
    const d = document.createElement('details');
    d.className = 'tpl-ai-chat__tool';
    const s = document.createElement('summary');
    s.textContent = `Tool call: ${name}`;
    const a = document.createElement('und-code-block');
    a.setAttribute('language', 'json');
    a.setAttribute('code', `${input}\n=> ${output}`);
    d.append(s, a);
    $('[data-tools]').append(d);
  }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open-doc], [data-reopen], [data-close], [data-copy], [data-share], [data-mention], [data-note]');
    if (!t) return;
    if (t.matches('[data-open-doc], [data-reopen]')) { setPanel(true); panel.scrollIntoView({ block: 'nearest' }); }
    else if (t.matches('[data-close]')) setPanel(false);
    else if (t.matches('[data-copy]')) navigator.clipboard?.writeText(DOCS[version]).then(() => toast('Copied'), () => toast('Could not copy the document'));
    else if (t.matches('[data-share]')) toast('Sharing would start here.');
    else if (t.matches('[data-note]')) toast(t.dataset.note);
    else if (t.matches('[data-mention]')) { const ta = composer.querySelector('textarea'); if (ta) { ta.value += '@Ravi '; ta.focus(); ta.dispatchEvent(new Event('input', { bubbles: true })); } }
  });
  panel.addEventListener('und-select', (e) => showDoc(e.detail.value));
  $('.tpl-ai-chat__bar').addEventListener('und-select', (e) => {
    const v = e.detail.value;
    if (v === 'clear') { for (const m of layout.querySelectorAll('und-chat-message:not([variant="system"])')) m.remove(); toast('Conversation cleared'); }
    else if (v === 'share') toast('Sharing would start here.');
    else toast('Rename is not available in this demo.');
  });
  const mode = $('[data-mode]');
  mode.addEventListener('und-change', () => composer.setAttribute('placeholder', mode.value === 'edit' ? 'Describe your edit' : 'Ask anything'));

  const add = (variant, author, text, streaming) => {
    const m = document.createElement('und-chat-message');
    m.setAttribute('variant', variant);
    m.setAttribute('author', author);
    m.setAttribute('time', new Date().toISOString());
    const av = document.createElement('und-avatar');
    av.slot = 'avatar'; av.setAttribute('name', author); av.setAttribute('size', 'sm');
    if (variant === 'assistant') av.setAttribute('shape', 'square');
    m.append(av);
    if (streaming) m.setAttribute('streaming', ''); else m.text = text;
    layout.append(m);
    return m;
  };
  composer.addEventListener('und-send', (e) => {
    const value = (e.detail?.value ?? '').trim();
    if (!value) return;
    add('user', 'Asha Rao', value);
    const reply = add('assistant', 'Assistant', '', true);
    const words = (mode.value === 'edit' ? 'I updated the document with that change. It is saved as a new version and the earlier versions stay in the menu.' : 'Here is a short answer. The refund job already covers this case, and I added a row for it in the edge case table so Ravi can see it.').split(' ');
    let i = 0;
    const tick = () => { if (i < words.length) { reply.appendText((i ? ' ' : '') + words[i++]); setTimeout(tick, 45); } else reply.finish(); };
    setTimeout(tick, 400);
  });
}
