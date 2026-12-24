// Visor de resultados de la arena. Los datos están en datos.js (los genera `python3 medir/arena.py web`) y los textos
// de la interfaz, en i18n/<idioma>.js (es.js es el original; las demás, traducciones con las mismas claves).
'use strict';

const A = window.ARENA;
const E = window.ARENA_ESTABILIDAD || null;
const C = window.ARENA_CONFORMIDAD || null;
const I = window.ARENA_INTERACTIVIDAD || null;
const V = window.ARENA_REALES || null;
const P = window.ARENA_CORRIENTES || null;
const $ = (sel, el = document) => el.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ------------------------------------------------------------------ idioma

const I18N = window.ARENA_I18N || {};
const CLAVE_IDIOMA = 'pdf-arena.idioma';

// Cada idioma tiene su página (la raíz en español, en/ y zh/; las genera `arena.py paginas`), y la página dice cuál
// es y dónde están los ficheros comunes. El idioma no cambia según el navegador: como mucho se sugiere (sugerencia()).
const RAIZ = document.documentElement.dataset.base || '';
const idioma = I18N[document.documentElement.dataset.idioma] ? document.documentElement.dataset.idioma : 'es';
const LEMA = document.title;
const hrefIdioma = k => RAIZ + (k === 'es' ? '' : `${k}/`) + (location.protocol === 'file:' ? 'index.html' : '') + location.hash;
// Los enlaces de antes, con ?lang=en, van a la página de ese idioma.
{
  const q = new URLSearchParams(location.search).get('lang');
  if (q && I18N[q] && q !== idioma) location.replace(hrefIdioma(q));
}
// Imágenes de datos.js (rutas relativas a docs/), desde la carpeta de cada idioma.
const ruta = s => (s && !/^(https?:|\/)/.test(s) ? RAIZ + s : s);
const L = () => I18N[idioma] || I18N.es;

// Texto de la interfaz; si es una función, se llama con los argumentos. Si falta en el idioma, el español.
function t(clave, ...args) {
  let v = (L().ui || {})[clave];
  if (v == null) v = I18N.es.ui[clave];
  if (v == null) return clave;
  return typeof v === 'function' ? v(...args) : v;
}
// Traducción de un texto de los datos (los generan los arneses, en español); si no está, el original.
function td(grupo, id, original) {
  if (idioma === 'es') return original;
  const g = (L().datos || {})[grupo];
  return g && g[id] != null ? g[id] : original;
}

// Motivo de un N/A: los anotados a mano van por texto exacto; los que escribe arena.py, por patrón.
function motivoTr(m) {
  if (!m || idioma === 'es') return m;
  const exacto = td('motivos', m, null);
  if (exacto != null) return exacto;
  let r;
  if ((r = /^El proceso muere con (\S+)$/.exec(m))) return t('motivoSenal', r[1]);
  if ((r = /^Pasa de (\d+) GB de memoria y se corta$/.exec(m))) return t('motivoMemoria', r[1]);
  if ((r = /^Página en blanco\. Avisa: ([\s\S]*)$/.exec(m))) return t('motivoBlancoAvisa', r[1]);
  if (m === 'Página en blanco') return t('motivoBlanco');
  if ((r = /^Termina con código (-?\d+)$/.exec(m))) return t('motivoCodigo', r[1]);
  if ((r = /^El margen y las piezas lisas que van sobre la imagen no salen de su color: no dibuja la página tal como es \(diferencia media (\d+) en la peor zona\)$/.exec(m))) return t('motivoTestigoGiga', r[1]);
  if ((r = /^La manzana más grande no sale con sus guiones en su sitio \(bien en (\d+) de (\d+) tramos\): no hace caso del patrón de guiones o deforma los lados$/.exec(m))) return t('motivoTestigoAbismo', r[1], r[2]);
  if ((r = /^Un cuadro relleno por entero con tiras de un píxel que se tocan no sale macizo \(cobertura ([\d.]+)\): no rellena el path como un todo$/.exec(m))) return t('motivoTestigoOvilloMacizo', r[1]);
  if ((r = /^Un cuadro de tiras de un píxel, una columna sí y otra no, sale más claro \(cobertura ([\d.]+)\): estima la cobertura sin mirar dónde caen las agujas$/.exec(m))) return t('motivoTestigoOvilloRayado', r[1]);
  if ((r = /^Un cuadro de agujas finísimas que se solapan un poco no sale macizo \(cobertura ([\d.]+)\): no rellena el path como un todo$/.exec(m))) return t('motivoTestigoOvilloAgujas', r[1]);
  if ((r = /^Los guiones grandes de la esquina no salen en su sitio \(bien en el (\d+) % de las columnas de la peor banda\): no dibuja el patrón de guiones, solo su proporción$/.exec(m))) return t('motivoTestigoGuiones', r[1]);
  if ((r = /^El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada \(se aleja ([\d.]+) de media\): no usa la fuente del PDF$/.exec(m))) return t('motivoTestigoTextoGlifo', r[1]);
  if ((r = /^La letra diminuta del cuadro testigo de texto sale demasiado clara o no sale \(densidad de tinta ([\d.]+) de la correcta\): no dibuja el texto pequeño$/.exec(m))) return t('motivoTestigoTextoClaro', r[1]);
  if ((r = /^La letra diminuta del cuadro testigo de texto sale demasiado oscura \(densidad de tinta ([\d.]+) de la correcta\): pinta manchas o cajas en vez de los glifos$/.exec(m))) return t('motivoTestigoTextoOscuro', r[1]);
  if ((r = /^La letra diminuta densa y la clara del cuadro testigo de texto salen casi del mismo tono \(contraste ([\d.]+); el correcto, ([\d.]+)\): cambia el texto pequeño por manchas grises$/.exec(m))) return t('motivoTestigoTextoContraste', r[1], r[2]);
  if ((r = /^La hoja grande del cuadro testigo no sale como debe \(se aleja ([\d.]+) de media de la respuesta calculada\)$/.exec(m))) return t('motivoTestigoFractalLejos', r[1]);
  if ((r = /^La hoja grande del cuadro testigo sale borrosa \(nitidez ([\d.]+) de la correcta\): reutiliza una textura pequeña de la forma y la amplía$/.exec(m))) return t('motivoTestigoFractalBorroso', r[1]);
  if ((r = /^Dibuja otra cosa: se aleja ([\d.]+) de media de la respuesta calculada \(más de (\d+)\)$/.exec(m))) return t('motivoLejosRef', r[1], r[2]);
  if ((r = /^Galgo todavía no dibuja la fuente (.+)$/.exec(m))) return t('motivoGalgoFuente', r[1]);
  if ((r = /^No dibuja la página con sus medidas \((\d+) × (\d+) px en vez de (\d+) × (\d+)\)$/.exec(m))) return t('motivoMedidas', r[1], r[2], r[3], r[4]);
  if ((r = /^No dibuja la página al tamaño pedido \((\d+) × (\d+) px, con (\d+) de lado mayor\)$/.exec(m))) return t('motivoTamano', r[1], r[2], r[3]);
  // Veredicto anotado + mensaje del lector (unir() en arena.py).
  const i = m.lastIndexOf('. ');
  if (i > 0) {
    const cabeza = td('motivos', m.slice(0, i), null);
    if (cabeza != null) return `${cabeza}. ${motivoTr(m.slice(i + 2))}`;
  }
  return m;
}

// El poco Markdown de los textos traducidos (código, negrita, enlaces, párrafos y listas), como md_html y md_bloques
// de medir/arena.py. Los enlaces relativos van al repositorio.
function mdHtml(texto) {
  let h = esc(texto);
  h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) =>
    `<a href="${/^https?:\/\//.test(url) ? url : `${A.repo}/blob/main/${url}`}">${txt}</a>`);
}
function mdBloques(texto) {
  return texto.trim().split('\n\n').map(b => {
    const lineas = b.split('\n');
    if (lineas.every(l => /^(- |\d+\. )/.test(l))) {
      const tag = /^\d/.test(lineas[0]) ? 'ol' : 'ul';
      return `<${tag}>${lineas.map(l => `<li>${mdHtml(l.replace(/^(- |\d+\. )/, ''))}</li>`).join('')}</${tag}>`;
    }
    return `<p>${mdHtml(b)}</p>`;
  }).join('\n');
}

// ------------------------------------------------------------------ formatos (los mismos que medir/arena.py)

const coma = (x, dec) => x.toFixed(dec).replace('.', L().num.dec);
const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, L().num.mil);
const pct = x => `${Math.round(x * 100)} %`;

function fmtS(s) {
  if (s < 0.001) return '< 1 ms';
  if (s < 1) return `${Math.round(s * 1000)} ms`;
  if (s < 59.95) return `${coma(s, 1)} s`;
  const r = Math.round(s);
  return `${Math.floor(r / 60)} min ${r % 60} s`;
}
const fmtMB = mb => (mb < 1000 ? `${Math.round(mb)} MB` : `${coma(mb / 1024, 1)} GB`);
const fmtLim = lim => (lim % 60 === 0 ? `> ${lim / 60} min` : `> ${lim} s`);
function fmtPeso(b) {
  if (b == null) return '';
  if (b < 2 ** 20) return `${Math.round(b / 1024)} KB`;
  if (b < 2 ** 30) return `${Math.round(b / 2 ** 20)} MB`;
  return `${coma(b / 2 ** 30, 1)} GB`;
}
function fmtDif(d) {
  if (d == null) return '';
  if (d === 0) return '0';
  return d < 0.1 ? coma(d, 3) : coma(d, 2);
}

// Barra en escala logarítmica, de 1 ms (o 10 MB) al límite.
const barraLog = (v, min, max) => {
  const w = Math.max(0.02, Math.min(1, Math.log(v / min) / Math.log(max / min)));
  return `<span class="barra" aria-hidden="true"><i style="width:${(w * 100).toFixed(1)}%"></i></span>`;
};

// ------------------------------------------------------------------ estado

