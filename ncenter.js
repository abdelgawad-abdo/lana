/* مركز الإشعارات: يكمّل «آخر اللي حصل» بأحداث حقيقية من غير رسائل
   (مواعيد قريبة · ذكرى النهاردة · كوكو محتاج) — المرحلة ٦ · بنود ٩ و ١٠ و ٢٠ */
(function () {
  'use strict';

  function $(s) { return document.querySelector(s); }
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function cnt(n, one, two, few, many) {
    var m = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    return ard(n) + ' ' + ((m >= 3 && m <= 10) ? few : many);
  }
  function today0() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }

  function token() {
    try {
      var o = JSON.parse(localStorage.getItem('mb-open') || 'null');
      return (o && o.session && o.session.access_token) || null;
    } catch (e) { return null; }
  }
  function cfg() { return window.MB || {}; }

  function get(path) {
    var t = token(), c = cfg();
    if (!t || !c.url || !c.anon) return Promise.resolve([]);
    return fetch(c.url + '/rest/v1/' + path, { headers: { apikey: c.anon, Authorization: 'Bearer ' + t } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .catch(function () { return []; });
  }

  function parseDay(s) {
    if (!s) return null;
    var p = String(s).slice(0, 10).split('-');
    if (p.length !== 3) return null;
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function nextOf(c) {
    var d = parseDay(c.at);
    if (!d) return null;
    var t = today0();
    if (!c.yearly) return d;
    var n = new Date(t.getFullYear(), d.getMonth(), d.getDate());
    if (n < t) n = new Date(t.getFullYear() + 1, d.getMonth(), d.getDate());
    return n;
  }

  function kokoState() {
    try { return JSON.parse(localStorage.getItem('koko-v1') || 'null'); } catch (e) { return null; }
  }

  function kokoEvent() {
    var s = kokoState();
    if (!s) return null;
    var t = +(s.t || 0);
    if (t && (Date.now() - t) > 3 * 86400000) {
      var d = Math.floor((Date.now() - t) / 86400000);
      return { ic: '✦', t: 'كوكو وحشه الفراق — ' + cnt(d, 'يوم واحد', 'يومين', 'أيام', 'يوم') + ' من غير زيارة', go: 'home' };
    }
    if (s.sleeping) return null;
    if (+(s.hunger || 100) < 34) return { ic: '✦', t: 'كوكو جعان ومستني', go: 'home' };
    if (+(s.energy || 100) < 30) return { ic: '✦', t: 'كوكو تعبان ومحتاج ينام', go: 'home' };
    if (+(s.clean || 100) < 32) return { ic: '✦', t: 'كوكو محتاج تمشيط', go: 'home' };
    return null;
  }

  function extra() {
    var np = window.MB_NP || { on: function () { return true; } };
    return Promise.all([
      get('countdowns?select=title,at,yearly,note'),
      get('story?select=title,at')
    ]).then(function (res) {
      var out = [];
      var cds = Array.isArray(res[0]) ? res[0] : [];
      var story = Array.isArray(res[1]) ? res[1] : [];
      var t = today0(), y = t.getFullYear();

      if (np.on('dates')) cds.forEach(function (c) {
        var n = nextOf(c);
        if (!n) return;
        var dd = Math.round((n - t) / 86400000);
        if (dd < 0 || dd > 3) return;
        var w = dd === 0 ? 'النهاردة' : dd === 1 ? 'بكرة' : 'بعد ' + cnt(dd, 'يوم', 'يومين', 'أيام', 'يوم');
        out.push({ ic: '◷', t: w + ' · ' + (c.title || '') + (c.note ? ' — ' + c.note : ''), go: 'home' });
      });

      if (np.on('dates')) story.concat(cds.filter(function (c) { return c.yearly; })).forEach(function (x) {
        var d = parseDay(x.at);
        if (!d || d.getFullYear() >= y) return;
        if (d.getMonth() !== t.getMonth() || d.getDate() !== t.getDate()) return;
        out.push({ ic: '♥', t: 'ذكرى النهاردة: ' + (x.title || '') + ' — ' + cnt(y - d.getFullYear(), 'سنة', 'سنتين', 'سنوات', 'سنة'), go: 'home' });
      });

      var k = np.on('koko') ? kokoEvent() : null;
      if (k) out.push(k);
      return out;
    }).catch(function () { return []; });
  }

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  function paint() {
    var list = $('#nclist');
    if (!list) return;
    var seen = list.getAttribute('data-nc');
    if (seen === '1') return;       // متسيّد خلاص في نفس الفتحة
    list.setAttribute('data-nc', '1');
    extra().then(function (rows) {
      if (!rows.length) return;
      var html = rows.map(function (r) {
        return '<button type="button" class="nc-row" data-go="' + r.go + '">' +
          '<span class="nc-ic">' + r.ic + '</span><span class="nc-t">' + esc(r.t) + '</span>' +
          '<span class="nc-w">' + 'دلوقتي' + '</span></button>';
      }).join('');
      // الأحداث دي بتتضاف فوق قائمة الرسائل
      list.innerHTML = html + list.innerHTML;
      // لو القائمة كانت فاضية
      var empty = list.querySelector('.nc-empty');
      if (empty) empty.remove();
    });
  }

  function wire() {
    var sheet = $('#notifsheet');
    if (!sheet) return;
    new MutationObserver(function () {
      if (sheet.classList.contains('on')) {
        sheet.querySelector('#nclist') && sheet.querySelector('#nclist').removeAttribute('data-nc');
        paint();
      }
    }).observe(sheet, { attributes: true, attributeFilter: ['class'] });
    // لو الشيت مفتوح أصلًا
    if (sheet.classList.contains('on')) paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
