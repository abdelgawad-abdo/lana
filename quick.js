/* «شكر سريع» — زرار شكر من غير مناسبة (المرحلة ٦ · بند ٧)
   ملف مستقل عشان app.js كبير. بيبعت رسالة حقيقية في نفس الشات. */
(function () {
  'use strict';

  var LINES = [
    'شكرًا إني معاك ✦',
    'شكرًا على كل حاجة بتعملها',
    'ممتن إني عارفك',
    'شكرًا لوجودك في يومي'
  ];

  function $(s) { return document.querySelector(s); }

  function open_() { var s = $('#thanksheet'); if (s) s.classList.add('on'); }
  function close() { var s = $('#thanksheet'); if (s) s.classList.remove('on'); }

  function openState() {
    try {
      var o = JSON.parse(localStorage.getItem('mb-open') || 'null');
      if (!o || !o.session || !o.session.access_token) return null;
      return { who: o.who || '', token: o.session.access_token, id: subOf(o.session.access_token) };
    } catch (e) { return null; }
  }

  function subOf(tok) {
    try {
      var p = tok.split('.')[1];
      if (!p) return '';
      var j = JSON.parse(decodeURIComponent(escape(atob(p.replace(/-/g, '+').replace(/_/g, '/')))));
      return j && j.sub ? j.sub : '';
    } catch (e) { return ''; }
  }

  function cfg() { return window.MB || {}; }

  function toast(t) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = t;
    el.classList.add('on');
    clearTimeout(el._qt);
    el._qt = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }

  function send(text) {
    var s = openState(), c = cfg();
    if (!s || !c.url || !c.anon) { toast('لازم تكون داخل الأول'); return Promise.resolve(false); }
    var body = String(text || '').trim();
    if (!body) return Promise.resolve(false);
    var row = { author_slug: s.who, kind: 'text', body: body };
    if (s.id) row.author_id = s.id;
    return fetch(c.url + '/rest/v1/messages', {
      method: 'POST',
      headers: {
        apikey: c.anon,
        Authorization: 'Bearer ' + s.token,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    }).then(function (r) {
      if (!r.ok) { toast('الشكر مبعتش، جرب تاني'); return false; }
      toast('وصلت ✦');
      return true;
    }).catch(function () { toast('الشكر مبعتش، جرب تاني'); return false; });
  }

  function wire() {
    var grid = $('#thanksgrid');
    if (grid) {
      grid.innerHTML = LINES.map(function (t) {
        return '<button type="button" data-thanks="' + t + '">' + t + '</button>';
      }).join('');
      grid.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-thanks]') : null;
        if (!b) return;
        send(b.getAttribute('data-thanks'));
        close();
      });
    }
    var btn = $('#thanksbtn');
    if (btn) btn.addEventListener('click', open_);
    var x = $('#thanksheetx');
    if (x) x.addEventListener('click', close);
    var sh = $('#thanksheet');
    if (sh) sh.addEventListener('click', function (e) { if (e.target.id === 'thanksheet') close(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