const SESIONES = A.pruebas.flatMap(p => p.sesiones.map(s => ({ ...s, pdf: p.id })));
const nombreLector = Object.fromEntries(A.lectores.map(l => [l.id, l.nombre]));
const REPOS = Object.fromEntries(A.lectores.map(l => [l.id, l.repo]));
const nombrePrueba = id => td('nombres', id, id);
const notaLector = l => td('notas', l.id, l.nota);
// Nombre del lector, con enlace al repositorio de su motor si se sabe, y, si lo aportó alguien a la arena, su autor
// con enlace a GitHub (o a X, si el autor viene como '@usuario': hay quien prefiere no dar su GitHub).
const enlaceAutor = a => a.startsWith('@')
  ? `https://x.com/${encodeURIComponent(a.slice(1))}` : `https://github.com/${encodeURIComponent(a)}`;
const conAutor = l => {
  const repo = REPOS[l.id] || l.repo;
  const nombre = repo
    ? `<a class="motor" href="${esc(repo)}" target="_blank" rel="noopener" title="${esc(t('irRepo'))}">${esc(l.nombre)}</a>`
    : esc(l.nombre);
  return nombre + (l.autor
    ? ` <a class="autor" href="${enlaceAutor(l.autor)}" target="_blank" rel="noopener">(${esc(l.autor)})</a>` : '');
};
// Lectores con emoji (ver EMOJI en medir/arena.py): cada celda de resultados lleva el emoji, y el valor medido va en el título.
const plano = h => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent.trim(); };
const celdaEmoji = (l, titulo = '', css = 'centro') =>
  `<td class="${css} emoji" title="${esc(titulo === '—' ? t('sinMedir') : titulo)}"><span role="img" aria-label="${esc(t('emojiAria'))}">${esc(l.emoji)}</span></td>`;
const res = (l, pdf, ses) => A.resultados[`${l}:${pdf}:${ses}`];
const titulo = s => (s.id === 'zoom' ? t('pagZoomCorta') : t('pagCorta', miles(s.pagina)));
const tituloSesion = s => (idioma === 'es' ? s.titulo : t('sesionTitulo', s.id, miles(s.pagina)));
const textoSesion = s => td('sesiones', s.id, s.texto);
const ordenTexto = (a, b) => a.localeCompare(b, L().locale);

const CLAVE = 'pdf-arena.ocultos';
let ocultos = new Set();
try { ocultos = new Set(JSON.parse(localStorage.getItem(CLAVE) || '[]')); } catch (_) { /* sin almacenamiento */ }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify([...ocultos])); } catch (_) { /* nada */ } };
const visibles = () => A.lectores.filter(l => !ocultos.has(l.id));

let metrica = 'pagina';
let radarModo = 'media'; // el radar del Resumen arranca en Top 5 por Media ('media'|'rend'|'fid'|'estab'|'conf'|'todos')
const radarOcultos = new Set(); // lectores tachados en la leyenda del radar
const orden = {}; // por tabla: { col, asc }

// ------------------------------------------------------------------ celdas

// Un paso (abrir o dibujar): clase css, html y clave para ordenar.
function paso(r, cual) {
  if (!r) return { css: 'lim', html: '—', clave: 4e9 };
  const clase = cual === 'abrir' ? r.clase_abrir : r.clase;
  const s = cual === 'abrir' ? r.abrir : r.pagina;
  const motivo = motivoTr(cual === 'abrir' ? r.motivo_abrir : r.motivo);
  if (clase === 'ok') return { css: '', html: fmtS(s), clave: s, ok: true, s };
  if (clase === 'limite') return { css: 'lim', html: fmtLim(r.limite), clave: 2e9 };
  return {
    css: 'na', motivo,
    html: `<span class="etiqueta-na" title="${esc(motivo)}">N/A</span>${s != null ? ` <span class="lim">(${fmtS(s)})</span>` : ''}`,
    clave: 1e9 + (s ?? 5e8),
  };
}

function acumulado(r, cual) {
  if (!r) return { css: 'lim', html: '—', clave: 4e9 };
  const v = cual === 'cpu' ? r.cpu : r.rss_mb;
  const txt = cual === 'cpu' ? fmtS(v) : fmtMB(v);
  return { css: r.cortado ? 'lim' : '', html: (r.cortado ? '≥ ' : '') + txt, clave: v, ok: r.clase === 'ok', v };
}

const METRICAS = {
  pagina: { nombre: () => t('dibujar'), celda: r => paso(r, 'pagina') },
  abrir: { nombre: () => t('abrir'), celda: r => paso(r, 'abrir') },
  rss_mb: { nombre: () => t('memoria'), celda: r => acumulado(r, 'rss_mb') },
  cpu: { nombre: () => 'CPU', celda: r => acumulado(r, 'cpu') },
};

function cabeceraOrdenable(id, col, texto, css = '') {
  const o = orden[id];
  const sort = o && o.col === col ? (o.asc ? 'ascending' : 'descending') : 'none';
  return `<th class="${css}" aria-sort="${sort}" scope="col"><button class="ordena" data-tabla="${id}" data-col="${col}">${texto}</button></th>`;
}

function ordenar(id, filas, porDefecto) {
  const o = orden[id] || porDefecto;
  const signo = o.asc ? 1 : -1;
  return filas.slice().sort((a, b) => {
    const x = a.claves[o.col], y = b.claves[o.col];
    if (typeof x === 'string') return signo * ordenTexto(x, y);
    return signo * (x - y) || a.indice - b.indice;
  });
}

function mini(src, r, lector, sesion, extra = '') {
  if (!src) return `<span class="sin-imagen">${t('sinImagen')}</span>`;
  const na = r && r.clase === 'na' ? ' na' : '';
  return `<button class="mini${na}${extra}" data-lector="${esc(lector)}" data-pdf="${esc(sesion.pdf)}" data-ses="${esc(sesion.id)}" aria-label="${esc(t('verDibujo', nombreLector[lector] || lector))}"><img src="${esc(ruta(src))}" alt="" loading="lazy"></button>`;
}

// El dibujo correcto cambia con la semilla: quien se midió con otra lleva al lado su propia respuesta.
function conSuRef(html, r, sesion, lector) {
  if (!r) return html;
  const suya = (A.lectores.find(l => l.id === lector) || {}).semilla;
  if (!r.referencia) {
    return suya == null || suya === A.semilla || !r.imagen ? html
      : `<span class="con-semilla">${html}<small>${esc(t('otraSemilla', suya))}</small></span>`;
  }
  const titulo = `${t('refSuya')} · ${nombrePrueba(sesion.pdf)}`;
  return `<span class="par">${html}<span><button class="mini ver-ref suya" data-src="${esc(ruta(r.referencia))}" data-titulo="${esc(titulo)}" aria-label="${esc(titulo)}"><img src="${esc(ruta(r.referencia))}" alt="" loading="lazy"></button><small>${esc(t('refSuya'))}</small></span></span>`;
}

const sinLectores = () => `<p class="meta">${t('sinLectores')}</p>`;
const metaRonda = () => `<p class="meta">${t('metaRonda', esc(A.actualizado), A.lectores.filter(l => l.semilla != null).length, esc(A.maquina), A.semilla)}</p>`;

// ------------------------------------------------------------------ secciones

// Cuántas pruebas de cada eje supera un lector (o null si ese eje no lo mide).
const rendBien = l => SESIONES.filter(s => (res(l.id, s.pdf, s.id) || {}).clase === 'ok').length;
const estBien = l => {
  if (!E || !E.lectores.some(x => x.id === l.id)) return null;
  return E.casos.filter(c => { const e = estEfectivo((E.resultados[l.id] || {})[c.id]); return e && e.estable; }).length;
};
const confBien = l => {
  if (!C || !C.lectores.some(x => x.id === l.id)) return null;
  return C.pruebas.filter(p => { const c = (C.resultados[l.id] || {})[p.id]; return c && c.clase === 'bien'; }).length;
};
// Fidelidad: cómo de cerca de la respuesta correcta dibuja, en todas las páginas que tienen una. Cada una vale
// max(0, 1 - dif/FID_D) si se dibujó bien, y cero si no (error, cierre, límite o N/A): no dibujar no puede salir
// mejor que dibujar mal. No depende de lo que tarde, mientras llegue a tiempo.
const SES_REF = SESIONES.filter(s => s.referencia);
const FID_D = 16;
const fidBien = l => {
  if (l.emoji || !SES_REF.length) return null;
  const rs = SES_REF.map(s => res(l.id, s.pdf, s.id)).filter(Boolean);
  if (!rs.length) return null;
  const buenas = rs.filter(r => r.clase === 'ok' && r.dif != null);
  return { media: buenas.reduce((a, r) => a + Math.max(0, 1 - r.dif / FID_D), 0) / SES_REF.length, att: buenas.length };
};
// Interactividad: nota 0..1 (media de scroll/salto/zoom/gigante), calculada por interactividad.py.
const interBien = l => (I && I.resultados[l.id]) ? I.resultados[l.id].inter : null;
// PDFs reales: qué parte de las páginas juzgadas dibuja como los lectores maduros (reales.py). A cada juez y a sus
// derivados se les juzga con los otros tres, así que el total de cada uno puede ser menor.
const realBien = l => {
  const r = V && V.resultados[l.id];
  return r && r.juzgadas ? { bien: r.cuenta.bien || 0, tot: r.juzgadas, media: (r.cuenta.bien || 0) / r.juzgadas } : null;
};

// Páginas corrientes: cuántas dibuja como la respuesta calculada (paginas_corrientes.py).
const corrBien = l => {
  const r = P && P.resultados[l.id];
  return r ? r.cuenta.bien || 0 : null;
};

// Un color por lector, repartido por el círculo cromático.
const colorLector = (i, n) => `hsl(${Math.round(i * 330 / Math.max(1, n))} 68% 55%)`;

// Los ejes del radar, en orden alrededor del círculo (empezando arriba, en sentido horario).
// `frac` de cada fila trae una fracción 0..1 por cada `key`.
const ejesRadar = () => [
  { key: 'rend', label: t('ejeRend') },
  ...(C ? [{ key: 'conf', label: t('ejeConf') }] : []),
  ...(I ? [{ key: 'inter', label: t('ejeInter') }] : []),
  { key: 'fid', label: t('ejeFid') },
  ...(P ? [{ key: 'corr', label: t('ejeCorr') }] : []),
  ...(V ? [{ key: 'real', label: t('ejeReal') }] : []),
  ...(E ? [{ key: 'estab', label: t('ejeEstab') }] : []),
];

