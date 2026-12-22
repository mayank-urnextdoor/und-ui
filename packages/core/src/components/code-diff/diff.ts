/* Diff model ported from Astryx (MIT, (c) Meta Platforms, Inc.); see THIRD_PARTY_NOTICES.md */
/**
 * Line and word diffs for `und-code-diff`: a Myers shortest edit script over
 * lines, grouped into unified-diff hunks with context, plus the changed word
 * ranges of paired removed and added lines. Pure functions, no DOM.
 */

export type DiffLineKind = 'added' | 'removed' | 'context';
export type DiffFileStatus = 'added' | 'deleted' | 'modified';

export interface DiffLine {
  kind: DiffLineKind;
  content: string;
  /** 1-based line in the old text; `null` for an added line. */
  oldLine: number | null;
  /** 1-based line in the new text; `null` for a removed line. */
  newLine: number | null;
  /** Changed `[start, end)` character ranges (word diff against its pair). */
  emphasis?: readonly (readonly [number, number])[];
}

export interface DiffHunk {
  header: string;
  lines: DiffLine[];
}

export interface DiffFile {
  status: DiffFileStatus;
  hunks: DiffHunk[];
  added: number;
  removed: number;
}

type Op =
  | { kind: 'context'; a: number; b: number }
  | { kind: 'removed'; a: number }
  | { kind: 'added'; b: number };

/** Splits text into lines; a final newline does not add an empty line. */
export function splitLines(value: string): string[] {
  if (value === '') return [];
  const lines = value.split('\n').map((line) => line.replace(/\r$/, ''));
  if (lines[lines.length - 1] === '') lines.pop();
  return lines;
}

/** Most edits compared item by item; past it the middle is replaced as a whole. */
const MAX_EDITS = 2000;

/**
 * Shortest edit script from `a` to `b` (Myers). Shared ends are matched
 * first; a middle needing more than MAX_EDITS edits becomes one removal plus
 * one addition. Within each change, removals come before additions.
 */
