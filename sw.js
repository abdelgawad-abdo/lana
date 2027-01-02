const CACHE = 'mabayna-v101';
const SUPA = 'https://phoygqqnwwgxiyjbstho.supabase.co';
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBob3lncXFud3dneGl5amJzdGhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1ODQ4OTksImV4cCI6MjExNDE2MDg5OX0.B9oMV60yZ4AgBkcTHFy3ZynB9ZScrycVK_K0NnlMDaU';
const SHELL = [
  './', './index.html', './styles.css', './app.js', './vendor/supabase.js',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  './media/fonts/aref-ruqaa-ar.woff2', './media/fonts/amiri-700-ar.woff2',
  './media/fonts/cairo-400-ar.woff2', './media/fonts/cairo-600-ar.woff2',
  './media/pet/base.jpg', './media/pet/happy.jpg', './media/pet/sad.jpg',
  './media/pet/eat.jpg', './media/pet/play.jpg',
  './world.html', './world.css', './world.js',
  './system.css', './worlds.js', './coco.css'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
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
    const isShell = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    e.respondWith(fetch(req).then((r) => {
      if (isShell) {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
      }
      return r;
    }).catch(() => caches.match(isShell ? './index.html' : req).then((h) => h || caches.match('./index.html'))));
    return;
  }
  const isCode = /\.(css|js|html|webmanifest)$/.test(url.pathname);
  if (isCode) {
    // الكود بيتجاب من الشبكة الأول دايمًا، والكاش بس لو مفيش نت (عشان مفيش نسخة قديمة تتخزن على الجهاز)
    e.respondWith(fetch(req).then((r) => {
      if (r.ok) {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return r;
    }).catch(() => caches.match(req).then((h) => h || caches.match('./index.html'))));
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

async function mbLog(stage, extra) {
  try {
    let uid = '';
    try { const meta = await caches.open('mb-meta'); const r = await meta.match('/__mb_uid'); if (r) uid = await r.text(); } catch (err) {}
    let sub = '';
    try { const s = await self.registration.pushManager.getSubscription(); sub = s ? s.endpoint.slice(-14) : ''; } catch (err) {}
    await fetch(SUPA + '/rest/v1/push_log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: ANON, Authorization: 'Bearer ' + ANON, Prefer: 'return=minimal' },
      body: JSON.stringify({ user_id: uid || null, sub_id: sub, stage: stage, raw_tag: (extra && extra.tag) || '', error: (extra && extra.error) || '' })
    });
  } catch (err) {}
}

self.addEventListener('push', (e) => {
  let d = { title: 'ما بينّا', body: 'في حاجة جديدة', url: './' };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch (err) { if (e.data) d.body = e.data.text(); }
  const opts = {
    body: d.body,
    icon: './icons/notif-large.png',
    badge: './icons/badge-heart.png',
    dir: 'rtl',
    lang: 'ar',
    tag: d.tag || 'msg',
    renotify: true,
    requireInteraction: d.kind === 'miss',
    vibrate: d.kind === 'miss' ? [40, 60, 40, 60, 90] : [30],
    data: { url: d.url || './', tab: d.tab || 'home' },
  };
  if (d.image) opts.image = d.image;
  e.waitUntil((async () => {
    await mbLog('received', { tag: d.tag });
    try {
      await self.registration.showNotification(d.title, opts);
      await mbLog('shown', { tag: d.tag });
    } catch (err) {
      await mbLog('error', { tag: d.tag, error: String((err && err.message) || err) });
    }
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.includes(location.pathname) && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(target);
  }));
});
