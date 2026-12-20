// Visor de resultados de la arena. Los datos están en datos.js (los genera `python3 medir/arena.py web`).
'use strict';

const A = window.ARENA;
const E = window.ARENA_ESTABILIDAD || null;
const C = window.ARENA_CONFORMIDAD || null;
const I = window.ARENA_INTERACTIVIDAD || null;
const $ = (sel, el = document) => el.querySelector(sel);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ------------------------------------------------------------------ formatos (los mismos que medir/arena.py)

const coma = (x, dec) => x.toFixed(dec).replace('.', ',');
const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function fmtS(s) {
  if (s < 0.001) return '< 1 ms';
  if (s < 1) return `${Math.round(s * 1000)} ms`;
  if (s < 59.95) return `${coma(s, 1)} s`;
  const t = Math.round(s);
  return `${Math.floor(t / 60)} min ${t % 60} s`;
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
// Nombre del lector y, si lo aportó alguien a la arena, su autor con enlace a GitHub
// (o a X, si el autor viene como '@usuario': hay quien prefiere no dar su GitHub).
const enlaceAutor = a => a.startsWith('@')
  ? `https://x.com/${encodeURIComponent(a.slice(1))}` : `https://github.com/${encodeURIComponent(a)}`;
const conAutor = l => esc(l.nombre) + (l.autor
  ? ` <a class="autor" href="${enlaceAutor(l.autor)}" target="_blank" rel="noopener">(${esc(l.autor)})</a>` : '');
// Lectores con emoji (ver EMOJI en medir/arena.py): cada celda de resultados lleva el emoji, y el valor medido va en el título.
const plano = h => { const e = document.createElement('div'); e.innerHTML = h; return e.textContent.trim(); };
const celdaEmoji = (l, titulo = '', css = 'centro') =>
  `<td class="${css} emoji" title="${esc(titulo === '—' ? 'sin medir' : titulo)}"><span role="img" aria-label="caca">${esc(l.emoji)}</span></td>`;
const res = (l, pdf, ses) => A.resultados[`${l}:${pdf}:${ses}`];
const titulo = s => (s.id === 'zoom' ? 'p. 2 × 10²⁰' : `p. ${miles(s.pagina)}`);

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
  const motivo = cual === 'abrir' ? r.motivo_abrir : r.motivo;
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
  pagina: { nombre: 'Dibujar', celda: r => paso(r, 'pagina') },
  abrir: { nombre: 'Abrir', celda: r => paso(r, 'abrir') },
  rss_mb: { nombre: 'Memoria', celda: r => acumulado(r, 'rss_mb') },
  cpu: { nombre: 'CPU', celda: r => acumulado(r, 'cpu') },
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
    if (typeof x === 'string') return signo * x.localeCompare(y, 'es');
    return signo * (x - y) || a.indice - b.indice;
  });
}

function mini(src, r, lector, sesion, extra = '') {
  if (!src) return `<span class="sin-imagen">sin imagen</span>`;
  const na = r && r.clase === 'na' ? ' na' : '';
  return `<button class="mini${na}${extra}" data-lector="${esc(lector)}" data-pdf="${esc(sesion.pdf)}" data-ses="${esc(sesion.id)}" aria-label="Ver lo que dibujó ${esc(nombreLector[lector] || lector)}"><img src="${esc(src)}" alt="" loading="lazy"></button>`;
}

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
// Fidelidad: cómo de cerca de la respuesta correcta dibuja, de las sesiones que lo intenta (tienen dif).
// Media de max(0, 1 - dif/FID_D) sobre esas sesiones; independiente del tiempo. null si no intenta ninguna.
const SES_REF = SESIONES.filter(s => s.referencia);
const FID_D = 16;
const fidBien = l => {
  if (l.emoji) return null;
  let suma = 0, att = 0;
  for (const s of SES_REF) { const r = res(l.id, s.pdf, s.id); if (r && r.dif != null) { att++; suma += Math.max(0, 1 - r.dif / FID_D); } }
  return att ? { media: suma / att, att } : null;
};
// Interactividad: nota 0..1 (media de scroll/salto/zoom/gigante), calculada por interactividad.py.
const interBien = l => (I && I.resultados[l.id]) ? I.resultados[l.id].inter : null;

// Un color por lector, repartido por el círculo cromático.
const colorLector = (i, n) => `hsl(${Math.round(i * 330 / Math.max(1, n))} 68% 55%)`;

// Los ejes del radar, en orden alrededor del círculo (empezando arriba, en sentido horario).
// `frac` de cada fila trae una fracción 0..1 por cada `key`.
const EJES_RADAR = [
  { key: 'rend', label: 'Rendimiento' },
  ...(C ? [{ key: 'conf', label: 'Conformidad' }] : []),
  ...(I ? [{ key: 'inter', label: 'Interactividad' }] : []),
  { key: 'fid', label: 'Fidelidad' },
  ...(E ? [{ key: 'estab', label: 'Estabilidad' }] : []),
];

