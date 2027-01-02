/* «فكرت فيك دلوقتي» — الناقص من النداء الصامت (المرحلة ٦ · بند ٢٢)
   نقطة صغيرة على تاب الشات + سطر «من ١٤ دقيقة حد افتكرك وابتسم». مفيش إشعار مزعج. */
(function () {
  'use strict';

  var KEY = 'mb-thinkseen';     // آخر لحظة اتشافت

  function $(s) { return document.querySelector(s); }
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function ago(iso) {
    var m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 1) return 'دلوقتي';
    if (m < 60) return 'من ' + ard(m) + (m === 1 ? ' دقيقة' : m === 2 ? ' دقيقتين' : m <= 10 ? ' دقايق' : ' دقيقة');
    var h = Math.floor(m / 60);
    if (h < 24) return 'من ' + ard(h) + (h === 1 ? ' ساعة' : h === 2 ? ' ساعتين' : h <= 10 ? ' ساعات' : ' ساعة');
    var d = Math.floor(h / 24);
    return 'من ' + ard(d) + (d === 1 ? ' يوم' : d === 2 ? ' يومين' : d <= 10 ? ' أيام' : ' يوم');
  }

  function token() {
    try {
      var o = JSON.parse(localStorage.getItem('mb-open') || 'null');
      return (o && o.session && o.session.access_token) || null;
    } catch (e) { return null; }
  }
  function cfg() { return window.MB || {}; }
  function subOf(tok) {
    try {
      var p = tok.split('.')[1];
      if (!p) return '';
      var j = JSON.parse(decodeURIComponent(escape(atob(p.replace(/-/g, '+').replace(/_/g, '/')))));
      return (j && j.sub) || '';
    } catch (e) { return ''; }
  }

  var last = null;

  function fetchThink() {
    var t = token(), c = cfg();
    if (!t || !c.url || !c.anon) return Promise.resolve(null);
    var me = subOf(t);
    var url = c.url + '/rest/v1/messages?select=body,created_at,author_slug&kind=eq.think' +
      (me ? '&author_id=neq.' + me : '') + '&order=created_at.desc&limit=1';
    return fetch(url, { headers: { apikey: c.anon, Authorization: 'Bearer ' + t } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { return (Array.isArray(rows) && rows[0]) ? rows[0] : null; })
      .catch(function () { return null; });
  }

  function dot(on) {
    var nav = document.querySelector('nav button[data-view="chat"]');
    if (!nav) return;
    var d = nav.querySelector('.thinkdot');
    if (!on) { if (d) d.remove(); return; }
    if (d) return;
    d = document.createElement('i');
    d.className = 'thinkdot';
    nav.appendChild(d);
  }

  function banner(m) {
    var host = document.querySelector('#v-chat');
    if (!host || host.querySelector('.thinkline')) return;
    var el = document.createElement('div');
    el.className = 'thinkline';
    el.innerHTML = '<span class="tl-i">♥</span><span class="tl-t">' + ago(m.created_at) + ' حد افتكرك وابتسم</span>';
    var head = host.querySelector('.chathead');
    if (head && head.nextSibling) host.insertBefore(el, head.nextSibling);
    else if (head) host.appendChild(el);
    else host.insertBefore(el, host.firstChild);
    setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 400); }, 7000);
  }

  function check() {
    return fetchThink().then(function (m) {
      if (!m || !m.created_at) { dot(false); return; }
      last = m;
      var seen = Number(get(KEY) || 0);
      if (new Date(m.created_at).getTime() <= seen) { dot(false); return; }
      dot(true);
      if (view() === 'chat') markSeen();
    });
  }

  function view() {
    return (document.body && document.body.dataset && document.body.dataset.view) || 'home';
  }

  function markSeen() {
    if (!last) return;
    set(KEY, String(new Date(last.created_at).getTime()));
    dot(false);
    banner(last);
  }

  function boot() {
    check();
    setInterval(check, 90000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
    if (document.body) {
      new MutationObserver(function () {
        if (view() === 'chat') markSeen();
      }).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
