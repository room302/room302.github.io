const CACHE = '302-01db6dc06f', FONTS = '302-fonts', FILES = ["./","./assets/index-Bt_N79TC.js","./assets/index-DEdrATDb.css","./icons/192.png","./icons/512.png","./img/back.jpg","./img/back2.jpg","./img/back3.jpg","./img/behind.jpg","./img/bus.jpg","./img/bus2.jpg","./img/busA.jpg","./img/busB.jpg","./img/dawn.jpg","./img/dusk.jpg","./img/dust.jpg","./img/dust2.jpg","./img/edge.jpg","./img/eye.jpg","./img/face.jpg","./img/frame.jpg","./img/gape.jpg","./img/ghost.jpg","./img/hall.jpg","./img/hands.jpg","./img/inside.jpg","./img/last.jpg","./img/lift.jpg","./img/lift2.jpg","./img/lift3.jpg","./img/night.jpg","./img/noon.jpg","./img/opened.jpg","./img/peep0.jpg","./img/photo.jpg","./img/reach.jpg","./img/room.jpg","./img/spotA.jpg","./img/spotB.jpg","./img/under.jpg","./img/watcher.jpg","./manifest.webmanifest"];
const FIND = { ignoreSearch: true, ignoreVary: true }; // 서버가 Vary 머리말을 붙여도 저장해 둔 것을 찾게 한다
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('302-') && n !== CACHE && n !== FONTS).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)) return e.respondWith(caches.open(FONTS).then(async c => await c.match(q) || fetch(q).then(r => { if (r.ok) c.put(q, r.clone()); return r; })));
  if (u.origin !== location.origin) return;
  // 화면은 새 버전을 먼저 찾고, 나머지는 저장해 둔 것을 먼저 쓴다
  if (q.mode === 'navigate') return e.respondWith(fetch(q).catch(async () => await caches.match(q, FIND) || caches.match('./', FIND)));
  e.respondWith(caches.match(q, FIND).then(r => r || fetch(q)));
});
