// alm.js v18 (v2.52: 📌 Noticia fija: las antiguas, plegadas en la vista previa) · v17 (v2.51: 📌 Noticia fija con la más reciente arriba) · v16 (v2.49: 📌 Noticia fija: «Fijar arriba») · v15 (v2.48: 📌 Noticia fija con dibujo: 📎 subir imagen) · v14 (v2.47: 📖 victorias con el texto nuevo del escucha v12.19) · v13 (v2.33: 📡 parte semanal de la sonda: interruptor y vista previa) · v12 (v2.31: ⬇ Descargas y 🔗 Enlaces, con 📎 subir archivo) · v11 (v2.28: 🧾 qué contestó la IA en cada búsqueda) · v10 (v2.27: fichas actualizadas y marcas 🆕/🔄, 🔎 buscar ahora, por lote) · v9 (v2.26: ⚙ parámetros y gasto de la búsqueda del archivo de la red) · v8 (v2.25: 🌀 Raxxla › 🛰 Archivo de la red, 🔒 secreto) · v7 (v2.22: 🌀 Raxxla con 4 secciones y 📎 subir archivos) · v6 (v2.21: 🌀 Raxxla, bitácora de MK1 EL PADRINO) · v5 (v1.71: ⚙ Ajustes y [off]) · v4 (v1.70: 📖 Bitácora) · v3 (v1.69: escribir sin saltos) · v2 (v1.63: pestaña 📡 Parte) · v1 (v1.56) - Pantalla ACCESO: ALMIRANTAZGO: editar los .txt del almirante sin entrar en GitHub.
// Se abre con la dirección …/cdsn-web/#almirantazgo. Solo guarda con un token de GitHub del almirante,
// que se queda en su navegador (localStorage). Sin token se puede mirar, pero no guardar.
// Respeta los comentarios (#) de cada archivo: solo cambia las líneas que se tocan.
(() => {
"use strict";
const DUENO = "ortemedder", API = "https://api.github.com", KTOK = "cdsn_alm_token";
const ARCH = {
  ord: {repo: "cdsn-datos", path: "ordenes.txt", nom: "🎖 Órdenes", tipo: "ord",
        ayuda: "Órdenes para el parte de la IA, una por línea y en lenguaje normal (puedes nombrar los sistemas tal cual). Mandan sobre su criterio. «· hasta DD/MM» al final = caduca sola; [off] al principio = apagada; # = comentario."},
  op:  {repo: "cdsn-datos", path: "operaciones.txt", nom: "🛡 Operaciones", tipo: "op",
        ayuda: "Lo que hace CDSN a propósito (p. ej. bajar nuestra influencia para que otra facción no se retire). Mientras dure, la web pone 🛡 OPERACIÓN PROPIA, no salta el FLASH y la IA lo explica. Al pasar la fecha se ignora sola."},
  nf:  {repo: "cdsn-datos", path: "noticia_fija.txt", nom: "📌 Noticia fija", tipo: "nf",
        ayuda: "Sale en La Crónica como 📌 COMUNICADO DEL ALMIRANTE. Primera línea = titular; el resto, el texto. **así** = negrita. «img: archivo.jpg» = dibujo: con «📎 Subir imagen» se sube a la web y se añade solo a la primera noticia. Una línea con solo --- separa dos noticias; la más reciente va arriba, aquí y en La Crónica. 📍 Fijar arriba = esa noticia sale siempre la primera de La Crónica, encima de todo, hasta que lo quites. Vacío = sin noticia fija."},
  imp: {repo: "cdsn-datos", path: "imprescindibles.txt", nom: "◆ Bastiones", tipo: "imp",
        ayuda: "Los sistemas que no queremos perder. Nivel 1 (◆): controlarlos. Nivel 2 (◇): no perder presencia. Sus alertas van siempre primero y pueden lanzar el FLASH."},
  arq: {repo: "cdsn-datos", path: "arquitectos.txt", nom: "🏗 Arquitectos", tipo: "arq",
        ayuda: "Quién colonizó cada sistema. Si es un CMDR de CDSN, la web le avisa cuando su sistema está en peligro. «heredado *» = anterior a la colonización. El escucha añade al final los sistemas nuevos."},
  an:  {repo: "cdsn-datos", path: "anuncios.txt", nom: "📢 Anuncios", tipo: "an",
        ayuda: "Anuncios al final del informe de la IA, uno distinto cada día. Primera línea = titular; una línea con ~ = subtítulo; «pie: …» = pie; «img: archivo.jpg» = imagen (el archivo, subido a cdsn-web); 📌 Fijar = sale siempre en el recuadro junto al parte (si fijas varios, se turnan); el resto, el texto (**negrita**; [texto](#raxxla) = enlace a una sección de La Crónica, [texto](#padrino) = a la bitácora del Padrino). --- separa anuncios."},
  bit: {repo: "cdsn-datos", path: "bitacora.txt", nom: "📖 Bitácora", tipo: "bit",
        ayuda: "Anécdotas y efemérides del escuadrón. Arriba, las propuestas automáticas (récords de tráfico, victorias, sistemas nuevos): edítalas si quieres y apruébalas o descártalas. Debajo, escribe anécdotas nuevas. Luego «Revisar y guardar»."},
  rax: {repo: "cdsn-datos", path: "padrino.txt", nom: "🌀 Raxxla", sec: "📜 Dossier histórico", tipo: "nf",
        ayuda: "Bitácora de MK1 EL PADRINO · 📜 Dossier histórico. Lo que escribas sale al abrir su bitácora en «¿Dónde está RAXXLA?». Primera línea = título de la entrada (por ejemplo la fecha); el resto, el texto. **así** = negrita; [[Sistema]] = enlace a su ficha. Una línea con solo --- separa dos entradas; la más nueva, arriba. ⚪ Apagado = no sale."},
  rax2: {repo: "cdsn-datos", path: "padrino_sistemas.txt", nom: "🌀 Raxxla", sec: "🧭 Sistemas, búsquedas y vectores", sub: 1, tipo: "nf",
        ayuda: "Bitácora de MK1 EL PADRINO · 🧭 Sistemas, búsquedas y vectores. Igual que el dossier: título, texto, --- entre entradas. Pon los sistemas como [[Nombre del sistema]] y en la web se pueden tocar para abrir su ficha."},
  rax3: {repo: "cdsn-datos", path: "padrino_hipotesis.txt", nom: "🌀 Raxxla", sec: "❓ Hipótesis y anomalías", sub: 1, tipo: "nf",
        ayuda: "Bitácora de MK1 EL PADRINO · ❓ Hipótesis y anomalías. Título, texto y --- entre entradas."},
  rax4: {repo: "cdsn-datos", path: "padrino_espectros.txt", nom: "🌀 Raxxla", sec: "📈 Espectrogramas", sub: 1, tipo: "nf",
        ayuda: "Bitácora de MK1 EL PADRINO · 📈 Espectrogramas. Título, texto y sus archivos: con «📎 Subir imagen o audio» se sube a la web y se añade la línea img: o audio: a la última entrada (jpg, png, mp3, ogg; hasta 5 MB). --- entre entradas."},
  mie: {repo: "cdsn-web", path: "miembros.txt", nom: "👥 Miembros", tipo: "mie",
        ayuda: "Miembros de CDSN tal cual salen en el juego (uno por fila). Sirve para las insignias doradas, «A avisar hoy» y la pestaña Miembros."}
};
ARCH.red = {repo: "cdsn-datos", path: "raxxla_red.txt", nom: "🌀 Raxxla", sec: "🛰 Archivo de la red · 🔒 SECRETO", sub: 1, tipo: "nf",
  ayuda: "🔒 SECRETO, EN PREPARACIÓN · Lo que Claude encuentra en la red sobre Raxxla. Por ahora solo se ve aquí; saldrá en «¿Dónde está RAXXLA?» cuando enciendas «🛰 Archivo de la red» en ⚙ Ajustes. Cada ficha: primera línea «fecha · titular»; «tipo: canon | desarrolladores | comunidad | pista | prensa»; «fuente: enlace» (una o varias); el resto, el resumen. --- separa fichas; la más nueva, arriba. Los días que marques abajo, la IA busca novedades: las fichas nuevas salen arriba con 🆕 y, si amplía una que ya existe, la actualiza, la sube y la marca 🔄 (las marcas duran hasta la búsqueda siguiente). Ojo: el archivo está en cdsn-datos, que es público."};
ARCH.des = {repo: "cdsn-datos", path: "descargas.txt", nom: "⬇ Descargas", tipo: "nf",
  ayuda: "Sale en la pestaña ⬇ Descargas de la web. Con «📎 Subir archivo» el archivo se sube a la web (hasta 25 MB) y se añade aquí una descarga nueva con su nombre: cámbialo si quieres, escribe debajo para qué sirve y «Revisar y guardar». Cada descarga: primera línea = nombre; «archivo: …» o «url: https://…» (si está en otra web); «cat: …» = categoría (opcional, agrupa); el resto, para qué sirve (**negrita**). --- separa descargas. ⚪ Apagado = no sale. Ojo: lo que se sube es público."};
ARCH.enl = {repo: "cdsn-datos", path: "enlaces.txt", nom: "🔗 Enlaces", tipo: "nf",
  ayuda: "Sale en la pestaña 🔗 Enlaces de la web. Cada enlace: primera línea = nombre de la web; «url: https://…»; «cat: …» = categoría (opcional, agrupa); el resto, para qué sirve (**negrita**). --- separa enlaces. ⚪ Apagado = no sale."};
const REC_K = ["des", "enl"];   // v2.31
const RAXG = ["rax", "rax2", "rax3", "rax4", "red"];   // v2.22: las 4 secciones de la bitácora del Padrino, bajo la pestaña 🌀 Raxxla
const ESP = ["heredado *", "colonizado (arquitecto oculto)"];
const PARTE = {nom: "📡 Parte", tipo: "parte", ayuda: "Pide un SITREP ESPECIAL a la IA ahora. Llega a La Crónica en unos minutos (cuesta en torno a 1 céntimo)."};
let PT = {cuenta: false, nota: "", estado: "", run: null, info: null};
let TIT0 = document.title, TAB = "ord", ST = {}, MSG = "", BUSCA = {arq: "", mie: ""}, REVISA = null, OCUP = false;

// ---------- utilidades ----------
const $ = s => document.querySelector(s);
const e_ = s => (typeof esc == "function" ? esc(s) : String(s ?? "").replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c])));
const tok = () => { try { return localStorage.getItem(KTOK) || ""; } catch (x) { return ""; } };
const b64e = s => { const b = new TextEncoder().encode(s); let r = ""; for (let i = 0; i < b.length; i += 0x8000) r += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(r); };
const b64d = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));
const esCom = t => !t.trim() || t.trim().startsWith("#");
const sisCDSN = () => (typeof D != "undefined" && D && D.sistemas) ? Object.keys(D.sistemas).filter(n => !D.sistemas[n].fuera) : [];
const miembros = () => (typeof MIEM != "undefined" && MIEM) ? [...MIEM.values()] : [];
const hoyIso = () => new Date().toLocaleDateString("sv-SE", {timeZone: "Europe/Madrid"});
function parecido(n, L) {  // el nombre más parecido (para «¿quisiste decir…?»)
  const a = n.toLowerCase(); let best = "", bd = 99;
  for (const x of L) { const b = x.toLowerCase(); if (Math.abs(a.length - b.length) > 3) continue;
    const d = lev(a, b); if (d < bd) { bd = d; best = x; } }
  return bd <= 3 ? best : "";
}
function lev(a, b) { const m = a.length, n = b.length, d = Array.from({length: m + 1}, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] == b[j - 1] ? 0 : 1));
  return d[m][n]; }

// ---------- GitHub ----------
async function gh(metodo, repo, path, cuerpo) {
  const h = {"Accept": "application/vnd.github+json"}; const t = tok();
  if (t) h.Authorization = "Bearer " + t;
  if (cuerpo) h["Content-Type"] = "application/json";
  const r = await fetch(`${API}/repos/${DUENO}/${repo}/contents/${path}` + (metodo == "GET" ? "?ref=main&_=" + Date.now() : ""),
    {method: metodo, headers: h, body: cuerpo ? JSON.stringify(cuerpo) : undefined, cache: "no-store"});
  const exp = r.headers.get("github-authentication-token-expiration");
  if (exp) ST._caduca = exp;
  let j = null; try { j = await r.json(); } catch (x) {}
  if (!r.ok) { const er = new Error((j && j.message) || ("HTTP " + r.status)); er.status = r.status; throw er; }
  return j;
}
async function carga(k, forzar) {
  if (ST[k] && !forzar) return;
  const A = ARCH[k];
  ST[k] = {cargando: true};
  try {
    let txt, sha = null;
    if (tok()) { const j = await gh("GET", A.repo, A.path); txt = b64d(j.content || ""); sha = j.sha; }
    else { const r = await fetch(`https://raw.githubusercontent.com/${DUENO}/${A.repo}/main/${A.path}?${Date.now()}`); if (!r.ok) throw new Error("HTTP " + r.status); txt = await r.text(); }
    const fin = txt.endsWith("\n");
    ST[k] = {orig: txt, sha, fin, L: (fin ? txt.slice(0, -1) : txt).split("\n").map(t => ({t}))};
  } catch (x) {
    ST[k] = {error: x.status == 401 ? "El token no vale o ha caducado. Pon uno nuevo." : x.status == 404 ? "No encuentro el archivo (o el token no tiene acceso a " + A.repo + ")." : "No se pudo leer: " + x.message};
  }
  pinta();
}
const texto = k => { const S = ST[k]; return S.L.filter(l => !l.del).map(l => l.t).join("\n") + (S.fin ? "\n" : ""); };
const cambiado = k => ST[k] && ST[k].L && texto(k) != ST[k].orig;

// ---------- formatos de cada archivo ----------
const RX_HASTA = /\s*[·\-,;]?\s*hasta\s+(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{2,4}))?\s*$/i;
const RX_OFF = /^\s*\[off\]\s*/i;
function opLee(t) { const off = RX_OFF.test(t); t = t.replace(RX_OFF, ""); const i = t.indexOf("="); const sys = t.slice(0, i).trim(); let q = t.slice(i + 1).trim(), f = "";
  const m = q.match(RX_HASTA);
  if (m) { let y = m[3] ? +m[3] : new Date().getFullYear(); if (y < 100) y += 2000;
    f = `${y}-${String(m[2]).padStart(2, "0")}-${String(m[1]).padStart(2, "0")}`; q = q.slice(0, m.index).trim(); }
  return {sys, q, f, off}; }
function opEsc(o) { let h = ""; if (o.f) { const [y, m, d] = o.f.split("-"); h = ` · hasta ${d}/${m}` + (+y != new Date().getFullYear() ? "/" + y : ""); }
  return `${o.off ? "[off] " : ""}${o.sys.trim()} = ${o.q.trim()}${h}`; }
