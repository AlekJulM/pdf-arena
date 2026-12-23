// Adaptador de pdf.js (el motor de Firefox), en Node con @napi-rs/canvas. Protocolo: ver comun.h.
// Uso: node --max-old-space-size=16000 pdfjs.mjs FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]
// Antes: cd medir && npm install

import { getDocument, version } from '../node_modules/pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'fs';
import { pathToFileURL, fileURLToPath } from 'url';

const [fichero, ladoTxt, prefijo, ...paginas] = process.argv.slice(2);
const lado = +ladoTxt;
const ahora = () => performance.now() / 1000;
const evento = o => process.stdout.write(JSON.stringify(o) + '\n');
// Las 14 fuentes estándar (Helvetica...) vienen con pdfjs-dist; sin ellas, pdf.js en Node no dibuja ese texto.
const fuentes = fileURLToPath(new URL('../node_modules/pdfjs-dist/standard_fonts/', import.meta.url));

evento({ paso: 'motor', nombre: 'pdf.js', version });

let t = ahora();
// Los decodificadores de JBIG2, JPEG 2000 y CCITT, el motor ICC y los CMaps van aparte; sin su ruta no los carga.
const deps = d => fileURLToPath(new URL(`../node_modules/pdfjs-dist/${d}/`, import.meta.url));
let doc;
try {
  // Por URL y no con readFileSync: así lee en streaming, como Firefox, y no choca con el límite de 2 GB.
  doc = await getDocument({ url: pathToFileURL(fichero).href, disableFontFace: true, standardFontDataUrl: fuentes,
    wasmUrl: deps('wasm'), iccUrl: deps('iccs'), cMapUrl: deps('cmaps'), cMapPacked: true }).promise;
} catch (e) {
  evento({ paso: 'abrir', error: String(e?.message ?? e) });
  process.exit(1);
}
evento({ paso: 'abrir', s: ahora() - t, paginas: doc.numPages });

let fallos = 0;
for (const p of paginas.map(Number)) {
  if (p < 1 || p > doc.numPages) { evento({ paso: 'pagina', n: p, error: 'la página no existe' }); fallos++; continue; }
  t = ahora();
  try {
    const page = await doc.getPage(p);
    const v1 = page.getViewport({ scale: 1 });  // con /Rotate y /UserUnit aplicados
    const viewport = page.getViewport({ scale: lado / Math.max(v1.width, v1.height) });
    const w = Math.max(1, Math.round(viewport.width)), h = Math.max(1, Math.round(viewport.height));
    const { canvas, context } = doc.canvasFactory.create(w, h);
    await page.render({ canvas, canvasContext: context, viewport }).promise;
    // El lienzo aplaza el dibujo hasta que se leen los píxeles: la lectura entra en la medición.
    const rgba = context.getImageData(0, 0, w, h).data;
    evento({ paso: 'pagina', n: p, s: ahora() - t, pt: [v1.width, v1.height], px: [w, h] });
    const rgb = Buffer.alloc(w * h * 3);
    for (let i = 0, j = 0; i < rgba.length; i += 4, j += 3) {
      // pdf.js deja transparente lo que no pinta: se compone sobre blanco, como en un visor.
      const a = rgba[i + 3] / 255;
      rgb[j] = rgba[i] * a + 255 * (1 - a); rgb[j + 1] = rgba[i + 1] * a + 255 * (1 - a); rgb[j + 2] = rgba[i + 2] * a + 255 * (1 - a);
    }
    fs.writeFileSync(`${prefijo}_p${p}.ppm`, Buffer.concat([Buffer.from(`P6\n${w} ${h}\n255\n`), rgb]));
    page.cleanup();
  } catch (e) {
    evento({ paso: 'pagina', n: p, error: String(e?.message ?? e) });
    fallos++;
  }
}
process.exit(fallos ? 1 : 0);
