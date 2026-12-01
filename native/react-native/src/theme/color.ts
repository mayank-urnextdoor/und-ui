/**
 * Mixes two sRGB hex colours (`#rrggbb` or `#rrggbbaa`). `amount` 0 returns `a`, 1 returns `b`.
 * Used for the few state colours the token set does not name (neutral solid hover, status pressed).
 */
export function mixHex(a: string, b: string, amount: number): string {
  const pa = parseHex(a);
  const pb = parseHex(b);
  if (!pa || !pb) return a;
  const t = Math.min(1, Math.max(0, amount));
  const out = pa.map((v, i) => Math.round(v + ((pb[i] ?? v) - v) * t));
  const [r, g, bl, al] = out as [number, number, number, number];
  const hex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${hex(r)}${hex(g)}${hex(bl)}${al === 255 ? '' : hex(al)}`;
}

function parseHex(input: string): [number, number, number, number] | null {
  const m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(input.trim());
  if (!m?.[1]) return null;
  const n = parseInt(m[1], 16);
  const alpha = m[2] ? parseInt(m[2], 16) : 255;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, alpha];
}
