/* «كوكو محتاجك» — تنبيه لطيف مرة واحدة في اليوم لما كوكو يحتاج حاجة
   (المرحلة ٦ · بند ١٢) — ملف مستقل عشان app.js كبير */
(function () {
  'use strict';

  var KEY = 'mb-kokonotif';   // آخر يوم اتبعت فيه تنبيه
  var TICK = 30 * 60000;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function dayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function cnt(n) {
    var m = n % 100;
    if (n === 1) return 'يوم واحد';
    if (n === 2) return 'يومين';
    return ard(n) + ' ' + ((m >= 3 && m <= 10) ? 'أيام' : 'يوم');
  }

  function state() {
    try { return JSON.parse(localStorage.getItem('koko-v1') || 'null'); } catch (e) { return null; }
  }

  function line() {
    var s = state();
    if (!s) return '';
    var t = +(s.t || 0);
    if (t && (Date.now() - t) > 3 * 86400000) return 'وحشتوني — بقالي ' + cnt(Math.floor((Date.now() - t) / 86400000)) + ' لوحدي';
    if (s.sleeping) return '';
    if (+(s.hunger || 100) < 34) return 'كوكو جعان — محتاج أكل';
    if (+(s.energy || 100) < 30) return 'كوكو تعبان — محتاج ينام';
    if (+(s.clean || 100) < 32) return 'كوكو محتاج تمشيط';
    if (+(s.mood || 100) < 38) return 'مزاج كوكو وحش — العب معاه';
    return '';
  }

  function toast(t) {
    var el = document.querySelector('#toast');
    if (!el) return;
    el.textContent = t;
    el.classList.add('on');
    clearTimeout(el._kt);
    el._kt = setTimeout(function () { el.classList.remove('on'); }, 3000);
  }

  function tick() {
    var day = dayKey();
    if (window.MB_NP && !window.MB_NP.on('koko')) return;
    if (get(KEY) === day) return;
    var l = line();
    if (!l) return;
    set(KEY, day);
    try {
      if (('Notification' in window) && Notification.permission === 'granted' && navigator.serviceWorker) {
        navigator.serviceWorker.ready.then(function (reg) {
          reg.showNotification('كوكو محتاجك', {
            body: l, tag: 'koko', icon: './media/w-koko-face-sad.webp', badge: './icons/icon-192.png'
          });
        }).catch(function () { toast(l); });
        return;
      }
    } catch (e) {}
    toast(l);
  }

  function boot() {
    tick();
    setInterval(tick, TICK);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
