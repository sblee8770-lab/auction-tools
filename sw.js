// 도구 두 개를 휴대폰에 담아 두고 거기서 엽니다. 파일이 바뀌면 서버가 아래 값을 바꿔 보내고, 모두 새로 받은 뒤에만 갈아탑니다.
const VERSION = "-ByFHzDbsmq_O5T4D6wEqX", FILES = ["./","auction.html","profit.html","app.webmanifest","icon-192.png","icon-512.png","icon-mask.png"].map(f => new URL(f, registration.scope).pathname), SAME = {}, MOVED = {};
const NAME = `web-mini-${VERSION}`;
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k.startsWith('web-mini-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (Object.hasOwn(MOVED, u.pathname)) return e.respondWith(Response.redirect(MOVED[u.pathname], 302));
  const at = Object.hasOwn(SAME, u.pathname) ? SAME[u.pathname] : u.pathname; if (!FILES.includes(at)) return;
  e.respondWith(caches.open(NAME).then(c => c.match(at)).then(r => r ?? fetch(e.request)));
});
