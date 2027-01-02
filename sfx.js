/* أصوات لمس هادية — التنقل والأزرار (المرحلة ٦ · بند ١٥)
   اختيارية: بتقف من مفتاح «أصوات اللمس» في إعدادات الإشعارات، أو mb-sfx-off. */
(function () {
  'use strict';

  var AC = null;

  function allowed() {
    try { if (localStorage.getItem('mb-sfx-off') === '1') return false; } catch (e) {}
    if (window.MB_NP && !window.MB_NP.on('sfx')) return false;
    return true;
  }

  function ctx() {
    if (AC) return AC;
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; }
    return AC;
  }

  function tap(f1, f2, dur, vol) {
    if (!allowed()) return;
    var a = ctx();
    if (!a) return;
    try {
      if (a.state === 'suspended') a.resume();
      var o = a.createOscillator(), g = a.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f1, a.currentTime);
      o.frequency.exponentialRampToValueAtTime(Math.max(60, f2), a.currentTime + dur);
      g.gain.setValueAtTime(0, a.currentTime);
      g.gain.linearRampToValueAtTime(vol == null ? 0.09 : vol, a.currentTime + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, a.currentTime + dur);
      o.connect(g); g.connect(a.destination);
      o.start(); o.stop(a.currentTime + dur + 0.02);
    } catch (e) {}
  }

  function onTap(e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('nav button')) { tap(520, 660, 0.06, 0.07); return; }
    if (t.closest('.dotbtn, .sheetx, .sqbtn, .toolsbtn, .kwgo')) { tap(600, 760, 0.05, 0.06); return; }
    if (t.closest('.nc-row, .pg, .door, .giftpick')) { tap(680, 820, 0.05, 0.05); return; }
  }

  function boot() {
    document.addEventListener('pointerdown', onTap, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