// Radar de N ejes con un polígono por lector. `filas` ya viene ordenada y con `frac` (0..1 por eje).
function radarPanorama(filas) {
  const ejes = ejesRadar(), m = ejes.length;
  const cx = 175, cy = 145, R = 94;
  const dir = i => { const a = (-90 + i * 360 / m) * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; };
  const pt = (i, f) => { const [dx, dy] = dir(i); return [(cx + R * f * dx).toFixed(1), (cy + R * f * dy).toFixed(1)]; };
  const polyAt = f => ejes.map((ej, i) => pt(i, typeof f === 'number' ? f : (f[ej.key] || 0)).join(',')).join(' ');
  const rings = [0.25, 0.5, 0.75, 1].map(v => `<polygon class="radar-linea${v === 1 ? '' : ' b'}" points="${polyAt(v)}"/>`).join('');
  const spokes = ejes.map((_, i) => { const [x, y] = pt(i, 1); return `<line class="radar-linea" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; }).join('');
  const n = filas.length;
  const areas = filas.map((f, i) => {
    if (radarOcultos.has(f.l.id)) return '';
    const col = colorLector(i, n);
    return `<polygon class="radar-poly" data-id="${f.l.id}" points="${polyAt(f.frac)}" fill="${col}" fill-opacity="0.05" stroke="${col}" stroke-width="1.5" stroke-opacity="0.92" stroke-linejoin="round"><title>${esc(f.l.nombre)} · ${pct(f.m)}</title></polygon>`;
  }).join('');
  const labels = ejes.map((ej, i) => {
    const [dx, dy] = dir(i);
    const lx = (cx + (R + 12) * dx).toFixed(1);
    const ly = (cy + (R + 12) * dy + (dy > 0.25 ? 9 : dy < -0.25 ? -3 : 4)).toFixed(1);
    const anchor = dx < -0.25 ? 'end' : dx > 0.25 ? 'start' : 'middle';
    return `<text class="radar-ejes" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(ej.label)}</text>`;
  }).join('');
  const svg = `<svg viewBox="0 0 350 300" class="radar-uno-svg" role="img" aria-label="${esc(t('radarAria'))}">
    ${rings}${spokes}${areas}${labels}
  </svg>`;
  const leg = `<ul class="radar-leg">${filas.map((f, i) =>
    `<li class="radar-leg-it${radarOcultos.has(f.l.id) ? ' tachado' : ''}" data-radar-lector="${f.l.id}" title="${esc(t('radarLeyendaTitulo'))}"><button type="button" aria-pressed="${!radarOcultos.has(f.l.id)}"><i style="background:${colorLector(i, n)}"></i>${esc(f.l.nombre)} <span>${pct(f.m)}</span></button></li>`).join('')}</ul>`;
  return `<div class="radar-uno-wrap"><div class="radar-uno">${svg}</div>${leg}</div>`;
}

function seccionResumen() {
  const ls = visibles();
  const id = 'resumen';
  const RTOT = SESIONES.length, ETOT = E ? E.casos.length : 0, CTOT = C ? C.pruebas.length : 0, PTOT = P ? P.paginas : 0;
  const nEjes = ejesRadar().length;
  // Celda de un eje: la fracción N/total, o — si no lo mide, o el emoji si el lector no se mide.
  const celdaEje = (n, tot, href) => n == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro bien"><a href="${href}">${n}/${tot}</a></td>`;
  // Celda de fidelidad: porcentaje de cercanía a la respuesta correcta (lo que no dibuja bien vale cero).
  const celdaFid = fn => fn == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro media" title="${esc(t('fidTitulo', fn.att, SES_REF.length))}">${pct(fn.media)}</td>`;
  // Celda de interactividad: porcentaje (nota media de fluidez al desplazarse y ampliar).
  const celdaInter = iv => iv == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro media"><a href="#interactividad" title="${esc(t('interTitulo'))}">${pct(iv)}</a></td>`;
  // Celda de PDFs reales: porcentaje de páginas dibujadas como los maduros.
  const celdaReal = v => v == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro media"><a href="#reales" title="${esc(t('realTitulo', v.bien, v.tot))}">${pct(v.media)}</a></td>`;
  // Nota: la media de los ejes de lucimiento, multiplicada por lo básico (la media de páginas corrientes y PDFs reales).
  // Dibujar una página normal es la condición para que lo demás cuente, no un mérito más que se compense corriendo.
  const promedio = xs => { const p = xs.filter(x => x != null); return p.length ? p.reduce((a, b) => a + b, 0) / p.length : null; };
  const nota = (r, e, c, fn, iv, v, co) => {
    const luce = promedio([r == null ? null : r / RTOT, e == null ? null : e / ETOT, c == null ? null : c / CTOT,
                           fn == null ? null : fn.media, iv]);
    const basico = promedio([v == null ? null : v.media, co == null ? null : co / PTOT]);
    return luce == null ? { m: null } : { m: luce * (basico == null ? 1 : basico), luce, basico };
  };
  const filas = ls.map((l, indice) => {
    const r = l.emoji ? null : rendBien(l);
    const e = estBien(l), c = confBien(l), fn = fidBien(l), iv = interBien(l), v = realBien(l), co = corrBien(l);
    const { m, luce, basico } = nota(r, e, c, fn, iv, v, co);
    const claves = {
      lector: l.nombre,
      media: m == null ? 2 : -m,
      rend: r == null ? 1 : -r,
      est: e == null ? 1 : -e,
      conf: c == null ? 1 : -c,
      fid: fn == null ? 1 : -fn.media,
      inter: iv == null ? 1 : -iv,
      real: v == null ? 1 : -v.media,
      corr: co == null ? 1 : -co,
    };
    const frac = { rend: (r || 0) / RTOT, estab: E ? (e || 0) / ETOT : 0, conf: C ? (c || 0) / CTOT : 0,
                   fid: fn ? fn.media : 0, inter: iv != null ? iv : 0, real: v ? v.media : 0, corr: P ? (co || 0) / PTOT : 0 };
    return { l, r, e, c, fn, iv, v, co, m, luce, basico, frac, claves, indice };
  });
  const ordenadas = ordenar(id, filas, { col: 'media', asc: true });
  const sm = t('sinMedir');
  const cuerpo = ordenadas.map(f => `<tr>
      <td class="izq lector fija">${conAutor(f.l)}</td>
      ${f.m == null ? celdaEmoji(f.l, sm) : `<td class="centro media"${f.basico == null ? '' : ` title="${esc(t('notaTitulo', pct(f.luce), pct(f.basico)))}"`}>${pct(f.m)}</td>`}
      ${P ? (f.l.emoji ? celdaEmoji(f.l, sm) : celdaEje(f.co, PTOT, '#corrientes')) : ''}
      ${V ? (f.l.emoji ? celdaEmoji(f.l, sm) : celdaReal(f.v)) : ''}
      ${f.l.emoji ? celdaEmoji(f.l, sm) : celdaEje(f.r, RTOT, '#rendimiento')}
      ${I ? (f.l.emoji ? celdaEmoji(f.l, sm) : celdaInter(f.iv)) : ''}
      ${f.l.emoji ? celdaEmoji(f.l, sm) : celdaFid(f.fn)}
      ${E ? celdaEje(f.e, ETOT, '#estabilidad') : ''}
      ${C ? celdaEje(f.c, CTOT, '#conformidad') : ''}
    </tr>`).join('');
  // Unas cifras que se mantienen solas al cambiar la ronda.
  const cifras = {
    I: !!I, E: !!E, C: !!C, RTOT, ETOT, CTOT, nEjes,
    maxRend: Math.max(0, ...A.lectores.map(l => (l.emoji ? 0 : rendBien(l)))),
    maxFid: pct(Math.max(0, ...A.lectores.map(l => { const fn = fidBien(l); return fn ? fn.media : 0; }))),
    maxInter: pct(Math.max(0, ...A.lectores.map(l => interBien(l) || 0))),
    confPlenos: C ? A.lectores.filter(l => confBien(l) === CTOT).length : 0,
    estPlenos: E ? A.lectores.filter(l => estBien(l) === ETOT).length : 0,
  };
  return `
    <h1>${t('navResumen')}</h1>
    ${metaRonda()}
    <div class="entrada">
      <p>${t('resumenIntro', nEjes)}</p>
      <p>${t('notaExplica')}</p>
      <p class="formula">${t('notaFormula')}</p>
      ${P || V ? `<p>${t('resumenBasico')}</p>
      <ul>
        ${P ? `<li>${t('resumenCorr', PTOT)}</li>` : ''}
        ${V ? `<li>${t('resumenReal', V.juzgadas)}</li>` : ''}
      </ul>` : ''}
      <p>${t('resumenResto')}</p>
      <ul>
        <li>${t('resumenRend', RTOT)}</li>
        ${I ? `<li>${t('resumenInter')}</li>` : ''}
        <li>${t('resumenFid')}</li>
        ${E ? `<li>${t('resumenEstab', ETOT)}</li>` : ''}
        ${C ? `<li>${t('resumenConf', CTOT)}</li>` : ''}
      </ul>
      <p class="meta">${t('resumenCifras', cifras)}</p>
    </div>
    ${ls.length ? (() => {
      const conDatos = ordenadas.filter(f => f.m != null);
      const hayTop = conDatos.length > 5;
      const modo = hayTop ? radarModo : 'todos';
      const valor = {
        media: f => f.m,
        rend: f => f.r == null ? -1 : f.r,
        inter: f => f.iv == null ? -1 : f.iv,
        fid: f => f.fn ? f.fn.media : -1,
        real: f => f.v ? f.v.media : -1,
        corr: f => f.co == null ? -1 : f.co,
        estab: f => f.e == null ? -1 : f.e,
        conf: f => f.c == null ? -1 : f.c,
      };
      const mostrados = modo === 'todos' || !valor[modo]
        ? conDatos
        : conDatos.slice().sort((a, b) => valor[modo](b) - valor[modo](a)).slice(0, 5);
      const modos = [
        { id: 'media', label: t('media') },
        { id: 'rend', label: t('ejeRend') },
        ...(I ? [{ id: 'inter', label: t('ejeInter') }] : []),
        { id: 'fid', label: t('ejeFid') },
        ...(P ? [{ id: 'corr', label: t('ejeCorr') }] : []),
        ...(V ? [{ id: 'real', label: t('ejeReal') }] : []),
        ...(E ? [{ id: 'estab', label: t('ejeEstab') }] : []),
        ...(C ? [{ id: 'conf', label: t('ejeConf') }] : []),
      ];
      const posiciones = ejesRadar().map(e => e.label).join(' · ');
      return `<p class="meta">${t('radarExplica', posiciones)}</p>
    ${hayTop ? `<div class="radar-ctrl">
      <span class="radar-ctrl-et">${t('top5')}</span>
      <div class="selector" role="group" aria-label="${esc(t('radarSelectorAria'))}">
        ${modos.map(mo => `<button type="button" data-radar="${mo.id}" aria-pressed="${modo === mo.id}">${mo.label}</button>`).join('')}
        <button type="button" data-radar="todos" aria-pressed="${modo === 'todos'}">${t('verTodos')}</button>
      </div>
    </div>` : ''}
    ${radarPanorama(mostrados)}`;
    })() : ''}
    ${ls.length ? `<div class="desliza"><table class="resumen panorama">
      <thead>
        <tr>
          ${cabeceraOrdenable(id, 'lector', t('lector'), 'izq fija')}
          ${cabeceraOrdenable(id, 'media', t('media'), 'centro')}
          ${P ? cabeceraOrdenable(id, 'corr', t('ejeCorr'), 'centro') : ''}
          ${V ? cabeceraOrdenable(id, 'real', t('ejeReal'), 'centro') : ''}
          ${cabeceraOrdenable(id, 'rend', t('ejeRend'), 'centro')}
          ${I ? cabeceraOrdenable(id, 'inter', t('ejeInter'), 'centro') : ''}
          ${cabeceraOrdenable(id, 'fid', t('ejeFid'), 'centro')}
          ${E ? cabeceraOrdenable(id, 'est', t('ejeEstab'), 'centro') : ''}
          ${C ? cabeceraOrdenable(id, 'conf', t('ejeConf'), 'centro') : ''}
        </tr>
      </thead>
      <tbody>${cuerpo}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li><span class="bien" style="padding:0 .3em">N/M</span> ${t('leyResumenNM')} · <span class="lim">—</span> ${t('leyResumenNoMide')}</li>
      <li>${t('leyResumenFid')}</li>
      ${I ? `<li>${t('leyResumenInter')}</li>` : ''}
      ${V ? `<li>${t('leyResumenReal')}</li>` : ''}
      <li>${t('leyResumenMedia')}</li>
    </ul>`;
}

function seccionRendimiento() {
  const ls = visibles();
  const id = `rendimiento:${metrica}`;
  const m = METRICAS[metrica];
  const filas = ls.map((l, indice) => {
    const celdas = SESIONES.map(s => m.celda(res(l.id, s.pdf, s.id)));
    const bien = SESIONES.filter(s => (res(l.id, s.pdf, s.id) || {}).clase === 'ok').length;
    const claves = { lector: l.nombre, bien: -bien };
    celdas.forEach((c, i) => { claves[`s${i}`] = c.clave; });
    // Desempate del orden por defecto: suma de lo que tarda en lo que dibuja bien.
    claves.bien = -bien * 1e7 + SESIONES.reduce((acc, s) => { const r = res(l.id, s.pdf, s.id); return acc + (r && r.clase === 'ok' ? r.pagina : 0); }, 0);
    return { l, celdas, bien, claves, indice };
  });
  // La mejor celda de cada columna, entre los que dibujan bien.
  const mejor = SESIONES.map((s, i) => {
    const vals = filas.map(f => f.celdas[i]).filter(c => c.ok).map(c => c.s ?? c.v);
    return vals.length ? Math.min(...vals) : null;
  });
  const ordenadas = ordenar(id, filas, { col: 'bien', asc: true });
  const cab2 = SESIONES.map((s, i) => {
    const p = A.pruebas.find(x => x.id === s.pdf);
    return p.sesiones.length === 1 ? '' : cabeceraOrdenable(id, `s${i}`, titulo(s));
  }).join('');
  const cuerpo = ordenadas.map(f => `<tr>
      <td class="izq lector fija">${conAutor(f.l)}</td>
      ${f.l.emoji ? celdaEmoji(f.l, `${f.bien}/${SESIONES.length}`, 'bien') : `<td class="bien">${f.bien}/${SESIONES.length}</td>`}
      ${f.celdas.map((c, i) => {
        if (f.l.emoji) return celdaEmoji(f.l, c.css === 'na' ? `N/A: ${c.motivo}` : plano(c.html));
        const v = c.s ?? c.v;
        const best = c.ok && mejor[i] != null && v === mejor[i] ? ' mejor' : '';
        // En la matriz, los N/A llevan la etiqueta y, si terminó, el tiempo entre paréntesis debajo; el motivo va en el título.
        if (c.css === 'na') {
          const r = res(f.l.id, SESIONES[i].pdf, SESIONES[i].id);
          const s = metrica === 'abrir' ? r.abrir : r.pagina;
          const tt = s != null ? `<br><span class="lim">(${fmtS(s)})</span>` : '';
          return `<td class="na" title="${esc(c.motivo)}"><span class="etiqueta-na">N/A</span>${tt}</td>`;
        }
        return `<td class="${c.css}${best}">${c.html}</td>`;
      }).join('')}
    </tr>`).join('');

  // En las sesiones únicas la cabecera ordenable va en la primera fila (rowspan).
  const cab1Ord = A.pruebas.map(p => {
    if (p.sesiones.length > 1) return `<th scope="colgroup" colspan="${p.sesiones.length}" class="centro"><a href="#${p.id}">${esc(nombrePrueba(p.id))}</a></th>`;
    const i = SESIONES.findIndex(s => s.pdf === p.id);
    const o = orden[id];
    const sort = o && o.col === `s${i}` ? (o.asc ? 'ascending' : 'descending') : 'none';
    return `<th scope="col" rowspan="2" aria-sort="${sort}"><a href="#${p.id}">${esc(nombrePrueba(p.id))}</a><br><button class="ordena" data-tabla="${id}" data-col="s${i}">${t('pagCorta', 1)}</button></th>`;
  }).join('');

  const leyendas = { pagina: 'leyDibujar', abrir: 'leyAbrir', rss_mb: 'leyMemoria', cpu: 'leyCpu' };
  const lim = fmtLim(A.limite).slice(2);

  return `
    <h1>${t('navRendimiento')}</h1>
    ${metaRonda()}
    <div class="entrada">
      <p>${t('rendIntro1', A.lados, lim, A.memoria_gb)}</p>
      <p>${t('rendIntro2')}</p>
    </div>
    <div class="selector" role="group" aria-label="${esc(t('queMostrar'))}">
      ${Object.entries(METRICAS).map(([k, v]) => `<button type="button" data-metrica="${k}" aria-pressed="${k === metrica}">${v.nombre()}</button>`).join('')}
    </div>
    <p class="meta">${t(leyendas[metrica])}</p>
    ${ls.length ? `<div class="desliza"><table class="resumen">
      <thead>
        <tr>${cabeceraOrdenable(id, 'lector', t('lector'), 'izq fija').replace('scope="col"', 'scope="col" rowspan="2"')}${cabeceraOrdenable(id, 'bien', t('bien')).replace('scope="col"', 'scope="col" rowspan="2"')}${cab1Ord}</tr>
        <tr>${cab2}</tr>
      </thead>
      <tbody>${cuerpo}</tbody>
    </table></div>` : sinLectores()}
    ${leyenda()}`;
}

function leyenda() {
  return `<ul class="leyenda">
    <li><span class="etiqueta-na">N/A</span> ${t('leyNA')}</li>
    <li><span class="lim">${esc(fmtLim(A.limite))}</span> ${t('leyLimite')}</li>
    <li><span class="lim">≥</span> ${t('leyCortado')}</li>
    <li><span class="lim">—</span> ${t('sinMedir')}</li>
    <li><span style="color:var(--mejor);font-weight:650">${t('verde')}</span> ${t('leyMejor')}</li>
  </ul>`;
}

function seccionPrueba(p) {
  const ls = visibles();
  const bloques = p.sesiones.map(s => {
    const ses = { ...s, pdf: p.id };
    const id = `${p.id}:${s.id}`;
    const conRef = !!s.referencia;
    const filas = ls.map((l, indice) => {
      const r = res(l.id, p.id, s.id);
      const pag = paso(r, 'pagina'), abr = paso(r, 'abrir');
      const cpu = acumulado(r, 'cpu'), mem = acumulado(r, 'rss_mb');
      const dif = r && r.dif != null ? r.dif : null;
      return { l, r, pag, abr, cpu, mem, dif, indice,
        claves: { lector: l.nombre, pagina: pag.clave, abrir: abr.clave, cpu: cpu.clave, rss: mem.clave, dif: dif ?? 1e9 } };
    });
    const min = f => { const v = filas.map(f).filter(x => x != null); return v.length ? Math.min(...v) : null; };
    const mPag = min(f => (f.pag.ok ? f.pag.s : null));
    const mAbr = min(f => (f.abr.ok ? f.abr.s : null));
    const mCpu = min(f => (f.pag.ok && !f.r.cortado ? f.r.cpu : null));
    const mMem = min(f => (f.pag.ok && !f.r.cortado ? f.r.rss_mb : null));
    const mDif = min(f => f.dif);
    const ordenadas = ordenar(id, filas, { col: 'pagina', asc: true });
    const lim = A.limite;
    const nota = l => { const n = notaLector(l); return n ? `<small>${esc(n)}</small>` : ''; };
    const cuerpo = ordenadas.map(f => {
      const r = f.r;
      if (f.l.emoji) {
        const tt = x => (x.motivo ? `${plano(x.html)}: ${x.motivo}` : plano(x.html));
        return `<tr>
        <td class="izq lector">${conAutor(f.l)}${nota(f.l)}</td>
        ${celdaEmoji(f.l, !r ? t('sinMedir') : r.imagen ? t('imagenOculta') : t('sinImagen'))}
        ${celdaEmoji(f.l, tt(f.pag))}${celdaEmoji(f.l, tt(f.abr))}${celdaEmoji(f.l, plano(f.cpu.html))}${celdaEmoji(f.l, plano(f.mem.html))}
        ${conRef ? celdaEmoji(f.l, plano(fmtDif(f.dif))) : ''}
      </tr>`;
      }
      const celdaPag = f.pag.ok
        ? `<td class="${f.pag.s === mPag ? 'mejor' : ''}">${f.pag.html}${barraLog(Math.max(f.pag.s, 0.001), 0.001, lim)}</td>`
        : `<td class="${f.pag.css}">${f.pag.html}${f.pag.motivo ? `<span class="motivo">${esc(f.pag.motivo)}</span>` : ''}</td>`;
      const celdaAbr = f.abr.ok
        ? `<td class="${f.abr.s === mAbr ? 'mejor' : ''}">${f.abr.html}</td>`
        : `<td class="${f.abr.css}"${f.abr.motivo ? ` title="${esc(f.abr.motivo)}"` : ''}>${f.abr.html}</td>`;
      const best = (cond) => (cond ? ' mejor' : '');
      return `<tr>
        <td class="izq lector">${conAutor(f.l)}${nota(f.l)}</td>
        <td class="centro">${r ? conSuRef(mini(r.imagen, r, f.l.id, ses), r, ses, f.l.id) : `<span class="sin-imagen">${t('sinMedir')}</span>`}</td>
        ${celdaPag}
        ${celdaAbr}
        <td class="${f.cpu.css}${best(r && f.pag.ok && !r.cortado && r.cpu === mCpu)}">${f.cpu.html}</td>
        <td class="${f.mem.css}${best(r && f.pag.ok && !r.cortado && r.rss_mb === mMem)}">${f.mem.html}${r ? barraLog(Math.max(r.rss_mb, 10), 10, A.memoria_gb * 1024) : ''}</td>
        ${conRef ? `<td class="${best(f.dif != null && f.dif === mDif)}">${fmtDif(f.dif)}</td>` : ''}
      </tr>`;
    }).join('');
    const nomP = nombrePrueba(p.id), tSes = tituloSesion(s);
    const refFig = conRef
      ? `<figure class="referencia"><button class="ver-ref" data-src="${esc(ruta(s.referencia))}" data-titulo="${esc(t('refTitulo', nomP, tSes))}"><img src="${esc(ruta(s.referencia))}" alt="${esc(t('refAlt', nomP, tSes))}"></button>
          <figcaption>${t('refPie', `<a href="${esc(A.repo)}/blob/main/medir/referencia.py">medir/referencia.py</a>`)}${filas.some(f => f.r && f.r.referencia) ? ` ${t('refOtras', A.semilla)}` : ''}</figcaption></figure>`
      : `<figure class="referencia"><div class="vacia">${t('sinRef')}</div>
          <figcaption>${t('sinRefPie')}${ls.some(l => l.semilla != null && l.semilla !== A.semilla) ? ` ${t('sinRefOtras', A.semilla)}` : ''}</figcaption></figure>`;
    return `
      ${p.sesiones.length > 1 ? `<h2 id="${p.id}-${s.id}">${esc(tSes)}</h2>` : `<h2>${t('resultados')}</h2>`}
      <p class="meta">${esc(textoSesion(s))}</p>
      <div class="sesion">
        ${refFig}
        ${ls.length ? `<div class="desliza"><table>
          <thead><tr>
            ${cabeceraOrdenable(id, 'lector', t('lector'), 'izq')}
            <th scope="col" class="centro">${t('dibujo')}</th>
            ${cabeceraOrdenable(id, 'pagina', t('dibujar'))}
            ${cabeceraOrdenable(id, 'abrir', t('abrir'))}
            ${cabeceraOrdenable(id, 'cpu', 'CPU')}
            ${cabeceraOrdenable(id, 'rss', t('memoria'))}
            ${conRef ? cabeceraOrdenable(id, 'dif', `<span title="${esc(t('difTitulo'))}">${t('diferencia')}</span>`) : ''}
          </tr></thead>
          <tbody>${cuerpo}</tbody>
        </table></div>` : sinLectores()}
      </div>`;
  }).join('');
  const generar = `python3 generar.py ${p.id} --semilla ${A.semilla}`;
  const descripcion = idioma === 'es' ? p.descripcion : (td('monstruos', p.id, null) != null ? mdHtml(td('monstruos', p.id, '')) : p.descripcion);
  return `
    <h1 class="fichero">${esc(nombrePrueba(p.id))}</h1>
    <p class="meta"><code>${esc(p.fichero)}</code>${p.peso ? ` · ${fmtPeso(p.peso)}` : ''} · ${t('paraGenerar')} <code>${esc(generar)}</code></p>
    <p class="entrada">${descripcion}</p>
    ${bloques}
    ${leyenda()}
    <p class="meta">${t('pruebaPie', fmtLim(A.limite).slice(2), A.memoria_gb)}</p>`;
}

function seccionDibujos() {
  const ls = visibles();
  const cab = SESIONES.map(s => `<th scope="col" class="izq"><a href="#${s.pdf}">${esc(nombrePrueba(s.pdf))}</a><br><span class="lim">${titulo(s)}</span></th>`).join('');
  const ref = SESIONES.map(s => `<td>${s.referencia
    ? `<button class="mini ver-ref" data-src="${esc(ruta(s.referencia))}" data-titulo="${esc(t('refTitulo', nombrePrueba(s.pdf), titulo(s)))}" aria-label="${esc(t('refTitulo', nombrePrueba(s.pdf), titulo(s)))}"><img src="${esc(ruta(s.referencia))}" alt="" loading="lazy"></button>`
    : `<span class="sin-imagen">${t('noCalculable')}</span>`}</td>`).join('');
  const filas = ls.map(l => `<tr><td class="izq lector fija">${conAutor(l)}</td>${SESIONES.map(s => {
    const r = res(l.id, s.pdf, s.id);
    if (l.emoji) return celdaEmoji(l, !r ? t('sinMedir') : r.clase === 'limite' ? fmtLim(r.limite) : r.clase === 'na' ? `N/A: ${motivoTr(r.motivo) || ''}` : t('termino'));
    if (!r) return `<td><span class="sin-imagen">${t('sinMedir')}</span></td>`;
    if (r.imagen) return `<td>${conSuRef(mini(r.imagen, r, l.id, s), r, s, l.id)}</td>`;
    const p = paso(r, 'pagina');
    const txt = r.clase === 'limite' ? fmtLim(r.limite) : `N/A: ${motivoTr(r.motivo) || ''}`;
    return `<td><span class="sin-imagen${p.css === 'na' ? ' na' : ''}" title="${esc(txt)}">${esc(txt.length > 70 ? txt.slice(0, 68) + '…' : txt)}</span></td>`;
  }).join('')}</tr>`).join('');
  return `
    <h1>${t('tituloDibujos')}</h1>
    <p class="entrada">${t('dibujosIntro')}</p>
    ${ls.some(l => SESIONES.some(s => (res(l.id, s.pdf, s.id) || {}).referencia)) ? `<p class="meta">${t('refOtras', A.semilla)}</p>` : ''}
    ${ls.length ? `<div class="desliza"><table class="galeria">
      <thead><tr><th scope="col" class="izq fija">${t('lector')}</th>${cab}</tr></thead>
      <tbody><tr class="correcta"><td class="izq lector fija">${t('respuestaCorrecta')}</td>${ref}</tr>${filas}</tbody>
    </table></div>` : sinLectores()}`;
}

function seccionMetodo() {
  const distintas = A.lectores.filter(l => l.semilla != null && l.semilla !== A.semilla);
  const aparte = distintas.length ? distintas.map(l => `${esc(l.nombre)}, ${l.semilla}`).join('; ') : '';
  const veredictos = `<a href="${esc(A.repo)}/blob/main/medir/veredictos.json">medir/veredictos.json</a>`;
  const metodo = td('metodo', 'texto', null);
  return `
    <h1>${t('navMetodo')}</h1>
    <div class="entrada">
      <p>${t('notaExplica')}</p>
      <p class="formula">${t('notaFormula')}</p>
      <p>${t('metodo1', esc(A.maquina), A.lados, fmtLim(A.limite).slice(2), A.memoria_gb)}</p>
      <p>${t('metodo2', A.semilla, aparte)}</p>
      <p>${t('metodo3', veredictos)}</p>
      ${metodo != null ? mdBloques(metodo.replaceAll('{semilla}', A.semilla)) : A.metodo}
    </div>`;
}

// ------------------------------------------------------------------ estabilidad

const EST_SIM = {
  aguanta: { s: '✓', cls: 'est-ok' },
  cierre: { s: '✕', cls: 'est-cierre' },
  cuelgue: { s: '∞', cls: 'est-aviso' },
  memoria: { s: 'RAM', cls: 'est-aviso' },
};
const EST_PESO = { aguanta: 0, memoria: 1, cuelgue: 2, cierre: 3 };
const estadoTr = e => t(`estado_${e}`);
const categoriaTr = c => td('categorias', c, c);

// Peor desenlace entre la corrida normal y la de ASan; si ASan cazó un fallo, cuenta como inestable.
function estEfectivo(celda) {
  if (!celda) return null;
  const san = !!(celda.sanitizer || (celda.asan && celda.asan.sanitizer));
  const estados = [celda.estado, celda.asan && celda.asan.estado].filter(Boolean);
  let peor = estados.reduce((a, b) => (EST_PESO[b] > EST_PESO[a] ? b : a), 'aguanta');
  if (san && peor === 'aguanta') peor = 'cierre';
  return { estado: peor, san, estable: peor === 'aguanta' && !san };
}

function celdaEst(celda) {
  const e = estEfectivo(celda);
  if (!e) return '<td class="centro lim">—</td>';
  const sim = EST_SIM[e.estado] || EST_SIM.cierre;
  const det = [];
  if (celda.estado) det.push(`${t('normal')}: ${estadoTr(celda.estado)}${celda.senal ? ' ' + celda.senal : ''}${celda.real != null ? ` (${fmtS(celda.real)})` : ''}`);
  if (celda.sanitizer && celda.stderr) det.push(`sanitizer: ${celda.stderr}`);
  if (celda.asan) det.push(`ASan: ${estadoTr(celda.asan.estado)}${celda.asan.senal ? ' ' + celda.asan.senal : ''}${celda.asan.sanitizer ? ` · ${t('informeSan')}` : ''}`);
  if (celda.asan && celda.asan.sanitizer && celda.asan.stderr) det.push(celda.asan.stderr);
  const bug = e.san ? ' 🐞' : '';
  const marcaA = celda.asan ? `<sup class="est-a" title="${esc(t('tambienAsan'))}">A</sup>` : '';
  return `<td class="centro ${sim.cls}" title="${esc(det.join(' · '))}">${sim.s}${bug}${marcaA}</td>`;
}

function celdaFuzz(l) {
  const f = (E.fuzz || {})[l.id];
  if (!f || !f.normal) return '<td class="centro lim">—</td>';
  const c = f.normal.cuenta, n = f.normal.n;
  const malo = (c.cierre || 0) + (c.cuelgue || 0) + (c.memoria || 0);
  const sanAsan = f.asan ? ((f.asan.cuenta.cierre || 0) + (f.asan.cuenta.cuelgue || 0) + (f.asan.cuenta.memoria || 0)) : 0;
  const bichos = f.asan ? (f.asan.cuenta.sanitizer || 0) : 0;
  const det = [`${t('normal')}: ${t('fuzzAguanta', c.aguanta, n)}` + (malo ? `, ${t('fuzzMalos', c.cierre || 0, c.cuelgue || 0, c.memoria || 0)}` : '')];
  if (f.asan) det.push(`ASan: ${t('fuzzAguanta', f.asan.cuenta.aguanta, f.asan.n)}` + (bichos ? `, ${t('fuzzSan', bichos)}` : ''));
  return `<td class="centro ${malo || sanAsan ? 'est-cierre' : 'est-ok'}" title="${esc(det.join(' · '))}">${c.aguanta}/${n}${bichos ? ' 🐞' : ''}</td>`;
}

function seccionEstabilidad() {
  const ls = visibles().filter(a => E.lectores.some(l => l.id === a.id)).map(a => E.lectores.find(l => l.id === a.id));
  // Columnas agrupadas por categoría, en el orden de hostil.py.
  const grupos = [];
  E.casos.forEach(c => {
    const u = grupos[grupos.length - 1];
    if (u && u.cat === c.categoria) u.casos.push(c); else grupos.push({ cat: c.categoria, casos: [c] });
  });
  const estable = l => E.casos.filter(c => { const e = estEfectivo((E.resultados[l.id] || {})[c.id]); return e && e.estable; }).length;
  const fuzzBien = l => { const f = (E.fuzz || {})[l.id]; return f && f.normal ? f.normal.cuenta.aguanta : -1; };
  const tot = E.casos.length;
  // Ordenado por los que más aguantan; desempate por el fuzzing y luego por nombre.
  const ordenados = ls.slice().sort((a, b) => estable(b) - estable(a) || fuzzBien(b) - fuzzBien(a) || ordenTexto(a.nombre, b.nombre));
  const filas = ordenados.map(l => {
    const n = estable(l);
    const celdas = E.casos.map(c => celdaEst((E.resultados[l.id] || {})[c.id])).join('');
    return `<tr>
      <td class="izq lector fija">${conAutor(l)}${l.asan ? ` <span class="est-badge" title="${esc(t('compiladoAsan'))}">ASan</span>` : ''}</td>
      <td class="bien">${n}/${tot}</td>
      ${celdas}
      ${celdaFuzz(l)}
    </tr>`;
  }).join('');
  const cab1 = grupos.map(g => `<th scope="colgroup" colspan="${g.casos.length}" class="centro est-cat">${esc(categoriaTr(g.cat))}</th>`).join('');
  const cab2 = E.casos.map(c => `<th scope="col" class="est-col"><span title="${esc(td('casos', c.id, c.desc))}">${esc(c.id)}</span></th>`).join('');
  // Hallazgos por lector (medir/estabilidad_notas.json), peor primero.
  const notas = (E.notas || {});
  const conNota = ordenados.filter(l => notas[l.id]).slice().reverse();
  const fallos = conNota.length ? `
    <h2 id="estabilidad-fallos">${t('fallosTitulo')}</h2>
    <p class="meta">${t('fallosIntro', tot)}</p>
    <dl class="est-fallos">
      ${conNota.map(l => `<dt>${conAutor(l)}</dt><dd>${mdHtml(td('notasEst', l.id, notas[l.id]))}</dd>`).join('')}
    </dl>` : '';
  const nFuzz = (E.fuzz && Object.values(E.fuzz).map(f => f.normal && f.normal.n).find(Boolean)) || '';
  return `
    <h1>${t('navEstabilidad')}</h1>
    <p class="meta">${t('metaEstab', esc(E.generado), esc(E.maquina), E.limite, E.memoria_gb)}</p>
    <div class="entrada">
      <p>${t('estabIntro1')}</p>
      <p>${t('estabIntro2', nFuzz)}</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead>
        <tr>
          <th scope="col" rowspan="2" class="izq fija">${t('lector')}</th>
          <th scope="col" rowspan="2">${t('aguanta')}</th>
          ${cab1}
          <th scope="col" rowspan="2" class="est-col">fuzz</th>
        </tr>
        <tr>${cab2}</tr>
      </thead>
      <tbody>${filas}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li><span class="est-ok">✓</span> ${t('leyEstOk')}</li>
      <li><span class="est-aviso">∞</span> ${t('leyEstCuelga')} · <span class="est-aviso">RAM</span> ${t('leyEstRam')}</li>
      <li><span class="est-cierre">✕</span> ${t('leyEstCierre')}</li>
      <li><span class="est-cierre">🐞</span> ${t('leyEstBicho')}</li>
      <li><sup class="est-a">A</sup> ${t('leyEstA')}</li>
    </ul>
    ${fallos}`;
}

// ------------------------------------------------------------------ conformidad

function celdaConf(c) {
  if (!c) return '<td></td>';
  // El color pedido cambia con la semilla: el de la medición de este lector.
  const obj = c.objetivo ? ` · ${t('objetivo')} rgb(${c.objetivo.join(', ')})` : '';
  if (c.clase === 'bien') return `<td class="est-ok" title="${esc(t('confBien', c.dif) + obj)}">✓</td>`;
  if (c.casillas && c.clase === 'mal') return `<td class="est-aviso" title="${esc(t('confMalCasillas', c.casillas[1] - c.casillas[0], c.casillas[1]))}">✕</td>`;
  if (c.clase === 'mal') return `<td class="est-aviso" title="${esc(t('confMal', (c.medio || []).join(', '), c.dif) + obj)}">✕</td>`;
  if (c.clase === 'sin_salida') return `<td class="est-aviso" title="${esc(t('confSinSalida'))}">–</td>`;
  const s = c.clase === 'cuelgue' ? '∞' : c.clase === 'memoria' ? 'RAM' : '✕';
  return `<td class="est-cierre" title="${esc(estadoTr(c.clase))}">${s}</td>`;
}

function seccionConformidad() {
  const ls = visibles().filter(a => C.lectores.some(l => l.id === a.id)).map(a => C.lectores.find(l => l.id === a.id));
  const grupos = [];
  C.pruebas.forEach(p => {
    const u = grupos[grupos.length - 1];
    if (u && u.cat === p.categoria) u.pruebas.push(p); else grupos.push({ cat: p.categoria, pruebas: [p] });
  });
  const bien = l => C.pruebas.filter(p => { const c = (C.resultados[l.id] || {})[p.id]; return c && c.clase === 'bien'; }).length;
  const tot = C.pruebas.length;
  const ordenados = ls.slice().sort((a, b) => bien(b) - bien(a) || ordenTexto(a.nombre, b.nombre));
  const filas = ordenados.map(l => `<tr>
      <td class="izq lector fija">${conAutor(l)}</td>
      <td class="bien">${bien(l)}/${tot}</td>
      ${C.pruebas.map(p => celdaConf((C.resultados[l.id] || {})[p.id])).join('')}
    </tr>`).join('');
  const cab1 = grupos.map(g => `<th scope="colgroup" colspan="${g.pruebas.length}" class="centro est-cat">${esc(categoriaTr(g.cat))}</th>`).join('');
  const cab2 = C.pruebas.map(p => `<th scope="col" class="est-col"><span title="${esc(td('conformes', p.id, p.desc))}">${esc(p.id)}</span></th>`).join('');
  return `
    <h1>${t('navConformidad')}</h1>
    <p class="meta">${esc(C.generado)} · ${esc(C.maquina)}</p>
    <div class="entrada">
      <p>${t('confIntro1')}</p>
      <p>${t('confIntro2')}</p>
      <p>${t('confIntroJbig2')}</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead>
        <tr>
          <th scope="col" rowspan="2" class="izq fija">${t('lector')}</th>
          <th scope="col" rowspan="2">${t('conforme')}</th>
          ${cab1}
        </tr>
        <tr>${cab2}</tr>
      </thead>
      <tbody>${filas}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li><span class="est-ok">✓</span> ${t('leyConfOk')}</li>
      <li><span class="est-aviso">✕</span> ${t('leyConfMal')} · <span class="est-aviso">–</span> ${t('leyConfNada')}</li>
      <li><span class="est-cierre">∞ / RAM / ✕</span> ${t('leyConfCae')}</li>
    </ul>`;
}

// ------------------------------------------------------------------ PDFs reales

function seccionReales() {
  const ls = visibles().filter(a => V.resultados[a.id]).map(a => V.lectores.find(l => l.id === a.id));
  const ordenados = ls.slice().sort((a, b) => realBien(b).media - realBien(a).media || ordenTexto(a.nombre, b.nombre));
  const num = n => `<td class="${n ? 'est-aviso' : 'centro lim'}">${n || '·'}</td>`;
  const filas = ordenados.map(l => {
    const r = V.resultados[l.id], c = r.cuenta, b = realBien(l);
    return `<tr>
      <td class="izq lector fija">${conAutor(l)}${V.jueces.includes(l.id) ? ` <span class="est-badge juez">${t('realJuez')}</span>` : ''}</td>
      <td class="bien">${coma(100 * b.media, 1)} %</td>
      <td class="centro">${b.bien}/${b.tot}</td>
      ${num(c.mal)}${num(c.blanco)}${num(c.error)}${num((c.cierre || 0) + (c.cuelgue || 0))}
    </tr>`;
  }).join('');
  const clases = { mal: 'realMal', blanco: 'realBlanco', error: 'realError', cierre: 'realCae', cuelgue: 'realCae' };
  const fallos = ordenados.map(l => {
    const f = V.resultados[l.id].fallos, grupos = {};
    Object.keys(f).forEach(n => { (grupos[clases[f[n]]] = grupos[clases[f[n]]] || []).push(n); });
    if (!Object.keys(grupos).length) return '';
    return `<details class="real-fallos"><summary>${esc(l.nombre)} <span class="lim">${Object.keys(f).length}</span></summary>
      ${Object.keys(grupos).map(g => `<p><strong>${t(g)}</strong> (${grupos[g].length}): ${grupos[g].map(n =>
        `<a href="${esc(V.fichero + encodeURIComponent(n))}.pdf">${esc(n)}</a>`).join(', ')}</p>`).join('')}
    </details>`;
  }).join('');
  return `
    <h1>${t('navReales')}</h1>
    <p class="meta">${esc(V.generado)} · ${esc(V.maquina)}</p>
    <div class="entrada">
      <p>${t('realIntro1', V.corpus)}</p>
      <p>${t('realIntro2', V.juzgadas, V.total)}</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead><tr>
        <th scope="col" class="izq fija">${t('lector')}</th>
        <th scope="col">${t('ejeReal')}</th>
        <th scope="col">${t('realPaginas')}</th>
        <th scope="col">${t('realMal')}</th>
        <th scope="col">${t('realBlanco')}</th>
        <th scope="col">${t('realError')}</th>
        <th scope="col">${t('realCae')}</th>
      </tr></thead>
      <tbody>${filas}</tbody>
    </table></div>
    <h2>${t('realFallosTitulo')}</h2>
    <p class="meta">${t('realFallosIntro')}</p>
    ${fallos}` : sinLectores()}`;
}

// ------------------------------------------------------------------ páginas corrientes

function seccionCorrientes() {
  const ls = visibles().filter(a => P.resultados[a.id]).map(a => P.lectores.find(l => l.id === a.id));
  const ordenados = ls.slice().sort((a, b) => corrBien(b) - corrBien(a) || ordenTexto(a.nombre, b.nombre));
  const filas = ordenados.map(l => {
    const r = P.resultados[l.id];
    return `<tr>
      <td class="izq lector fija">${conAutor(l)}</td>
      <td class="bien">${corrBien(l)}/${P.paginas}</td>
      ${P.tipos.map(x => {
        const [n, m] = r.tipos[x.id];
        const cls = n === m ? 'it-bien' : n >= m * 0.6 ? 'it-medio' : 'it-mal';
        return `<td class="centro ${cls}" title="${esc(t('corrCelda', n, m))}">${n === m ? '✓' : n}</td>`;
      }).join('')}
    </tr>`;
  }).join('');
  const cab = P.tipos.map(x => `<th scope="col" class="est-col"><span title="${esc(td('tiposCorrientes', x.id, x.desc))}">${esc(t('corrTipos')[x.id])}</span></th>`).join('');
  // Las páginas de muestra: arriba la respuesta de cada semilla, y debajo, lo que dibuja cada lector.
  const semillas = [...new Set(ordenados.map(l => P.resultados[l.id].semilla))];
  const tiras = semillas.map(s => {
    const ref = ruta(P.referencias[s]);
    if (!ref) return '';
    const nombre = semillas.length > 1 ? `${t('respuestaCorrecta')} · ${s}` : t('respuestaCorrecta');
    return `<figure class="tira buena"><figcaption>${esc(nombre)}</figcaption><button class="ver-ref" data-src="${esc(ref)}" data-titulo="${esc(nombre)}"><img src="${esc(ref)}" alt="${esc(nombre)}" loading="lazy"></button></figure>`
      + ordenados.filter(l => P.resultados[l.id].semilla === s && P.resultados[l.id].imagen).map(l => {
        const r = P.resultados[l.id], src = esc(ruta(r.imagen));
        return `<figure class="tira"><figcaption>${esc(l.nombre)} <span class="lim">${r.muestra.map(c => c === 'bien' ? '✓' : '✗').join(' ')}</span></figcaption><button class="ver-tira" data-src="${src}" data-ref="${esc(ref)}" data-titulo="${esc(l.nombre)}"><img src="${src}" alt="${esc(l.nombre)}" loading="lazy"></button></figure>`;
      }).join('');
  }).join('');
  return `
    <h1>${t('navCorrientes')}</h1>
    <p class="meta">${esc(P.generado)} · ${esc(P.maquina)}</p>
    <div class="entrada">
      <p>${t('corrIntro1', P.paginas)}</p>
      <p>${t('corrIntro2')}</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad corrientes">
      <thead><tr>
        <th scope="col" class="izq fija">${t('lector')}</th>
        <th scope="col">${t('ejeCorr')}</th>
        ${cab}
      </tr></thead>
      <tbody>${filas}</tbody>
    </table></div>
    <ul class="leyenda"><li>${t('leyCorr')}</li></ul>
    <h2>${t('corrMuestraTitulo')}</h2>
    <p class="meta">${t('corrMuestraIntro', P.muestra.length)}</p>
    ${tiras}` : sinLectores()}`;
}

// ------------------------------------------------------------------ interactividad

function celdaInteract(ms, nt, estado, dibujo) {
  if (ms != null && dibujo) {
    const txt = ms >= 1000 ? coma(ms / 1000, ms >= 10000 ? 0 : 1) + ' s' : Math.round(ms) + ' ms';
    const por = dibujo.motivo ? t('interDibujoTestigo', motivoTr(dibujo.motivo))
      : t('interDibujoPagina', dibujo.pagina, coma(dibujo.dif, 1), coma(I.umbral_dibujo || 8, 0));
    return `<td class="centro it-mal" title="${esc(por)}"><s>${txt}</s> ✗</td>`;
  }
  if (ms == null) {
    const s = estado === 'cuelgue' ? '∞' : estado === 'memoria' ? 'RAM' : estado === 'cierre' ? '✕' : '–';
    return `<td class="est-aviso" title="${esc(estado ? estadoTr(estado) : t('noDibujo'))}">${s}</td>`;
  }
  const cls = nt >= 0.66 ? 'it-bien' : nt >= 0.33 ? 'it-medio' : 'it-mal';
  const txt = ms >= 1000 ? coma(ms / 1000, ms >= 10000 ? 0 : 1) + ' s' : Math.round(ms) + ' ms';
  return `<td class="centro ${cls}" title="${esc(t('interCelda', Math.round(nt * 100), ms))}">${txt}</td>`;
}

function seccionInteractividad() {
  const ls = visibles().filter(a => I.lectores.some(l => l.id === a.id)).map(a => I.lectores.find(l => l.id === a.id));
  const sp = I.subpruebas;
  const ordenados = ls.slice().sort((a, b) => I.resultados[b.id].inter - I.resultados[a.id].inter
    || ordenTexto(a.nombre, b.nombre));
  const filas = ordenados.map(l => {
    const r = I.resultados[l.id];
    return `<tr>
      <td class="izq lector fija">${conAutor(l)}</td>
      <td class="bien">${pct(r.inter)}</td>
      ${sp.map(s => celdaInteract(r.ms[s.id], (r.notas || {})[s.id] || 0, (r.estados || {})[s.id],
        (r.dibujo || {})[s.id])).join('')}
    </tr>`;
  }).join('');
  const cab = sp.map(s => `<th scope="col" class="est-col"><span title="${esc(td('subpruebas', s.id, s.desc))} · ${esc(t('interPresupuesto', s.bueno, s.malo))}">${esc(t(`sub_${s.id}`))}</span></th>`).join('');
  return `
    <h1>${t('navInteractividad')}</h1>
    <p class="meta">${esc(I.generado)} · ${esc(I.maquina)}</p>
    <div class="entrada">
      <p>${t('interIntro1')}</p>
      <p>${t('interIntro2')}</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead><tr>
        <th scope="col" class="izq fija">${t('lector')}</th>
        <th scope="col">${t('interCorto')}</th>
        ${cab}
      </tr></thead>
      <tbody>${filas}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li>${t('leyInter1')}</li>
      <li>${t('leyInter2')}</li>
      <li><span class="est-aviso">– / ∞ / RAM / ✕</span> ${t('leyInter3')}</li>
      <li><span class="it-mal"><s>ms</s> ✗</span> ${t('leyInter4')}</li>
    </ul>`;
}

// ------------------------------------------------------------------ barra lateral y navegación

function pintarLateral() {
  $('#boton-menu').textContent = t('botonMenu');
  $('#titulo-lectores').textContent = t('lectores');
  $('#todos').textContent = t('todos');
  $('#ninguno').textContent = t('ninguno');
  $('#enlace-repo').textContent = t('enlaceRepo');
  $('#enlace-repo').href = A.repo;
  $('#secciones').setAttribute('aria-label', t('secciones'));
  enlacesIdioma();
  $('#ronda').innerHTML = t('ronda', esc(A.actualizado), A.semilla);
  $('#secciones').innerHTML = `
    <a href="#resumen">${t('navResumen')}</a>
    <a href="#rendimiento">${t('navRendimiento')}</a>
    <a href="#dibujos">${t('navDibujos')}</a>
    ${I ? `<a href="#interactividad">${t('navInteractividad')}</a>` : ''}
    ${P ? `<a href="#corrientes">${t('navCorrientes')}</a>` : ''}
    ${V ? `<a href="#reales">${t('navReales')}</a>` : ''}
    ${E ? `<a href="#estabilidad">${t('navEstabilidad')}</a>` : ''}
    ${C ? `<a href="#conformidad">${t('navConformidad')}</a>` : ''}
    <span class="grupo">${t('navPruebas')}</span>
    ${A.pruebas.map(p => `<a class="sub" href="#${p.id}">${esc(nombrePrueba(p.id))}</a>`).join('')}
    <span class="grupo">${t('navMas')}</span>
    <a href="#metodo">${t('navMetodo')}</a>`;
  $('#lectores').innerHTML = A.lectores.map(l => {
    const n = notaLector(l);
    return `<li><label>
      <input type="checkbox" value="${esc(l.id)}" ${ocultos.has(l.id) ? '' : 'checked'}>
      <span>${esc(l.nombre)}${n ? `<small>${esc(n)}</small>` : ''}</span>
    </label></li>`;
  }).join('');
}

// El ancla de la dirección; una mal escrita (un % suelto) no debe dejar la página en blanco.
function ancla() {
  const h = location.hash.slice(1);
  try { return decodeURIComponent(h); } catch (_) { return h; }
}

function seccionActual() {
  const h = ancla();
  const base = h.split('-')[0];
  if (base === 'estabilidad' && E) return base;
  if (base === 'conformidad' && C) return base;
  if (base === 'interactividad' && I) return base;
  if (base === 'reales' && V) return base;
  if (base === 'corrientes' && P) return base;
  if (['resumen', 'rendimiento', 'dibujos', 'metodo'].includes(base)) return base;
  return A.pruebas.some(p => p.id === base) ? base : 'resumen';
}

const TITULOS = {
  dibujos: 'tituloDibujos', metodo: 'navMetodo', estabilidad: 'navEstabilidad', conformidad: 'navConformidad',
  interactividad: 'navInteractividad', reales: 'navReales', corrientes: 'navCorrientes', rendimiento: 'navRendimiento', resumen: 'navResumen',
};

// Qué botón es, para encontrarlo después de repintar.
const claveFoco = b => JSON.stringify([b.className, { ...b.dataset }, { ...(b.closest('[data-radar-lector]') || b).dataset }]);

function pintar(volverArriba = false) {
  const sec = seccionActual();
  const p = A.pruebas.find(x => x.id === sec);
  const main = $('#contenido');
  // Al repintar la misma sección (ordenar, cambiar de métrica), las tablas siguen por donde iban y el foco, en su botón.
  const corridas = volverArriba ? [] : [...main.querySelectorAll('.desliza')].map(d => d.scrollLeft);
  const foco = volverArriba || !main.contains(document.activeElement) ? null : claveFoco(document.activeElement);
  main.innerHTML = sugerencia() + (sec === 'dibujos' ? seccionDibujos()
    : sec === 'metodo' ? seccionMetodo()
    : sec === 'estabilidad' ? seccionEstabilidad()
    : sec === 'conformidad' ? seccionConformidad()
    : sec === 'interactividad' ? seccionInteractividad()
    : sec === 'reales' ? seccionReales()
    : sec === 'corrientes' ? seccionCorrientes()
    : sec === 'rendimiento' ? seccionRendimiento()
    : p ? seccionPrueba(p) : seccionResumen());
  main.querySelectorAll('.desliza').forEach((d, i) => { if (corridas[i]) d.scrollLeft = corridas[i]; });
  if (foco) {
    const b = [...main.querySelectorAll('button')].find(x => claveFoco(x) === foco);
    if (b) b.focus({ preventScroll: true });
  }
  document.querySelectorAll('#secciones a').forEach(a => {
    if (a.getAttribute('href') === `#${sec}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  // La portada lleva el lema de la arena (lo que enseña Google); las demás secciones, su nombre.
  document.title = sec === 'resumen' ? LEMA : `${p ? nombrePrueba(p.id) : t(TITULOS[sec])} · PDF arena`;
  if (volverArriba) {
    const destino = location.hash.includes('-') ? document.getElementById(ancla()) : null;
    if (destino) destino.scrollIntoView();
    else window.scrollTo(0, 0);
  }
}

