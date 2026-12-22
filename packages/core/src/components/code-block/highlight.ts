/* Grammars ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
/**
 * A small syntax highlighter shared by `und-code-block` and `und-code-diff`.
 *
 * Each language is an ordered list of sticky regular expressions; at every
 * position the first pattern that matches wins, and text no pattern matches
 * keeps the default color. The output is data (`[type, text]` runs per line),
 * rendered as `<span class="tok-TYPE">` through Lit text bindings, so code is
 * never parsed as HTML. Unknown languages render as plain text.
 */

/** A token type; it maps to the `--und-syntax-*` color of the same name. */
export type TokenType =
  | 'keyword'
  | 'string'
  | 'comment'
  | 'number'
  | 'function'
  | 'type'
  | 'tag'
  | 'attribute'
  | 'property'
  | 'operator'
  | 'constant'
  | 'punctuation'
  | 'variable';

/** One run of text: its token type (`''` for default text) and the text. */
export type TokenRun = readonly [type: TokenType | '', text: string];

type Pattern = readonly [TokenType, RegExp];

interface Grammar {
  /** The type painted in the element's own text color (not wrapped). */
  plain: TokenType;
  patterns: readonly Pattern[];
}

const words = (list: string): RegExp =>
  new RegExp(`\\b(?:${list.trim().split(/\s+/).join('|')})\\b`);

const JS_KEYWORDS = words(`const let var function class if else for while return import export from
  default async await try catch throw new typeof instanceof interface type enum extends implements
  switch case break continue do in of void null undefined true false this super yield delete static
  public private protected readonly abstract as is keyof declare module namespace require`);

const PYTHON_KEYWORDS =
  words(`def class if elif else for while return import from as with try except
  raise True False None and or not in is lambda yield async await pass break continue del global
  nonlocal assert finally print self cls`);

const BASH_KEYWORDS =
  words(`if then else elif fi for do done while until case esac function in select
  return exit local export source alias unalias readonly shift eval exec set unset trap wait read
  echo printf test true false`);

const CSS_KEYWORDS = words('important inherit initial unset revert auto none');

const NUMBERS: readonly Pattern[] = [
  ['number', /\b0[xX][0-9a-fA-F_]+\b/],
  ['number', /\b0[bB][01_]+\b/],
  ['number', /\b0[oO][0-7_]+\b/],
  ['number', /\b\d[\d_]*\.?[\d_]*(?:[eE][+-]?\d+)?\b/],
];

