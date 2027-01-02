/* «لقطة اليوم» — إشعار هادي في وقت مختلف كل يوم (المرحلة ٦ · بند ٢)
   ملف مستقل عشان app.js كبير. بيقرأ رسائل حقيقية من الداتابيز ومش بيخترع حاجة. */
(function () {
  'use strict';

  var KEY = 'mb-lotd';          // {day, at, shown, off}
  var SHOW_MS = 14000;          // مدة ظهور الكارت
  var TICK_MS = 60000;          // فحص كل دقيقة

  function st() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  function sv(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }
  // وقت عشوائي ثابت لليوم: بين ٩ الصبح و٩:٣٠ بالليل
  function targetMinute(day) { return 9 * 60 + (hash('lotd:' + day) % 750); }

  function session() {
    try {
      var o = JSON.parse(localStorage.getItem('mb-open') || 'null');
      return (o && o.session && o.session.access_token) ? o.session : null;
    } catch (e) { return null; }
  }

  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }

  function whenText(iso) {
    var d = new Date(iso), now = new Date();
    var days = Math.floor((now - d) / 86400000);
    if (days <= 0) return 'النهاردة';
    if (days === 1) return 'إمبارح';
    if (days === 2) return 'من يومين';
    if (days <= 10) return 'من ' + ard(days) + ' أيام';
    return 'من ' + ard(days) + ' يوم';
  }

  function cfg() { return window.MB || {}; }

  // رسالة حقيقية قديمة (أقدم من ٣ أيام) — لو مفيش داتا الكارت مش بيظهر
  function pickLine() {
    var s = session(), c = cfg();
    if (!s || !c.url || !c.anon) return Promise.resolve(null);
    var cut = new Date(Date.now() - 3 * 86400000).toISOString();
    var url = c.url + '/rest/v1/messages?select=body,created_at,author_slug,kind' +
      '&created_at=lt.' + encodeURIComponent(cut) +
      '&body=not.is.null&order=created_at.desc&limit=60';
    return fetch(url, { headers: { apikey: c.anon, Authorization: 'Bearer ' + s.access_token } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        if (!Array.isArray(rows)) return null;
        var ok = rows.filter(function (m) {
          return m && typeof m.body === 'string' && m.body.trim().length > 2 && m.kind !== 'photo';
        });
        if (!ok.length) return null;
        var m = ok[hash(dayKey()) % ok.length];
        return { body: m.body.trim(), at: m.created_at, slug: m.author_slug };
      })
      .catch(function () { return null; });
  }

  function el(id) { return document.getElementById(id); }

  function hide() {
    var b = el('lotd');
    if (b) { b.classList.add('out'); setTimeout(function () { if (b && b.parentNode) b.parentNode.removeChild(b); }, 260); }
  }

  function show(line) {
    if (!line || el('lotd')) return;
    var who = line.slug === 'shosho' ? 'شوشو' : '';
    var txt = line.body.length > 110 ? line.body.slice(0, 108).replace(/\s+\S*$/, '') + '…' : line.body;
    var b = document.createElement('div');
    b.className = 'lotd';
    b.id = 'lotd';
    b.innerHTML = '<div class="lotd-h"><b>لقطة اليوم</b><button class="lotd-x" type="button" aria-label="إغلاق">×</button></div>' +
      '<p class="lotd-t">' + esc(txt) + '</p>' +
      '<span class="lotd-m">' + esc((who ? who + ' · ' : '') + whenText(line.at)) + '</span>';
    document.body.appendChild(b);
    requestAnimationFrame(function () { b.classList.add('on'); });
    b.addEventListener('click', function (e) { if (e.target && e.target.className === 'lotd-x') { hide(); return; } hide(); });
    setTimeout(hide, SHOW_MS);

    try {
      if (('Notification' in window) && Notification.permission === 'granted' && navigator.serviceWorker) {
        navigator.serviceWorker.ready.then(function (reg) {
          reg.showNotification('لقطة اليوم — ما بينّا', {
            body: txt, tag: 'lotd', renotify: false, silent: false, icon: './icons/icon-192.png', badge: './icons/icon-192.png'
          });
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  var busy = false;
  function tick() {
    var s = st();
    if (window.MB_NP && !window.MB_NP.on('lotd')) return;
    if (s.off) return;
    var day = dayKey(), now = new Date();
    if (s.day !== day) { s = { day: day, at: targetMinute(day), shown: false }; sv(s); }
    if (s.shown) return;
    if ((now.getHours() * 60 + now.getMinutes()) < s.at) return;
    if (busy) return;
    busy = true;
    pickLine().then(function (line) {
      busy = false;
      if (!line) { s.shown = true; s.empty = true; sv(s); return; }
      s.shown = true; sv(s);
      show(line);
    }).catch(function () { busy = false; });
  }

  function style() {
    if (el('lotd-css')) return;
    var s = document.createElement('style');
    s.id = 'lotd-css';
    s.textContent =
      '.lotd{position:fixed;left:14px;right:14px;top:calc(env(safe-area-inset-top,0px) + 60px);max-width:520px;margin:0 auto;z-index:26;' +
      'padding:11px 13px 10px;border-radius:18px;border:1px solid rgba(226,196,139,.34);' +
      'background:linear-gradient(180deg,rgba(58,34,38,.98),rgba(30,17,21,.98));box-shadow:0 12px 26px rgba(0,0,0,.5);' +
      'transform:translateY(-14px);opacity:0;transition:transform .26s ease,opacity .26s ease}' +
      '.lotd.on{transform:translateY(0);opacity:1}' +
      '.lotd.out{transform:translateY(-10px);opacity:0}' +
      '.lotd-h{display:flex;align-items:center;justify-content:space-between;gap:8px}' +
      '.lotd-h b{font-size:12.5px;color:#ffe6b8;font-weight:700;letter-spacing:.2px}' +
      '.lotd-x{width:22px;height:22px;border-radius:50%;border:1px solid rgba(226,196,139,.28);background:rgba(255,255,255,.05);' +
      'color:#cbb392;font-size:13px;line-height:1;padding:0}' +
      '.lotd-t{margin:6px 0 4px;font-size:13.5px;line-height:1.55;color:#f1e3d2;text-align:start}' +
      '.lotd-m{font-size:11px;color:#b79f84}';
    document.head.appendChild(s);
  }

  function boot() {
    style();
    tick();
    setInterval(tick, TICK_MS);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
