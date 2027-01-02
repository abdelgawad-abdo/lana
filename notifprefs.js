/* تخصيص الإشعارات — كل نوع لوحده (المرحلة ٦ · بند ١٣ و ١٩)
   ملف مستقل. التفضيلات بتتخزن في localStorage mb-np وتُقرأ من كل موديول إشعار. */
(function () {
  'use strict';

  var KEY = 'mb-np';
  var TYPES = [
    { k: 'koko', n: 'كوكو محتاجك', s: 'لما يكون جعان أو تعبان أو وحشه الفراق' },
    { k: 'dates', n: 'مواعيد وذكريات', s: 'المواعيد القريبة والذكرى' },
    { k: 'lotd', n: 'لقطة اليوم', s: 'كارت واحد في اليوم بوقت متغير' },
    { k: 'morning', n: 'لحن الصباح', s: 'نغمة هادية أول لمسة الصبح' },
    { k: 'sfx', n: 'أصوات اللمس', s: 'صوت خفيف مع التنقل والأزرار' }
  ];

  function $(s) { return document.querySelector(s); }
  function read() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || '{}');
      return (o && typeof o === 'object') ? o : {};
    } catch (e) { return {}; }
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function on(k) { return read()[k] !== false; }

  // متاح لباقي الموديولات
  window.MB_NP = { on: on, all: read };

  function paint() {
    var box = $('#npset');
    if (!box) return;
    var st = read();
    box.innerHTML = '<div class="nps-h">إيه اللي يوصلك</div>' + TYPES.map(function (t) {
      var v = st[t.k] !== false;
      return '<div class="nps-r"><div class="nps-t"><b>' + t.n + '</b><span>' + t.s + '</span></div>' +
        '<button type="button" class="npsw' + (v ? ' on' : '') + '" data-np="' + t.k + '" aria-pressed="' + v + '"><i></i></button></div>';
    }).join('');
  }

  function wire() {
    var box = $('#npset');
    if (!box) return;
    box.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-np]') : null;
      if (!b) return;
      var k = b.getAttribute('data-np');
      var st = read();
      st[k] = (st[k] === false);      // اقلب
      write(st);
      paint();
    });
    paint();
    var sheet = $('#notifsheet');
    if (sheet) {
      new MutationObserver(function () { if (sheet.classList.contains('on')) paint(); })
        .observe(sheet, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