// Los enlaces a las otras páginas de idioma llevan la sección en la que estás (y, desde el disco, index.html).
function enlacesIdioma() {
  document.querySelectorAll('#idiomas a').forEach(a => {
    const k = Object.keys(I18N).find(x => I18N[x].html === a.getAttribute('hreflang'));
    if (k) { a.href = hrefIdioma(k); a.dataset.idioma = k; a.title = I18N[k].nombre; }
  });
}

// Si el navegador está en otro de los idiomas disponibles y no se ha elegido nunca, se ofrece esa página (en su idioma).
function sugerencia() {
  let elegido = null;
  try { elegido = localStorage.getItem(CLAVE_IDIOMA); } catch (_) { return ''; }
  if (elegido) return '';
  const pref = (navigator.languages || [navigator.language || '']).map(n => String(n).slice(0, 2).toLowerCase()).find(k => I18N[k]);
  if (!pref || pref === idioma) return '';
  const u = I18N[pref].ui;
  return `<p class="sugerencia" lang="${I18N[pref].html}"><span>${u.sugerirIdioma(`<a href="${esc(hrefIdioma(pref))}" data-idioma="${pref}">`, '</a>')}</span>
    <button type="button" data-descartar aria-label="${esc(u.cerrar)}" title="${esc(u.cerrar)}">×</button></p>`;
}
const recordarIdioma = k => { try { localStorage.setItem(CLAVE_IDIOMA, k); } catch (_) { /* nada */ } };

