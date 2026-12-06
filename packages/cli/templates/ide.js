/* Visual design ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
const FILES = {
  "src/cart.js": {
    "language": "js",
    "code": "export function total(items) {\n  return items.reduce((sum, item) => sum + item.price * item.qty, 0);\n}\n\nexport function withGst(amount, rate = 0.12) {\n  return Math.round(amount * (1 + rate));\n}\n\nexport function applyCoupon(amount, code) {\n  const discounts = { DIWALI10: 0.1, FIRST200: 200 / amount };\n  const discount = discounts[code] ?? 0;\n  return Math.round(amount * (1 - discount));\n}\n"
  },
  "src/format.js": {
    "language": "js",
    "code": "const inr = new Intl.NumberFormat('en-IN', {\n  style: 'currency',\n  currency: 'INR',\n  maximumFractionDigits: 0,\n});\n\nexport function formatINR(value) {\n  return inr.format(value);\n}\n\nexport function formatDate(iso) {\n  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });\n}\n"
  },
  "src/app.js": {
    "language": "js",
    "code": "import { total, withGst, applyCoupon } from './cart.js';\nimport { formatINR } from './format.js';\nimport { shipping } from './tax.js';\n\nconst items = [\n  { name: 'Cotton kurta', price: 1899, qty: 2 },\n  { name: 'Handloom stole', price: 1520, qty: 1 },\n];\n\nconst subtotal = total(items);\nconst payable = withGst(applyCoupon(subtotal, 'DIWALI10')) + shipping(subtotal);\nconsole.log(`Payable: ${formatINR(payable)}`);\n"
  },
  "src/summary.js": {
    "language": "js",
    "code": "import { formatINR } from './format.js';\n\nexport function summary(lines) {\n  return lines.map((line) => `${line.name} x ${line.qty}: ${formatINR(line.price * line.qty)}`).join('\\n');\n}\n"
  },
  "tests/cart.test.js": {
    "language": "js",
    "code": "import { describe, expect, it } from 'vitest';\nimport { total, withGst } from '../src/cart.js';\n\ndescribe('cart', () => {\n  it('total adds line items', () => {\n    expect(total([{ price: 100, qty: 2 }, { price: 50, qty: 1 }])).toBe(250);\n  });\n\n  it('withGst rounds to the nearest rupee', () => {\n    expect(withGst(1899)).toBe(2127);\n  });\n});\n"
  },
  "package.json": {
    "language": "json",
    "code": "{\n  \"name\": \"kaveri-shop\",\n  \"version\": \"1.4.0\",\n  \"type\": \"module\",\n  \"scripts\": {\n    \"dev\": \"vite\",\n    \"test\": \"vitest run\",\n    \"build\": \"vite build\"\n  },\n  \"devDependencies\": {\n    \"vite\": \"^6.0.0\",\n    \"vitest\": \"^3.0.0\"\n  }\n}\n"
  },
  "README.md": {
    "language": "md",
    "code": "# Kaveri Shop\n\nStorefront for a small handloom business in Kochi.\n\n- `npm run dev` starts the dev server\n- `npm test` runs the unit tests\n- Prices are in rupees, GST at 12 percent\n"
  }
};
const LANGUAGES = { js: 'JavaScript', json: 'JSON', md: 'Markdown' };
const root = document.querySelector('.tpl-ide');
if (root) {
  const tabs = root.querySelector('[data-files]');
  const tree = root.querySelector('[data-tree]');
  const toaster = root.querySelector('und-toaster');
  const term = root.querySelector('[data-term]');
  const toast = (text) => {
    const note = document.createElement('und-toast');
    note.textContent = text;
    toaster?.append(note);
  };
  const props = (path) => {
    const file = FILES[path];
    const set = (key, value) => {
      root.querySelector(`[data-p="${key}"]`).textContent = value;
    };
    const exported = [...file.code.matchAll(/export (?:function|const) (\w+)/g)].map((m) => m[1]);
    set('file', path);
    set('language', LANGUAGES[file.language]);
    set('lines', String(file.code.trimEnd().split('\n').length));
    set('size', `${(new Blob([file.code]).size / 1024).toFixed(1)} KB`);
    set('exports', exported.join(', ') || 'none');
    root.querySelector('[data-lang]').textContent = LANGUAGES[file.language];
    root.querySelector('[data-pos]').textContent = 'Ln 1, Col 1';
  };
  const addHistory = (text) => {
    const li = document.createElement('li');
    const a = document.createElement('und-text');
    a.setAttribute('size', 'sm');
    a.setAttribute('block', '');
    a.textContent = text;
    const b = document.createElement('und-text');
    b.setAttribute('size', 'xs');
    b.setAttribute('tone', 'muted');
    b.textContent = 'Just now';
    li.append(a, b);
    root.querySelector('[data-history]').prepend(li);
  };
  const open = (path) => {
    if (!FILES[path]) return;
    if (!tabs.querySelector(`und-tab[value="${path}"]`)) {
      const name = path.split('/').pop();
      const tab = document.createElement('und-tab');
      tab.setAttribute('value', path);
      tab.textContent = name;
      const panel = document.createElement('und-tab-panel');
      panel.setAttribute('value', path);
      const block = document.createElement('und-code-block');
      block.setAttribute('language', FILES[path].language);
      block.setAttribute('line-numbers', '');
      block.setAttribute('label', name);
      block.code = FILES[path].code;
      panel.append(block);
      tabs.append(tab, panel);
    }
    tabs.value = path;
    props(path);
    addHistory(`Opened ${path.split('/').pop()}`);
  };
  tree.addEventListener('und-select', (e) => {
    const item = e.detail.item;
    if (item?.querySelector('und-tree-item')) return;
    const path = e.detail.value[0];
    if (path && FILES[path]) open(path);
  });
  tabs.addEventListener('und-change', (e) => {
    const path = e.detail?.value;
    if (path && FILES[path]) props(path);
  });
  props('src/cart.js');

  // Search filters the tree: files that do not match are hidden, folders stay while any child matches.
  root.querySelector('[data-search]').addEventListener('input', (e) => {
    const q = (e.target.value ?? '').trim().toLowerCase();
    const walk = (item) => {
      const kids = [...item.children].filter((c) => c.localName === 'und-tree-item');
      const own = (item.querySelector(':scope > span')?.textContent ?? '').toLowerCase().includes(q);
      const any = kids.map(walk).some(Boolean);
      item.hidden = Boolean(q) && !own && !any;
      if (kids.length && q && any) item.expanded = true;
      return own || any;
    };
    for (const item of tree.children) if (item.localName === 'und-tree-item') walk(item);
  });

  // Problems open their file.
  for (const b of root.querySelectorAll('[data-problem]')) b.addEventListener('click', () => open(b.dataset.problem));

  // A small terminal.
  const print = (text) => {
    term.append(`\n${text}`);
  };
  const COMMANDS = {
    help: () => 'Commands: help, ls, git status, npm test, clear',
    ls: () => 'README.md  package.json  src  tests',
    'git status': () => 'On branch main\nChanges not staged: src/cart.js',
    'npm test': () => ' PASS  tests/cart.test.js\nTests: 2 passed, 2 total',
  };
  root.querySelector('[data-cmd]').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const cmd = e.target.value.trim();
    e.target.value = '';
    if (!cmd) return;
    if (cmd === 'clear') {
      term.textContent = '';
      return;
    }
    print(`$ ${cmd}`);
    print(COMMANDS[cmd]?.() ?? `${cmd.split(' ')[0]}: command not found`);
    term.parentElement.scrollTop = term.parentElement.scrollHeight;
  });
  root.querySelector('[data-run]').addEventListener('click', () => {
    print('$ npm test');
    print(COMMANDS['npm test']());
    toast('Tests passed: 2 of 2');
  });
  root.querySelector('und-context-menu').addEventListener('und-select', (e) => {
    toast(`Demo: ${e.target.textContent.trim()} would run here`);
  });
}