// Radar de N ejes con un polígono por lector. `filas` ya viene ordenada y con `frac` (0..1 por eje).
function radarPanorama(filas) {
  const ejes = EJES_RADAR, m = ejes.length;
  const cx = 175, cy = 145, R = 94;
  const dir = i => { const a = (-90 + i * 360 / m) * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; };
  const pt = (i, f) => { const [dx, dy] = dir(i); return [(cx + R * f * dx).toFixed(1), (cy + R * f * dy).toFixed(1)]; };
  const polyAt = f => ejes.map((ej, i) => pt(i, typeof f === 'number' ? f : (f[ej.key] || 0)).join(',')).join(' ');
  const rings = [0.25, 0.5, 0.75, 1].map(t => `<polygon class="radar-linea${t === 1 ? '' : ' b'}" points="${polyAt(t)}"/>`).join('');
  const spokes = ejes.map((_, i) => { const [x, y] = pt(i, 1); return `<line class="radar-linea" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; }).join('');
  const n = filas.length;
  const areas = filas.map((f, i) => {
    if (radarOcultos.has(f.l.id)) return '';
    const col = colorLector(i, n);
    return `<polygon class="radar-poly" data-id="${f.l.id}" points="${polyAt(f.frac)}" fill="${col}" fill-opacity="0.05" stroke="${col}" stroke-width="1.5" stroke-opacity="0.92" stroke-linejoin="round"><title>${esc(f.l.nombre)} · ${Math.round(f.m * 100)} %</title></polygon>`;
  }).join('');
  const labels = ejes.map((ej, i) => {
    const [dx, dy] = dir(i);
    const lx = (cx + (R + 12) * dx).toFixed(1);
    const ly = (cy + (R + 12) * dy + (dy > 0.25 ? 9 : dy < -0.25 ? -3 : 4)).toFixed(1);
    const anchor = dx < -0.25 ? 'end' : dx > 0.25 ? 'start' : 'middle';
    return `<text class="radar-ejes" x="${lx}" y="${ly}" text-anchor="${anchor}">${ej.label}</text>`;
  }).join('');
  const svg = `<svg viewBox="0 0 350 300" class="radar-uno-svg" role="img" aria-label="Radar de los ejes por lector">
    ${rings}${spokes}${areas}${labels}
  </svg>`;
  const leg = `<ul class="radar-leg">${filas.map((f, i) =>
    `<li class="radar-leg-it${radarOcultos.has(f.l.id) ? ' tachado' : ''}" data-radar-lector="${f.l.id}" title="Pulsa para mostrar u ocultar en el gráfico"><i style="background:${colorLector(i, n)}"></i>${esc(f.l.nombre)} <span>${Math.round(f.m * 100)} %</span></li>`).join('')}</ul>`;
  return `<div class="radar-uno-wrap"><div class="radar-uno">${svg}</div>${leg}</div>`;
}

function seccionResumen() {
  const ls = visibles();
  const id = 'resumen';
  const RTOT = SESIONES.length, ETOT = E ? E.casos.length : 0, CTOT = C ? C.pruebas.length : 0;
  // Celda de un eje: la fracción N/total, o — si no lo mide, o el emoji si el lector no se mide.
  const celdaEje = (n, tot, href) => n == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro bien"><a href="${href}">${n}/${tot}</a></td>`;
  // Celda de fidelidad: porcentaje de cercanía a la respuesta correcta (de las sesiones que lo intenta).
  const celdaFid = fn => fn == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro media" title="Media de cercanía a la respuesta correcta sobre ${fn.att} de ${SES_REF.length} monstruos con respuesta calculable">${Math.round(fn.media * 100)} %</td>`;
  // Celda de interactividad: porcentaje (nota media de fluidez al desplazarse y ampliar).
  const celdaInter = iv => iv == null
    ? '<td class="centro lim">—</td>'
    : `<td class="centro media"><a href="#interactividad" title="Fluidez al pasar páginas, saltar, ampliar y abrir un documento gigante">${Math.round(iv * 100)} %</a></td>`;
  // Media: promedio de los ejes que SÍ miden al lector, cada uno normalizado a 0..1.
  const media = (r, e, c, fn, iv) => {
    const p = [r == null ? null : r / RTOT, e == null ? null : e / ETOT, c == null ? null : c / CTOT,
               fn == null ? null : fn.media, iv == null ? null : iv].filter(x => x != null);
    return p.length ? p.reduce((a, b) => a + b, 0) / p.length : null;
  };
  const filas = ls.map((l, indice) => {
    const r = l.emoji ? null : rendBien(l);
    const e = estBien(l), c = confBien(l), fn = fidBien(l), iv = interBien(l);
    const m = media(r, e, c, fn, iv);
    const claves = {
      lector: l.nombre,
      media: m == null ? 2 : -m,
      rend: r == null ? 1 : -r,
      est: e == null ? 1 : -e,
      conf: c == null ? 1 : -c,
      fid: fn == null ? 1 : -fn.media,
      inter: iv == null ? 1 : -iv,
    };
    const frac = { rend: (r || 0) / RTOT, estab: E ? (e || 0) / ETOT : 0, conf: C ? (c || 0) / CTOT : 0,
                   fid: fn ? fn.media : 0, inter: iv != null ? iv : 0 };
    return { l, r, e, c, fn, iv, m, frac, claves, indice };
  });
  const ordenadas = ordenar(id, filas, { col: 'media', asc: true });
  const cuerpo = ordenadas.map(f => `<tr>
      <td class="izq lector fija">${conAutor(f.l)}</td>
      ${f.m == null ? celdaEmoji(f.l, 'sin medir') : `<td class="centro media">${Math.round(f.m * 100)} %</td>`}
      ${f.l.emoji ? celdaEmoji(f.l, 'sin medir') : celdaEje(f.r, RTOT, '#rendimiento')}
      ${I ? (f.l.emoji ? celdaEmoji(f.l, 'sin medir') : celdaInter(f.iv)) : ''}
      ${f.l.emoji ? celdaEmoji(f.l, 'sin medir') : celdaFid(f.fn)}
      ${E ? celdaEje(f.e, ETOT, '#estabilidad') : ''}
      ${C ? celdaEje(f.c, CTOT, '#conformidad') : ''}
    </tr>`).join('');
  // Unas cifras que se mantienen solas al cambiar la ronda.
  const maxRend = Math.max(0, ...A.lectores.map(l => (l.emoji ? 0 : rendBien(l))));
  const maxFid = Math.max(0, ...A.lectores.map(l => { const fn = fidBien(l); return fn ? fn.media : 0; }));
  const maxInter = Math.max(0, ...A.lectores.map(l => interBien(l) || 0));
  const confPlenos = C ? A.lectores.filter(l => confBien(l) === CTOT).length : 0;
  const estPlenos = E ? A.lectores.filter(l => estBien(l) === ETOT).length : 0;
  return `
    <h1>Resumen</h1>
    <p class="meta">Ronda del ${esc(A.actualizado)} · ${A.lectores.length} lectores · ${esc(A.maquina)} · semilla <code>${A.semilla}</code></p>
    <div class="entrada">
      <p>La arena mide <strong>${I ? 'cinco' : 'cuatro'} cosas distintas</strong> de cada lector de PDF, y no son lo mismo: un motor puede destacar en una y flojear en otra.</p>
      <ul>
        <li><a href="#rendimiento"><strong>Rendimiento</strong></a>: velocidad y aguante con los <em>monstruos</em>, PDFs válidos gigantescos diseñados para torturar al visor. Cuenta cuántas páginas dibuja bien y a tiempo (de ${RTOT}).</li>
        ${I ? `<li><a href="#interactividad"><strong>Interactividad</strong></a>: la razón de ser del proyecto, <em>scroll y zoom fluidos en PDFs grandes</em>. Mide la latencia al pasar páginas, saltar a otra zona, ampliar y abrir un documento gigante; los motores de 20 años no destacan aquí.</li>` : ''}
        <li><strong>Fidelidad</strong>: de los monstruos con respuesta calculable, cómo de cerca de esa respuesta dibuja cuando lo intenta —independiente del tiempo—. Premia al que <em>acierta el dibujo</em>, no al que corre; muchos motores maduros aproximan estos monstruos y sacan nota baja.</li>
        ${E ? `<li><a href="#estabilidad"><strong>Estabilidad</strong></a>: qué pasa con PDFs <em>hostiles</em>, malformados a propósito. Cuenta en cuántos de ${ETOT} aguanta sin caerse, colgarse ni comerse la memoria.</li>` : ''}
        ${C ? `<li><a href="#conformidad"><strong>Conformidad</strong></a>: cuántas features del ISO 32000 dibuja de verdad, con PDFs mínimos y válidos (de ${CTOT}). Es la <em>amplitud</em>, lo que separa a un motor de 20 años de uno escrito en un día.</li>` : ''}
      </ul>
      <p class="meta">En cifras: el que más, dibuja bien <strong>${maxRend}</strong> de ${RTOT} monstruos; el más fiel acierta un <strong>${Math.round(maxFid * 100)} %</strong>${I ? `; el más fluido saca un <strong>${Math.round(maxInter * 100)} %</strong> de interactividad` : ''}${C ? `; <strong>${confPlenos}</strong> ${confPlenos === 1 ? 'lector dibuja' : 'lectores dibujan'} las ${CTOT} features` : ''}${E ? `; <strong>${estPlenos}</strong> aguantan los ${ETOT} casos hostiles` : ''}. Ordenado por la <strong>Media</strong> de los ${I ? 'cinco' : 'cuatro'} ejes; pulsa el nombre de una columna para ordenar por ella, o una cifra para ir a su tabla completa.</p>
    </div>
    ${ls.length ? (() => {
      const conDatos = ordenadas.filter(f => f.m != null);
      const hayTop = conDatos.length > 5;
      const modo = hayTop ? radarModo : 'todos';
      const metrica = {
        media: f => f.m,
        rend: f => f.r == null ? -1 : f.r,
        inter: f => f.iv == null ? -1 : f.iv,
        fid: f => f.fn ? f.fn.media : -1,
        estab: f => f.e == null ? -1 : f.e,
        conf: f => f.c == null ? -1 : f.c,
      };
      const mostrados = modo === 'todos' || !metrica[modo]
        ? conDatos
        : conDatos.slice().sort((a, b) => metrica[modo](b) - metrica[modo](a)).slice(0, 5);
      const modos = [
        { id: 'media', label: 'Media' },
        { id: 'rend', label: 'Rendimiento' },
        ...(I ? [{ id: 'inter', label: 'Interactividad' }] : []),
        { id: 'fid', label: 'Fidelidad' },
        ...(E ? [{ id: 'estab', label: 'Estabilidad' }] : []),
        ...(C ? [{ id: 'conf', label: 'Conformidad' }] : []),
      ];
      const posiciones = EJES_RADAR.map(e => e.label).join(' · ');
      return `<p class="meta">Cada contrincante es un polígono con un eje por dimensión (${posiciones}), cada uno de centro a vértice del 0 al 100 % de su total. Cuanto más grande el polígono, mejor el motor; su forma enseña los puntos flacos. Pulsa un nombre de la leyenda para ocultarlo, o filtra lectores en la barra lateral.</p>
    ${hayTop ? `<div class="radar-ctrl">
      <span class="radar-ctrl-et">Top 5 por</span>
      <div class="selector" role="group" aria-label="Qué lectores mostrar en el radar">
        ${modos.map(mo => `<button type="button" data-radar="${mo.id}" aria-pressed="${modo === mo.id}">${mo.label}</button>`).join('')}
        <button type="button" data-radar="todos" aria-pressed="${modo === 'todos'}">Ver todos</button>
      </div>
    </div>` : ''}
    ${radarPanorama(mostrados)}`;
    })() : ''}
    ${ls.length ? `<div class="desliza"><table class="resumen panorama">
      <thead>
        <tr>
          ${cabeceraOrdenable(id, 'lector', 'Lector', 'izq fija')}
          ${cabeceraOrdenable(id, 'media', 'Media', 'centro')}
          ${cabeceraOrdenable(id, 'rend', 'Rendimiento', 'centro')}
          ${I ? cabeceraOrdenable(id, 'inter', 'Interactividad', 'centro') : ''}
          ${cabeceraOrdenable(id, 'fid', 'Fidelidad', 'centro')}
          ${E ? cabeceraOrdenable(id, 'est', 'Estabilidad', 'centro') : ''}
          ${C ? cabeceraOrdenable(id, 'conf', 'Conformidad', 'centro') : ''}
        </tr>
      </thead>
      <tbody>${cuerpo}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li><span class="bien" style="padding:0 .3em">N/M</span> pruebas superadas de ese eje (más es mejor) · <span class="lim">—</span> ese eje no lo mide</li>
      <li><strong>Fidelidad</strong>: porcentaje de cercanía a la respuesta correcta sobre los monstruos que lo intenta (no cuántos, sino cómo de bien)</li>
      ${I ? '<li><strong>Interactividad</strong>: nota de fluidez al pasar páginas, saltar, ampliar y abrir un documento gigante (más es mejor)</li>' : ''}
      <li><strong>Media</strong>: promedio de los ${I ? 'cinco' : 'cuatro'} ejes normalizados a 0-100 %; orientativa, cada eje mide algo distinto</li>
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
    claves.bien = -bien * 1e7 + SESIONES.reduce((t, s) => { const r = res(l.id, s.pdf, s.id); return t + (r && r.clase === 'ok' ? r.pagina : 0); }, 0);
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
          const t = s != null ? `<br><span class="lim">(${fmtS(s)})</span>` : '';
          return `<td class="na" title="${esc(c.motivo)}"><span class="etiqueta-na">N/A</span>${t}</td>`;
        }
        return `<td class="${c.css}${best}">${c.html}</td>`;
      }).join('')}
    </tr>`).join('');

  // En las sesiones únicas la cabecera ordenable va en la primera fila (rowspan).
  const cab1Ord = A.pruebas.map(p => {
    if (p.sesiones.length > 1) return `<th scope="colgroup" colspan="${p.sesiones.length}" class="centro"><a href="#${p.id}">${p.id}</a></th>`;
    const i = SESIONES.findIndex(s => s.pdf === p.id);
    const o = orden[id];
    const sort = o && o.col === `s${i}` ? (o.asc ? 'ascending' : 'descending') : 'none';
    return `<th scope="col" rowspan="2" aria-sort="${sort}"><a href="#${p.id}">${p.id}</a><br><button class="ordena" data-tabla="${id}" data-col="s${i}">p. 1</button></th>`;
  }).join('');

  const leyendas = {
    pagina: 'Tiempo desde que el documento está abierto hasta que la página está dibujada.',
    abrir: 'Tiempo hasta que el lector sabe cuántas páginas tiene el documento.',
    rss_mb: 'Lo máximo que ocupa el proceso en RAM (RSS) entre abrir y dibujar.',
    cpu: 'Tiempo de CPU (usuario + sistema) entre abrir y dibujar. Si es mayor que el tiempo real, el lector usa varios núcleos.',
  };

  return `
    <h1>Rendimiento</h1>
    <p class="meta">Ronda del ${esc(A.actualizado)} · ${A.lectores.length} lectores · ${esc(A.maquina)} · semilla <code>${A.semilla}</code></p>
    <div class="entrada">
      <p>Cada prueba arranca el lector en un proceso nuevo, abre uno de los PDFs y dibuja una página con el lado mayor a ${A.lado} px.
      Si no ha terminado en ${fmtLim(A.limite).slice(2)}, se corta; también si pasa de ${A.memoria_gb} GB de memoria.
      Cada ronda usa PDFs recién escritos con una semilla nueva: el dibujo y la dificultad son los mismos, pero cambia cómo están escritos. Reconocer el fichero no sirve: hay que entenderlo.</p>
      <p>«Bien» cuenta las pruebas que el lector termina y dibuja bien. Terminar sin error no es dibujar bien: mira <a href="#dibujos">lo que dibuja cada uno</a>.</p>
    </div>
    <div class="selector" role="group" aria-label="Qué mostrar">
      ${Object.entries(METRICAS).map(([k, v]) => `<button type="button" data-metrica="${k}" aria-pressed="${k === metrica}">${v.nombre}</button>`).join('')}
    </div>
    <p class="meta">${leyendas[metrica]}</p>
    ${ls.length ? `<div class="desliza"><table class="resumen">
      <thead>
        <tr>${cabeceraOrdenable(id, 'lector', 'Lector', 'izq fija').replace('scope="col"', 'scope="col" rowspan="2"')}${cabeceraOrdenable(id, 'bien', 'Bien').replace('scope="col"', 'scope="col" rowspan="2"')}${cab1Ord}</tr>
        <tr>${cab2}</tr>
      </thead>
      <tbody>${cuerpo}</tbody>
    </table></div>` : sinLectores()}
    ${leyenda()}`;
}

function leyenda() {
  return `<ul class="leyenda">
    <li><span class="etiqueta-na">N/A</span> falla o dibuja mal (el motivo, al pasar el ratón o en la página de la prueba)</li>
    <li><span class="lim">&gt; 5 min</span> no terminó a tiempo</li>
    <li><span class="lim">≥</span> se cortó y el valor siguió creciendo hasta ese momento</li>
    <li><span class="lim">—</span> sin medir</li>
    <li><span style="color:var(--mejor);font-weight:650">verde</span> el mejor entre los que dibujan bien</li>
  </ul>`;
}

const sinLectores = () => `<p class="meta">No hay ningún lector seleccionado. Elige alguno en la barra lateral.</p>`;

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
    const cuerpo = ordenadas.map(f => {
      const r = f.r;
      if (f.l.emoji) {
        const t = x => (x.motivo ? `${plano(x.html)}: ${x.motivo}` : plano(x.html));
        return `<tr>
        <td class="izq lector">${conAutor(f.l)}${f.l.nota ? `<small>${esc(f.l.nota)}</small>` : ''}</td>
        ${celdaEmoji(f.l, !r ? 'sin medir' : r.imagen ? 'tiene imagen, pero no se enseña' : 'sin imagen')}
        ${celdaEmoji(f.l, t(f.pag))}${celdaEmoji(f.l, t(f.abr))}${celdaEmoji(f.l, plano(f.cpu.html))}${celdaEmoji(f.l, plano(f.mem.html))}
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
        <td class="izq lector">${conAutor(f.l)}${f.l.nota ? `<small>${esc(f.l.nota)}</small>` : ''}</td>
        <td class="centro">${r ? mini(r.imagen, r, f.l.id, ses) : '<span class="sin-imagen">sin medir</span>'}</td>
        ${celdaPag}
        ${celdaAbr}
        <td class="${f.cpu.css}${best(r && f.pag.ok && !r.cortado && r.cpu === mCpu)}">${f.cpu.html}</td>
        <td class="${f.mem.css}${best(r && f.pag.ok && !r.cortado && r.rss_mb === mMem)}">${f.mem.html}${r ? barraLog(Math.max(r.rss_mb, 10), 10, A.memoria_gb * 1024) : ''}</td>
        ${conRef ? `<td class="${best(f.dif != null && f.dif === mDif)}">${fmtDif(f.dif)}</td>` : ''}
      </tr>`;
    }).join('');
    const refFig = conRef
      ? `<figure class="referencia"><button class="ver-ref" data-src="${esc(s.referencia)}" data-titulo="${esc(`${p.id}, ${s.titulo.toLowerCase()}: respuesta correcta`)}"><img src="${esc(s.referencia)}" alt="Respuesta correcta de ${esc(p.id)}, ${esc(s.titulo.toLowerCase())}"></button>
          <figcaption>Respuesta correcta, calculada sin ningún lector de PDF (<a href="${esc(A.repo)}/blob/main/medir/referencia.py">medir/referencia.py</a>).</figcaption></figure>`
      : `<figure class="referencia"><div class="vacia">La respuesta correcta no se puede calcular sin un lector.</div>
          <figcaption>Compara a ojo: lo normal es que los que dibujan bien se parezcan entre sí.</figcaption></figure>`;
    return `
      ${p.sesiones.length > 1 ? `<h2 id="${p.id}-${s.id}">${esc(s.titulo)}</h2>` : '<h2>Resultados</h2>'}
      <p class="meta">${esc(s.texto)}</p>
      <div class="sesion">
        ${refFig}
        ${ls.length ? `<div class="desliza"><table>
          <thead><tr>
            ${cabeceraOrdenable(id, 'lector', 'Lector', 'izq')}
            <th scope="col" class="centro">Dibujo</th>
            ${cabeceraOrdenable(id, 'pagina', 'Dibujar')}
            ${cabeceraOrdenable(id, 'abrir', 'Abrir')}
            ${cabeceraOrdenable(id, 'cpu', 'CPU')}
            ${cabeceraOrdenable(id, 'rss', 'Memoria')}
            ${conRef ? cabeceraOrdenable(id, 'dif', '<span title="Diferencia media por canal con la respuesta correcta, de 0 a 255">Diferencia</span>') : ''}
          </tr></thead>
          <tbody>${cuerpo}</tbody>
        </table></div>` : sinLectores()}
      </div>`;
  }).join('');
  const generar = `python3 generar.py ${p.id} --semilla ${A.semilla}`;
  return `
    <h1 class="fichero">${esc(p.id)}</h1>
    <p class="meta"><code>${esc(p.fichero)}</code>${p.peso ? ` · ${fmtPeso(p.peso)}` : ''} · para generarlo: <code>${esc(generar)}</code></p>
    <p class="entrada">${p.descripcion}</p>
    ${bloques}
    ${leyenda()}
    <p class="meta">«Dibujar» va del documento abierto a la página dibujada; «Abrir», hasta que el lector sabe cuántas páginas tiene. CPU y memoria cuentan todo el proceso. La barra de «Dibujar» va en escala logarítmica, de 1 ms a ${fmtLim(A.limite).slice(2)}, y la de memoria de 10 MB a ${A.memoria_gb} GB.</p>`;
}

function seccionDibujos() {
  const ls = visibles();
  const cab = SESIONES.map(s => `<th scope="col" class="izq"><a href="#${s.pdf}">${s.pdf}</a><br><span class="lim">${titulo(s)}</span></th>`).join('');
  const ref = SESIONES.map(s => `<td>${s.referencia
    ? `<button class="mini ver-ref" data-src="${esc(s.referencia)}" data-titulo="${esc(`${s.pdf}, ${titulo(s)}: respuesta correcta`)}"><img src="${esc(s.referencia)}" alt="" loading="lazy"></button>`
    : '<span class="sin-imagen">no calculable</span>'}</td>`).join('');
  const filas = ls.map(l => `<tr><td class="izq lector fija">${conAutor(l)}</td>${SESIONES.map(s => {
    const r = res(l.id, s.pdf, s.id);
    if (l.emoji) return celdaEmoji(l, !r ? 'sin medir' : r.clase === 'limite' ? fmtLim(r.limite) : r.clase === 'na' ? `N/A: ${r.motivo || ''}` : 'terminó');
    if (!r) return '<td><span class="sin-imagen">sin medir</span></td>';
    if (r.imagen) return `<td>${mini(r.imagen, r, l.id, s)}</td>`;
    const p = paso(r, 'pagina');
    const txt = r.clase === 'limite' ? fmtLim(r.limite) : `N/A: ${r.motivo || ''}`;
    return `<td><span class="sin-imagen${p.css === 'na' ? ' na' : ''}" title="${esc(txt)}">${esc(txt.length > 70 ? txt.slice(0, 68) + '…' : txt)}</span></td>`;
  }).join('')}</tr>`).join('');
  return `
    <h1>Lo que dibuja cada lector</h1>
    <p class="entrada">Terminar sin error no es dibujar bien. Cada miniatura es lo que devolvió el lector; las de borde rojo son N/A. La primera fila es la respuesta correcta, en los PDFs en los que se puede calcular sin ningún lector. La especificación permite pintar entero todo píxel que una figura toque, así que el disco macizo del <code>ovillo</code> y las líneas continuas de los <code>guiones</code> se dan por buenos en los lectores que siguen siempre esa regla. Pulsa una miniatura para verla grande junto a la respuesta correcta.</p>
    ${ls.length ? `<div class="desliza"><table class="galeria">
      <thead><tr><th scope="col" class="izq fija">Lector</th>${cab}</tr></thead>
      <tbody><tr class="correcta"><td class="izq lector fija">Respuesta correcta</td>${ref}</tr>${filas}</tbody>
    </table></div>` : sinLectores()}`;
}

function seccionMetodo() {
  const distintas = A.lectores.filter(l => l.semilla != null && l.semilla !== A.semilla);
  return `
    <h1>Cómo se mide</h1>
    <div class="entrada">
      <p>En un ${esc(A.maquina)}. Cada prueba arranca el lector en un proceso nuevo, abre el PDF y dibuja una página con el lado mayor a ${A.lado} px. Si no ha terminado en ${fmtLim(A.limite).slice(2)}, se corta, y se conserva lo que haya dado tiempo a medir. También se corta si pasa de ${A.memoria_gb} GB de memoria. Se mide una prueba cada vez, sin nada más en paralelo. Con más zoom, todo empeora.</p>
      <p>Cada ronda usa PDFs recién escritos con una semilla nueva, que no se conoce hasta que se publican los resultados: la de esta ronda es <code>${A.semilla}</code>${distintas.length ? ` (medidos aparte: ${distintas.map(l => `${esc(l.nombre)}, ${l.semilla}`).join('; ')})` : ''}. El dibujo y la dificultad son siempre los mismos, pero cambian los nombres, el orden, los operadores y los números con los que está escrito. Adaptar un lector a una semilla concreta, o a la forma en que escribe <code>generar.py</code>, es hacer trampas.</p>
      <p>Un N/A significa que el lector falla o dibuja la página mal. Las páginas de un solo color se detectan solas; los dibujos erróneos se miran a ojo y se anotan, con el motivo, en <a href="${esc(A.repo)}/blob/main/medir/veredictos.json">medir/veredictos.json</a>. Donde se puede calcular la respuesta correcta, la columna «Diferencia» da la diferencia media por canal (de 0 a 255) con lo que dibujó cada lector.</p>
      ${A.metodo}
    </div>`;
}

// ------------------------------------------------------------------ estabilidad

const EST_SIM = {
  aguanta: { s: '✓', cls: 'est-ok', txt: 'aguanta' },
  cierre: { s: '✕', cls: 'est-cierre', txt: 'cierre' },
  cuelgue: { s: '∞', cls: 'est-aviso', txt: 'cuelgue' },
  memoria: { s: 'RAM', cls: 'est-aviso', txt: 'memoria' },
};
const EST_PESO = { aguanta: 0, memoria: 1, cuelgue: 2, cierre: 3 };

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
  if (celda.estado) det.push(`normal: ${celda.estado}${celda.senal ? ' ' + celda.senal : ''}${celda.real != null ? ` (${fmtS(celda.real)})` : ''}`);
  if (celda.sanitizer && celda.stderr) det.push(`sanitizer: ${celda.stderr}`);
  if (celda.asan) det.push(`ASan: ${celda.asan.estado}${celda.asan.senal ? ' ' + celda.asan.senal : ''}${celda.asan.sanitizer ? ' · informe del sanitizer' : ''}`);
  if (celda.asan && celda.asan.sanitizer && celda.asan.stderr) det.push(celda.asan.stderr);
  const bug = e.san ? ' 🐞' : '';
  const marcaA = celda.asan ? '<sup class="est-a" title="también medido con AddressSanitizer">A</sup>' : '';
  return `<td class="centro ${sim.cls}" title="${esc(det.join(' · '))}">${sim.s}${bug}${marcaA}</td>`;
}

function celdaFuzz(l) {
  const f = (E.fuzz || {})[l.id];
  if (!f || !f.normal) return '<td class="centro lim">—</td>';
  const c = f.normal.cuenta, n = f.normal.n;
  const malo = (c.cierre || 0) + (c.cuelgue || 0) + (c.memoria || 0);
  const sanAsan = f.asan ? ((f.asan.cuenta.cierre || 0) + (f.asan.cuenta.cuelgue || 0) + (f.asan.cuenta.memoria || 0)) : 0;
  const bichos = f.asan ? (f.asan.cuenta.sanitizer || 0) : 0;
  const det = [`normal: aguanta ${c.aguanta}/${n}` + (malo ? `, cierres ${c.cierre || 0}, cuelgues ${c.cuelgue || 0}, memoria ${c.memoria || 0}` : '')];
  if (f.asan) det.push(`ASan: aguanta ${f.asan.cuenta.aguanta}/${f.asan.n}` + (bichos ? `, ${bichos} con informe del sanitizer` : ''));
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
  const ordenados = ls.slice().sort((a, b) => estable(b) - estable(a) || fuzzBien(b) - fuzzBien(a) || a.nombre.localeCompare(b.nombre, 'es'));
  const filas = ordenados.map(l => {
    const n = estable(l);
    const celdas = E.casos.map(c => celdaEst((E.resultados[l.id] || {})[c.id])).join('');
    return `<tr>
      <td class="izq lector fija">${conAutor(l)}${l.asan ? ' <span class="est-badge" title="compilado también con AddressSanitizer">ASan</span>' : ''}</td>
      <td class="bien">${n}/${tot}</td>
      ${celdas}
      ${celdaFuzz(l)}
    </tr>`;
  }).join('');
  const cab1 = grupos.map(g => `<th scope="colgroup" colspan="${g.casos.length}" class="centro est-cat">${esc(g.cat)}</th>`).join('');
  const cab2 = E.casos.map(c => `<th scope="col" class="est-col"><span title="${esc(c.desc)}">${esc(c.id)}</span></th>`).join('');
  // Hallazgos por lector (medir/estabilidad_notas.json), peor primero.
  const notas = (E.notas || {});
  const conNota = ordenados.filter(l => notas[l.id]).slice().reverse();
  const fallos = conNota.length ? `
    <h2 id="estabilidad-fallos">Fallos encontrados</h2>
    <p class="meta">Lo que cada lector no supera, visto en las pruebas o bajo el sanitizer. Los demás aguantan los ${tot} casos sin incidencias.</p>
    <dl class="est-fallos">
      ${conNota.map(l => `<dt>${conAutor(l)}</dt><dd>${esc(notas[l.id])}</dd>`).join('')}
    </dl>` : '';
  return `
    <h1>Estabilidad</h1>
    <p class="meta">${esc(E.generado)} · ${esc(E.maquina)} · se corta a los ${E.limite} s o al pasar de ${E.memoria_gb} GB</p>
    <div class="entrada">
      <p>Correr rápido no vale de nada si te caes. Aquí cada lector recibe una batería de PDFs <strong>hostiles</strong> —malformados a propósito, al revés que los monstruos— que atacan el punto flaco de cada parseador: tablas de referencias en bucle, árboles de páginas en ciclo, <code>/Length</code> que mienten, enteros que desbordan, bombas de descompresión, pilas de intérprete sin tope, recursión infinita… Varios nacieron de fallos vistos al revisar los motores. Se premia <strong>aguantar</strong>: terminar con un error limpio o dibujar algo sin pasarse de tiempo ni de memoria.</p>
      <p>Los motores de los que tenemos el código se compilan además con <a href="https://clang.llvm.org/docs/AddressSanitizer.html">AddressSanitizer</a> y UBSan (marcados <span class="est-badge">ASan</span>), que cazan la escritura fuera de límites justo cuando ocurre, aunque el binario normal no se caiga. Aquí no se escriben exploits: medimos si se caen y si tienen el agujero, no cómo colarse. La columna <strong>fuzz</strong> son ${(E.fuzz && Object.values(E.fuzz)[0] && Object.values(E.fuzz)[0].normal) ? Object.values(E.fuzz).map(f => f.normal && f.normal.n).find(Boolean) : ''} mutaciones al azar del mismo PDF válido.</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead>
        <tr>
          <th scope="col" rowspan="2" class="izq fija">Lector</th>
          <th scope="col" rowspan="2">Aguanta</th>
          ${cab1}
          <th scope="col" rowspan="2" class="est-col">fuzz</th>
        </tr>
        <tr>${cab2}</tr>
      </thead>
      <tbody>${filas}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li><span class="est-ok">✓</span> aguanta (error limpio o dibuja algo)</li>
      <li><span class="est-aviso">∞</span> se cuelga · <span class="est-aviso">RAM</span> se come la memoria</li>
      <li><span class="est-cierre">✕</span> muere por una señal (SIGSEGV/SIGABRT/SIGBUS)</li>
      <li><span class="est-cierre">🐞</span> AddressSanitizer cazó un fallo de memoria</li>
      <li><sup class="est-a">A</sup> medido también con ASan · pasa el ratón por una celda para el detalle</li>
    </ul>
    ${fallos}`;
}

// ------------------------------------------------------------------ conformidad

function celdaConf(c) {
  if (!c) return '<td></td>';
  if (c.clase === 'bien') return `<td class="est-ok" title="dibuja la feature · dif ${c.dif}">✓</td>`;
  if (c.clase === 'mal') return `<td class="est-aviso" title="color erróneo: dibujó rgb(${(c.medio || []).join(', ')}) · dif ${c.dif}">✕</td>`;
  if (c.clase === 'sin_salida') return `<td class="est-aviso" title="no dibuja nada (error al abrir o dibujar)">–</td>`;
  const s = c.clase === 'cuelgue' ? '∞' : c.clase === 'memoria' ? 'RAM' : '✕';
  return `<td class="est-cierre" title="${esc(c.clase)}">${s}</td>`;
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
  const ordenados = ls.slice().sort((a, b) => bien(b) - bien(a) || a.nombre.localeCompare(b.nombre, 'es'));
  const filas = ordenados.map(l => `<tr>
      <td class="izq lector fija">${conAutor(l)}</td>
      <td class="bien">${bien(l)}/${tot}</td>
      ${C.pruebas.map(p => celdaConf((C.resultados[l.id] || {})[p.id])).join('')}
    </tr>`).join('');
  const cab1 = grupos.map(g => `<th scope="colgroup" colspan="${g.pruebas.length}" class="centro est-cat">${esc(g.cat)}</th>`).join('');
  const cab2 = C.pruebas.map(p => `<th scope="col" class="est-col"><span title="${esc(p.desc)} · objetivo rgb(${p.objetivo.join(', ')})">${esc(p.id)}</span></th>`).join('');
  return `
    <h1>Conformidad</h1>
    <p class="meta">${esc(C.generado)} · ${esc(C.maquina)}</p>
    <div class="entrada">
      <p>Un motor puede ser rapidísimo y aguantarlo todo y aun así entender solo un rincón del ISO 32000. Aquí cada lector recibe PDFs <strong>válidos y minúsculos</strong>, cada uno con UNA sola feature del estándar: un filtro de stream (LZW, ASCII85…), un espacio de color (Separation, DeviceN, Indexed…), un sombreado, una imagen en línea, un patrón… Se premia la <strong>amplitud</strong>: cuántas features dibuja de verdad. Es lo que separa a un motor de 20 años de uno escrito en un día, aunque los dos corran rápido y no se caigan.</p>
      <p>La respuesta correcta se sabe por construcción, sin ningún motor de oráculo: cada prueba está hecha para que la página salga de un color liso conocido. Si el motor soporta la feature, sale ese color; si no, la deja en blanco, la dibuja mal o da error. Pasa el ratón por una celda para ver qué color salió.</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead>
        <tr>
          <th scope="col" rowspan="2" class="izq fija">Lector</th>
          <th scope="col" rowspan="2">Conforme</th>
          ${cab1}
        </tr>
        <tr>${cab2}</tr>
      </thead>
      <tbody>${filas}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li><span class="est-ok">✓</span> dibuja la feature</li>
      <li><span class="est-aviso">✕</span> color erróneo (casi siempre la deja en blanco: no la soporta) · <span class="est-aviso">–</span> no dibuja nada</li>
      <li><span class="est-cierre">∞ / RAM / ✕</span> se cuelga, se queda sin memoria o se cae · pasa el ratón por una celda para el detalle</li>
    </ul>`;
}

function celdaInteract(ms, nt, estado) {
  if (ms == null) {
    const s = estado === 'cuelgue' ? '∞' : estado === 'memoria' ? 'RAM' : estado === 'cierre' ? '✕' : '–';
    return `<td class="est-aviso" title="${esc(estado || 'no dibujó')}">${s}</td>`;
  }
  const cls = nt >= 0.66 ? 'it-bien' : nt >= 0.33 ? 'it-medio' : 'it-mal';
  const txt = ms >= 1000 ? (ms / 1000).toFixed(ms >= 10000 ? 0 : 1) + ' s' : Math.round(ms) + ' ms';
  return `<td class="centro ${cls}" title="nota ${Math.round(nt * 100)}/100 · ${ms} ms">${txt}</td>`;
}

function seccionInteractividad() {
  const ls = visibles().filter(a => I.lectores.some(l => l.id === a.id)).map(a => I.lectores.find(l => l.id === a.id));
  const sp = I.subpruebas;
  const ordenados = ls.slice().sort((a, b) => I.resultados[b.id].inter - I.resultados[a.id].inter
    || a.nombre.localeCompare(b.nombre, 'es'));
  const filas = ordenados.map(l => {
    const r = I.resultados[l.id];
    return `<tr>
      <td class="izq lector fija">${conAutor(l)}</td>
      <td class="bien">${Math.round(r.inter * 100)} %</td>
      ${sp.map(s => celdaInteract(r.ms[s.id], (r.notas || {})[s.id] || 0, (r.estados || {})[s.id])).join('')}
    </tr>`;
  }).join('');
  const cab = sp.map(s => `<th scope="col" class="est-col"><span title="${esc(s.desc)} · bueno ≤ ${s.bueno} ms, malo ≥ ${s.malo} ms">${esc(s.id)}</span></th>`).join('');
  return `
    <h1>Interactividad</h1>
    <p class="meta">${esc(I.generado)} · ${esc(I.maquina)}</p>
    <div class="entrada">
      <p>La razón de ser del proyecto: abrir PDFs gigantes y <strong>moverse por ellos con fluidez</strong>. Correr rápido una vez no basta; lo que se siente es la latencia al <strong>pasar páginas</strong>, <strong>saltar</strong> a otra zona, <strong>ampliar</strong> y abrir un <strong>documento gigante</strong>. Cada subprueba es una latencia que se convierte en una nota de 0 a 100 (presupuesto en escala logarítmica); la Interactividad es la media de las cuatro.</p>
      <p>Las tres primeras se miden sobre el <strong>pergamino</strong> (un PDF sano de 1000 páginas normales pero densas, con una cenefa compartida que castiga a quien no cachea los recursos); la cuarta, sobre el <strong>abismo</strong> (una página de 381 km). Aquí los motores de 20 años no destacan: desplazar o ampliar un documento gigante no es lo suyo.</p>
    </div>
    ${ls.length ? `<div class="desliza"><table class="resumen estabilidad">
      <thead><tr>
        <th scope="col" class="izq fija">Lector</th>
        <th scope="col">Inter.</th>
        ${cab}
      </tr></thead>
      <tbody>${filas}</tbody>
    </table></div>` : sinLectores()}
    <ul class="leyenda">
      <li>Cada celda es la latencia medida; <span class="it-bien">verde</span> fluido, <span class="it-medio">ámbar</span> regular, <span class="it-mal">rojo</span> lento (la nota, en el título)</li>
      <li><strong>scroll</strong> mediana por página · <strong>salto</strong> primera página fría · <strong>zoom</strong> pergamino a 4000 px · <strong>gigante</strong> abismo a 1000 px</li>
      <li><span class="est-aviso">– / ∞ / RAM / ✕</span> no dibujó, se colgó, se quedó sin memoria o se cayó</li>
    </ul>`;
}

// ------------------------------------------------------------------ barra lateral y navegación

function pintarLateral() {
  $('#ronda').innerHTML = `Ronda del ${esc(A.actualizado)} · semilla ${A.semilla}`;
  $('#enlace-repo').href = A.repo;
  $('#secciones').innerHTML = `
    <a href="#resumen">Resumen</a>
    <a href="#rendimiento">Rendimiento</a>
    <a href="#dibujos">Lo que dibuja cada uno</a>
    ${I ? '<a href="#interactividad">Interactividad</a>' : ''}
    ${E ? '<a href="#estabilidad">Estabilidad</a>' : ''}
    ${C ? '<a href="#conformidad">Conformidad</a>' : ''}
    <span class="grupo">Pruebas</span>
    ${A.pruebas.map(p => `<a class="sub" href="#${p.id}">${p.id}</a>`).join('')}
    <span class="grupo">Más</span>
    <a href="#metodo">Cómo se mide</a>`;
  $('#lectores').innerHTML = A.lectores.map(l => `<li><label>
      <input type="checkbox" value="${esc(l.id)}" ${ocultos.has(l.id) ? '' : 'checked'}>
      <span>${esc(l.nombre)}${l.nota ? `<small>${esc(l.nota)}</small>` : ''}</span>
    </label></li>`).join('');
}

function seccionActual() {
  const h = decodeURIComponent(location.hash.slice(1));
  const base = h.split('-')[0];
  if (base === 'estabilidad' && E) return base;
  if (base === 'conformidad' && C) return base;
  if (base === 'interactividad' && I) return base;
  if (['resumen', 'rendimiento', 'dibujos', 'metodo'].includes(base)) return base;
  return A.pruebas.some(p => p.id === base) ? base : 'resumen';
}

function pintar(volverArriba = false) {
  const sec = seccionActual();
  const p = A.pruebas.find(x => x.id === sec);
  const main = $('#contenido');
  main.innerHTML = sec === 'dibujos' ? seccionDibujos()
    : sec === 'metodo' ? seccionMetodo()
    : sec === 'estabilidad' ? seccionEstabilidad()
    : sec === 'conformidad' ? seccionConformidad()
    : sec === 'interactividad' ? seccionInteractividad()
    : sec === 'rendimiento' ? seccionRendimiento()
    : p ? seccionPrueba(p) : seccionResumen();
  document.querySelectorAll('#secciones a').forEach(a => {
    if (a.getAttribute('href') === `#${sec}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = `${p ? p.id : sec === 'dibujos' ? 'Lo que dibuja cada lector' : sec === 'metodo' ? 'Cómo se mide' : sec === 'estabilidad' ? 'Estabilidad' : sec === 'conformidad' ? 'Conformidad' : sec === 'interactividad' ? 'Interactividad' : sec === 'rendimiento' ? 'Rendimiento' : 'Resumen'} · PDF arena`;
  if (volverArriba) {
    const ancla = location.hash.includes('-') ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (ancla) ancla.scrollIntoView();
    else window.scrollTo(0, 0);
  }
}