// ------------------------------------------------------------------ visor de imágenes

function abrirVisor(tituloTxt, imagenes, motivo) {
  const d = $('#visor');
  d.innerHTML = `
    <div class="visor-cab"><h3 id="visor-titulo">${esc(tituloTxt)}</h3><button type="button" data-cerrar>${t('cerrar')}</button></div>
    <div class="visor-imgs">${imagenes.map(([src, pie]) => `<figure><img src="${esc(src)}" alt="${esc(pie)}"><figcaption>${esc(pie)}</figcaption></figure>`).join('')}</div>
    ${motivo ? `<p class="visor-motivo"><strong>N/A:</strong> ${esc(motivo)}</p>` : ''}`;
  d.showModal();
}

// ------------------------------------------------------------------ eventos

document.addEventListener('click', ev => {
  const leg = ev.target.closest('.radar-leg-it');
  if (leg) {
    const id = leg.dataset.radarLector;
    if (radarOcultos.has(id)) radarOcultos.delete(id); else radarOcultos.add(id);
    pintar();
    return;
  }
  const b = ev.target.closest('button, a');
  if (!b) return;
  if (b.matches('a[data-idioma]')) { recordarIdioma(b.dataset.idioma); return; }
  if (b.matches('[data-descartar]')) { recordarIdioma(idioma); pintar(); return; }
  if (b.matches('[data-metrica]')) { metrica = b.dataset.metrica; pintar(); return; }
  if (b.matches('[data-radar]')) { radarModo = b.dataset.radar; pintar(); return; }
  if (b.matches('button.ordena')) {
    const { tabla, col } = b.dataset;
    const o = orden[tabla];
    orden[tabla] = o && o.col === col ? { col, asc: !o.asc } : { col, asc: true };
    pintar();
    return;
  }
  if (b.matches('.mini[data-lector]')) {
    const { lector, pdf, ses } = b.dataset;
    const r = res(lector, pdf, ses);
    const s = SESIONES.find(x => x.pdf === pdf && x.id === ses);
    const imgs = [[ruta(r.imagen), nombreLector[lector]]];
    const suRef = r.referencia || s.referencia;
    if (suRef) imgs.push([ruta(suRef), t('respuestaCorrecta')]);
    const extra = r.clase === 'ok' ? ` · ${fmtS(r.pagina)}` : '';
    abrirVisor(`${nombreLector[lector]} · ${nombrePrueba(pdf)}, ${titulo(s)}${extra}`, imgs, r.clase === 'na' ? motivoTr(r.motivo) : null);
    return;
  }
  if (b.matches('.ver-tira')) {
    abrirVisor(b.dataset.titulo, [[b.dataset.src, b.dataset.titulo], [b.dataset.ref, t('respuestaCorrecta')]]);
    return;
  }
  if (b.matches('.ver-ref')) { abrirVisor(b.dataset.titulo, [[b.dataset.src, t('respuestaCorrecta')]]); return; }
  if (b.matches('[data-cerrar]')) { $('#visor').close(); return; }
  if (b.id === 'todos') { ocultos.clear(); guardar(); pintarLateral(); pintar(); return; }
  if (b.id === 'ninguno') { A.lectores.forEach(l => ocultos.add(l.id)); guardar(); pintarLateral(); pintar(); return; }
  if (b.id === 'boton-menu') {
    const abierto = $('#lateral').classList.toggle('abierto');
    b.setAttribute('aria-expanded', abierto);
    return;
  }
  if (b.matches('#secciones a') && $('#lateral').classList.contains('abierto')) {
    $('#lateral').classList.remove('abierto');
    $('#boton-menu').setAttribute('aria-expanded', 'false');
  }
});

