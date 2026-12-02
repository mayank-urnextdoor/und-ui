/**
 * A small, safe Markdown parser for chat output. It produces a plain object
 * tree (no HTML strings anywhere); `render.ts` turns the tree into DOM nodes
 * with DOM APIs. Supported subset: ATX headings, paragraphs, emphasis, strong,
 * strikethrough, inline code, fenced code blocks, links, images (shown as
 * links, never loaded), block quotes, ordered and unordered lists (nested),
 * thematic breaks and pipe tables. Raw HTML is never interpreted: `<b>` is
 * the text "<b>".
 *
 * Streaming friendly: an unterminated code fence runs to the end of the input,
 * and unmatched emphasis or link markers stay literal text.
 *
 * Denial of service limits: input is capped by the caller (`maxLength`), block
 * nesting and inline nesting are capped, failed delimiter searches are
 * remembered so scanning stays near linear, and no regular expression here
 * can backtrack quadratically on long runs of spaces.
 */

export type InlineNode =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'em' | 'strong' | 'del'; children: InlineNode[] }
  | { type: 'link'; href: string; title?: string; children: InlineNode[] }
  | { type: 'br' };

export type TableAlign = 'left' | 'center' | 'right' | null;

export type BlockNode =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; children: InlineNode[] }
  | { type: 'paragraph'; children: InlineNode[] }
  | { type: 'code'; language: string; value: string }
  | { type: 'quote'; children: BlockNode[] }
  | { type: 'list'; ordered: boolean; start: number; items: BlockNode[][] }
  | { type: 'hr' }
  | { type: 'table'; align: TableAlign[]; head: InlineNode[][]; rows: InlineNode[][][] };

const MAX_BLOCK_DEPTH = 6;
const MAX_INLINE_DEPTH = 6;
const MAX_TABLE_COLUMNS = 24;
/** Longest label or destination a link may have (keeps failed link scans cheap). */
const MAX_LINK_SCAN = 2048;

