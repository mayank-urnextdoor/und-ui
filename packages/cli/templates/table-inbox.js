/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const THREADS = [
 {
  "from": "Kavya Reddy",
  "subject": "Order 2043 has not arrived",
  "label": "Orders",
  "messages": [
   {
    "name": "Kavya Reddy",
    "time": "Mon 8:05",
    "text": "Hello, I placed order 2043 on the 2nd. The tracking page says delivered on Friday but nothing reached us."
   },
   {
    "name": "Asha Rao",
    "time": "Mon 9:40",
    "text": "Sorry about this, Kavya. I have asked the Hyderabad hub to check the proof of delivery."
   },
   {
    "name": "Kavya Reddy",
    "time": "Today 9:12",
    "text": "The courier marked it delivered on Friday but nothing reached us. Could you check with the hub again and let me know today?"
   }
  ]
 },
 {
  "from": "Imran Khan",
  "subject": "Invoice copy for September",
  "label": "Billing",
  "messages": [
   {
    "name": "Imran Khan",
    "time": "Today 8:40",
    "text": "Please send a GST invoice for September. We need it before filing on the 20th."
   }
  ]
 },
 {
  "from": "Lakshmi Nair",
  "subject": "Wrong size in my kurta",
  "label": "Returns",
  "messages": [
   {
    "name": "Lakshmi Nair",
    "time": "Sun 6:15",
    "text": "I ordered a medium but received a small. Happy to exchange if you can arrange a pickup."
   },
   {
    "name": "Ravi Menon",
    "time": "Sun 7:02",
    "text": "We can collect it tomorrow between 10 and 1. Please keep the tags on."
   }
  ]
 },
 {
  "from": "Kabir Shah",
  "subject": "Bulk pricing for 200 units",
  "label": "Sales",
  "messages": [
   {
    "name": "Kabir Shah",
    "time": "Sun 4:22",
    "text": "We run a weaving co-operative and would like a quote for 200 units of the block-print dupatta."
   }
  ]
 },
 {
  "from": "Divya Nair",
  "subject": "Delivery slot for Saturday",
  "label": "Orders",
  "messages": [
   {
    "name": "Divya Nair",
    "time": "Mon 11:30",
    "text": "Can the Saturday delivery be moved to the afternoon? Nobody is home before 1 pm."
   }
  ]
 },
 {
  "from": "Meera Iyer",
  "subject": "Festive collection photos",
  "label": "Marketing",
  "messages": [
   {
    "name": "Meera Iyer",
    "time": "Mon 10:05",
    "text": "The photographer has shared the final edits for the festive collection. Link in the drive folder."
   },
   {
    "name": "Asha Rao",
    "time": "Mon 10:50",
    "text": "Great, I will pick the hero images tonight."
   }
  ]
 },
 {
  "from": "Rohan Joshi",
  "subject": "Payment failed on UPI",
  "label": "Billing",
  "messages": [
   {
    "name": "Rohan Joshi",
    "time": "Sun 9:48",
    "text": "My UPI payment was debited but the order shows pending. Reference 4021 7731 9082."
   }
  ]
 },
 {
  "from": "Sneha Patil",
  "subject": "Gift wrapping for 12 orders",
  "label": "Orders",
  "messages": [
   {
    "name": "Sneha Patil",
    "time": "Sun 8:10",
    "text": "We are gifting 12 sets to our staff. Can you wrap them individually and add a card?"
   }
  ]
 },
 {
  "from": "Arjun Menon",
  "subject": "Collaboration with your studio",
  "label": "Sales",
  "messages": [
   {
    "name": "Arjun Menon",
    "time": "Sat 5:30",
    "text": "I design for a boutique in Kochi and would love to stock your stoles. Can we speak this week?"
   }
  ]
 },
 {
  "from": "Pooja Desai",
  "subject": "Refund still pending",
  "label": "Returns",
  "messages": [
   {
    "name": "Pooja Desai",
    "time": "Sat 2:15",
    "text": "It has been eight days since the return was received. When will the refund of 2,450 reach my account?"
   }
  ]
 },
 {
  "from": "Vikram Rao",
  "subject": "GSTIN update on account",
  "label": "Billing",
  "messages": [
   {
    "name": "Vikram Rao",
    "time": "Fri 12:00",
    "text": "Our GSTIN changed after the merger. Please update it on all future invoices."
   }
  ]
 },
 {
  "from": "Ananya Kulkarni",
  "subject": "Loved the dupatta",
  "label": "Feedback",
  "messages": [
   {
    "name": "Ananya Kulkarni",
    "time": "Fri 9:20",
    "text": "Just a note to say the block-print dupatta is beautiful. Will order again for my sister."
   },
   {
    "name": "Asha Rao",
    "time": "Fri 10:00",
    "text": "Thank you Ananya, that made our day."
   }
  ]
 },
 {
  "from": "Siddharth Bose",
  "subject": "Courier address change",
  "label": "Orders",
  "messages": [
   {
    "name": "Siddharth Bose",
    "time": "Thu 6:45",
    "text": "Please deliver to my office in Kolkata instead. Address in the attached note."
   }
  ]
 },
 {
  "from": "Nisha Verma",
  "subject": "Wholesale catalogue request",
  "label": "Sales",
  "messages": [
   {
    "name": "Nisha Verma",
    "time": "Thu 3:12",
    "text": "Could you share the wholesale catalogue and minimum order quantities?"
   }
  ]
 },
 {
  "from": "Farhan Ali",
  "subject": "Stole colour looks different",
  "label": "Returns",
  "messages": [
   {
    "name": "Farhan Ali",
    "time": "Wed 7:08",
    "text": "The sage stole looks greener than the photo. Can I exchange it for the sand one?"
   }
  ]
 },
 {
  "from": "Tara Menon",
  "subject": "Newsletter unsubscribe",
  "label": "Marketing",
  "messages": [
   {
    "name": "Tara Menon",
    "time": "Wed 1:40",
    "text": "Please remove me from the newsletter. I am getting two copies every week."
   }
  ]
 }
];
const root = document.querySelector('.tpl-table-inbox');
if (root) {
  const body = root.querySelector('[data-body]');
  const rows = [...body.querySelectorAll('tr')];
  const thread = root.querySelector('[data-thread]');
  const composer = root.querySelector('[data-composer]');
  const text = root.querySelector('[data-reply-text]');
  const search = root.querySelector('[data-search]');
  const filter = root.querySelector('[data-filter]');
  const toaster = root.querySelector('und-toaster');
  const buttons = (sel) => [...root.querySelectorAll(sel)];
  let current = null;
  const toast = (note) => {
    const el = document.createElement('und-toast');
    el.textContent = note;
    toaster?.append(el);
  };
  const el = (name, attrs = {}, content = '') => {
    const node = document.createElement(name);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    node.textContent = content;
    return node;
  };
  const visible = () => rows.filter((r) => r.isConnected && !r.hasAttribute('data-hidden'));
  const counts = () => {
    const unread = rows.filter((r) => r.isConnected && r.hasAttribute('data-unread')).length;
    root.querySelector('[data-unread-count]').textContent = `${unread} unread`;
    const shown = visible().length;
    root.querySelector('[data-count]').textContent = `${shown} ${shown === 1 ? 'message' : 'messages'}`;
  };
  const apply = () => {
    const q = (search.value ?? '').trim().toLowerCase();
    const mode = filter.value;
    for (const row of rows) {
      const t = THREADS[row.dataset.id];
      const hay = `${t.from} ${t.subject} ${t.messages.map((m) => m.text).join(' ')}`.toLowerCase();
      const ok = hay.includes(q) && (mode === 'all' || (mode === 'unread' && row.hasAttribute('data-unread')) || (mode === 'starred' && row.hasAttribute('data-starred')));
      row.toggleAttribute('data-hidden', !ok);
    }
    counts();
  };
  const render = (row) => {
    const t = THREADS[row.dataset.id];
    thread.replaceChildren();
    t.messages.forEach((m, i) => {
      const details = el('details', { class: 'tpl-table-inbox__msg' });
      if (i === t.messages.length - 1) details.open = true;
      const summary = el('summary');
      summary.append(el('strong', {}, m.name), el('und-text', { size: 'xs', tone: 'muted' }, m.time));
      details.append(summary, el('p', {}, m.text));
      thread.append(details);
    });
    root.querySelector('[data-subject]').textContent = t.subject;
    root.querySelector('[data-meta]').textContent = `${t.label} · ${t.messages.length} ${t.messages.length === 1 ? 'message' : 'messages'} · from ${t.from}`;
    thread.hidden = false;
    root.querySelector('[data-none]').hidden = true;
    for (const b of buttons('[data-reply], [data-unread-btn], [data-archive]')) b.removeAttribute('disabled');
  };
  const open = (row) => {
    current = row;
    for (const r of rows) r.querySelector('[data-open]').setAttribute('aria-pressed', String(r === row));
    row.removeAttribute('data-unread');
    composer.hidden = true;
    render(row);
    counts();
  };
  const clear = () => {
    current = null;
    thread.hidden = true;
    composer.hidden = true;
    root.querySelector('[data-none]').hidden = false;
    root.querySelector('[data-subject]').textContent = 'Select a message';
    root.querySelector('[data-meta]').textContent = 'Nothing is open.';
    for (const b of buttons('[data-reply], [data-unread-btn], [data-archive]')) b.setAttribute('disabled', '');
  };
  const drop = (row, note) => {
    row.remove();
    if (current === row) clear();
    apply();
    toast(note);
  };
  for (const row of rows) {
    row.querySelector('[data-open]').addEventListener('click', () => open(row));
    const star = row.querySelector('[data-star]');
    star.addEventListener('click', () => {
      const on = star.getAttribute('aria-pressed') !== 'true';
      star.setAttribute('aria-pressed', String(on));
      row.toggleAttribute('data-starred', on);
      apply();
    });
  }
  search.addEventListener('input', apply);
  filter.addEventListener('change', apply);
  for (const b of buttons('[data-bulk]')) {
    b.addEventListener('click', () => {
      const picked = rows.filter((r) => r.querySelector('[data-select-row]')?.checked);
      if (!picked.length) return;
      if (b.dataset.bulk === 'read') {
        for (const r of picked) r.removeAttribute('data-unread');
        counts();
        toast(`Marked ${picked.length} as read`);
      } else {
        for (const r of picked) {
          r.remove();
          if (current === r) clear();
        }
        apply();
        toast(`${b.dataset.bulk === 'archive' ? 'Archived' : 'Deleted'} ${picked.length}`);
      }
    });
  }
  root.querySelector('[data-reply]').addEventListener('click', () => {
    composer.hidden = false;
    text.error = '';
    text.focus();
  });
  root.querySelector('[data-cancel]').addEventListener('click', () => {
    composer.hidden = true;
  });
  root.querySelector('[data-unread-btn]').addEventListener('click', () => {
    if (!current) return;
    current.toggleAttribute('data-unread', true);
    counts();
    toast('Marked as unread');
  });
  root.querySelector('[data-archive]').addEventListener('click', () => current && drop(current, 'Archived 1'));
  composer.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = (text.value ?? '').trim();
    if (!value) {
      text.error = 'Write a reply first.';
      text.focus();
      return;
    }
    THREADS[current.dataset.id].messages.push({ name: 'You', time: 'Just now', text: value });
    text.value = '';
    composer.hidden = true;
    render(current);
    toast('Reply sent');
  });
  // j and k move through the visible messages.
  root.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea, und-text-field, und-textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key !== 'j' && e.key !== 'k') return;
    const list = visible();
    if (!list.length) return;
    const at = current ? list.indexOf(current) : -1;
    const next = list[Math.max(0, Math.min(list.length - 1, at + (e.key === 'j' ? 1 : -1)))];
    open(next);
    next.querySelector('[data-open]').focus();
  });
  counts();
}