// Al pasar el ratón por un nombre de la leyenda del radar, resalta ese lector y atenúa los demás.
function resaltarRadar(id) {
  const wrap = document.querySelector('.radar-uno-wrap');
  if (!wrap) return;
  wrap.querySelectorAll('.radar-poly').forEach(p => {
    p.classList.toggle('atenuado', id != null && p.dataset.id !== id);
    p.classList.toggle('resaltado', id != null && p.dataset.id === id);
  });
  wrap.querySelectorAll('.radar-leg-it').forEach(li => {
    li.classList.toggle('atenuado', id != null && li.dataset.radarLector !== id);
  });
}
document.addEventListener('pointerover', ev => {
  const li = ev.target.closest('.radar-leg-it');
  resaltarRadar(li && !li.classList.contains('tachado') ? li.dataset.radarLector : null);
});
document.addEventListener('pointerleave', () => resaltarRadar(null), true);
document.addEventListener('focusin', ev => {
  const li = ev.target.closest('.radar-leg-it');
  resaltarRadar(li && !li.classList.contains('tachado') ? li.dataset.radarLector : null);
});

// Cerrar el visor al pulsar fuera de él.
$('#visor').addEventListener('click', ev => { if (ev.target === ev.currentTarget) ev.currentTarget.close(); });

$('#lectores').addEventListener('change', ev => {
  const c = ev.target;
  if (c.checked) ocultos.delete(c.value); else ocultos.add(c.value);
  guardar();
  pintar();
});

window.addEventListener('hashchange', () => { enlacesIdioma(); pintar(true); });

pintarLateral();
pintar(true);