const filasKV = k => ST[k].L.map((l, i) => [l, i]).filter(([l]) => !l.del && !esCom(l.t) && l.t.includes("="));
function nivDe(L, i) { let n = 1; for (let j = 0; j <= i; j++) { const m = L[j].t.trim().match(/^\[\s*nivel\s*(\d+)\s*\]$/i); if (m && !L[j].del) n = +m[1]; } return n; }

// ---------- comprobaciones (errores bloquean el guardado; avisos no) ----------
function revisa(k) {
  const S = ST[k], err = [], av = [], SIS = sisCDSN(), sis = new Set(SIS.map(x => x.toLowerCase())), hay = SIS.length > 0;
  const malSis = (n, donde) => { if (hay && !sis.has(n.toLowerCase())) { const p = parecido(n, SIS); return `${donde}: «${n}» no es un sistema de CDSN` + (p ? ` · ¿quisiste decir «${p}»?` : ""); } return ""; };
  if (!S || !S.L) return {err, av};
  if (k == "op") {
    const vistos = new Set();
    for (const [l, i] of filasKV(k)) { const o = opLee(l.t), fila = "Fila «" + (o.sys || "?") + "»";
      if (!o.sys) err.push("Hay una operación sin sistema");
      else { const m = malSis(o.sys, fila); if (m) err.push(m); if (vistos.has(o.sys.toLowerCase())) err.push(fila + ": repetida"); vistos.add(o.sys.toLowerCase()); }
      if (!o.q) err.push(fila + ": falta qué hacemos");
      if (o.off) continue;
      if (!o.f) av.push(fila + ": sin fecha, dura 7 días desde que se guarda");
      else if (o.f < hoyIso()) av.push(fila + ": la fecha ya pasó (se ignora; puedes borrarla)"); }
  }
  if (k == "imp") {
    const vistos = new Set();
    S.L.forEach((l, i) => { if (l.del || esCom(l.t) || /^\[/.test(l.t.trim())) return; const n = l.t.trim();
      const m = malSis(n, "Bastión"); if (m) err.push(m);
      if (vistos.has(n.toLowerCase())) err.push(`«${n}» está repetido`); vistos.add(n.toLowerCase()); });
  }
  if (k == "arq") {
    const vistos = new Set(), MI = new Set(miembros().map(x => x.toLowerCase()));
    for (const [l] of filasKV(k)) { const i = l.t.indexOf("="), n = l.t.slice(0, i).trim(), v = l.t.slice(i + 1).trim();
      if (!n || !v) { err.push("Hay una fila sin sistema o sin arquitecto"); continue; }
      if (vistos.has(n.toLowerCase())) err.push(`«${n}» está dos veces`); vistos.add(n.toLowerCase());
      if (hay && !sis.has(n.toLowerCase()) && l.nuevo) av.push(`«${n}» no es ahora un sistema de CDSN`);
      if (l.nuevo && !ESP.includes(v) && MI.size && !MI.has(v.toLowerCase())) av.push(`«${v}» no está en Miembros: no saldrá como CMDR de CDSN`); }
  }
  if (REC_K.includes(k) && typeof recLee == "function") {   // v2.31
    for (const e of recLee(texto(k), true)) { const n = "«" + (e.tit || "?") + "»";
      if (!e.url && !e.arch) av.push(n + ": " + (k == "des" ? "le falta «archivo:» o «url:»" : "le falta «url:»") + " (sale sin botón)");
      else if (typeof recHref == "function" && !recHref(e)) err.push(n + ": " + (e.arch ? "el archivo «" + e.arch + "» no vale" : "la dirección «" + e.url + "» no vale (tiene que ser https://…)")); }
  }
  if (k == "mie") {
    const vistos = new Set();
    S.L.forEach(l => { if (l.del || esCom(l.t)) return; const n = l.t.trim();
      if (vistos.has(n.toLowerCase())) err.push(`«${n}» está repetido`); vistos.add(n.toLowerCase()); });
  }
  return {err, av};
}

// ---------- diferencias (+ / −) ----------
function diff(a, b) {
  const A = a.split("\n"), B = b.split("\n"), m = A.length, n = B.length;
  const T = Array.from({length: m + 1}, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) T[i][j] = A[i] == B[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const R = []; let i = 0, j = 0;
  while (i < m && j < n) { if (A[i] == B[j]) { i++; j++; } else if (T[i + 1][j] >= T[i][j + 1]) R.push(["-", A[i++]]); else R.push(["+", B[j++]]); }
  while (i < m) R.push(["-", A[i++]]); while (j < n) R.push(["+", B[j++]]);
  return R.filter(([, t]) => t.trim() !== "" || true);
}

// ---------- pintar ----------
const dl = (id, L) => `<datalist id="${id}">${L.map(x => `<option value="${e_(x)}">`).join("")}</datalist>`;
function pinta() {
  const v = $("#alm"); if (!v) return;
  const S = ST[TAB], A = ARCH[TAB] || (TAB == "aj" ? AJUSTES : PARTE), t = tok(), rv = TAB == "parte" || TAB == "aj" ? {err: [], av: []} : revisa(TAB);
  let h = `<div class="almTop"><img src="sello-almirante.png" alt="Sello del almirante"><h1>ACCESO: ALMIRANTAZGO</h1>
<span class="almK">${t ? `🔑 token guardado en este navegador${ST._caduca ? ` · caduca el ${e_(new Date(ST._caduca).toLocaleDateString("es-ES"))}` : ""} · <a href="#" data-a="olvida">olvidar</a>` : `<span style="color:#ffd228">🔒 solo lectura: falta el token</span> · <a href="#" data-a="token">poner token</a>`}
 · <a href="#" data-a="salir">volver a la web</a></span></div>`;
  if (MSG) h += `<div class="almMsg">${MSG}</div>`;
  h += `<div class="almTabs">${Object.entries(ARCH).filter(([, x]) => !x.sub).map(([k, x]) => `<button data-tab="${k}" class="${k == TAB || k == "rax" && RAXG.includes(TAB) ? "on" : ""}">${x.nom}${(k == "rax" ? RAXG.some(cambiado) : cambiado(k)) ? " ●" : ""}</button>`).join("")}<button data-tab="parte" class="${TAB == "parte" ? "on" : ""}">${PARTE.nom}</button><button data-tab="flota" class="${TAB == "flota" ? "on" : ""}">🚀 Flota</button><button data-tab="aj" class="${TAB == "aj" ? "on" : ""}">${AJUSTES.nom}</button></div><div class="almBox">`;
  if (TAB == "aj") { if (ST._pideTok || !t && ST._pideTok !== false && !ST._visto) h += tokenHTML(); h += ajHTML() + `</div>`; v.innerHTML = h; return; }
  if (TAB == "flota") { h += flHTML() + `</div>`; v.innerHTML = h; const b = $("#almFlB"); if (b && FL._foco) { b.focus(); b.setSelectionRange(b.value.length, b.value.length); FL._foco = 0; } return; }
  if (TAB == "parte") { if (ST._pideTok || !t && ST._pideTok !== false && !ST._visto) h += tokenHTML(); h += parteHTML() + `</div>`; v.innerHTML = h; return; }
  if (ST._pideTok || !t && ST._pideTok !== false && !ST._visto) h += tokenHTML();
  if (RAXG.includes(TAB)) h += `<div class="almSub">${RAXG.map(k => `<button data-tab="${k}" class="${k == TAB ? "on" : ""}">${ARCH[k].sec}${cambiado(k) ? " ●" : ""}</button>`).join("")}</div>`;
  h += `<div class="almAy">${e_(A.ayuda)}</div>`;
  if (TAB == "red") h += rbHTML();   // v2.26: parámetros y gasto de la búsqueda automática
  if (!S || S.cargando) h += `<p>Cargando ${e_(A.path)}…</p>`;
  else if (S.error) h += `<p class="almErr">⚠ ${e_(S.error)}</p>`;
  else h += ({ord: pintaTexto, op: pintaOp, nf: pintaNf, an: pintaNf, bit: pintaBit, imp: pintaImp, arq: pintaArq, mie: pintaMie})[A.tipo]();
  if (S && S.L) {
    h += `<div class="almRow">${A.tipo == "ord" ? "" : `<button data-a="texto" class="almB">📝 ${S.verTexto ? "Ver como tabla" : "Ver como texto"}</button>`}<span style="flex:1"></span>
<button data-a="descarta" class="almB"${cambiado(TAB) ? "" : " disabled"}>Descartar cambios</button>
<button data-a="revisa" class="almB almP"${cambiado(TAB) ? "" : " disabled"}>💾 Revisar y guardar</button></div>`;
    h += `<div class="almChk" id="almChk">${chkHTML(rv)}</div>`;
    h += `<div id="almDifW">${REVISA == TAB ? revisaHTML(rv) : ""}</div>`;
  }
  h += `</div>` + dl("almSis", sisCDSN().sort()) + dl("almArq", [...ESP, ...miembros().sort()]);
  const foco = document.activeElement && document.activeElement.dataset ? [document.activeElement.dataset.i, document.activeElement.dataset.c, document.activeElement.selectionStart] : null;
  v.innerHTML = h;
  if (foco && foco[1]) { const el = v.querySelector(`[data-i="${foco[0]}"][data-c="${foco[1]}"]`); if (el) { el.focus(); try { el.setSelectionRange(foco[2], foco[2]); } catch (x) {} } }
}
function tokenHTML() {
  return `<div class="almTok"><b>🔑 Token de GitHub (solo la primera vez, en cada PC)</b>
<ol><li>Entra en <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token</a>.</li>
<li>Nombre: <i>almirantazgo</i> · Expiration: 1 año.</li>
<li>Repository access: <b>Only select repositories</b> → <b>cdsn-datos</b> y <b>cdsn-web</b>.</li>
<li>Permissions → Repository permissions → <b>Contents: Read and write</b> y, para el botón 📡 Parte, <b>Actions: Read and write</b>.</li>
<li>Generate token, cópialo y pégalo aquí:</li></ol>
<div class="almRow"><input type="password" id="almTokIn" placeholder="github_pat_…" style="flex:1" autocomplete="off"><button data-a="tokOk" class="almB almP">Probar y guardar</button><button data-a="tokNo" class="almB">Ahora no</button></div>
<div class="almAy" style="margin-top:6px">Se guarda solo en este navegador. No lo compartas: con él se puede cambiar la web y los datos.</div></div>`;
}
const togB = (i, off) => `<button class="almTog${off ? "" : " on"}" data-tog="${i}" title="${off ? "Apagada: no se aplica. Toca para encender" : "Activa. Toca para apagar"}">${off ? "⚪" : "🟢"}</button>`;
const inp = (i, c, val, extra = "") => `<input data-i="${i}" data-c="${c}" value="${e_(val)}" ${extra}>`;
function pintaTexto() { return `<textarea id="almTxt" class="almTA" spellcheck="false">${e_(texto(TAB).replace(/\n$/, ""))}</textarea><div class="almAy">Escribe libremente; las líneas con # son comentarios. Al cambiar a tabla se aplica.</div>`; }
function pintaOp() {
  if (ST.op.verTexto) return pintaTexto();
  const F = filasKV("op");
  return `<table class="almT"><tr><th style="width:56px"></th><th style="width:28%">Sistema</th><th>Qué hacemos</th><th style="width:160px">Hasta</th><th style="width:44px"></th></tr>` +
    F.map(([l, i]) => { const o = opLee(l.t), malo = o.sys && sisCDSN().length && !sisCDSN().some(x => x.toLowerCase() == o.sys.toLowerCase());
      return `<tr class="${o.off ? "almOff" : ""}"><td>${togB(i, o.off)}</td><td>${inp(i, "sys", o.sys, `list="almSis" class="${malo ? "mal" : o.sys ? "ok" : ""}" placeholder="sistema"`)}</td><td>${inp(i, "q", o.q, 'placeholder="qué estamos haciendo"')}</td><td><input type="date" data-i="${i}" data-c="f" value="${e_(o.f)}" class="${o.f && o.f < hoyIso() ? "mal" : ""}"></td><td><button class="almDel" data-del="${i}" title="Borrar">🗑</button></td></tr>`; }).join("") +
    `</table>${F.length ? "" : '<p class="almAy">No hay operaciones.</p>'}<div class="almRow"><button data-a="nuevo" class="almB">＋ Añadir operación</button></div>`;
}
function nfTexto() {    // cabecera (comentarios) + cuerpo de noticia_fija.txt / anuncios.txt
  const S = ST[TAB], cab = [], cuerpo = []; let enCab = true;
  S.L.forEach(l => { if (l.del) return; if (enCab && esCom(l.t)) cab.push(l.t); else { enCab = false; cuerpo.push(l.t); } });
  S._cab = cab.length;
  const t = cuerpo.join("\n").replace(/^\n+|\n+$/g, "");
  return TAB == "nf" ? nfVuelta(t) : t;
}
// v2.51: en 📌 Noticia fija se ve la más reciente arriba; el archivo no cambia de orden (la última escrita, al final), que es como lo leen la web y el escucha
const nfVuelta = t => t.split(/^---[ \t]*$/m).map(b => b.replace(/^\n+|\s+$/g, "")).reverse().join("\n---\n");
function prevHTML(txt) {   // v1.69: solo la vista previa · v1.71: con interruptor 🟢/⚪ en cada bloque
  const ng = typeof negritas == "function" ? negritas : e_, B = txt.split(/^---\s*$/m);
  let prim = true; const abi = new Map([...document.querySelectorAll("#almPrev .almPl")].map(d => [(d.dataset.p || "") + d.dataset.t, d.open]));   // v2.52: al escribir, cada una sigue abierta o plegada como la dejaste
  const it = B.map((b, r) => {
    const off = /^\s*\[off\]\s*$/mi.test(b), L = b.split("\n").filter(l => !l.trim().startsWith("#") && !/^\s*\[off\]\s*$/i.test(l)).join("\n").trim();
    if (!L) return "";
    let card;
    let fij = "";
    if (TAB == "an") { const A = typeof leeAnuncios == "function" ? leeAnuncios(L, true) : []; card = A.length ? `<div style="background:#efe2c4;padding:4px;border-radius:8px">${anuncioHTML(A, 0)}</div>` : "";
      const fj = /^\s*\[fijo\]\s*$/mi.test(b); fij = ` <button class="almTog${fj ? " on" : ""}" data-fij="${r}" title="Fijo: sale siempre en el recuadro junto al parte">${fj ? "📌 Fijo" : "📍 Fijar"}</button>`; }
    else if (REC_K.includes(TAB) && typeof recLee == "function") { const [e] = recLee(L, true); card = e ? `<div class="recA">${recHTML(e)}</div>` : ""; }
    else if (TAB == "red" && typeof redLee == "function") { const [e] = redLee(L); card = e ? `<div class="redA">${redFicha(e)}</div>` : ""; }
    else { const [lim, I] = TAB == "nf" && typeof fijSep == "function" ? fijSep(L) : [L, []], [t, ...x] = lim.split("\n"), xx = x.join("\n").trim(), fj = TAB == "nf" && /^\s*\[fijo\]\s*$/mi.test(b); if (TAB == "nf") fij = ` <button class="almTog${fj ? " on" : ""}" data-fij="${r}" title="Sale siempre arriba del todo en La Crónica">${fj ? "📌 Siempre arriba" : "📍 Fijar arriba"}</button>`; card = `<div class="fija"><div class="porK">${RAXG.includes(TAB) ? "📓 " + ARCH[TAB].sec.toUpperCase() : "📌 COMUNICADO DEL ALMIRANTE"}</div><div class="porT">${ng(t)}</div>${I.length ? fijImg(I) : ""}${xx ? `<div class="porE">${ng(xx).replace(/\n/g, "<br>")}</div>` : ""}</div>`; }
    if (TAB == "nf") { const t = fijSep(L)[0].split("\n")[0].trim() || "(sin titular)"; const p = prim ? "1" : ""; card = `<details class="almPl" data-p="${p}" data-t="${e_(t)}"${(abi.get(p + t) ?? prim) ? " open" : ""}><summary>${ng(t)}</summary>${card}</details>`; prim = false; }
    return `<div class="almBlk${off ? " almOff" : ""}"><button class="almTog${off ? "" : " on"}" data-blk="${r}">${off ? "⚪ Apagado" : "🟢 Activo"}</button>${fij}${card}</div>`;
  }).filter(Boolean);
  const act = it.filter(x => !x.includes("almOff")).length;
  if (TAB == "an") return `<b>Vista previa (${act} activo${act == 1 ? "" : "s"} de ${it.length})</b>${it.join("") || '<p class="almAy">Sin anuncios.</p>'}`;
  if (REC_K.includes(TAB)) return `<b>Vista previa (${act} de ${it.length} a la vista)</b>${it.join("") || `<p class="almAy">Vacío: la pestaña ${e_(ARCH[TAB].nom)} sale sin nada.</p>`}`;
  return `<b>Vista previa</b>${it.join("") || (RAXG.includes(TAB) ? '<p class="almAy">Sin entradas: esta sección sale con las páginas en blanco.</p>' : '<p class="almAy">Sin noticia fija: no sale nada en La Crónica.</p>')}`;
}
function pintaNf() {
  const txt = nfTexto(), an = TAB == "an", rx = RAXG.includes(TAB) || REC_K.includes(TAB);
  return `<div class="almNf"><div><b>Texto</b><textarea id="almNfT" class="almTA" spellcheck="true" placeholder="${an ? "TITULAR&#10;~ subtítulo&#10;texto…&#10;pie: …" : TAB == "red" ? "20/12/2026 · Titular&#10;tipo: comunidad&#10;fuente: https://…&#10;Resumen…" : TAB == "des" ? "Nombre de la descarga&#10;archivo: descargas/… (o url: https://…)&#10;cat: Herramientas&#10;Para qué sirve…" : TAB == "enl" ? "Nombre de la web&#10;url: https://…&#10;cat: Herramientas&#10;Para qué sirve…" : rx ? "19/12/3312 · Título de la entrada&#10;Texto que manda el Padrino…" : "Titular&#10;Texto de la noticia…"}">${e_(txt)}</textarea>
<div class="almRow">${an || rx ? "" : '<button data-a="nfQuita" class="almB">Quitar la noticia fija</button>'}<button data-a="nfSep" class="almB">＋ ${an ? "Otro anuncio" : TAB == "des" ? "Otra descarga" : TAB == "enl" ? "Otro enlace" : rx ? "Otra entrada" : "Otra noticia"} (---)</button>${TAB == "des" ? `<label class="almB almSube">📎 Subir archivo<input type="file" id="almSubeD" hidden></label><span id="almSubeE" class="almAy"></span>` : ""}${TAB == "nf" ? `<label class="almB almSube">📎 Subir imagen<input type="file" id="almSubeN" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" hidden></label><span id="almSubeE" class="almAy"></span>` : ""}${TAB == "rax4" ? `<label class="almB almSube">📎 Subir imagen o audio<input type="file" id="almSube" accept="image/jpeg,image/png,audio/mpeg,audio/ogg,.mp3,.ogg,.jpg,.jpeg,.png" hidden></label><span id="almSubeE" class="almAy"></span>` : ""}</div></div>
<div id="almPrev">${prevHTML(txt)}</div></div>`;
}
function pintaImp() {
  if (ST.imp.verTexto) return pintaTexto();
  const L = ST.imp.L, col = {1: [], 2: []};
  L.forEach((l, i) => { if (l.del || esCom(l.t) || /^\[/.test(l.t.trim())) return; const n = nivDe(L, i); (col[n] || (col[n] = [])).push([l.t.trim(), i]); });
  const c = (n, tit) => `<div class="almCol"><h3>${tit} <small>(${(col[n] || []).length})</small></h3>${(col[n] || []).map(([s, i]) => `<div class="almIt"><span>${n == 1 ? "◆" : "◇"} ${e_(s)}</span><button class="almB almS" data-mv="${i}" title="Pasar al nivel ${n == 1 ? 2 : 1}">${n == 1 ? "→ nivel 2" : "← nivel 1"}</button><button class="almDel" data-del="${i}" title="Quitar">🗑</button></div>`).join("")}
<div class="almRow"><input id="almImp${n}" list="almSis" placeholder="añadir sistema…" style="flex:1"><button class="almB" data-add="${n}">＋</button></div></div>`;
  return `<div class="almCols">${c(1, "◆ Nivel 1 · controlarlos")}${c(2, "◇ Nivel 2 · no perder presencia")}</div>`;
}
function pintaArq() {
  if (ST.arq.verTexto) return pintaTexto();
  const q = BUSCA.arq.toLowerCase(), F = filasKV("arq").filter(([l]) => !q || l.t.toLowerCase().includes(q) || l.nuevo);
  const tot = filasKV("arq").length, cm = filasKV("arq").filter(([l]) => !/=\s*(heredad|coloniza)/i.test(l.t)).length;
  return `<div class="almRow"><input id="almBusArq" type="search" placeholder="🔍 buscar sistema o CMDR…" value="${e_(BUSCA.arq)}" style="flex:1"><span class="almAy">${tot} sistemas · ${cm} con CMDR</span></div>
<table class="almT"><tr><th style="width:45%">Sistema</th><th>Arquitecto</th><th style="width:44px"></th></tr>` +
    F.slice(0, 300).map(([l, i]) => { const k = l.t.indexOf("=");
      return `<tr><td>${inp(i, "a", l.t.slice(0, k).trim(), 'list="almSis"')}</td><td>${inp(i, "b", l.t.slice(k + 1).trim(), 'list="almArq"')}</td><td><button class="almDel" data-del="${i}">🗑</button></td></tr>`; }).join("") +
    `</table>${F.length ? "" : '<p class="almAy">Nada con esa búsqueda.</p>'}<div class="almRow"><button data-a="nuevo" class="almB">＋ Añadir sistema</button></div>`;
}
function pintaMie() {
  if (ST.mie.verTexto) return pintaTexto();
  const q = BUSCA.mie.toLowerCase(), F = ST.mie.L.map((l, i) => [l, i]).filter(([l]) => !l.del && !esCom(l.t));
  const V = F.filter(([l]) => !q || l.t.toLowerCase().includes(q) || l.nuevo);
  return `<div class="almRow"><input id="almBusMie" type="search" placeholder="🔍 buscar miembro…" value="${e_(BUSCA.mie)}" style="flex:1"><span class="almAy">${F.length} miembros</span></div>
<div class="almMie">${V.map(([l, i]) => `<div class="almIt">${inp(i, "n", l.t, 'style="flex:1"')}<button class="almDel" data-del="${i}">🗑</button></div>`).join("")}</div>
<div class="almRow"><button data-a="nuevo" class="almB">＋ Añadir miembro</button><span class="almAy">Escríbelo tal cual sale en el juego.</span></div>`;
}
function revisaHTML(rv) {
  const D_ = diff(ST[TAB].orig.replace(/\n$/, ""), texto(TAB).replace(/\n$/, "")), A = ARCH[TAB];
  const bloq = rv.err.length > 0, sinTok = !tok();
  return `<div class="almDif"><div class="almDT">CAMBIOS QUE SE VAN A SUBIR A GITHUB (${e_(A.repo)}/${e_(A.path)})</div>
${D_.length ? D_.map(([s, t]) => `<div class="${s == "+" ? "almMas" : "almMenos"}">${s} ${e_(t) || "<i>(línea vacía)</i>"}</div>`).join("") : "<div>Sin cambios.</div>"}
<div class="almRow"><input id="almCm" value="Almirantazgo: ${e_(A.path)}" style="flex:1" title="Mensaje del cambio en GitHub">
<button data-a="sube" class="almB almP"${bloq || sinTok || OCUP ? " disabled" : ""}>${OCUP ? "Subiendo…" : "✔ Confirmar y subir"}</button><button data-a="cancela" class="almB">Volver</button></div>
${bloq ? `<div class="almErr">Corrige los ${rv.err.length} errores de arriba para poder guardar.</div>` : sinTok ? `<div class="almErr">Para guardar hace falta el token.</div>` : ""}</div>`;
}

// ---------- 📡 Parte: SITREP ESPECIAL a petición del almirante (lanza el workflow «cronica» en modo especial) ----------
const hm = t => t ? new Date(t * 1000).toLocaleString("es-ES", {day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit"}) : "—";
const ED = {AM: "SITREP AM", PM: "SITREP PM", FLASH: "SITREP FLASH", ESP: "SITREP ESPECIAL"};
async function ghApi(metodo, ruta, cuerpo) {
  const h = {"Accept": "application/vnd.github+json", "Authorization": "Bearer " + tok()}; if (cuerpo) h["Content-Type"] = "application/json";
  const r = await fetch(API + ruta, {method: metodo, headers: h, body: cuerpo ? JSON.stringify(cuerpo) : undefined, cache: "no-store"});
  let j = null; try { j = await r.json(); } catch (x) {}
  if (!r.ok) { const e = new Error((j && j.message) || "HTTP " + r.status); e.status = r.status; throw e; } return j;
}
async function parteInfo() {
  try {
    const [c, e] = await Promise.all([fetch(`https://raw.githubusercontent.com/${DUENO}/cdsn-datos/main/cronica_ia.json?${Date.now()}`).then(r => r.json()),
      fetch(`https://raw.githubusercontent.com/${DUENO}/cdsn-datos/main/cronica_estado.json?${Date.now()}`).then(r => r.json())]);
    const P = (c.partes || []).filter(p => p.t).sort((a, b) => b.t - a.t);
    PT.info = {ult: P[0], est: e};
  } catch (x) { PT.info = {error: x.message}; }
  pinta();
}
function proxPM() {
  if (typeof D == "undefined" || !D || !D.tick_global) return null;
  const e = (PT.info || {}).est || {}; let tg = D.tick_global;
  if ((e.tick_parte || 0) >= tg) tg = typeof tickProx == "function" ? tickProx() || tg + 86400 : tg + 86400;   // v1.77: el mismo próximo tick que la web
  return tg + 2 * 3600;
}
function parteHTML() {
  const I = PT.info || {}, u = I.ult, pm = proxPM(), e = I.est || {};
  const ocho = (e.ult_normal || e.enviado || 0) + 8 * 3600;
  let h = `<div class="almAy">${e_(PARTE.ayuda)}</div>`;
  try { if (typeof desdeParte == "function") h += desdeParte("alm"); } catch (x) {}   // v1.79
  h += `<div class="almPI"><div>Último parte: <b>${u ? e_((ED[u.edicion] || u.edicion || "parte") + " · N.º " + (u.numero || "?") + " · " + hm(u.t)) + (u.roto ? " · ⚠ roto" : "") : "…"}</b></div>
<div>Próximo previsto: <b>${pm ? "SITREP PM hacia las " + e_(hm(pm)) : "—"}</b></div></div>`;
  h += `<div class="almRow" style="align-items:flex-start"><label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" id="ptNo" ${PT.cuenta ? "" : "checked"} style="width:auto"> No retrasar el parte siguiente (el PM sale igual)</label></div>
<div class="almAy" style="margin:6px 0 0">${PT.cuenta ? `Desmarcado: este parte ocupa el sitio del siguiente.${pm && pm < Math.max(Date.now() / 1000 + 8 * 3600, 0) ? " El PM de hoy no saldría (regla de 8 h)." : ""}` : "Marcado: es un parte extra; el AM/PM sale a su hora."}</div>
<div class="almRow"><input id="ptNota" maxlength="300" placeholder="Indicación para la IA (opcional), p. ej.: céntrate en Burr y Lan Caihe" value="${e_(PT.nota)}" style="flex:1"></div>
<div class="almRow"><button data-a="ptGo" class="almB almP"${!tok() || PT.estado == "enviando" || PT.estado == "en curso" ? " disabled" : ""}>📡 Generar SITREP ESPECIAL ahora</button><button data-a="ptRec" class="almB">↻ Actualizar</button></div>`;
  if (PT.estado) h += `<div class="almMsg" style="margin:12px 0 0">${PT.estado == "enviando" ? "⏳ Enviando la orden a GitHub…" : PT.estado == "en curso" ? "⏳ Orden recibida: la IA está escribiendo el parte (unos minutos). Puedes cerrar esta pantalla." : PT.estado == "hecho" ? "✅ Parte recibido: ya está en La Crónica (recarga la web)." : "⚠ " + e_(PT.estado)}</div>`;
  if (!tok()) h += `<div class="almErr">Hace falta el token (con permiso Actions: Read and write en cdsn-datos).</div>`;
  return h;
}
async function parteGo() {
  if (!confirm("¿Generar un SITREP ESPECIAL ahora?" + (PT.cuenta ? "\n\nOcupa el sitio del siguiente parte." : ""))) return;
  PT.estado = "enviando"; pinta();
  try {
    const antes = Date.now();
    await ghApi("POST", `/repos/${DUENO}/cdsn-datos/actions/workflows/cronica.yml/dispatches`, {ref: "main", inputs: {modo: "especial", cuenta: PT.cuenta ? "si" : "no", nota: PT.nota}});
    PT.estado = "en curso"; pinta();
    for (let i = 0; i < 80; i++) {          // vigilar hasta ~40 min
      await new Promise(r => setTimeout(r, 30000));
      const j = await ghApi("GET", `/repos/${DUENO}/cdsn-datos/actions/workflows/cronica.yml/runs?event=workflow_dispatch&per_page=1`);
      const r = (j.workflow_runs || [])[0];
      if (r && new Date(r.created_at).getTime() > antes - 60000 && r.status == "completed") {
        PT.estado = r.conclusion == "success" ? "hecho" : "El trabajo terminó con fallo (" + r.conclusion + "). Míralo en GitHub → Actions → cronica.";
        break;
      }
    }
  } catch (x) {
    PT.estado = x.status == 403 || x.status == 404 ? "El token no tiene permiso para lanzar el parte: añádele «Actions: Read and write» en cdsn-datos (GitHub → Settings → Fine-grained tokens → almirantazgo → Edit)." : "No se pudo: " + x.message;
  }
  parteInfo();
}