export function editScript(
  a: readonly string[],
  b: readonly string[],
): { ops: Op[]; replaced: boolean } {
  let head = 0;
  while (head < a.length && head < b.length && a[head] === b[head]) head++;
  let endA = a.length;
  let endB = b.length;
  while (endA > head && endB > head && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const ops: Op[] = [];
  for (let i = 0; i < head; i++) ops.push({ kind: 'context', a: i, b: i });
  const n = endA - head;
  const m = endB - head;
  let replaced = false;
  const middle: Op[] = [];
  if (n === 0 || m === 0) {
    for (let i = 0; i < n; i++) middle.push({ kind: 'removed', a: head + i });
    for (let j = 0; j < m; j++) middle.push({ kind: 'added', b: head + j });
  } else {
    const max = Math.min(n + m, MAX_EDITS);
    const offset = max + 1;
    const v = new Int32Array(2 * max + 3);
    const trace: Int32Array[] = [];
    let found = -1;
    for (let d = 0; d <= max && found < 0; d++) {
      trace.push(v.slice());
      for (let k = -d; k <= d; k += 2) {
        let x =
          k === -d || (k !== d && (v[offset + k - 1] as number) < (v[offset + k + 1] as number))
            ? (v[offset + k + 1] as number)
            : (v[offset + k - 1] as number) + 1;
        let y = x - k;
        while (x < n && y < m && a[head + x] === b[head + y]) {
          x++;
          y++;
        }
        v[offset + k] = x;
        if (x >= n && y >= m) {
          found = d;
          break;
        }
      }
    }
    if (found < 0) {
      replaced = true;
      for (let i = 0; i < n; i++) middle.push({ kind: 'removed', a: head + i });
      for (let j = 0; j < m; j++) middle.push({ kind: 'added', b: head + j });
    } else {
      // Walk the trace back from (n, m).
      let x = n;
      let y = m;
      const reversed: Op[] = [];
      for (let d = found; d > 0; d--) {
        const prev = trace[d] as Int32Array;
        const k = x - y;
        const down =
          k === -d ||
          (k !== d && (prev[offset + k - 1] as number) < (prev[offset + k + 1] as number));
        const prevK = down ? k + 1 : k - 1;
        const prevX = prev[offset + prevK] as number;
        const prevY = prevX - prevK;
        while (x > prevX && y > prevY) {
          x--;
          y--;
          reversed.push({ kind: 'context', a: head + x, b: head + y });
        }
        if (down) {
          y--;
          reversed.push({ kind: 'added', b: head + y });
        } else {
          x--;
          reversed.push({ kind: 'removed', a: head + x });
        }
      }
      while (x > 0 && y > 0) {
        x--;
        y--;
        reversed.push({ kind: 'context', a: head + x, b: head + y });
      }
      middle.push(...reversed.reverse());
    }
  }
  // Removals before additions within each run of changes.
  let i = 0;
  while (i < middle.length) {
    if ((middle[i] as Op).kind === 'context') {
      ops.push(middle[i] as Op);
      i++;
      continue;
    }
    const run: Op[] = [];
    while (i < middle.length && (middle[i] as Op).kind !== 'context') run.push(middle[i++] as Op);
    ops.push(
      ...run.filter((op) => op.kind === 'removed'),
      ...run.filter((op) => op.kind === 'added'),
    );
  }
  for (let t = 0; t < a.length - endA; t++) ops.push({ kind: 'context', a: endA + t, b: endB + t });
  return { ops, replaced };
}

const WORD = /\w+|\s+|[^\w\s]/gu;

interface Piece {
  text: string;
  start: number;
  end: number;
}

const blank = (text: string): boolean => text.trim() === '';

/**
 * Changed word ranges of a removed line and its added pair. Lines that share
 * less than half their non-space text are rewrites and get no word marks.
 */
export function wordDiff(
  oldLine: string,
  newLine: string,
): { old: [number, number][]; new: [number, number][] } {
  const none = { old: [], new: [] };
  if (oldLine === newLine) return none;
  const split = (line: string): Piece[] =>
    Array.from(line.matchAll(WORD), (match) => ({
      text: match[0],
      start: match.index ?? 0,
      end: (match.index ?? 0) + match[0].length,
    }));
  const a = split(oldLine);
  const b = split(newLine);
  if (a.length === 0 || b.length === 0 || a.length * b.length > 250_000) return none;
  const { ops, replaced } = editScript(
    a.map((p) => p.text),
    b.map((p) => p.text),
  );
  if (replaced) return none;
  const oldChanged = a.map(() => true);
  const newChanged = b.map(() => true);
  let shared = 0;
  for (const op of ops) {
    if (op.kind !== 'context') continue;
    oldChanged[op.a] = false;
    newChanged[op.b] = false;
    const piece = a[op.a] as Piece;
    if (!blank(piece.text)) shared += piece.text.length;
  }
  const content = (pieces: Piece[]): number =>
    pieces.reduce((sum, p) => sum + (blank(p.text) ? 0 : p.text.length), 0);
  if (shared === 0 || shared < Math.min(content(a), content(b)) * 0.5) return none;
  const ranges = (pieces: Piece[], changed: boolean[]): [number, number][] => {
    const out: [number, number][] = [];
    let i = 0;
    while (i < pieces.length) {
      if (!changed[i]) {
        i++;
        continue;
      }
      const start = (pieces[i] as Piece).start;
      let end = (pieces[i] as Piece).end;
      i++;
      while (i < pieces.length) {
        if (changed[i]) {
          end = (pieces[i] as Piece).end;
          i++;
        } else if (blank((pieces[i] as Piece).text) && changed[i + 1]) {
          end = (pieces[i + 1] as Piece).end;
          i += 2;
        } else break;
      }
      if (pieces.some((p) => p.start >= start && p.end <= end && !blank(p.text)))
        out.push([start, end]);
    }
    return out;
  };
  return { old: ranges(a, oldChanged), new: ranges(b, newChanged) };
}

/** Pairs each run of removed lines with the added lines after it, by index. */
function addEmphasis(lines: DiffLine[]): void {
  let i = 0;
  while (i < lines.length) {
    if ((lines[i] as DiffLine).kind !== 'removed') {
      i++;
      continue;
    }
    const removed: DiffLine[] = [];
    const added: DiffLine[] = [];
    while (i < lines.length && (lines[i] as DiffLine).kind === 'removed')
      removed.push(lines[i++] as DiffLine);
    while (i < lines.length && (lines[i] as DiffLine).kind === 'added')
      added.push(lines[i++] as DiffLine);
    for (let r = 0; r < Math.min(removed.length, added.length); r++) {
      const ranges = wordDiff((removed[r] as DiffLine).content, (added[r] as DiffLine).content);
      (removed[r] as DiffLine).emphasis = ranges.old;
      (added[r] as DiffLine).emphasis = ranges.new;
    }
  }
}

/**
 * Diffs two texts into hunks. `before` is `null` for an added file and
 * `after` is `null` for a deleted one. Changes at most `2 × context` lines
 * apart share a hunk.
 */
export function diffTexts(before: string | null, after: string | null, context = 3): DiffFile {
  const a = splitLines(before ?? '');
  const b = splitLines(after ?? '');
  const status: DiffFileStatus =
    before === null ? 'added' : after === null ? 'deleted' : 'modified';
  const { ops } = editScript(a, b);
  const lines: DiffLine[] = ops.map((op) =>
    op.kind === 'context'
      ? { kind: 'context', content: a[op.a] as string, oldLine: op.a + 1, newLine: op.b + 1 }
      : op.kind === 'removed'
        ? { kind: 'removed', content: a[op.a] as string, oldLine: op.a + 1, newLine: null }
        : { kind: 'added', content: b[op.b] as string, oldLine: null, newLine: op.b + 1 },
  );
  const ctx = Math.max(0, Number.isFinite(context) ? Math.floor(context) : 3);
  const hunks: DiffHunk[] = [];
  const changed = lines
    .map((line, index) => (line.kind === 'context' ? -1 : index))
    .filter((i) => i >= 0);
  let k = 0;
  while (k < changed.length) {
    const from = Math.max(0, (changed[k] as number) - ctx);
    let last = changed[k] as number;
    k++;
    while (k < changed.length && (changed[k] as number) - last <= 2 * ctx + 1) {
      last = changed[k] as number;
      k++;
    }
    const to = Math.min(lines.length, last + ctx + 1);
    const slice = lines.slice(from, to);
    addEmphasis(slice);
    const oldCount = slice.filter((l) => l.kind !== 'added').length;
    const newCount = slice.filter((l) => l.kind !== 'removed').length;
    const firstOld = slice.find((l) => l.oldLine !== null)?.oldLine ?? 0;
    const firstNew = slice.find((l) => l.newLine !== null)?.newLine ?? 0;
    const oldStart = oldCount === 0 ? Math.max(0, firstOld - 1) : firstOld;
    const newStart = newCount === 0 ? Math.max(0, firstNew - 1) : firstNew;
    hunks.push({ header: `@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`, lines: slice });
  }
  return {
    status,
    hunks,
    added: lines.filter((l) => l.kind === 'added').length,
    removed: lines.filter((l) => l.kind === 'removed').length,
  };
}
