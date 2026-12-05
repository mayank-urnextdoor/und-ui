// Render public/apple-touch-icon.png (180px, padded on white) and public/favicon.ico
// (32px PNG inside an ICO container) from public/favicon.svg. Run after changing the logo.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const png = (size, bg) => new Resvg(svg, { fitTo: { mode: 'width', value: size }, background: bg }).render().asPng();

// Apple touch icon: iOS adds no padding and dislikes transparency, so draw on white with a margin.
const inner = png(140, 'rgba(0,0,0,0)').toString('base64');
const touchSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="180" height="180"><rect width="180" height="180" fill="#ffffff"/><image x="20" y="20" width="140" height="140" xlink:href="data:image/png;base64,${inner}"/></svg>`;
writeFileSync(new URL('../public/apple-touch-icon.png', import.meta.url), new Resvg(touchSvg).render().asPng());

const p32 = png(32);
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); // reserved, type icon, 1 image
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt8(0, 8); head.writeUInt8(0, 9);
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(p32.length, 14); head.writeUInt32LE(22, 18);
writeFileSync(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([head, p32]));
console.log('icons written');