// ------------------------------------------------------------------ visor de imágenes

function abrirVisor(tituloTxt, imagenes, motivo) {
  const d = $('#visor');
  d.innerHTML = `
    <div class="visor-cab"><h3 id="visor-titulo">${esc(tituloTxt)}</h3><button type="button" data-cerrar>Cerrar</button></div>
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
  const t = ev.target.closest('button, a');
  if (!t) return;
  if (t.matches('[data-metrica]')) { metrica = t.dataset.metrica; pintar(); return; }
  if (t.matches('[data-radar]')) { radarModo = t.dataset.radar; pintar(); return; }
  if (t.matches('button.ordena')) {
    const { tabla, col } = t.dataset;
    const o = orden[tabla];
    orden[tabla] = o && o.col === col ? { col, asc: !o.asc } : { col, asc: true };
    pintar();
    return;
  }
  if (t.matches('.mini[data-lector]')) {
    const { lector, pdf, ses } = t.dataset;
    const r = res(lector, pdf, ses);
    const s = SESIONES.find(x => x.pdf === pdf && x.id === ses);
    const imgs = [[r.imagen, nombreLector[lector]]];
    if (s.referencia) imgs.push([s.referencia, 'Respuesta correcta']);
    const extra = r.clase === 'ok' ? ` · ${fmtS(r.pagina)}` : '';
    abrirVisor(`${nombreLector[lector]} · ${pdf}, ${titulo(s)}${extra}`, imgs, r.clase === 'na' ? r.motivo : null);
    return;
  }
  if (t.matches('.ver-ref')) { abrirVisor(t.dataset.titulo, [[t.dataset.src, 'Respuesta correcta']]); return; }
  if (t.matches('[data-cerrar]')) { $('#visor').close(); return; }
  if (t.id === 'todos') { ocultos.clear(); guardar(); pintarLateral(); pintar(); return; }
  if (t.id === 'ninguno') { A.lectores.forEach(l => ocultos.add(l.id)); guardar(); pintarLateral(); pintar(); return; }
  if (t.id === 'boton-menu') {
    const abierto = $('#lateral').classList.toggle('abierto');
    t.setAttribute('aria-expanded', abierto);
    return;
  }
  if (t.matches('#secciones a') && $('#lateral').classList.contains('abierto')) {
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

// Cerrar el visor al pulsar fuera de él.
$('#visor').addEventListener('click', ev => { if (ev.target === ev.currentTarget) ev.currentTarget.close(); });

$('#lectores').addEventListener('change', ev => {
  const c = ev.target;
  if (c.checked) ocultos.delete(c.value); else ocultos.add(c.value);
  guardar();
  pintar();
});

window.addEventListener('hashchange', () => pintar(true));

pintarLateral();
pintar(true);
