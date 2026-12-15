// Mide con pdf.js lo que un visor hace antes de dibujar: abrir, leer el índice y el tamaño de cada página.
// Uso: node --max-old-space-size=16000 estructura_pdfjs.mjs fichero.pdf [max_paginas]

import { getDocument } from './node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'fs';
const file = process.argv[2];
const t = () => performance.now();
const mem = () => (process.memoryUsage().rss/1048576).toFixed(0)+' MB';
let t0 = t();
const data = new Uint8Array(fs.readFileSync(file));
const doc = await getDocument({ data, disableFontFace: true }).promise;
console.log(`abrir: ${((t()-t0)/1000).toFixed(1)} s, ${doc.numPages} páginas, rss ${mem()}`);
t0 = t();
const o = await doc.getOutline();
let n = 0; const walk = a => { for (const x of a||[]) { n++; walk(x.items); } }; walk(o);
console.log(`índice: ${n} entradas en ${((t()-t0)/1000).toFixed(1)} s, rss ${mem()}`);
t0 = t();
const LIM = +process.argv[3] || 1000000; let i = 1;
for (; i <= Math.min(LIM, doc.numPages); i++) {
  const p = await doc.getPage(i); p.getViewport({ scale: 1 });
  if (i % 100000 === 0) console.log(`  ${i} páginas medidas, ${((t()-t0)/1000).toFixed(1)} s, rss ${mem()}`);
}
console.log(`tamaños de ${i-1} páginas: ${((t()-t0)/1000).toFixed(1)} s, rss ${mem()}`);
process.exit(0);
