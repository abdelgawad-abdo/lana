/* ============================================================
   العوالم — بيحط التاب الحالي على body ويحوّل العالم بانتقال
   ============================================================ */
(function () {
  var THEME = { home: '#3A1020', chat: '#140A10', photos: '#1C0F16', story: '#22120F', us: '#2C0A14' };
  var body = document.body;
  var cur = body.dataset.view || 'home';
  body.dataset.view = cur;

  var wbg = document.createElement('div');
  wbg.id = 'wbg';
  wbg.setAttribute('aria-hidden', 'true');
  body.insertBefore(wbg, body.firstChild);

  function theme(v) {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m && THEME[v]) m.setAttribute('content', THEME[v]);
  }
  theme(cur);

  window.LW = {
    current: function () { return cur; },
    switchWorld: function (v) {
      if (!v || v === cur) return;
      /* العالم القديم يتصور فوق، والجديد يبان من وراه */
      wbg.dataset.world = cur;
      wbg.classList.add('on');
      void wbg.offsetWidth;
      body.dataset.view = v;
      wbg.classList.remove('on');
      cur = v;
      theme(v);
    }
  };
})();