const chkHTML = rv => rv.err.map(x => `<div class="almErr">⚠ ${e_(x)}</div>`).join("") + rv.av.map(x => `<div class="almAv">ℹ ${e_(x)}</div>`).join("");
// v1.69: mientras escribes no se redibuja la pantalla (el cursor y el scroll se quedan donde están): solo avisos, vista previa y botones
function ligero() {
  if (!ST[TAB] || !ST[TAB].L) return;
  const rv = revisa(TAB), c = $("#almChk"); if (c) c.innerHTML = chkHTML(rv);
  const p = $("#almPrev"); if (p) p.innerHTML = prevHTML(nfTexto());
  const d = $("#almDifW"); if (d) d.innerHTML = REVISA == TAB ? revisaHTML(rv) : "";
  for (const b of document.querySelectorAll("#alm .almTabs button[data-tab]")) { const k = b.dataset.tab; if (ARCH[k]) b.textContent = ARCH[k].nom + (cambiado(k) ? " ●" : ""); }
  for (const b of document.querySelectorAll('#alm [data-a="descarta"],#alm [data-a="revisa"]')) b.disabled = !cambiado(TAB);
}

// ---------- v1.70: 📖 Bitácora: propuestas automáticas (aprobar / descartar) y anécdotas ----------
let PROPS = null;
const ICONOS = ["📖", "🏆", "⚔", "🎉", "🛡", "👨‍🚀", "🚀", "⭐", "💎", "🏗"];
const diaIso = t => new Date(t * 1000).toLocaleDateString("sv-SE", {timeZone: "Europe/Madrid"});
function bitModelo() {
  const txt = texto("bit"), head = [];
  for (const l of txt.split("\n")) { if (l.trim() == "---") break; if (l.startsWith("#") && !/^#\s*descartada:/.test(l)) head.push(l); }
  const B = typeof leeBitacora == "function" ? leeBitacora(txt) : {des: new Set(), E: []};
  return {head, des: B.des, E: B.E};
}
function bitGuarda(M) {
  const L = [...M.head, ...[...M.des].map(d => "# descartada: " + d)];
  for (const e of M.E) L.push("", "---", ...(e.off ? ["[off]"] : []), `fecha: ${e.fecha}`, `icono: ${e.icono || "📖"}`, `titulo: ${e.titulo || ""}`, ...(e.sistema ? [`sistema: ${e.sistema}`] : []),
    ...(e.quien ? [`quien: ${e.quien}`] : []), ...(e.id ? [`id: ${e.id}`] : []), ...String(e.texto || "").split("\n"));
  aTexto(L.join("\n") + "\n"); PROPS = null;
}
function bitPropuestas(M) {
  const P = [], ids = new Set(M.E.map(e => e.id).filter(Boolean)), ex = typeof EXTRA != "undefined" ? EXTRA : [];
  if (typeof D != "undefined" && D) {
    const T = [];   // récord de tráfico: el día con más pilotos, si es 15+ y al menos el triple de lo normal en ese sistema (los 6 más llamativos)
    for (const s of Object.values(D.sistemas || {})) { if (s.fuera) continue; let b = null; const V = Object.entries(s.trafico || {});
      for (const [d, v] of V) if (!b || v > b[1]) b = [d, v];
      const resto = V.filter(([d]) => !b || d != b[0]).map(([, v]) => v), media = resto.length ? resto.reduce((x, y) => x + y, 0) / resto.length : 0;
      if (b && b[1] >= 15 && b[1] >= 3 * Math.max(media, 1)) T.push([b[1] / Math.max(media, 1), s, b]); }
    for (const [, s, b] of T.sort((x, y) => y[0] - x[0]).slice(0, 6)) {
      P.push({id: `trafico-${s.sys}-${b[0]}`, fecha: b[0], icono: "🏆", titulo: `Récord de tráfico · ${b[1]} pilotos`, sistema: s.sys, quien: "",
        texto: `${b[1]} pilotos pasaron por ${s.sys} en un solo día: el récord de tráfico del sistema.`}); }
    for (const n of [...(D.noticias || []), ...ex]) { const t = String(n[1]).replace(/\*\*/g, "");
      let m = t.match(/^🏁 (.+?): terminó el conflicto contra (.+?) \((\d+)-(\d+) días, GANADO\)/)
        || t.match(/^🏁 (.+?): termin(?:ó|aron) .+? contra (.+?) · (\d+)-(\d+) · VICTORIA/);   // v2.47: escucha v12.19
      if (m) P.push({id: `victoria-${m[1]}-${diaIso(n[0])}`, fecha: diaIso(n[0]), icono: "⚔", titulo: `Victoria en ${m[1]}`, sistema: m[1], quien: "",
        texto: `CDSN ganó el conflicto contra ${m[2]} (${m[3]}-${m[4]} días).`});
      m = t.match(/^🎉 (.+?): nuevo sistema para Caballeros de Sion · arquitecto (.+?) \(CDSN\)/);
      if (m) P.push({id: `nuevo-${m[1]}`, fecha: diaIso(n[0]), icono: "🎉", titulo: `${m[1]} se une a CDSN`, sistema: m[1], quien: m[2],
        texto: `Nuevo sistema colonizado por el CMDR ${m[2]}. ¡Enhorabuena!`}); }
  }
  const vistos = new Set();
  return P.filter(p => !M.des.has(p.id) && !ids.has(p.id) && !vistos.has(p.id) && vistos.add(p.id)).sort((x, y) => String(y.fecha).localeCompare(String(x.fecha))).slice(0, 15);
}
function pintaBit() {
  if (ST.bit.verTexto) return pintaTexto();
  const M = bitModelo(); if (!PROPS) PROPS = bitPropuestas(M);
  const panel = e => typeof bitPanel == "function" ? bitPanel(e, false) : `<b>${e_(e.titulo)}</b>`;
  let h = `<h3 class="almH">🔎 Propuestas pendientes (${PROPS.length})</h3>`;
  h += PROPS.length ? PROPS.map((p, i) => `<div class="almProp"><div class="almRow" style="margin:0"><span style="font-size:22px">${e_(p.icono)}</span><input data-pi="${i}" data-pf="titulo" value="${e_(p.titulo)}" style="flex:1"><span class="almAy" style="margin:0">${e_(p.fecha)}${p.sistema ? " · " + e_(p.sistema) : ""}</span></div>
<textarea data-pi="${i}" data-pf="texto" rows="2" style="margin-top:6px">${e_(p.texto)}</textarea>
<div class="almRow" style="margin-top:6px"><button class="almB almP" data-bap="${i}">✔ Aprobar</button><button class="almB" data-bdes="${i}">✕ Descartar</button></div></div>`).join("")
    : `<p class="almAy">No hay propuestas nuevas. Saldrán solas con récords de tráfico, victorias y sistemas nuevos.</p>`;
  h += `<h3 class="almH">✍ Nueva anécdota</h3><div class="almProp"><div class="almRow" style="margin:0"><select id="bnIc" style="width:auto">${ICONOS.map(x => `<option>${x}</option>`).join("")}</select>
<input id="bnF" type="date" value="${hoyIso()}" style="width:auto"><input id="bnT" placeholder="Titular" style="flex:1"></div>
<div class="almRow"><input id="bnS" list="almSis" placeholder="Sistema (opcional)" style="flex:1"><input id="bnQ" list="almArq" placeholder="Protagonista (opcional)" style="flex:1"></div>
<textarea id="bnX" rows="3" placeholder="Lo que pasó…" style="margin-top:8px"></textarea><div class="almRow"><button class="almB almP" data-a="bnAdd">＋ Añadir a la bitácora</button></div></div>`;
  h += `<h3 class="almH">📖 En la bitácora (${M.E.length})</h3>` + (M.E.length ? M.E.map((e, i) => `<div class="almBitE${e.off ? " almOff" : ""}">${panel(e)}<div class="almRow" style="margin-top:6px"><button class="almTog${e.off ? "" : " on"}" data-boff="${i}">${e.off ? "⚪ Apagada" : "🟢 Activa"}</button><button class="almDel" data-bdel="${i}" title="Quitar de la bitácora">🗑 Quitar</button></div></div>`).join("") : `<p class="almAy">Aún no hay entradas.</p>`);
  return h;
}

// ---------- v1.71: ⚙ Ajustes (ajustes.json + «flash» de cronica_config.json) ----------
const AJUSTES = {nom: "⚙ Ajustes", tipo: "aj", ayuda: "Interruptores generales: apagar un apartado entero sin tocar su contenido. Nada cambia hasta «Guardar ajustes»."};
const AJL = [["anuncios", "📢 Anuncios en el informe de la IA"], ["bitacora", "📖 Bitácora en La Crónica"], ["llamada", "📜 Cartel LLAMADA A FILAS"],
  ["comunicados", "📌 Comunicados del almirante (bandos)"], ["operaciones", "🛡 Operaciones propias (si se apaga, ninguna se aplica)"],
  ["flash", "🚨 SITREP FLASH automático de la IA"], ["nueva_version", "🛰 Aviso de nueva versión (satélite)"], ["discord_parte", "💬 Publicar el parte de la IA en Discord"], ["raxxla_red", "🛰 Archivo de la red en «¿Dónde está RAXXLA?» (🔒 secreto: apagado = solo en el Almirantazgo)"],
  ["parte_sonda", "📡 Parte semanal de la sonda en «¿Dónde está RAXXLA?» (público; apagado = solo en el Almirantazgo)"]];
// v2.70: 🎄 ambiente navideño: «navidad» en ajustes.json es un número (0 apagado)
const NAVL = ["⚪ Apagado", "1 · Luces", "2 · Guirnalda", "3 · Nevada"], navV = o => [1, 2, 3].includes(o.navidad) ? o.navidad : 0;
const ajCam = () => [...AJL.filter(([k]) => (AJS.cur[k] !== false) != (AJS.orig[k] !== false)).map(([k, n]) => [k, (AJS.cur[k] !== false ? "🟢 " : "⚪ ") + n]),
  ...(AJS.cur.navidad != AJS.orig.navidad ? [["navidad", "🎄 Ambiente navideño: " + NAVL[AJS.cur.navidad]]] : [])];
const navFila = () => `<div class="almAjR" style="flex-wrap:wrap"><b style="flex-basis:100%">🎄 Ambiente navideño${AJS.cur.navidad != AJS.orig.navidad ? ' <span style="color:#ffd228">· cambiado</span>' : ""}</b>${NAVL.map((n, i) => `<button class="almTog${AJS.cur.navidad == i ? " on" : ""}" data-nav="${i}">${i && AJS.cur.navidad == i ? "🟢 " : ""}${n}</button>`).join("")}<small style="flex-basis:100%;color:#c9a36a">Solo se ve del 1 de diciembre al 6 de enero, aunque lo dejes puesto.</small></div>`;
let AJS = null;
// v1.83: espacio en GitHub (solo lectura, sin tokens de IA)
let GHE = null;
const mb = kb => kb >= 1024 ? (kb / 1024).toFixed(1).replace(".", ",") + " MB" : kb < 1 ? "<1 KB" : Math.round(kb) + " KB";
async function espCarga() {
  GHE = {cargando: true};
  try {
    const desde = new Date(Date.now() - 86400e3).toISOString();
    const [rd, rw, raiz] = await Promise.all([ghApi("GET", `/repos/${DUENO}/cdsn-datos`), ghApi("GET", `/repos/${DUENO}/cdsn-web`), gh("GET", "cdsn-datos", "")]);
    let sub = 0;
    for (let p = 1; p <= 5; p++) { const c = await ghApi("GET", `/repos/${DUENO}/cdsn-datos/commits?since=${desde}&per_page=100&page=${p}`); sub += c.length; if (c.length < 100) break; }
    const fic = (raiz || []).filter(f => f.type == "file" && /\.(json|txt|csv)$/.test(f.name)).sort((x, y) => y.size - x.size).slice(0, 6);
    GHE = {datos: rd.size, web: rw.size, fic, sub};
  } catch (x) { GHE = {error: x.message}; }
  pinta();
}
function espHTML() {
  if (!GHE || GHE.cargando) return `<div class="almEsp"><b>📦 Espacio en GitHub</b><p class="sub">Consultando…</p></div>`;
  if (GHE.error) return `<div class="almEsp"><b>📦 Espacio en GitHub</b><p class="almErr">⚠ No se pudo consultar: ${e_(GHE.error)}</p></div>`;
  const pc = GHE.datos / (1024 * 1024) * 100, col = GHE.datos >= 800 * 1024 ? "#ff4632" : GHE.datos >= 500 * 1024 ? "#ffb020" : "#5adc78";
  return `<div class="almEsp"><b>📦 Espacio en GitHub</b>
  <div>cdsn-datos: <b>${mb(GHE.datos)}</b> de 1 GB recomendado · ${pc < 0.1 ? "<0,1" : pc.toFixed(1).replace(".", ",")} %</div>
  <div class="almBar"><i style="width:${Math.max(1, Math.min(100, pc))}%;background:${col}"></i></div>
  <div>cdsn-web: <b>${mb(GHE.web)}</b></div>
  <div class="sub">📄 ${GHE.fic.map(f => `${e_(f.name)} ${mb(f.size / 1024)}`).join(" · ")}</div>
  <div>🔁 ${GHE.sub >= 500 ? "500+" : GHE.sub} subidas a cdsn-datos en las últimas 24 h</div>
  <div class="sub">🧹 Limpieza del historial (3 meses): aún no activada. El tamaño que da GitHub se actualiza con retraso (puede tardar horas).</div></div>`;
}
// v1.96: visitas a la web (GoatCounter, contador público; hay que activar «Allow adding visitor counts on your website»)
const GC = "https://cdsngoatcountercom.goatcounter.com/counter/TOTAL";
let GCV = null;
async function gcCarga() {
  GCV = {cargando: true};
  const mil = n => n == null ? "—" : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  try {   // v1.98: lo pide el servidor de CDSN (el navegador no puede leer GoatCounter directamente por CORS)
    const r = await fetch("https://cdsn.ortemedder-de7.workers.dev/visitas", {cache: "no-cache"});
    if (!r.ok) throw new Error("HTTP " + r.status);
    const v = await r.json();
    if (v.total == null) throw new Error("sin datos");
    GCV = {d: mil(v.d), s: mil(v.s), m: mil(v.m), t: mil(v.total)};
  } catch (x) {
    try {
      const q = async p => { const r = await fetch(`${GC}.json${p}`, {cache: "no-cache"}); if (!r.ok) throw new Error("HTTP " + r.status); return (await r.json()).count; };
      const hoy = new Date().toISOString().slice(0, 10);
      const [d, s, m, t] = await Promise.all([q(`?start=${hoy}`), q("?start=week"), q("?start=month"), q("")]);
      GCV = {d, s, m, t};
    } catch (y) { GCV = {error: x.message}; }
  }
  pinta();
}
function gcHTML() {
  const tit = `<b>🌐 Visitas a la web</b> <span class="sub">(GoatCounter · se actualiza con hasta 4 h de retraso · cuenta también las tuyas)</span>`;
  if (!GCV || GCV.cargando) return `<div class="almEsp">${tit}<p class="sub">Consultando…</p></div>`;
  if (GCV.error) {   // si el navegador no deja leer el JSON, se ven las cifras como imagen
    const im = p => `<img alt="" style="height:26px;vertical-align:middle" src="${GC}.svg?no_branding=1${p}">`;
    return `<div class="almEsp">${tit}<div style="display:grid;grid-template-columns:auto auto;gap:4px 12px;margin-top:6px;align-items:center">
      <span>Esta semana</span>${im("&start=week")}<span>Este mes</span>${im("&start=month")}<span>Total</span>${im("")}</div>
      <p class="sub">Si no salen las cifras: en GoatCounter, Settings → activar «Allow adding visitor counts on your website».</p></div>`;
  }
  return `<div class="almEsp">${tit}<div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:6px">
    <div>Hoy<br><b style="font-size:20px">${e_(GCV.d)}</b></div><div>Esta semana<br><b style="font-size:20px">${e_(GCV.s)}</b></div>
    <div>Este mes<br><b style="font-size:20px">${e_(GCV.m)}</b></div><div>Total<br><b style="font-size:20px">${e_(GCV.t)}</b></div></div>
    <p class="sub"><a href="https://cdsngoatcountercom.goatcounter.com" target="_blank" rel="noopener">Ver el panel completo en GoatCounter ↗</a></p></div>`;
}
function ctbAlmHTML() {   // v1.97: pilotos que comparten con el plugin CDSN de EDMC · v2.04: con sus nombres
  if (typeof ctbPilotos != "function") return "";
  const n = ctbPilotos();
  if (n == null) return `<div class="almEsp"><b>🤝 Plugin CDSN de EDMC</b><p>Consultando…</p></div>`;
  const P = new Map();
  for (const x of (typeof CTB != "undefined" && CTB && CTB.mes) || []) P.set(x.cmdr, {n: x.n || 0, inf: x.inf || 0, bajas: x.bajas || 0});
  for (const x of (typeof CTB != "undefined" && CTB && CTB.semana) || []) if (!P.has(x.cmdr)) P.set(x.cmdr, {n: 0, inf: 0, bajas: 0});
  const L = [...P.entries()].sort((a, b) => b[1].inf - a[1].inf || b[1].n - a[1].n || b[1].bajas - a[1].bajas || a[0].localeCompare(b[0]));
  return `<div class="almEsp"><b>🤝 Plugin CDSN de EDMC</b><p><b style="font-size:20px">${n}</b> piloto${n == 1 ? "" : "s"} compartiendo en los últimos 30 días</p>
${L.length ? `<p>${L.map(([c, o]) => `<b>${e_(c)}</b> <span class="almAy">· ${o.n} acci${o.n == 1 ? "ón" : "ones"}${o.inf ? ` · +${o.inf} inf.` : ""}${o.bajas ? ` · ⚔ ${o.bajas} baja${o.bajas == 1 ? "" : "s"} en ZC` : ""}</span>`).join("<br>")}</p>` : ""}
<p class="almAy">Solo salen los que tienen activado «Compartir» y han hecho algo por CDSN en 30 días. Las bajas en zona de conflicto van aparte: no cuentan como acciones (los bonos cuentan al cobrarlos).</p>${instHTML()}</div>`;
}
// v2.04: quién lo tiene instalado (avisa el plugin ≥ 0.2.9 con clave puesta; lo leen almirante y estado mayor)
let INST = null;
async function instCarga() {
  const k = clv(); if (!k) { INST = {sinClave: 1}; return; }
  try { const r = await fetch(WRK + "/hola", {headers: {"X-CDSN-Clave": k}, cache: "no-store"}); INST = r.ok ? await r.json() : {error: r.status}; }
  catch (x) { INST = {error: x.message}; }
}
function instHTML() {
  if (!INST) return "";
  if (INST.sinClave) return `<p class="almAy">Para ver quién lo tiene instalado y con qué versión, pon la clave en la pestaña 🚀 Flota.</p>`;
  if (INST.error) return `<p class="almAy">No se pudo leer quién lo tiene instalado (${e_(INST.error)}).</p>`;
  const I = INST.instalados || [], v = x => String(x || "0").split(".").map(n => +n || 0), cmp = (a, b) => { const A = v(a), B = v(b); for (let i = 0; i < 4; i++) if ((A[i] || 0) != (B[i] || 0)) return (A[i] || 0) - (B[i] || 0); return 0; };
  const ult = I.reduce((m, x) => cmp(x.version, m) > 0 ? x.version : m, "0");
  const hace_ = t => typeof hace == "function" ? hace(t) : "";
  return `<p style="margin-top:8px"><b>Instalado</b> <span class="almAy">(${I.length} · última versión ${e_(ult)})</span><br>${I.map(x => `${cmp(x.version, ult) < 0 ? "⚠ " : ""}<b>${e_(x.cmdr)}</b> <span class="almAy">· v${e_(x.version)} · ${e_(x.grupo || "")}${x.compartir ? " · comparte" : ""}${x.flota ? " · flota" : ""} · ${hace_(x.t)}</span>`).join("<br>") || '<span class="almAy">Nadie aún (hace falta la v0.2.9 o posterior).</span>'}</p>`;
}
// v2.26: 🛰 Archivo de la red · búsqueda automática: parámetros (raxxla_red_config.json) y gasto (raxxla_red_estado.json)
let RB = null;
const RB_DIAS = [["lun", "L"], ["mar", "M"], ["mie", "X"], ["jue", "J"], ["vie", "V"], ["sab", "S"], ["dom", "D"]];
const RB_MOD = {opus: "Opus · ~0,40–0,80 $ (lote ~0,25–0,45 $)", sonnet: "Sonnet · ~0,20–0,40 $ (lote ~0,15–0,25 $)", haiku: "Haiku · ~0,03–0,08 $ (lote ~0,02–0,05 $)"};
const RB_LOTE = [["si", "Por lote · −50 % en tokens, tarda hasta ~1 h"], ["no", "Al momento · precio normal, 2–5 min"]];
async function rbCarga() {
  RB = {cargando: true}; pinta();
  const lee = async f => { if (tok()) { const j = await gh("GET", "cdsn-datos", f); return {o: JSON.parse(b64d(j.content || "") || "{}"), sha: j.sha}; }
    const r = await fetch(`https://raw.githubusercontent.com/${DUENO}/cdsn-datos/main/${f}?${Date.now()}`); if (!r.ok) throw new Error("HTTP " + r.status); return {o: await r.json(), sha: null}; };
  try { const [c, e, d] = await Promise.all([lee("raxxla_red_config.json"), lee("raxxla_red_estado.json").catch(() => ({o: {}})), lee("raxxla_red_detalle.json").catch(() => ({o: {}}))]);
    RB = {c: c.o, sha: c.sha, e: e.o, d: (d.o && d.o.busquedas) || []}; }
  catch (x) { RB = {error: x.message}; }
  pinta();
}
function rbProxima(c, e) {   // próxima búsqueda según días y hora (Madrid)
  if (!c.activo || !(c.dias || []).length) return "ninguna (apagada)";
  const ahora = new Date(new Date().toLocaleString("en-US", {timeZone: "Europe/Madrid"})), [h, m] = String(c.hora || "10:00").split(":").map(Number);
  for (let i = 0; i < 8; i++) { const d = new Date(ahora); d.setDate(d.getDate() + i); d.setHours(h, m || 0, 0, 0);
    const k = RB_DIAS[(d.getDay() + 6) % 7][0], iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (c.dias.includes(k) && !(i == 0 && e.fecha == iso)) return d.toLocaleDateString("es-ES", {weekday: "long", day: "numeric", month: "numeric"}) + ` a partir de las ${String(h).padStart(2, "0")}:${String(m || 0).padStart(2, "0")}`; }
  return "—";
}
function rbHTML() {
  const tit = `<b>⚙ Búsqueda automática en la red</b>`;
  if (!RB) { setTimeout(() => { if (!RB) rbCarga(); }); return `<div class="almEsp">${tit}<p class="sub">Cargando…</p></div>`; }
  if (RB.cargando) return `<div class="almEsp">${tit}<p class="sub">Cargando…</p></div>`;
  if (RB.error) return `<div class="almEsp">${tit}<p class="almErr">⚠ No se pudo leer la configuración: ${e_(RB.error)}</p></div>`;
  const c = RB.c, e = RB.e || {}, U = e.ultimas || [], mes = new Date().toISOString().slice(0, 7), g = U.filter(x => String(x.fecha).startsWith(mes)).reduce((a, x) => a + (x.coste || 0), 0);
  const eur = n => (Math.round(n * 100) / 100).toFixed(2).replace(".", ",") + " $", dis = tok() ? "" : " disabled";
  return `<div class="almEsp almRb">${tit}
<div class="almRow"><label><input type="checkbox" id="rbAct"${c.activo !== false ? " checked" : ""}${dis}> Activa</label>
<span>Días: ${RB_DIAS.map(([k, l]) => `<label class="rbD"><input type="checkbox" data-rbd="${k}"${(c.dias || []).includes(k) ? " checked" : ""}${dis}>${l}</label>`).join("")}</span>
<label>A partir de las <input type="time" id="rbHora" value="${e_(c.hora || "10:00")}"${dis}> (Madrid)</label></div>
<div class="almRow"><label>Modelo <select id="rbMod" style="max-width:100%"${dis}>${Object.entries(RB_MOD).map(([k, n]) => `<option value="${k}"${c.modelo == k ? " selected" : ""}>${e_(n)}</option>`).join("")}</select></label>
<label>Cómo <select id="rbLote" style="max-width:100%"${dis}>${RB_LOTE.map(([k, n]) => `<option value="${k}"${(c.lote !== false ? "si" : "no") == k ? " selected" : ""}>${e_(n)}</option>`).join("")}</select></label></div>
<div class="almRow"><label>Máx. fichas por vez <input type="number" id="rbFi" min="1" max="10" value="${+c.max_fichas || 5}" style="width:60px"${dis}></label>
<label>Máx. búsquedas web por vez <input type="number" id="rbBu" min="3" max="25" value="${+c.max_busquedas || 10}" style="width:60px"${dis}></label>
<label>Tope al mes <input type="number" id="rbTope" min="0" step="0.5" value="${c.tope_mes ?? 8}" style="width:70px"${dis}> $ (0 = sin tope)</label></div>
<div class="almRow"><label style="flex:1">Temas en los que fijarse (opcional) <input id="rbTemas" value="${e_(c.temas || "")}" placeholder="p. ej. novedades de la Rueda Oscura, Soontill…" style="width:100%"${dis}></label></div>
<div class="almRow"><span class="sub" style="flex:1">Próxima búsqueda: <b>${e_(rbProxima(c, e))}</b> (puede tardar hasta 15 min) · Gastado este mes: <b>${eur(g)}</b>${c.tope_mes ? ` de ${eur(+c.tope_mes)}` : ""}</span>
<button class="almB almP" data-a="rbSube"${tok() && !OCUP ? "" : " disabled"}>${OCUP ? "Guardando…" : "💾 Guardar parámetros"}</button></div>
${U.length ? `<details><summary class="sub">Últimas búsquedas (${U.length})</summary><div style="overflow-x:auto"><table class="rbT"><tr><th>Día</th><th>Modelo</th><th>Búsquedas</th><th>Tokens</th><th>Fichas</th><th>Coste</th></tr>${U.slice(0, 15).map(x => `<tr><td>${e_(String(x.fecha).split("-").reverse().join("/"))} ${e_(x.hora || "")}</td><td>${e_(x.modelo || "")}</td><td>${x.busquedas ?? "—"}</td><td>${x.tin ? Math.round(x.tin / 1000) + "k + " + Math.round((x.tout || 0) / 1000) + "k" : "—"}</td><td>${x.fichas ?? 0}${x.actualizadas ? ` + ${x.actualizadas} act.` : ""}</td><td>${eur(x.coste || 0)}${x.lote ? " 📨" : ""}${x.nota ? ` <span class="sub">· ${e_(x.nota)}</span>` : ""}</td></tr>`).join("")}</table></div></details>` : `<p class="sub">Aún no se ha hecho ninguna búsqueda automática.</p>`}
<div class="almRow" style="margin-top:10px;border-top:1px solid #5a4020;padding-top:10px"><b>🔎 Buscar ahora</b>
<label>con <select id="rbYaMod"${dis}>${Object.entries(RB_MOD).map(([k, n]) => `<option value="${k}"${(RB.yaMod || c.modelo) == k ? " selected" : ""}>${e_(n)}</option>`).join("")}</select></label>
<select id="rbYaLote"${dis}>${RB_LOTE.map(([k, n]) => `<option value="${k}"${(RB.yaLote || (c.lote !== false ? "si" : "no")) == k ? " selected" : ""}>${e_(n)}</option>`).join("")}</select>
<input id="rbYaTemas" maxlength="300" placeholder="temas solo para esta vez (opcional)" value="${e_(RB.yaTemas || "")}" style="flex:1;min-width:160px"${dis}>
<button class="almB almP" data-a="rbYa"${!tok() || e.lote || RB.ya == "enviando" || RB.ya == "en curso" ? " disabled" : ""}>🔎 Buscar ahora</button></div>
${e.lote ? `<div class="almMsg" style="margin:8px 0 0">⏳ Hay una búsqueda por lote en marcha desde las ${e_(new Date(e.lote.t * 1000).toLocaleTimeString("es-ES", {hour: "2-digit", minute: "2-digit"}))} (${e_(e.lote.c && e.lote.c.modelo || "")}). Se recoge sola en cuanto Anthropic la termine, normalmente en menos de 1 h; mientras tanto no se puede lanzar otra.</div>` : ""}
${RB.ya ? `<div class="almMsg" style="margin:8px 0 0">${RB.ya == "enviando" ? "⏳ Enviando la orden a GitHub…" : RB.ya == "en curso" ? (RB.yaLote == "si" ? "⏳ Orden recibida: preparando el lote (1 minuto)…" : "⏳ Orden recibida: la IA está buscando (suele tardar 2–5 minutos). Puedes cerrar esta pantalla.") : RB.ya == "lote" ? "📨 Lote enviado. Anthropic lo hace cuando puede (normalmente en menos de 1 h) y se recoge solo; vuelve más tarde." : RB.ya == "hecho" ? "✅ Búsqueda terminada. Abajo tienes las fichas y arriba lo que ha costado." : "⚠ " + e_(RB.ya)}</div>` : ""}
${rbDetHTML()}
${typeof sondaHTML == "function" && SONDA.length ? `<details class="rbDet"><summary>📡 <b>Parte semanal de la sonda</b> · así se ve en la web ${AJ.parte_sonda === true ? "(🟢 publicado)" : "(🔒 apagado en ⚙ Ajustes: solo lo ves tú)"}</summary><div style="padding:8px 0">${sondaHTML(true)}</div></details>` : ""}
${tok() ? `<p class="sub">Una búsqueda a petición no mira el tope del mes, pero cuenta en el gasto. No cambia los días de la búsqueda automática.</p>` : `<p class="sub">Para cambiar los parámetros o buscar a petición hace falta el token (con «Actions: Read and write» en cdsn-datos, como el 📡 Parte).</p>`}</div>`;
}
function rbDetHTML() {   // v2.28: qué contestó la IA en cada búsqueda
  const D = RB.d || [];
  if (!D.length) return `<p class="sub" style="margin-top:10px">🧾 Aquí saldrá lo que contesta la IA en cada búsqueda (desde la próxima).</p>`;
  const col = {nueva: "#7fd17f", descartada: "#e08a6a"}, dst = x => x.startsWith("actualiza") ? "#ffd228" : col[x] || "#e8d9b8";
  return `<div style="margin-top:10px;border-top:1px solid #5a4020;padding-top:8px"><b>🧾 Qué contestó la IA</b>${D.map(b => { const P = b.propuestas || [], n = k => P.filter(p => k == "act" ? p.destino.startsWith("actualiza") : p.destino == k).length;
    return `<details class="rbDet"><summary>${e_(String(b.fecha).split("-").reverse().join("/"))} ${e_(b.hora || "")} · ${e_(b.modelo || "")}${b.lote_id ? " 📨" : ""} · ${P.length ? `${P.length} propuesta${P.length == 1 ? "" : "s"}: ${n("nueva")} nueva${n("nueva") == 1 ? "" : "s"}, ${n("act")} actualiza, ${n("descartada")} descartada${n("descartada") == 1 ? "" : "s"}` : "no propuso nada"}${b.modo == "recuperar" ? " · recuperada" : ""}</summary>
${b.nota ? `<p class="sub">${e_(b.nota)}</p>` : ""}
${(b.consultas || []).length ? `<p><b>Buscó:</b> ${b.consultas.map(q => `«${e_(q)}»`).join(" · ")}</p>` : ""}
${(b.lecturas || []).length ? `<p><b>Leyó:</b> ${b.lecturas.map(u => `<a href="${e_(u)}" target="_blank" rel="noopener">${e_(u.replace(/^https?:\/\/(www\.)?/, "").slice(0, 60))}</a>`).join(" · ")}</p>` : ""}
${P.map(p => `<div class="rbP" style="border-left:3px solid ${dst(p.destino)}"><b>${e_(p.titular)}</b> <span class="sub">· ${e_(p.como == "actualiza" ? "propuesta para actualizar" : "propuesta nueva")}${p.tipo ? " · " + e_(p.tipo) : ""}</span><br>
<span style="color:${dst(p.destino)}">→ ${e_(p.destino)}</span>${p.motivo ? ` <span class="sub">(${e_(p.motivo)})</span>` : ""}
${p.resumen ? `<div class="sub" style="white-space:pre-wrap;margin-top:3px">${e_(p.resumen)}</div>` : ""}${(p.fuentes || []).length ? `<div class="sub">${p.fuentes.map(u => `<a href="${e_(u)}" target="_blank" rel="noopener">${e_(u.replace(/^https?:\/\/(www\.)?/, "").slice(0, 60))}</a>`).join(" · ")}</div>` : ""}</div>`).join("")}
${b.texto ? `<p class="sub"><b>Informe de la IA:</b></p><div class="sub" style="white-space:pre-wrap;max-height:240px;overflow:auto">${e_(b.texto)}</div>` : ""}</details>`; }).join("")}</div>`;
}
async function rbYa() {   // v2.27: búsqueda a petición, como el SITREP ESPECIAL
  const m = ($("#rbYaMod") || {}).value || "opus", t = (($("#rbYaTemas") || {}).value || "").trim(), l = ($("#rbYaLote") || {}).value || "si";
  RB.yaMod = m; RB.yaTemas = t; RB.yaLote = l;
  if (!confirm(`¿Buscar ahora en la red con ${RB_MOD[m] || m}?\n${l == "si" ? "Por lote: la mitad en tokens, pero tarda (normalmente menos de 1 h)." : "Al momento: precio normal, 2–5 minutos."}${t ? "\nTemas: " + t : ""}`)) return;
  RB.ya = "enviando"; pinta();
  try {
    const antes = Date.now();
    await ghApi("POST", `/repos/${DUENO}/cdsn-datos/actions/workflows/raxxla_red.yml/dispatches`, {ref: "main", inputs: {modo: "normal", modelo: m, temas: t, lote: l}});
    RB.ya = "en curso"; pinta();
    for (let i = 0; i < 70; i++) {          // vigilar hasta ~35 min
      await new Promise(r => setTimeout(r, 30000));
      const j = await ghApi("GET", `/repos/${DUENO}/cdsn-datos/actions/workflows/raxxla_red.yml/runs?event=workflow_dispatch&per_page=1`);
      const r = (j.workflow_runs || [])[0];
      if (r && new Date(r.created_at).getTime() > antes - 60000 && r.status == "completed") {
        RB.ya = r.conclusion == "success" ? (l == "si" ? "lote" : "hecho") : "La búsqueda terminó con fallo (" + r.conclusion + "). Míralo en GitHub → Actions → raxxla_red.";
        break;
      }
    }
  } catch (x) {
    RB.ya = x.status == 403 || x.status == 404 ? "El token no tiene permiso para lanzar la búsqueda: añádele «Actions: Read and write» en cdsn-datos." : "No se pudo: " + x.message;
  }
  const ya = RB.ya; await rbCarga(); RB.ya = ya;
  if (ya == "hecho" && !cambiado("red")) await carga("red", true);
  pinta();
}
async function rbSube() {
  const v = id => ($("#" + id) || {}).value, c = {...RB.c};
  c.activo = !!($("#rbAct") || {}).checked;
  c.dias = RB_DIAS.map(([k]) => k).filter(k => (document.querySelector(`[data-rbd="${k}"]`) || {}).checked);
  c.hora = /^\d{1,2}:\d{2}$/.test(v("rbHora") || "") ? v("rbHora") : "10:00";
  c.modelo = v("rbMod") || "opus";
  c.max_fichas = Math.max(1, Math.min(10, +v("rbFi") || 5)); c.max_busquedas = Math.max(3, Math.min(25, +v("rbBu") || 10));
  c.tope_mes = Math.max(0, +v("rbTope") || 0); c.temas = (v("rbTemas") || "").trim(); c.lote = v("rbLote") != "no";
  if (!confirm(`¿Guardar los parámetros de la búsqueda?\n\n${c.activo ? "🟢 Activa" : "⚪ Apagada"} · ${c.dias.join(", ") || "ningún día"} desde las ${c.hora}\nModelo: ${c.modelo} ${c.lote ? "por lote" : "al momento"} · ${c.max_fichas} fichas · ${c.max_busquedas} búsquedas · tope ${c.tope_mes} $/mes${c.temas ? "\nTemas: " + c.temas : ""}`)) return;
  OCUP = true; pinta();
  try { await gh("PUT", "cdsn-datos", "raxxla_red_config.json", {message: "Almirantazgo: parámetros del archivo de la red", content: b64e(JSON.stringify(c, null, 2) + "\n"), sha: RB.sha, branch: "main"});
    MSG = "✅ Parámetros guardados. Se aplican en la próxima comprobación (cada 15 min)."; }
  catch (x) { MSG = x.status == 409 || x.status == 422 ? "⚠ La configuración cambió en GitHub mientras tanto; vuelve a abrir la pestaña." : "⚠ No se pudo guardar: " + e_(x.message); }
  OCUP = false; await rbCarga(); window.scrollTo(0, 0);
}
async function ajCarga() {
  AJS = {cargando: true}; pinta(); espCarga(); gcCarga();
  if (typeof cargaCtb == "function") cargaCtb(true).then(pinta);
  instCarga().then(pinta);
  try {
    const [a, c] = await Promise.all([gh("GET", "cdsn-datos", "ajustes.json"), gh("GET", "cdsn-datos", "cronica_config.json")]);
    const ao = JSON.parse(b64d(a.content || "") || "{}"), co = JSON.parse(b64d(c.content || "") || "{}");
    const cur = {}; for (const [k] of AJL) cur[k] = k == "flash" ? co.flash !== false : ao[k] !== false;
    cur.navidad = navV(ao);
    AJS = {ao, co, sa: a.sha, sc: c.sha, orig: {...cur}, cur};
  } catch (x) { AJS = {error: x.status == 404 ? "Falta ajustes.json en cdsn-datos (fusiona primero el PR de datos)." : "No se pudo leer: " + x.message}; }
  pinta();
}
function ajHTML() {
  let h = `<div class="almAy">${e_(AJUSTES.ayuda)}</div>`;
  if (!AJS || AJS.cargando) return h + "<p>Cargando…</p>" + gcHTML() + ctbAlmHTML() + espHTML();
  if (AJS.error) return h + `<p class="almErr">⚠ ${e_(AJS.error)}</p>` + espHTML();
  h += navFila() + AJL.map(([k, n]) => { const on = AJS.cur[k] !== false, ca = on != (AJS.orig[k] !== false);
    return `<div class="almAjR${on ? "" : " almOff"}"><button class="almTog${on ? " on" : ""}" data-aj="${k}">${on ? "🟢 Encendido" : "⚪ Apagado"}</button><span>${e_(n)}${ca ? ' <b style="color:#ffd228">· cambiado</b>' : ""}</span></div>`; }).join("");
  const cam = ajCam();
  h += gcHTML() + ctbAlmHTML() + espHTML();
  h += `<div class="almRow"><span style="flex:1"></span><button class="almB" data-a="ajDes"${cam.length ? "" : " disabled"}>Descartar</button><button class="almB almP" data-a="ajSube"${cam.length && tok() && !OCUP ? "" : " disabled"}>${OCUP ? "Guardando…" : "💾 Guardar ajustes"}</button></div>`;
  return h;
}
async function ajSube() {
  const cam = ajCam();
  if (!cam.length || !confirm("¿Guardar estos cambios?\n\n" + cam.map(([, n]) => n).join("\n"))) return;
  OCUP = true; pinta();
  try {
    const ao = {...AJS.ao}; for (const [k] of AJL) if (k != "flash") ao[k] = AJS.cur[k] !== false;
    ao.navidad = AJS.cur.navidad;
    if (cam.some(([k]) => k != "flash")) await gh("PUT", "cdsn-datos", "ajustes.json", {message: "Almirantazgo: ajustes", content: b64e(JSON.stringify(ao, null, 2) + "\n"), sha: AJS.sa, branch: "main"});
    if (cam.some(([k]) => k == "flash")) { const co = {...AJS.co, flash: AJS.cur.flash !== false};
      await gh("PUT", "cdsn-datos", "cronica_config.json", {message: "Almirantazgo: SITREP FLASH " + (co.flash ? "encendido" : "apagado"), content: b64e(JSON.stringify(co, null, 2) + "\n"), sha: AJS.sc, branch: "main"}); }
    MSG = "✅ Ajustes guardados. La web los aplica en 1–2 minutos.";
  } catch (x) { MSG = x.status == 409 || x.status == 422 ? "⚠ Los ajustes cambiaron en GitHub mientras tanto; vuelve a abrir la pestaña." : "⚠ No se pudo guardar: " + e_(x.message); }
  OCUP = false; await ajCarga(); window.scrollTo(0, 0);
}

// ---------- editar ----------
function fija(i, c, val) {
  const S = ST[TAB], l = S.L[i]; if (!l) return;
  if (TAB == "op") { const o = opLee(l.t.includes("=") ? l.t : " = "); o[c] = val; l.t = opEsc(o); }
  else if (TAB == "arq") { const k = l.t.indexOf("="); const a = c == "a" ? val : l.t.slice(0, k).trim(), b = c == "b" ? val : l.t.slice(k + 1).trim(); l.t = `${a.trim()} = ${b.trim()}`; }
  else if (TAB == "mie") l.t = val.trim();
}
function nuevo() {
  const S = ST[TAB];
  if (TAB == "op") S.L.push({t: " = ", nuevo: 1});
  if (TAB == "arq") { S.L.push({t: " = ", nuevo: 1}); BUSCA.arq = ""; }
  if (TAB == "mie") { S.L.push({t: "", nuevo: 1}); BUSCA.mie = ""; }
  pinta();
  const ins = [...document.querySelectorAll("#alm .almT input, #alm .almMie input")]; if (ins.length) ins[ins.length - 1 - (TAB == "op" ? 2 : TAB == "arq" ? 1 : 0)].focus();
}
function aTexto(txt) { const S = ST[TAB], fin = txt.endsWith("\n"); S.L = (fin ? txt.slice(0, -1) : txt).split("\n").map(t => ({t})); }
function impAnade(n, nom) {
  nom = (nom || "").trim(); if (!nom) return; const L = ST.imp.L;
  const real = sisCDSN().find(x => x.toLowerCase() == nom.toLowerCase()) || nom;
  let h = L.findIndex(l => !l.del && new RegExp(`^\\[\\s*nivel\\s*${n}\\s*\\]$`, "i").test(l.t.trim()));
  if (h < 0) { L.push({t: ""}, {t: `[nivel ${n}]`}); h = L.length - 1; }
  let fin = h; for (let j = h + 1; j < L.length; j++) { if (/^\[/.test(L[j].t.trim()) && !L[j].del) break; if (!L[j].del && !esCom(L[j].t)) fin = j; }
  L.splice(fin + 1, 0, {t: real, nuevo: 1});
}
async function sube() {
  const A = ARCH[TAB], S = ST[TAB]; OCUP = true; pinta();
  try {
    const j = await gh("PUT", A.repo, A.path, {message: ($("#almCm") || {}).value || "Almirantazgo: " + A.path, content: b64e(texto(TAB)), sha: S.sha, branch: "main"});
    MSG = `✅ ${e_(A.path)} guardado en GitHub. ${A.repo == "cdsn-datos" ? "Las alertas y la web se actualizan en 1–2 minutos." : "La web se publica en 1–2 minutos."}`;
    REVISA = null; S.orig = texto(TAB); S.sha = j && j.content ? j.content.sha : S.sha; S.L.forEach(l => delete l.nuevo); S.L = S.L.filter(l => !l.del);
  } catch (x) {
    MSG = x.status == 409 || x.status == 422 ? `⚠ ${e_(A.path)} ha cambiado en GitHub mientras editabas (p. ej. el escucha). Copia tus cambios con «Ver como texto», pulsa «Descartar cambios» para recargar y vuelve a aplicarlos.`
      : x.status == 401 || x.status == 403 ? "⚠ El token no tiene permiso para guardar (revisa que tenga Contents: Read and write en " + e_(A.repo) + ")."
      : "⚠ No se pudo guardar: " + e_(x.message);
  }
  OCUP = false; pinta(); window.scrollTo(0, 0);
}


// ---------- v2.03: 🚀 Flota (lo que comparten los CMDR con el plugin CDSN de EDMC; solo almirante y estado mayor) ----------
const KCL = "cdsn_alm_clave", WRK = "https://cdsn.ortemedder-de7.workers.dev";
const ROLI = {"carga": "📦", "minería": "⛏", "combate": "⚔", "exploración": "🔭", "pasajeros": "🧳", "multiusos": "🔧", "": "❔"};
let FL = {}, FL_Q = "", FL_R = null;
const clv = () => { try { return localStorage.getItem(KCL) || ""; } catch (x) { return ""; } };
async function flCarga() {
  const k = clv();
  if (!k) { FL = {pide: 1}; pinta(); return; }
  FL = {cargando: 1}; pinta();
  try {
    const r = await fetch(WRK + "/flota", {headers: {"X-CDSN-Clave": k}, cache: "no-store"});
    if (r.status == 401) { FL = {pide: 1, err: "Esa clave no vale aquí: hace falta la de almirante o la de estado mayor."}; pinta(); return; }
    if (!r.ok) throw new Error("HTTP " + r.status);
    FL = {N: (await r.json()).naves || []};
  } catch (x) { FL = {error: x.message}; }
  pinta();
}
function flHTML() {
  let h = `<div class="almAy">Las naves de los pilotos que han activado «Compartir mi flota» en el plugin CDSN de EDMC. Solo lo ven el almirante y el estado mayor. El rol sale del equipamiento (se conoce cuando el piloto usa esa nave con el plugin puesto).</div>`;
  if (FL.pide) return h + `<div class="almTok"><b>🔑 Clave del servidor de CDSN</b> (la de almirante o la de estado mayor, la misma que va en el plugin)
<div class="almRow"><input type="password" id="almClIn" placeholder="clave" style="flex:1" autocomplete="off"><button data-a="clOk" class="almB almP">Entrar</button></div>
${FL.err ? `<div class="almErr">${e_(FL.err)}</div>` : ""}<div class="almAy" style="margin-top:6px">Se guarda solo en este navegador.</div></div>`;
  if (FL.cargando || !FL.N && !FL.error) return h + "<p>Cargando la flota…</p>";
  if (FL.error) return h + `<p class="almErr">⚠ No se pudo leer la flota (${e_(FL.error)}). <a href="#" data-a="flRec">Reintentar</a></p>`;
  const N = FL.N, pil = new Set(N.map(n => n.cmdr)).size, q = FL_Q.trim().toLowerCase();
  const cuenta = {}; N.forEach(n => cuenta[n.rol || ""] = (cuenta[n.rol || ""] || 0) + 1);
  const carga = N.filter(n => n.rol == "carga").reduce((a, n) => a + (n.carga || 0), 0);
  const V = N.filter(n => (FL_R == null || (n.rol || "") == FL_R) && (!q || [n.cmdr, n.tipo, n.nombre, n.sistema, n.estacion].join(" ").toLowerCase().includes(q)));
  const hace_ = t => typeof hace == "function" ? hace(t) : new Date(t * 1000).toLocaleDateString("es-ES");
  h += `<p><b>${N.length}</b> nave${N.length == 1 ? "" : "s"} de <b>${pil}</b> piloto${pil == 1 ? "" : "s"} · capacidad de las naves de carga: <b>${carga.toLocaleString("es-ES")} t</b></p>
<div class="almRow">${Object.entries(cuenta).sort((a, b) => b[1] - a[1]).map(([r, k]) => `<button class="almB${FL_R == r ? " almP" : ""}" data-flr="${e_(r)}">${ROLI[r] || "❔"} ${e_(r || "sin rol aún")} · ${k}</button>`).join("")}
<input id="almFlB" type="search" placeholder="🔍 piloto, nave o sistema…" value="${e_(FL_Q)}" style="flex:1;min-width:160px"><button data-a="flRec" class="almB">↻</button></div>`;
  h += V.length ? `<table class="almT"><tr><th>Comandante</th><th>Nave</th><th>Rol</th><th style="text-align:right">Carga</th><th style="text-align:right">Salto</th><th>Dónde</th><th>Act.</th></tr>` +
    V.map(n => `<tr><td>${e_(n.cmdr)}</td><td>${n.actual ? "★ " : ""}${e_(n.tipo)}${n.nombre ? ` <i>«${e_(n.nombre)}»</i>` : ""}</td><td>${ROLI[n.rol || ""] || "❔"} ${e_(n.rol || "—")}</td><td style="text-align:right">${n.carga ? n.carga + " t" : "—"}</td><td style="text-align:right">${n.salto ? String(n.salto).replace(".", ",") + " ly" : "—"}</td><td>${e_(n.sistema || "—")}${n.estacion ? ` · <span class="almAy">${e_(n.estacion)}</span>` : ""}</td><td class="almAy">${hace_(n.t)}</td></tr>`).join("") + `</table>`
    : `<p class="almAy">${N.length ? "Ninguna nave con ese filtro." : "Todavía nadie comparte su flota. En el plugin: Settings → CDSN → «Compartir mi flota con el Almirantazgo»."}</p>`;
  return h + `<div class="almAy" style="margin-top:8px">★ = la nave en la que va ahora. <a href="#" data-a="clOlv">Olvidar la clave en este navegador</a></div>`;
}
// ---------- eventos ----------
function eventos(v) {
  v.addEventListener("input", e => {
    const el = e.target;
    if (el.id == "ptNota") { PT.nota = el.value; return; }
    if (el.dataset.pi != null && PROPS && PROPS[+el.dataset.pi]) { PROPS[+el.dataset.pi][el.dataset.pf] = el.value; return; }
    if (el.id == "almTxt") { aTexto(el.value + (ST[TAB].fin ? "\n" : "")); clearTimeout(v._tt); v._tt = setTimeout(ligero, 400); return; }
    if (el.id == "almNfT") { const S = ST[TAB], cab = S.L.filter(l => !l.del).slice(0, S._cab).map(l => l.t);
      const cuerpo = TAB == "nf" ? nfVuelta(el.value.replace(/\s+$/, "")) : el.value.replace(/\s+$/, ""); const sep = cab.length && !cab[cab.length - 1].trim() ? [] : [""]; S.L = [...cab, ...(cuerpo ? [...sep, ...cuerpo.split("\n")] : [])].map(t => ({t}));
      clearTimeout(S._tm); S._tm = setTimeout(ligero, 300); return; }
    if (el.id == "almFlB") { FL_Q = el.value; clearTimeout(v._tf); v._tf = setTimeout(() => { FL._foco = 1; pinta(); }, 250); return; }
    if (el.id == "almBusArq" || el.id == "almBusMie") { BUSCA[el.id == "almBusArq" ? "arq" : "mie"] = el.value; clearTimeout(v._tb); v._tb = setTimeout(() => { pinta(); const n = $("#" + el.id); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 250); return; }
    if (el.dataset.i != null && el.dataset.c) { fija(+el.dataset.i, el.dataset.c, el.value);
      if (el.dataset.c == "sys") { const S_ = sisCDSN(); el.classList.toggle("mal", !!el.value && S_.length > 0 && !S_.some(x => x.toLowerCase() == el.value.trim().toLowerCase())); el.classList.toggle("ok", !!el.value && !el.classList.contains("mal")); }
      clearTimeout(v._tp); v._tp = setTimeout(ligero, 400); }
  });
  v.addEventListener("change", e => { const el = e.target; if (el.id == "almSube" || el.id == "almSubeD" || el.id == "almSubeN") { subeArchivo(el); return; } if (el.id == "ptNo") { PT.cuenta = !el.checked; pinta(); return; } if (el.dataset.c == "f") { fija(+el.dataset.i, "f", el.value); el.classList.toggle("mal", !!el.value && el.value < hoyIso()); ligero(); } });
  v.addEventListener("keydown", e => { if (e.key == "Enter" && /^almImp\d$/.test(e.target.id)) { impAnade(+e.target.id.slice(-1), e.target.value); pinta(); } });
  v.addEventListener("click", async e => {
    const el = e.target.closest("[data-a],[data-tab],[data-del],[data-mv],[data-add],[data-bap],[data-bdes],[data-bdel],[data-tog],[data-blk],[data-fij],[data-boff],[data-aj],[data-nav],[data-flr]"); if (!el) return;
    if (el.tagName == "A") e.preventDefault();
    const S = ST[TAB];
    if (el.dataset.tab == "red" && !RB) rbCarga();
    if (el.dataset.tab) { TAB = el.dataset.tab; REVISA = null; MSG = ""; pinta(); if (TAB == "parte") parteInfo(); else if (TAB == "aj") ajCarga(); else if (TAB == "flota") flCarga(); else carga(TAB); return; }
    if (el.dataset.del != null) { S.L[+el.dataset.del].del = true; pinta(); return; }
    if (el.dataset.mv != null) { const i = +el.dataset.mv, n = nivDe(S.L, i), nom = S.L[i].t.trim(); S.L[i].del = true; impAnade(n == 1 ? 2 : 1, nom); pinta(); return; }
    if (el.dataset.add) { const x = $("#almImp" + el.dataset.add); impAnade(+el.dataset.add, x && x.value); pinta(); return; }
    if (el.dataset.flr != null) { FL_R = FL_R === el.dataset.flr ? null : el.dataset.flr; pinta(); return; }
    const a = el.dataset.a;
    if (a == "clOk") { const x = $("#almClIn"); try { localStorage.setItem(KCL, (x && x.value || "").trim()); } catch (y) {} flCarga(); return; }
    if (a == "clOlv") { try { localStorage.removeItem(KCL); } catch (y) {} FL = {pide: 1}; pinta(); return; }
    if (a == "flRec") { flCarga(); return; }
    if (a == "salir") { location.hash = ""; return; }
    if (a == "token") { ST._pideTok = true; pinta(); return; }
    if (a == "tokNo") { ST._pideTok = false; ST._visto = true; pinta(); return; }
    if (a == "olvida") { if (confirm("¿Olvidar el token en este navegador?")) { try { localStorage.removeItem(KTOK); } catch (x) {} ST = {}; MSG = "Token olvidado. Ahora es solo lectura."; pinta(); carga(TAB); } return; }
    if (a == "tokOk") { const t = ($("#almTokIn") || {}).value.trim(); if (!t) return;
      try { localStorage.setItem(KTOK, t); } catch (x) {}
      try { await gh("GET", "cdsn-datos", "operaciones.txt"); await gh("GET", "cdsn-web", "miembros.txt");
        ST = {_caduca: ST._caduca}; MSG = "✅ Token guardado. Ya puedes editar y guardar."; }
      catch (x) { try { localStorage.removeItem(KTOK); } catch (y) {} MSG = "⚠ Ese token no funciona: " + e_(x.message) + ". Revisa los pasos (repositorios y permiso Contents)."; ST._pideTok = true; }
      pinta(); carga(TAB, true); return; }
    if (a == "texto") { S.verTexto = !S.verTexto; pinta(); return; }
    if (a == "nuevo") { nuevo(); return; }
    if (a == "descarta") { if (!cambiado(TAB) || confirm("¿Descartar los cambios sin guardar?")) { REVISA = null; delete ST[TAB]; MSG = ""; PROPS = null; carga(TAB, true); } return; }
    if (a == "revisa") { REVISA = TAB; pinta(); const d = $(".almDif"); if (d) d.scrollIntoView({behavior: "smooth", block: "center"}); return; }
    if (a == "cancela") { REVISA = null; pinta(); return; }
    if (a == "sube") { sube(); return; }
    if (el.dataset.tog != null) { const l = ST[TAB].L[+el.dataset.tog]; if (l) { const o = opLee(l.t); o.off = !o.off; l.t = opEsc(o); } pinta(); return; }
    if (el.dataset.fij != null) { const t = $("#almNfT"); if (!t) return; const B = t.value.split(/^---\s*$/m), r = +el.dataset.fij, b = B[r] || "";   // v2.07: 📌 fijar anuncio
      B[r] = /^\s*\[fijo\]\s*$/mi.test(b) ? b.replace(/^\s*\[fijo\]\s*\n?/mi, "") : TAB == "nf" ? b.replace(/\s+$/, "") + "\n[fijo]\n" : (   /* v2.49: al final, para que el escucha siga viendo el titular en la 1.ª línea */ b.startsWith("\n") ? "\n[fijo]" + b : "[fijo]\n" + b);
      t.value = B.join("---"); t.dispatchEvent(new Event("input", {bubbles: true})); clearTimeout(ST[TAB]._tm); ligero(); return; }
    if (el.dataset.blk != null) { const t = $("#almNfT"); if (!t) return; const B = t.value.split(/^---\s*$/m), r = +el.dataset.blk, b = B[r] || "";
      B[r] = /^\s*\[off\]\s*$/mi.test(b) ? b.replace(/^\s*\[off\]\s*\n?/mi, "") : (b.startsWith("\n") ? "\n[off]" + b : "[off]\n" + b);
      t.value = B.join("---"); t.dispatchEvent(new Event("input", {bubbles: true})); clearTimeout(ST[TAB]._tm); ligero(); return; }
    if (el.dataset.boff != null) { const M = bitModelo(), e = M.E[+el.dataset.boff]; if (e) e.off = !e.off; bitGuarda(M); pinta(); return; }
    if (el.dataset.nav) { AJS.cur.navidad = +el.dataset.nav; pinta(); return; }
    if (el.dataset.aj) { AJS.cur[el.dataset.aj] = !(AJS.cur[el.dataset.aj] !== false); pinta(); return; }
    if (el.dataset.bap != null) { const M = bitModelo(), p = PROPS[+el.dataset.bap]; M.E.unshift({...p}); M.E.sort((x, y) => String(y.fecha).localeCompare(String(x.fecha))); const keep = PROPS.filter((_, i) => i != +el.dataset.bap); bitGuarda(M); PROPS = keep; pinta(); return; }
    if (el.dataset.bdes != null) { const M = bitModelo(), p = PROPS[+el.dataset.bdes]; M.des.add(p.id); const keep = PROPS.filter((_, i) => i != +el.dataset.bdes); bitGuarda(M); PROPS = keep; pinta(); return; }
    if (el.dataset.bdel != null) { if (!confirm("¿Quitar esta entrada de la bitácora?")) return; const M = bitModelo(), e = M.E.splice(+el.dataset.bdel, 1)[0]; if (e && e.id) M.des.add(e.id); bitGuarda(M); pinta(); return; }
    if (a == "bnAdd") { const g = id => ($("#" + id) || {}).value || "", t = g("bnT").trim(), x = g("bnX").trim();
      if (!t && !x) { alert("Escribe al menos el titular o el texto."); return; }
      const M = bitModelo(); M.E.push({fecha: g("bnF") || hoyIso(), icono: g("bnIc") || "📖", titulo: t, sistema: g("bnS").trim(), quien: g("bnQ").trim(), id: "", texto: x});
      M.E.sort((p, q) => String(q.fecha).localeCompare(String(p.fecha))); bitGuarda(M); pinta(); return; }
    if (a == "ptGo") { parteGo(); return; }
    if (a == "ajSube") { ajSube(); return; }
    if (a == "rbSube") { rbSube(); return; }
    if (a == "rbYa") { rbYa(); return; }
    if (a == "ajDes") { AJS.cur = {...AJS.orig}; pinta(); return; }
    if (a == "ptRec") { parteInfo(); return; }
    if (a == "nfQuita") { const t = $("#almNfT"); if (t && confirm("¿Quitar la noticia fija de La Crónica?")) { t.value = ""; t.dispatchEvent(new Event("input", {bubbles: true})); } return; }
    if (a == "nfSep" && TAB == "nf") { const t = $("#almNfT"); if (t) { t.value = "Titular\nTexto" + (t.value.trim() ? "\n---\n" + t.value.replace(/^\n+/, "") : ""); t.dispatchEvent(new Event("input", {bubbles: true})); t.focus(); t.setSelectionRange(0, 7); t.scrollTop = 0; } return; }   // v2.51: la nueva, arriba
    if (a == "nfSep") { const t = $("#almNfT"); if (t) { t.value = t.value.replace(/\s+$/, "") + (TAB == "an" ? "\n---\nTITULAR\n~ subtítulo\ntexto del anuncio\npie: …" : TAB == "red" ? "\n---\n" + new Date().toLocaleDateString("es-ES", {day: "2-digit", month: "2-digit", year: "numeric"}) + " · Titular\ntipo: comunidad\nfuente: https://\nResumen" : TAB == "des" ? "\n---\nNombre de la descarga\ncat: \nPara qué sirve (sube el archivo con 📎)" : TAB == "enl" ? "\n---\nNombre de la web\nurl: https://\ncat: \nPara qué sirve" : "\n---\nTitular\nTexto"); t.dispatchEvent(new Event("input", {bubbles: true})); } return; }
  });
}

// ---------- 📎 subir archivos a cdsn-web ----------
// v2.22: imagen o audio de los espectrogramas del Padrino (padrino/, añade img:/audio: a la última entrada)
// v2.31: ⬇ Descargas (descargas/, hasta 25 MB, añade una descarga nueva con archivo:, peso: y fecha:)
async function subeArchivo(inp) {
  if (!inp.files || !inp.files[0]) return;
  if (inp.id == "almSubeN") return subeDibujo(inp);
  const f = inp.files[0], des = inp.id == "almSubeD", out = $("#almSubeE"), ta = $("#almNfT"), dice = m => { if (out) out.textContent = m; };
  const max = des ? 25 : 5;
  if (!tok()) { dice("⚠ Hace falta el token de GitHub para subir archivos."); inp.value = ""; return; }
  if (f.size > max * 1024 * 1024) { dice("⚠ Pesa " + (f.size / 1048576).toFixed(1).replace(".", ",") + " MB: el máximo es " + max + " MB."); inp.value = ""; return; }
  const ext = (f.name.match(des ? /\.([A-Za-z0-9]{1,6})$/ : /\.(jpe?g|png|mp3|ogg)$/i) || [])[1];
  if (!ext && !des) { dice("⚠ Solo jpg, png, mp3 u ogg."); inp.value = ""; return; }
  const base = f.name.replace(/\.[^.]+$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "archivo";
  const dia = new Date().toISOString().slice(0, 10).replace(/-/g, ""), x = ext ? "." + ext.toLowerCase() : "";
  let nom = des ? `descargas/${base}-${dia}${x}` : `padrino/${base}-${dia}-${Date.now() % 100000}${x}`;
  dice("⏳ Subiendo " + f.name + "…"); OCUP = true;
  try {
    const b64 = await new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = ko; r.readAsDataURL(f); });
    const pon = n => gh("PUT", "cdsn-web", n, {message: (des ? "Almirantazgo: descarga " : "Almirantazgo: espectrograma del Padrino ") + n, content: b64, branch: "main"});
    try { await pon(nom); } catch (y) { if (y.status != 422) throw y; nom = nom.replace(/(\.[^./]+)?$/, "-" + Date.now() % 100000 + "$1"); await pon(nom); }   // ya existía uno con ese nombre
    let lin;
    if (des) {
      const kb = f.size / 1024, peso = kb >= 1024 ? (kb / 1024).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(kb)) + " KB";
      lin = `archivo: ${nom}\npeso: ${peso}\nfecha: ${new Date().toLocaleDateString("es-ES", {day: "2-digit", month: "2-digit", year: "numeric"})}`;
      if (ta) { const v = ta.value.replace(/\s+$/, ""), ult = v.split(/^---\s*$/m).pop();
        // si la última descarga ya tiene su archivo (o no hay ninguna), se añade una nueva con el nombre del archivo; si no, se le pone a ella
        const nueva = !v.trim() || /^\s*(archivo|url|enlace)\s*:\s*\S/mi.test(ult);
        const sin = ult.replace(/^\s*(peso|fecha)\s*:.*$\n?/gmi, "").replace(/^(\s*)Nombre de la descarga$/m, "$1" + f.name.replace(/\.[^.]+$/, "").replace(/\$/g, "$$$$")).replace(/ \(sube el archivo con 📎\)$/m, "…");
        ta.value = nueva ? v + (v.trim() ? "\n---\n" : "") + f.name.replace(/\.[^.]+$/, "") + "\n" + lin + "\nPara qué sirve…"
          : v.slice(0, v.length - ult.length) + sin.replace(/\s+$/, "").replace(/^(\s*\S[^\n]*)/, "$1\n" + lin);
        ta.dispatchEvent(new Event("input", {bubbles: true})); }
      dice("✓ Subido como " + nom + ". Revisa el nombre y el texto y pulsa 💾 Revisar y guardar (la descarga funciona en 1–2 minutos).");
    } else {
      lin = (/mp3|ogg/i.test(ext) ? "audio: " : "img: ") + nom;
      if (ta) { ta.value = ta.value.replace(/\s+$/, "") + (ta.value.trim() ? "\n" : "Título de la entrada\n") + lin; ta.dispatchEvent(new Event("input", {bubbles: true})); }
      dice("✓ Subido. Añadido «" + lin + "». Recuerda 💾 Revisar y guardar.");
    }
  } catch (x) { dice("⚠ No se pudo subir: " + (x.status == 401 || x.status == 403 ? "el token no tiene permiso en cdsn-web (Contents: Read and write)" : x.message || x)); }
  OCUP = false; inp.value = "";
}

// v2.48: dibujo de la noticia fija (comunicados/): se reduce a 1400 px y JPG para que la portada no pese, y se añade img: a la última noticia
async function subeDibujo(inp) {
  const f = inp.files[0], out = $("#almSubeE"), dice = m => { if (out) out.textContent = m; };
  if (!tok()) { dice("⚠ Hace falta el token de GitHub para subir imágenes."); inp.value = ""; return; }
  dice("⏳ Preparando " + f.name + "…"); OCUP = true;
  try {
    let im; try { im = await createImageBitmap(f); } catch (y) { throw new Error("no parece una imagen válida (jpg, png o webp)"); }
    const k = Math.min(1, 1400 / im.width), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    const g = c.getContext("2d"); g.fillStyle = "#f2e7cc"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
    const base = f.name.replace(/\.[^.]+$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "dibujo";
    const nom = `comunicados/${base}-${hoyIso().replace(/-/g, "")}-${Date.now() % 100000}.jpg`;
    dice("⏳ Subiendo " + f.name + "…");
    await gh("PUT", "cdsn-web", nom, {message: "Almirantazgo: dibujo de la noticia fija " + nom, content: c.toDataURL("image/jpeg", .86).split(",")[1], branch: "main"});
    const ta = $("#almNfT");
    if (ta) { const [b, ...r] = ta.value.split(/^---[ \t]*$/m); ta.value = (b.trim() ? b.replace(/\s+$/, "") : "Titular") + "\nimg: " + nom + (r.length ? "\n---" + r.join("---") : ""); ta.dispatchEvent(new Event("input", {bubbles: true})); }
    dice("✓ Subido y añadido a la primera noticia, la más reciente. Pulsa 💾 Revisar y guardar; el dibujo se ve en 1–2 minutos.");
  } catch (x) { dice("⚠ No se pudo subir: " + (x.status == 401 || x.status == 403 ? "el token no tiene permiso en cdsn-web (Contents: Read and write)" : x.message || x)); }
  OCUP = false; inp.value = "";
}

// ---------- abrir / cerrar ----------
const CSS = `body.almOn>*:not(#alm){display:none!important}#alm{min-height:100vh;background:#120c05;color:#e8d9b8;font-family:system-ui,"Segoe UI",sans-serif;padding-bottom:40px}
.almTop{display:flex;align-items:center;gap:14px;padding:14px 24px;border-bottom:2px solid #ff8c00;background:#1a1208;flex-wrap:wrap}.almTop img{width:52px;height:52px}.almTop h1{margin:0;font:800 20px ui-monospace,Consolas,monospace;letter-spacing:.18em;color:#ff8c00}
.almK{margin-left:auto;font-size:13px;color:#4cd964}.almK a{color:#ffb347}.almMsg{margin:12px 24px 0;padding:10px 14px;border:1px solid #66cbff;border-radius:8px;background:rgba(102,203,255,.08)}
.almTabs{display:flex;gap:8px;padding:14px 24px 0;flex-wrap:wrap}.almTabs button{background:#1a1208;color:#e8d9b8;border:1px solid #5a4020;border-radius:8px 8px 0 0;padding:9px 16px;font-weight:700;font-size:14px;cursor:pointer}.almTabs .on{background:#ff8c00;color:#1a1208;border-color:#ff8c00}
.almBox{margin:0 24px;border:1px solid #5a4020;border-radius:0 8px 8px 8px;background:#1a1208;padding:16px 18px;max-width:1300px}.almAy{font-size:13px;opacity:.75;margin:0 0 12px}
.almT{width:100%;min-width:0!important;border-collapse:collapse;font-size:14px;table-layout:fixed}.almT th{text-align:left;color:#ffd228;border-bottom:1px solid #5a4020;padding:8px 6px}.almT td{padding:5px 6px;border-bottom:1px solid #2a1e10}
#alm input,#alm textarea{background:#120c05;color:#e8d9b8;border:1px solid #5a4020;border-radius:6px;padding:7px 9px;font-size:14px;width:100%;box-sizing:border-box}#alm input.ok{border-color:#3a7a3a}#alm input.mal{border-color:#ff3b30}
.almTA{min-height:340px;font:13px/1.5 ui-monospace,Consolas,monospace!important}.almErr{color:#ff6a60;font-size:13px;margin:3px 0}.almAv{color:#ffd228;font-size:13px;margin:3px 0}.almChk{margin-top:12px}
.almDel{background:none;border:1px solid #5a2020;color:#ff6a60;border-radius:6px;padding:6px 10px;cursor:pointer}.almRow{display:flex;gap:10px;margin-top:12px;align-items:center;flex-wrap:wrap}.almRow input{width:auto}
.almB{background:#1a1208;color:#e8d9b8;border:1px solid #5a4020;border-radius:8px;padding:9px 16px;font-weight:700;cursor:pointer}.almB:disabled{opacity:.4;cursor:default}.almP{background:#ff8c00;color:#1a1208;border-color:#ff8c00}.almS{padding:5px 10px;font-size:12px}
.almDif{margin-top:16px;border:1px dashed #66cbff;border-radius:8px;padding:10px 14px;font:13px ui-monospace,Consolas,monospace}.almDT{color:#66cbff;font-weight:700;margin-bottom:6px;letter-spacing:.08em}.almMas{color:#4cd964;white-space:pre-wrap}.almMenos{color:#ff6a60;white-space:pre-wrap}
.almCols{display:grid;grid-template-columns:1fr 1fr;gap:18px}.almCol h3{margin:0 0 8px;color:#ffd228;font-size:15px}.almIt{display:flex;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid #2a1e10}.almIt span{flex:1}
.almMie{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:0 16px}.almPl>summary{cursor:pointer;padding:8px 10px;border:1px solid #5a4020;border-radius:8px;font-weight:700;margin:5px 0}.almNf{display:grid;grid-template-columns:1fr 1fr;gap:18px}.almTok{border:1px solid #ffd228;border-radius:8px;padding:12px 16px;margin-bottom:14px;background:rgba(255,210,40,.05)}.almTok a{color:#66cbff}.almTok li{margin:3px 0}.almTog{background:#1a1208;color:#9a8a6a;border:1px solid #5a4020;border-radius:14px;padding:4px 10px;font-weight:700;cursor:pointer;white-space:nowrap}.almTog.on{color:#4cd964;border-color:#2f8a46}tr.almOff td+td,.almBlk.almOff>div,.almBitE.almOff .bz,.almAjR.almOff span{opacity:.45}.almBlk{margin:8px 0}.almBlk .almTog{margin-bottom:4px}.almAjR{display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid #2a1e10}.almH{color:#ffd228;font-size:15px;margin:16px 0 8px}.almProp{border:1px solid #5a4020;border-radius:8px;padding:10px 12px;margin-bottom:10px;background:#140e06}.almBitE{margin-bottom:12px;max-width:560px}.almBitE .almDel{margin-top:6px}#alm select{background:#120c05;color:#e8d9b8;border:1px solid #5a4020;border-radius:6px;padding:6px}.almPI{display:grid;gap:4px;padding:10px 12px;border:1px solid #5a4020;border-radius:8px;margin-bottom:10px}
.almTabs,.almBox,.almMsg{max-width:1000px;margin-left:auto!important;margin-right:auto!important;box-sizing:border-box}.almTabs{padding:14px 0 0}.almTop{justify-content:center}.almTop>*{max-width:1000px}
@media(max-width:1040px){.almTabs,.almBox,.almMsg{margin-left:12px!important;margin-right:12px!important}}
@media(max-width:800px){.almCols,.almNf{grid-template-columns:1fr}.almBox,.almMsg{margin:0 8px}.almTabs{padding:10px 8px 0}}`;
function abre() {
  if (!$("#almCss")) { const s = document.createElement("style"); s.id = "almCss"; s.textContent = CSS; document.head.appendChild(s); }
  let v = $("#alm"); if (!v) { v = document.createElement("div"); v.id = "alm"; document.body.appendChild(v); eventos(v); }
  TIT0 = document.title.startsWith("Almirantazgo") ? TIT0 : document.title; document.body.classList.add("almOn"); document.title = "Almirantazgo · CDSN"; window.scrollTo(0, 0);
  pinta(); if (TAB == "parte") parteInfo(); else carga(TAB);
  if (!sisCDSN().length) { const t = setInterval(() => { if (sisCDSN().length) { clearInterval(t); pinta(); } }, 1000); setTimeout(() => clearInterval(t), 30000); }
}
function cierra() { document.body.classList.remove("almOn"); document.title = TIT0; }
window.addEventListener("beforeunload", e => { if (Object.keys(ARCH).some(cambiado)) { e.preventDefault(); e.returnValue = ""; } });
window.ALM = {abre, cierra};
abre();
})();

