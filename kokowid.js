/* widget كوكو المصغر في تاب البيت — ملف مستقل عشان app.js كبير */
(function () {
  var KW_T = null;
  var KW_KEY = 'koko-v1';

  function state() {
    var raw = null;
    try { raw = localStorage.getItem(KW_KEY); } catch (e) { return null; }
    if (!raw) return null;
    try { return JSON.parse(raw) || {}; } catch (e) { return null; }
  }
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function num(x, d) { return (typeof x === 'number') ? x : d; }
  function cnt(n) { var m = n % 100; if (n === 1) return 'يوم واحد'; if (n === 2) return 'يومين'; return ard(n) + ' ' + ((m >= 3 && m <= 10) ? 'أيام' : 'يوم'); }

  function need(s) {
    if (!s) return null;
    var t = +(s.t || 0);
    if (t && (Date.now() - t) > 3 * 86400000) {
      var dd = Math.floor((Date.now() - t) / 86400000);
      return { need: true, line: 'وحشتوني — بقالي ' + cnt(dd) + ' لوحدي', face: 'sad' };
    }
    if (s.sleeping) return { need: false, line: 'نايم دلوقتي', face: 'sleep' };
    if (num(s.hunger, 100) < 34) return { need: true, line: 'جعان — محتاج أكل', face: 'sad' };
    if (num(s.energy, 100) < 30) return { need: true, line: 'تعبان — محتاج ينام', face: 'sad' };
    if (num(s.clean, 100) < 32) return { need: true, line: 'محتاج تمشيط', face: 'sad' };
    if (num(s.mood, 100) < 38) return { need: true, line: 'مزاجه وحش — العب معاه', face: 'sad' };
    return { need: false, line: 'مبسوط ومستنيك في عالمه', face: 'happy' };
  }

  function el(id) { return document.getElementById(id); }
  function hide() { var e = el('kokowid'); if (e) e.classList.add('hidden'); space(false); }
  function space(on) { try { document.documentElement.style.setProperty('--kw-space', on ? '92px' : '0px'); } catch (e) {} }

  function currentView() {
    return (document.body && document.body.dataset && document.body.dataset.view) || 'home';
  }

  function paint(force) {
    var box = el('kokowid');
    if (!box) return;
    var s = state();
    var st = need(s);
    if (!st) { hide(); return; }
    var nm = el('kwname'), ln = el('kwline'), im = el('kwimg');
    if (nm) nm.textContent = (s.name || 'كوكو') + ' · مستوى ' + ard(s.level || 1);
    if (ln) ln.textContent = st.line;
    if (im) im.src = './media/w-koko-face-' + st.face + '.webp';

    var last = 0, off = '0';
    try {
      last = +(sessionStorage.getItem('kw-last') || 0);
      off = sessionStorage.getItem('kw-off') || '0';
    } catch (e) {}
    if (off === '1') { hide(); return; }
    if (currentView() !== 'home') { hide(); return; }
    if (!force && !st.need && (Date.now() - last) < 25 * 60 * 1000) { hide(); return; }

    box.classList.remove('hidden');
    space(true);
    try { sessionStorage.setItem('kw-last', String(Date.now())); } catch (e) {}
    clearTimeout(KW_T);
    KW_T = setTimeout(hide, 40000);
  }

  function wire() {
    var x = el('kwx');
    if (x) x.addEventListener('click', function () {
      hide();
      try { sessionStorage.setItem('kw-off', '1'); } catch (e) {}
    });
    var go = document.querySelector('#kokowid .kwgo');
    if (go) go.addEventListener('click', function () {
      try { sessionStorage.removeItem('kw-off'); } catch (e) {}
    });
    // اتبع تغيير التاب
    if (document.body) {
      new MutationObserver(function () { paint(false); })
        .observe(document.body, { attributes: true, attributeFilter: ['data-view'] });
    }
    paint(false);
    setInterval(function () { paint(false); }, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
