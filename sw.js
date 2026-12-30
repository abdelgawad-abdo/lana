const CACHE = 'mabayna-v26';
const SHELL = [
  './', './index.html', './styles.css', './app.js', './vendor/supabase.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './media/fonts/aref-ruqaa-ar.woff2', './media/fonts/amiri-700-ar.woff2',
  './media/fonts/cairo-400-ar.woff2', './media/fonts/cairo-600-ar.woff2',
  './media/pet/base.jpg', './media/pet/happy.jpg', './media/pet/sad.jpg',
  './media/pet/eat.jpg', './media/pet/play.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put('./index.html', copy));
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok && (url.pathname.includes('/media/') || url.pathname.includes('/icons/') || url.pathname.includes('/vendor/'))) {
      const copy = r.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
    }
    return r;
  }).catch(() => hit)));
});

self.addEventListener('push', (e) => {
  let d = { title: 'ما بينّا', body: 'في حاجة جديدة', url: './' };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch (err) { if (e.data) d.body = e.data.text(); }
  const opts = {
    body: d.body,
    icon: './icons/notif-large.png',
    badge: './icons/notif-small.png',
    dir: 'rtl',
    lang: 'ar',
    tag: d.tag || 'msg',
    renotify: true,
    requireInteraction: d.kind === 'miss',
    vibrate: d.kind === 'miss' ? [40, 60, 40, 60, 90] : [30],
    data: { url: d.url || './', tab: d.tab || 'home' },
  };
  if (d.image) opts.image = d.image;
  e.waitUntil(self.registration.showNotification(d.title, opts));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.includes(location.pathname) && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(target);
  }));
});
