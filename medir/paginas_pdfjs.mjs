// Tamaño, rotación y tiempo de acceso con pdf.js de páginas concretas (sin dibujarlas).
// Uso: node paginas_pdfjs.mjs fichero.pdf 1 500000 999999

import { getDocument } from './node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'fs';
const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(process.argv[2])), verbosity: 1 }).promise;
for (const n of process.argv.slice(3).map(Number)) {
  const t0 = performance.now();
  const p = await doc.getPage(n);
  const v = p.getViewport({ scale: 1 });
  console.log(`página ${n}: ${v.width}x${v.height} rot ${p.rotate}, ${(performance.now()-t0).toFixed(0)} ms`);
}
process.exit(0);
