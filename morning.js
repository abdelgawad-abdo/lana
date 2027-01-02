/* «لحن الصباح» — نغمة هادية أول ما تلمس الشاشة الصبح (المرحلة ٦ · بند ٥)
   ملف مستقل عشان app.js كبير. مرة واحدة في اليوم، وبيحترم كتم الصوت. */
(function () {
  'use strict';

  var KEY = 'mb-morning';     // تاريخ آخر لحن
  var OFF = 'mb-sfx-off';     // كتم النغمات

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function toast(t) {
    var el = document.querySelector('#toast');
    if (!el) return;
    el.textContent = t;
    el.classList.add('on');
    clearTimeout(el._mt);
    el._mt = setTimeout(function () { el.classList.remove('on'); }, 3000);
  }

  var AC = null;
  function chime() {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      var master = AC.createGain();
      master.gain.value = 0.16;
      master.connect(AC.destination);
      var notes = [523.25, 659.25, 783.99];   // دو - مي - صول
      notes.forEach(function (f, i) {
        var t0 = AC.currentTime + i * 0.22;
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.5, t0 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.9);
        o.connect(g); g.connect(master);
        o.start(t0); o.stop(t0 + 1);
      });
    } catch (e) {}
  }

  function due() {
    if (window.MB_NP && !window.MB_NP.on('morning')) return false;
    if (get(OFF) === '1') return false;
    if (get(KEY) === today()) return false;
    var h = new Date().getHours();
    return h >= 5 && h < 11;
  }

  function fire() {
    if (!due()) return;
    set(KEY, today());
    chime();
    toast('صباح الخير ✦');
    document.removeEventListener('pointerdown', fire, true);
    document.removeEventListener('keydown', fire, true);
  }

  function boot() {
    if (!due()) return;
    // المتصفح مبيسمحش بصوت من غير لمسة — فبنستنى أول لمسة
    document.addEventListener('pointerdown', fire, true);
    document.addEventListener('keydown', fire, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
