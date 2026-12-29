// sw.js - permite instalar la web como app y que abra aunque falle la conexion
// La pagina se guarda en el movil; los datos (faccion.json) se piden siempre nuevos y,
// si no hay red, se usa la ultima copia guardada.
const CACHE = "cdsn-v196";
const BASE = ["./", "index.html", "app.js", "obras.js", "manifest.json", "icon-192.png", "icon-512.png", "favicon.png", "special-elite.woff2", "cdsn-cifra.woff2", "sello-cdsn.png", "arranque.jpg", "fondo.jpg", "logo-azul.png", "llamada.jpg", "llamada2.jpg", "llamada3.jpg", "llamada4.jpg", "llamada5.jpg", "llamada6.jpg", "llamada7.jpg", "alm.js", "sello-almirante.png", "sello-tinta.png", "firma.png", "pie-firma.png", "chomsky.woff2", "old-standard-700.woff2", "papel-portada.jpg", "papel-grabado.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// v2.46: solo se guardan las respuestas buenas; si el servidor da un error (429, 500, 503…), se usa la copia guardada.
// Un 404 se deja pasar tal cual: el archivo no existe y no hay que enseñar uno viejo.
const guarda = (clave, r) => { if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(clave, copia)); } return r; };
const conCopia = (r, copia) => r.ok || r.status === 404 ? r : copia().then(x => x || r);
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.hostname === "raw.githubusercontent.com") {          // datos: red primero, copia si no hay red
    const copia = () => caches.match(u.origin + u.pathname);
    e.respondWith(fetch(e.request).then(r => conCopia(guarda(u.origin + u.pathname, r), copia), copia));
    return;
  }
  if (u.origin === location.origin && u.pathname.includes("/descargas/")) return;   // v2.31: las descargas no se guardan en el móvil
  if (u.origin === location.origin) {                        // pagina: red primero (asi se actualiza), copia si no hay red
    // v1.73: «no-cache» = pregunta siempre al servidor si hay versión nueva (sin esperar los 10 min de la caché del navegador)
    const copia = () => caches.match(e.request);
    e.respondWith(fetch(u.href, {cache: "no-cache", credentials: "same-origin"}).then(r => conCopia(guarda(e.request, r), copia),
      () => copia().then(r => r || caches.match("index.html"))));
  }
});