const PUNCTUATION = /[!-/:-@[-`{-~]/;
const FENCE = /^ {0,3}(`{3,}|~{3,})[ \t]*([^\s`]*)[^`]*$/;
const HEADING_OPEN = /^ {0,3}(#{1,6})(?:[ \t]|$)/;
const HR = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const BULLET = /^( {0,3})([-*+])[ \t]+(.*)$/;
const ORDERED = /^( {0,3})(\d{1,9})([.)])[ \t]+(.*)$/;
const QUOTE = /^ {0,3}> ?(.*)$/;
const LANGUAGE = /^[\w#+.-]{1,32}$/;
const TABLE_SEPARATOR = /^[ \t]*\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;

const isBlank = (line: string): boolean => line.trim() === '';

function trailingSpaces(text: string): number {
  let n = 0;
  while (n < text.length && text[text.length - 1 - n] === ' ') n += 1;
  return n;
}

function leadingSpaces(line: string): number {
  let n = 0;
  while (line[n] === ' ') n += 1;
  return n;
}

/** Heading text without the leading hashes and an optional closing sequence. */
function headingText(line: string, hashes: number): string {
  let text = line.slice(line.indexOf('#') + hashes).trim();
  let end = text.length;
  while (end > 0 && text[end - 1] === '#') end -= 1;
  if (end < text.length && (end === 0 || text[end - 1] === ' ' || text[end - 1] === '\t')) {
    text = text.slice(0, end).trimEnd();
  }
  return text;
}

/** Parses `source` into blocks. */
export function parseMarkdown(source: string, depth = 0): BlockNode[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const blocks: BlockNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? '';
    if (isBlank(line)) {
      i += 1;
      continue;
    }

    // Fenced code (also open-ended while streaming).
    const fence = FENCE.exec(line);
    if (fence) {
      const marker = fence[1] ?? '```';
      const lang = fence[2] ?? '';
      const body: string[] = [];
      i += 1;
      const closer = new RegExp(
        `^ {0,3}${marker[0] === '`' ? '`' : '~'}{${String(marker.length)},}[ \\t]*$`,
      );
      while (i < lines.length && !closer.test(lines[i] ?? '')) {
        body.push(lines[i] ?? '');
        i += 1;
      }
      i += 1; // closing fence (or past the end)
      blocks.push({
        type: 'code',
        language: LANGUAGE.test(lang) ? lang : '',
        value: body.join('\n'),
      });
      continue;
    }

    const heading = HEADING_OPEN.exec(line);
    if (heading) {
      const hashes = (heading[1] ?? '#').length;
      blocks.push({
        type: 'heading',
        level: hashes as 1 | 2 | 3 | 4 | 5 | 6,
        children: parseInline(headingText(line, hashes)),
      });
      i += 1;
      continue;
    }

    if (HR.test(line)) {
      blocks.push({ type: 'hr' });
      i += 1;
      continue;
    }

    if (QUOTE.test(line)) {
      const inner: string[] = [];
      while (i < lines.length) {
        const current = lines[i] ?? '';
        const match = QUOTE.exec(current);
        if (match) inner.push(match[1] ?? '');
        else if (!isBlank(current) && inner.length > 0 && !startsBlock(current))
          inner.push(current);
        else break;
        i += 1;
      }
      blocks.push({
        type: 'quote',
        children:
          depth < MAX_BLOCK_DEPTH ? parseMarkdown(inner.join('\n'), depth + 1) : textBlocks(inner),
      });
      continue;
    }

    const bullet = BULLET.exec(line);
    const ordered = bullet ? null : ORDERED.exec(line);
    if (bullet || ordered) {
      const isOrdered = ordered !== null;
      const start = ordered ? Number(ordered[2]) : 1;
      const items: BlockNode[][] = [];
      let itemLines: string[] | null = null;
      let contentIndent = 2;
      const flush = (): void => {
        if (itemLines) {
          items.push(
            depth < MAX_BLOCK_DEPTH
              ? parseMarkdown(itemLines.join('\n'), depth + 1)
              : textBlocks(itemLines),
          );
        }
        itemLines = null;
      };
      while (i < lines.length) {
        const current = lines[i] ?? '';
        const b = BULLET.exec(current);
        const o = ORDERED.exec(current);
        const match = isOrdered ? o : b;
        if (
          match &&
          !HR.test(current) &&
          (itemLines === null || leadingSpaces(current) < contentIndent)
        ) {
          flush();
          const marker = isOrdered ? `${match[2] ?? ''}${match[3] ?? ''}` : (match[2] ?? '-');
          contentIndent = (match[1]?.length ?? 0) + marker.length + 1;
          itemLines = [isOrdered ? (match[4] ?? '') : (match[3] ?? '')];
          i += 1;
          continue;
        }
        if (isBlank(current)) {
          // A blank line continues the list only when an indented line follows.
          const next = lines[i + 1] ?? '';
          if (itemLines && leadingSpaces(next) >= 2 && !isBlank(next)) {
            (itemLines as string[]).push('');
            i += 1;
            continue;
          }
          break;
        }
        if (itemLines && leadingSpaces(current) >= 2) {
          (itemLines as string[]).push(
            current.slice(Math.min(contentIndent, leadingSpaces(current))),
          );
          i += 1;
          continue;
        }
        if (itemLines && !startsBlock(current)) {
          (itemLines as string[]).push(current); // lazy continuation
          i += 1;
          continue;
        }
        break;
      }
      flush();
      blocks.push({ type: 'list', ordered: isOrdered, start, items });
      continue;
    }

    // Pipe table: header row followed by a separator row.
    const separatorLine = lines[i + 1] ?? '';
    if (line.includes('|') && separatorLine.includes('-') && TABLE_SEPARATOR.test(separatorLine)) {
      const head = splitRow(line);
      const separator = splitRow(separatorLine);
      if (head.length === separator.length && head.length <= MAX_TABLE_COLUMNS) {
        const align = separator.map((cell): TableAlign => {
          const left = cell.startsWith(':');
          const right = cell.endsWith(':');
          return left && right ? 'center' : right ? 'right' : left ? 'left' : null;
        });
        const rows: InlineNode[][][] = [];
        i += 2;
        while (i < lines.length && !isBlank(lines[i] ?? '') && (lines[i] ?? '').includes('|')) {
          const cells = splitRow(lines[i] ?? '');
          rows.push(head.map((_, c) => parseInline(cells[c] ?? '')));
          i += 1;
        }
        blocks.push({ type: 'table', align, head: head.map((c) => parseInline(c)), rows });
        continue;
      }
    }

    // Paragraph: runs until a blank line or a block start.
    const para: string[] = [line];
    i += 1;
    while (i < lines.length && !isBlank(lines[i] ?? '') && !startsBlock(lines[i] ?? '')) {
      para.push(lines[i] ?? '');
      i += 1;
    }
    blocks.push({ type: 'paragraph', children: parseInline(para.join('\n')) });
  }
  return blocks;
}

function textBlocks(lines: string[]): BlockNode[] {
  return [{ type: 'paragraph', children: [{ type: 'text', value: lines.join('\n') }] }];
}

function startsBlock(line: string): boolean {
  return (
    FENCE.test(line) ||
    HEADING_OPEN.test(line) ||
    HR.test(line) ||
    QUOTE.test(line) ||
    BULLET.test(line) ||
    ORDERED.test(line)
  );
}

function splitRow(line: string): string[] {
  let text = line.trim();
  if (text.startsWith('|')) text = text.slice(1);
  if (text.endsWith('|') && !text.endsWith('\\|')) text = text.slice(0, -1);
  const cells: string[] = [];
  let current = '';
  for (let k = 0; k < text.length; k += 1) {
    const ch = text[k] ?? '';
    if (ch === '\\' && text[k + 1] === '|') {
      current += '|';
      k += 1;
    } else if (ch === '|') {
      cells.push(current.trim());
      current = '';
    } else current += ch;
  }
  cells.push(current.trim());
  return cells;
}

/* ------------------------------------------------------------------ inline */

const isSpace = (ch: string | undefined): boolean => ch === undefined || /\s/.test(ch);
const isWordChar = (ch: string | undefined): boolean =>
  ch !== undefined && /[\p{L}\p{N}]/u.test(ch);

/** Parses inline Markdown. Exported for tests and for single-line uses. */
export function parseInline(text: string, depth = 0, allowLinks = true): InlineNode[] {
  const out: InlineNode[] = [];
  let buffer = '';
  // Where a search for each closing marker last failed (nothing after it closes).
  const failedFrom = new Map<string, number>();
  // Total characters failed link scans may read: keeps `[a](` x N linear.
  const budget = { left: 4 * text.length + 2048 };
  const flush = (): void => {
    if (buffer) out.push({ type: 'text', value: buffer });
    buffer = '';
  };

  let i = 0;
  while (i < text.length) {
    const ch = text[i] ?? '';

    if (ch === '\\') {
      const next = text[i + 1];
      if (next === '\n') {
        flush();
        out.push({ type: 'br' });
        i += 2;
      } else if (next !== undefined && PUNCTUATION.test(next)) {
        buffer += next;
        i += 2;
      } else {
        buffer += ch;
        i += 1;
      }
      continue;
    }

    if (ch === '\n') {
      // Two trailing spaces make a hard break; otherwise a soft break is a space.
      const spaces = trailingSpaces(buffer);
      buffer = buffer.slice(0, buffer.length - spaces);
      if (spaces >= 2) {
        flush();
        out.push({ type: 'br' });
      } else buffer += ' ';
      i += 1;
      continue;
    }

    if (ch === '`') {
      let run = 1;
      while (text[i + run] === '`') run += 1;
      const marker = '`'.repeat(run);
      let search = i + run;
      let close = -1;
      const tickKey = `\`${String(run)}`;
      const tickFailed = failedFrom.get(tickKey);
      if (tickFailed !== undefined && search >= tickFailed) search = text.length;
      while (search < text.length) {
        const at = text.indexOf(marker, search);
        if (at === -1) break;
        let end = at + run;
        while (text[end] === '`') end += 1;
        if (end - at === run) {
          close = at;
          break;
        }
        search = end;
      }
      if (close === -1 && tickFailed === undefined) failedFrom.set(tickKey, i + run);
      if (close !== -1) {
        flush();
        let value = text.slice(i + run, close).replace(/\n/g, ' ');
        if (
          value.length > 2 &&
          value.startsWith(' ') &&
          value.endsWith(' ') &&
          value.trim() !== ''
        ) {
          value = value.slice(1, -1);
        }
        out.push({ type: 'code', value });
        i = close + run;
      } else {
        buffer += marker;
        i += run;
      }
      continue;
    }

    if ((ch === '[' || (ch === '!' && text[i + 1] === '[')) && allowLinks) {
      const isImage = ch === '!';
      const parsed = depth < MAX_INLINE_DEPTH ? parseLink(text, isImage ? i + 1 : i, budget) : null;
      if (parsed) {
        flush();
        out.push({
          type: 'link',
          href: parsed.href,
          ...(parsed.title ? { title: parsed.title } : {}),
          children:
            isImage && parsed.label.trim() === ''
              ? [{ type: 'text', value: 'image' }]
              : parseInline(parsed.label, depth + 1, false),
        });
        i = parsed.end;
        continue;
      }
    }

    if (ch === '*' || ch === '_' || ch === '~') {
      let run = 1;
      while (text[i + run] === ch) run += 1;
      const before = text[i - 1];
      const after = text[i + run];
      // `~` needs exactly two; `*` and `_` use 1, 2 or 3 (3 is strong + em).
      const size = ch === '~' ? (run === 2 ? 2 : 0) : Math.min(run, 3);
      const canOpen = size > 0 && run === size && !isSpace(after) && depth < MAX_INLINE_DEPTH;
      const intraword = ch === '_' && isWordChar(before);
      if (canOpen && !intraword) {
        const close = findCloser(text, i + run, ch, size, failedFrom);
        if (close !== -1) {
          flush();
          const inner = parseInline(text.slice(i + size, close), depth + 1, allowLinks);
          out.push(
            size === 3
              ? { type: 'em', children: [{ type: 'strong', children: inner }] }
              : { type: ch === '~' ? 'del' : size === 2 ? 'strong' : 'em', children: inner },
          );
          i = close + size;
          continue;
        }
      }
      buffer += ch.repeat(run);
      i += run;
      continue;
    }

    buffer += ch;
    i += 1;
  }
  flush();
  return out;
}

/** Index of a closing run of exactly `size` characters (3: at least 3) for `marker`, or -1. */
function findCloser(
  text: string,
  from: number,
  marker: string,
  size: number,
  failedFrom: Map<string, number>,
): number {
  const key = marker + String(size);
  const known = failedFrom.get(key);
  if (known !== undefined && from >= known) return -1;
  let k = from;
  while (k < text.length) {
    const ch = text[k] ?? '';
    if (ch === '\\') {
      k += 2;
      continue;
    }
    if (ch === '`') {
      // Skip a code span so a marker inside it is not a closer.
      let run = 1;
      while (text[k + run] === '`') run += 1;
      const at = text.indexOf('`'.repeat(run), k + run);
      k = at === -1 ? k + run : at + run;
      continue;
    }
    if (ch === marker) {
      let run = 1;
      while (text[k + run] === marker) run += 1;
      const exact = size === 3 ? run >= 3 : run === size;
      const flanking = !isSpace(text[k - 1]);
      const wordEnd = marker !== '_' || !isWordChar(text[k + run]);
      if (exact && flanking && wordEnd && k > from) return k + run - size;
      k += run;
      continue;
    }
    k += 1;
  }
  if (known === undefined || from < known) failedFrom.set(key, from);
  return -1;
}

interface LinkMatch {
  label: string;
  href: string;
  title: string | undefined;
  end: number;
}

/** Parses `[label](destination "title")` starting at `start` (the `[`). */
function parseLink(text: string, start: number, budget: { left: number }): LinkMatch | null {
  if (budget.left <= 0) return null;
  // Matching bracket (balanced, escapes skipped).
  let nesting = 0;
  let k = start;
  let close = -1;
  const limit = Math.min(text.length, start + MAX_LINK_SCAN);
  while (k < limit) {
    const ch = text[k];
    if (ch === '\\') {
      k += 2;
      continue;
    }
    if (ch === '[') nesting += 1;
    else if (ch === ']') {
      nesting -= 1;
      if (nesting === 0) {
        close = k;
        break;
      }
    }
    k += 1;
  }
  budget.left -= k - start;
  if (close === -1 || text[close + 1] !== '(') return null;

  let p = close + 2;
  while (text[p] === ' ' || text[p] === '\t') p += 1;
  let href: string;
  if (text[p] === '<') {
    const end = text.indexOf('>', p + 1);
    if (end === -1 || text.slice(p + 1, end).includes('\n')) return null;
    href = text.slice(p + 1, end);
    p = end + 1;
  } else {
    let parens = 0;
    const startHref = p;
    const hrefLimit = Math.min(text.length, p + MAX_LINK_SCAN);
    while (p < hrefLimit) {
      const ch = text[p] ?? '';
      if (ch === '\\') {
        p += 2;
        continue;
      }
      if (ch === ' ' || ch === '\t' || ch === '\n') break;
      if (ch === '(') parens += 1;
      else if (ch === ')') {
        if (parens === 0) break;
        parens -= 1;
      }
      p += 1;
    }
    href = text.slice(startHref, p).replace(/\\([!-/:-@[-`{-~])/g, '$1');
  }
  budget.left -= p - close;
  while (text[p] === ' ' || text[p] === '\t') p += 1;
  let title: string | undefined;
  const quote = text[p];
  if (quote === '"' || quote === "'" || quote === '(') {
    const closer = quote === '(' ? ')' : quote;
    const end = text.indexOf(closer, p + 1);
    if (end === -1) return null;
    title = text.slice(p + 1, end);
    p = end + 1;
    while (text[p] === ' ' || text[p] === '\t') p += 1;
  }
  if (text[p] !== ')') return null;
  return { label: text.slice(start + 1, close), href, title, end: p + 1 };
}
