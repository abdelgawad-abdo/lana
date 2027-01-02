/* «ميعاد قريب» — تذكير بمواعيد/مناسبات قريبة + ذكرى النهاردة (المرحلة ٦ · بند ٤ و ٦)
   ملف مستقل عشان app.js كبير. بيقرا countdowns/story/places الحقيقية ومش بيخترع حاجة. */
(function () {
  'use strict';

  var KEY = 'mb-datecard';   // {day, closed}

  function $(s) { return document.querySelector(s); }
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function cnt(n, one, two, few, many) {
    var m = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    return ard(n) + ' ' + ((m >= 3 && m <= 10) ? few : many);
  }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function today0() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }

  function openState() {
    try {
      var o = JSON.parse(localStorage.getItem('mb-open') || 'null');
      if (!o || !o.session || !o.session.access_token) return null;
      return o.session.access_token;
    } catch (e) { return null; }
  }
  function cfg() { return window.MB || {}; }

  function get(path) {
    var t = openState(), c = cfg();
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

  function whenText(dd) {
    if (dd <= 0) return 'النهاردة';
    if (dd === 1) return 'بكرة';
    return 'بعد ' + cnt(dd, 'يوم واحد', 'يومين', 'أيام', 'يوم');
  }

  function placeIn(text, places) {
    if (!text) return '';
    for (var i = 0; i < places.length; i++) {
      if (places[i].name && text.indexOf(places[i].name) > -1) return places[i].name;
    }
    return '';
  }

  function render() {
    var box = $('#datecard');
    if (!box) return;
    var st = {};
    try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
    if (st.day === dayKey() && st.closed) { box.classList.add('hidden'); return; }

    Promise.all([
      get('countdowns?select=id,title,at,yearly,note'),
      get('story?select=id,at,title,note'),
      get('places?select=id,name')
    ]).then(function (res) {
      var cds = Array.isArray(res[0]) ? res[0] : [];
      var story = Array.isArray(res[1]) ? res[1] : [];
      var places = Array.isArray(res[2]) ? res[2] : [];
      var rows = [];
      var t = today0();

      // مواعيد قريبة (٣ أيام أو أقل) — مع اسم المكان لو مذكور
      cds.forEach(function (c) {
        var n = nextOf(c);
        if (!n) return;
        var dd = Math.round((n - t) / 86400000);
        if (dd > 3) return;
        var pl = placeIn((c.title || '') + ' ' + (c.note || ''), places);
        var inTitle = pl && (c.title || '').indexOf(pl) > -1;
        var sub = '';
        if (pl && !inTitle) sub = 'المكان: ' + pl;
        else if (c.note && (!pl || c.note.indexOf(pl) === -1)) sub = c.note;
        rows.push({
          k: 'موعد',
          id: 'c' + (c.id == null ? (c.title || '') : c.id),
          t: whenText(dd) + ' · ' + (c.title || ''),
          s: sub
        });
      });

      // ذكرى النهاردة (سنة قديمة بنفس اليوم والشهر)
      var y = t.getFullYear();
      story.concat(cds.filter(function (c) { return c.yearly; })).forEach(function (x) {
        var d = parseDay(x.at);
        if (!d || d.getFullYear() >= y) return;
        if (d.getMonth() !== t.getMonth() || d.getDate() !== t.getDate()) return;
        var yrs = y - d.getFullYear();
        rows.push({
          k: 'ذكرى',
          id: 'a' + (x.id == null ? (x.title || '') : x.id),
          t: 'النهاردة ذكرى ' + (x.title || ''),
          s: 'بقى لها ' + cnt(yrs, 'سنة', 'سنتين', 'سنوات', 'سنة')
        });
      });

      var off = st.off || [];
      rows = rows.filter(function (r) { return off.indexOf(r.id) === -1; });
      if (!rows.length) { box.classList.add('hidden'); return; }
      var body = $('#dcrows');
      if (body) {
        body.innerHTML = rows.slice(0, 4).map(function (r) {
          return '<div class="dcrow"><span class="dck">' + r.k + '</span>' +
            '<div class="dct"><b>' + esc(r.t) + '</b>' + (r.s ? '<span>' + esc(r.s) + '</span>' : '') + '</div>' +
            '<button class="dc-x2" type="button" data-off="' + esc(r.id) + '" aria-label="إخفاء">×</button></div>';
        }).join('');
      }
      box.classList.remove('hidden');
    }).catch(function () { box.classList.add('hidden'); });
  }

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  function wire() {
    var rowsBox = $('#dcrows');
    if (rowsBox) rowsBox.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-off]') : null;
      if (!b) return;
      var st2 = {};
      try { st2 = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (err) { st2 = {}; }
      if (st2.day !== dayKey()) st2 = { day: dayKey() };
      st2.off = (st2.off || []).concat([b.getAttribute('data-off')]);
      try { localStorage.setItem(KEY, JSON.stringify(st2)); } catch (err) {}
      render();
    });
    var x = $('#datecardx');
    if (x) x.addEventListener('click', function () {
      var box = $('#datecard');
      if (box) box.classList.add('hidden');
      try { localStorage.setItem(KEY, JSON.stringify({ day: dayKey(), closed: true })); } catch (e) {}
    });
    render();
    setInterval(render, 10 * 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
