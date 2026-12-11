/* Офлайн-режим «ЕГЭ: подготовка».
   Версия: меняй CACHE вместе с APP_VERSION в index.html и version.json. */
const CACHE = "ege-app-2026.12.12-1";
const SHELL = [
  "./", "index.html", "manifest.webmanifest",
  "data/a.js", "data/b.js", "data/c.js", "data/web.js",
  "icons/icon-192.png", "icons/icon-512.png"
];

/* Установка: скачиваем свежую оболочку мимо HTTP-кэша. Если хоть один файл не скачался,
   установка не удаётся и продолжает работать старая версия. */
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => fetch(new Request(u, {cache: "reload"})).then(r => {
        if (!r.ok) throw new Error(u + " " + r.status);
        return c.put(u, r);
      }))))
      .then(() => self.skipWaiting())
  );
});

/* Активация: старые кэши удаляются только когда новая версия уже полностью скачана. */
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith("ege-app-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Запрос с таймаутом: при плохой связи не ждём дольше ms. */
function fetchWithTimeout(req, ms) {
  return new Promise((ok, fail) => {
    const t = setTimeout(() => fail(new Error("timeout")), ms);
    fetch(req).then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); fail(err); });
  });
}

/* Кладём в кэш только успешные ответы. */
function put(req, r) {
  if (r && r.ok && r.type !== "opaque") {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
  }
  return r;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* version.json — всегда из сети, чтобы узнать о новой версии */
  if (url.origin === location.origin && url.pathname.endsWith("/version.json")) return;

  /* Своя оболочка: сразу из кэша, а в фоне обновляем копию. Нет в кэше — сеть с таймаутом 3 с. */
  if (url.origin === location.origin) {
    const key = req.mode === "navigate" ? "index.html" : req;
    e.respondWith(
      caches.match(key, {ignoreSearch: req.mode === "navigate"}).then(hit => {
        const net = fetchWithTimeout(req, 3000).then(r => put(key, r));
        if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
        return net.catch(() => caches.match("index.html"));
      })
    );
    return;
  }

  /* Шрифты Google: из кэша, если уже есть; иначе сеть (с таймаутом), удачный ответ кэшируем. */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.match(req).then(hit => hit || fetchWithTimeout(req, 3000).then(r => put(req, r)))
    );
  }
});
