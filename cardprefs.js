/* «شكل البيت» — اختيار الكروت اللي تظهر في الرئيسية (المرحلة ٦ · بند ١٧)
   ملف مستقل: بيضيف بلوك في شيت الأدوات ويحترم الاختيار على طول. */
(function () {
  'use strict';

  var KEY = 'mb-cards';
  var CARDS = [
    { k: 'house', id: 'housecard', n: 'حالة بيتنا', s: 'الرسايل والصور بتاعت النهاردة' },
    { k: 'surprise', id: 'surprisecard', n: 'مفاجأة النهاردة', s: 'صورة من صورنا كل يوم' },
    { k: 'dates', id: 'datecard', n: 'ميعاد قريب', s: 'المواعيد والذكريات' }
  ];

  function $(s) { return document.querySelector(s); }
  function read() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { return {}; }
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function on(k) { return read()[k] !== false; }

  function apply() {
    CARDS.forEach(function (c) {
      var el = document.getElementById(c.id);
      if (!el) return;
      if (!on(c.k)) el.classList.add('hidden');
      // لما يرجع يشتغل، الموديول بتاعه هو اللي بيقرر يظهره ولا لأ
    });
  }

  function paint() {
    var box = $('#cardprefs');
    if (!box) return;
    var st = read();
    box.innerHTML = '<div class="nps-h">شكل البيت</div>' + CARDS.map(function (c) {
      var v = st[c.k] !== false;
      return '<div class="nps-r"><div class="nps-t"><b>' + c.n + '</b><span>' + c.s + '</span></div>' +
        '<button type="button" class="npsw' + (v ? ' on' : '') + '" data-card="' + c.k + '" aria-pressed="' + v + '"><i></i></button></div>';
    }).join('');
  }

  function wire() {
    var grid = $('#themegrid');
    if (!grid || $('#cardprefs')) return;
    var box = document.createElement('div');
    box.className = 'npset';
    box.id = 'cardprefs';
    grid.parentNode.insertBefore(box, grid.nextSibling);
    box.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-card]') : null;
      if (!b) return;
      var k = b.getAttribute('data-card');
      var st = read();
      st[k] = (st[k] === false);
      write(st);
      paint();
      var el = document.getElementById((CARDS.filter(function (c) { return c.k === k; })[0] || {}).id);
      if (el) {
        if (st[k] === false) el.classList.add('hidden');
        else el.classList.remove('hidden');
      }
    });
    paint();
    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