const JS: Grammar = {
  plain: 'variable',
  patterns: [
    ['comment', /\/\*[\s\S]*?\*\//],
    ['comment', /\/\/[^\n]*/],
    ['string', /`(?:[^`\\]|\\.)*`/],
    ['string', /"(?:[^"\\]|\\.)*"/],
    ['string', /'(?:[^'\\]|\\.)*'/],
    ['constant', /@\w+/],
    ...NUMBERS,
    ['keyword', JS_KEYWORDS],
    ['function', /\b[a-zA-Z_$][\w$]*(?=\s*\()/],
    ['type', /\b[A-Z][a-zA-Z0-9_]*\b/],
    ['operator', /[+\-*/%=!<>&|^~?:]+/],
    ['punctuation', /[{}()[\];,.]/],
    ['variable', /\b[a-zA-Z_$][\w$]*\b/],
  ],
};

const JSON_GRAMMAR: Grammar = {
  plain: 'punctuation',
  patterns: [
    ['property', /"(?:[^"\\]|\\.)*"(?=\s*:)/],
    ['string', /"(?:[^"\\]|\\.)*"/],
    ['number', /-?\b\d+\.?\d*(?:[eE][+-]?\d+)?\b/],
    ['constant', /\b(?:true|false|null)\b/],
    ['punctuation', /[{}()[\]:,]/],
  ],
};

const HTML: Grammar = {
  plain: 'variable',
  patterns: [
    ['comment', /<!--[\s\S]*?-->/],
    ['keyword', /<!DOCTYPE[^>]*>/i],
    ['tag', /<\/[a-zA-Z][\w-]*\s*>/],
    ['tag', /<[a-zA-Z][\w-]*/],
    ['tag', /\/?>/],
    ['string', /"(?:[^"\\]|\\.)*"/],
    ['string', /'(?:[^'\\]|\\.)*'/],
    ['attribute', /\b[a-zA-Z_:][\w:.-]*(?=\s*=)/],
    ['operator', /=/],
  ],
};

const CSS: Grammar = {
  plain: 'variable',
  patterns: [
    ['comment', /\/\*[\s\S]*?\*\//],
    ['comment', /\/\/[^\n]*/],
    ['string', /"(?:[^"\\]|\\.)*"/],
    ['string', /'(?:[^'\\]|\\.)*'/],
    ['variable', /--[a-zA-Z_-][\w-]*/],
    ['number', /-?\b\d+\.?\d*(?:px|em|rem|%|vh|vw|s|ms|deg|fr|ch|ex|vmin|vmax|lh)?\b/],
    ['constant', /#[0-9a-fA-F]{3,8}\b/],
    ['keyword', CSS_KEYWORDS],
    ['keyword', /@[a-zA-Z][\w-]*/],
    ['tag', /[.#][a-zA-Z_-][\w-]*/],
    ['keyword', /::?[a-zA-Z][\w-]*/],
    ['function', /\b[a-zA-Z_-][\w-]*(?=\s*\()/],
    ['property', /[a-zA-Z_-][\w-]*(?=\s*:)/],
    ['punctuation', /[{}()[\];:,]/],
    ['operator', /[+~>*=|^$]/],
  ],
};

const PYTHON: Grammar = {
  plain: 'variable',
  patterns: [
    ['string', /"""[\s\S]*?"""/],
    ['string', /'''[\s\S]*?'''/],
    ['string', /f"(?:[^"\\]|\\.)*"/],
    ['string', /f'(?:[^'\\]|\\.)*'/],
    ['comment', /#[^\n]*/],
    ['string', /"(?:[^"\\]|\\.)*"/],
    ['string', /'(?:[^'\\]|\\.)*'/],
    ['constant', /@[\w.]+/],
    ...NUMBERS,
    ['keyword', PYTHON_KEYWORDS],
    ['function', /\b[a-zA-Z_]\w*(?=\s*\()/],
    ['type', /\b[A-Z][a-zA-Z0-9_]*\b/],
    ['operator', /[+\-*/%=!<>&|^~@:]+/],
    ['punctuation', /[{}()[\];,.]/],
    ['variable', /\b[a-zA-Z_]\w*\b/],
  ],
};

const BASH: Grammar = {
  plain: 'variable',
  patterns: [
    ['comment', /#[^\n]*/],
    ['string', /"(?:[^"\\]|\\.)*"/],
    ['string', /'[^']*'/],
    ['variable', /\$\{[^}]+\}/],
    ['variable', /\$[a-zA-Z_]\w*/],
    ['variable', /\$[0-9@#?*!$-]/],
    ['number', /\b\d+\b/],
    ['keyword', BASH_KEYWORDS],
    ['function', /\b[a-zA-Z_]\w*(?=\s*\()/],
    ['operator', /[|&<>;!]+/],
    ['punctuation', /[{}()[\]]/],
  ],
};

const GRAMMARS: Readonly<Record<string, Grammar>> = {
  js: JS,
  javascript: JS,
  jsx: JS,
  mjs: JS,
  cjs: JS,
  ts: JS,
  typescript: JS,
  tsx: JS,
  json: JSON_GRAMMAR,
  html: HTML,
  xml: HTML,
  svg: HTML,
  css: CSS,
  scss: CSS,
  less: CSS,
  py: PYTHON,
  python: PYTHON,
  sh: BASH,
  bash: BASH,
  shell: BASH,
  zsh: BASH,
};

const EXTENSIONS: Readonly<Record<string, string>> = {
  ts: 'ts',
  mts: 'ts',
  cts: 'ts',
  tsx: 'tsx',
  js: 'js',
  mjs: 'js',
  cjs: 'js',
  jsx: 'jsx',
  json: 'json',
  html: 'html',
  htm: 'html',
  xml: 'xml',
  svg: 'svg',
  css: 'css',
  scss: 'scss',
  less: 'less',
  py: 'python',
  sh: 'bash',
  bash: 'bash',
  zsh: 'zsh',
};

/** The language of a file path from its extension (`src/a.ts` → `ts`), if known. */
export function languageForPath(path: string | null | undefined): string | undefined {
  const match = /\.([a-z0-9]+)$/i.exec(path ?? '');
  const ext = match?.[1]?.toLowerCase();
  return ext ? EXTENSIONS[ext] : undefined;
}

/** True when `language` has a built-in grammar. */
export function canHighlight(language: string | null | undefined): boolean {
  return GRAMMARS[(language ?? '').toLowerCase()] !== undefined;
}

const compiled = new WeakMap<Grammar, readonly (readonly [TokenType, RegExp])[]>();

function sticky(grammar: Grammar): readonly (readonly [TokenType, RegExp])[] {
  let list = compiled.get(grammar);
  if (!list) {
    list = grammar.patterns.map(
      ([type, regex]) =>
        [type, new RegExp(regex.source, `${regex.flags.replace(/[gy]/g, '')}y`)] as const,
    );
    compiled.set(grammar, list);
  }
  return list;
}

/** Longest input highlighted; past it the code renders as plain text. */
const MAX_LENGTH = 200_000;

/**
 * Splits `code` into lines of token runs. Tokens that span lines (block
 * comments, template strings) are split at each line break, so every line
 * renders on its own. An unknown language gives one plain run per line.
 */
export function highlightLines(code: string, language: string | null | undefined): TokenRun[][] {
  const grammar = GRAMMARS[(language ?? '').toLowerCase()];
  const lines: TokenRun[][] = [[]];
  const push = (type: TokenType | '', text: string): void => {
    const parts = text.split('\n');
    parts.forEach((part, index) => {
      if (index > 0) lines.push([]);
      if (part === '') return;
      const line = lines[lines.length - 1] as TokenRun[];
      const last = line[line.length - 1];
      if (last && last[0] === type) line[line.length - 1] = [type, last[1] + part];
      else line.push([type, part]);
    });
  };
  if (!grammar || code.length > MAX_LENGTH) {
    push('', code);
    return lines;
  }
  const patterns = sticky(grammar);
  let plain = '';
  let index = 0;
  while (index < code.length) {
    let matched = false;
    for (const [type, regex] of patterns) {
      regex.lastIndex = index;
      const match = regex.exec(code);
      if (match && match[0].length > 0) {
        if (plain) {
          push('', plain);
          plain = '';
        }
        push(type === grammar.plain ? '' : type, match[0]);
        index += match[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      plain += code[index];
      index += 1;
    }
  }
  if (plain) push('', plain);
  return lines;
}
