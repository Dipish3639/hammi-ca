// Hammi Chat service worker: the app shell works offline, and push notifications show with the app closed.
const CACHE = 'hammichat-0.10.1';
const SHELL = ['./', 'index.html', 'app.css?v=0.10.1', 'app.js?v=0.10.1', 'emoji.js?v=0.10.1', 'e2ee.js?v=0.10.1', 'dyicons.js?v=0.10.1', 'dynui.js?v=0.10.1', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hammichat-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith('/chat/')) return; // only our own files; APIs go straight to the network
  if (r.mode === 'navigate') { e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok && u.search.includes('v=')) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; })));
});
// a push from Nookara: show it, unless Hammi Chat is open and in front
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  const n = d.notification || d;
  const title = String(n.title || d.sender?.display_name || d.sender?.username || 'Hammi Chat').slice(0, 80);
  const body = String(n.body || n.message || (d.type === 'dm' || d.kind === 'dm' ? 'sent you a message' : 'new message')).slice(0, 200);
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    if (list.some(c => c.visibilityState === 'visible' && new URL(c.url).pathname.startsWith('/chat/'))) return;
    return self.registration.showNotification(title, { body, icon: 'icon.png', badge: 'icon-192.png', tag: String(n.tag || d.tag || d.channel || d.conversation || 'hammi-chat'), data: { url: './' } });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => { const c = list.find(x => new URL(x.url).pathname.startsWith('/chat/')); return c ? c.focus() : self.clients.openWindow('./'); }));
});
