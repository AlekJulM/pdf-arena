// Dibuja con pdf.js (el motor de Firefox) una página con el lado mayor a un tamaño fijo, como hace un visor al mostrarla.
// Uso: node --max-old-space-size=16000 render_pdfjs.mjs fichero.pdf [página] [lado_px] [salida.png]

import { getDocument } from './node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'fs';
import { pathToFileURL, fileURLToPath } from 'url';
// Las 14 fuentes estándar (Helvetica...) vienen con pdfjs-dist; sin ellas, pdf.js en Node no dibuja ese texto.
const fuentes = fileURLToPath(new URL('./node_modules/pdfjs-dist/standard_fonts/', import.meta.url));
const [file, pagina = '1', lado = '1000', salida] = process.argv.slice(2);
const t = () => performance.now();
const s = t0 => ((t() - t0) / 1000).toFixed(3) + ' s';
const mem = () => (process.memoryUsage().rss / 1048576).toFixed(0) + ' MB';

let t0 = t();
const doc = await getDocument({ url: pathToFileURL(file).href, disableFontFace: true, standardFontDataUrl: fuentes }).promise;
console.log(`abrir: ${s(t0)}, ${doc.numPages} páginas, rss ${mem()}`);

t0 = t();
const page = await doc.getPage(+pagina);
const v1 = page.getViewport({ scale: 1 });
console.log(`cargar página ${pagina}: ${s(t0)} (${v1.width.toFixed(1)} x ${v1.height.toFixed(1)} pt), rss ${mem()}`);

const viewport = page.getViewport({ scale: +lado / Math.max(v1.width, v1.height) });
const { canvas, context } = doc.canvasFactory.create(Math.round(viewport.width), Math.max(1, Math.round(viewport.height)));
t0 = t();
await page.render({ canvas, canvasContext: context, viewport }).promise;
console.log(`renderizar ${canvas.width} x ${canvas.height} px: ${s(t0)}, rss ${mem()}`);
if (salida) fs.writeFileSync(salida, canvas.toBuffer('image/png'));
process.exit(0);
