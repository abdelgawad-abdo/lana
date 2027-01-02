(function () {
  'use strict';
  var CFG = window.MB;
  var $ = function (s) { return document.querySelector(s); };
  /* الأسماء الحقيقية بتيجي من الداتابيز (app_texts) بعد الدخول — الافتراضي هنا عام مش اسم */
  var NAMES = { abouda: '', shosho: '' };
  var NAME_FALLBACK = { abouda: 'عبّودة', shosho: 'شوشو' };
  function pname(slug) { return NAMES[slug] || NAME_FALLBACK[slug] || ''; }
  /* أسماء شاشة الدخول تظهر فورًا — قبل أي fetch */
  function paintGateNames() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-t^="name_"]'), function (el) {
      var k = el.getAttribute('data-t').replace('name_', '');
      if (!el.textContent || !el.textContent.trim()) el.textContent = pname(k);
    });
  }
  function fillNames(t) {
    return String(t == null ? '' : t).split('%S%').join(pname('shosho')).split('%A%').join(pname('abouda'));
  }
  var STATUS = [
    { k: 'bzakr', t: 'بذاكر', s: 'book', c: '150,172,205' },
    { k: 'bla3b', t: 'بلعب', s: 'game', c: '203,160,214' },
    { k: 'bakol', t: 'باكل', s: 'plate', c: '228,172,118' },
    { k: 'bashrab', t: 'بشرب', s: 'cup', c: '126,186,190' },
    { k: 'naem', t: 'نايم', tf: 'نايمة', s: 'moon', c: '134,144,196' },
    { k: 'shoghl', t: 'في الشغل', s: 'case', c: '204,178,132' },
    { k: 'tareeq', t: 'في الطريق', s: 'road', c: '146,196,172' },
    { k: 'mashghoul', t: 'مشغول', tf: 'مشغولة', s: 'clock', c: '221,142,118' },
    { k: 'fadi', t: 'فاضي', tf: 'فاضية', s: 'leaf', c: '172,190,140' },
    { k: 'ta3ban', t: 'تعبان', tf: 'تعبانة', s: 'battery', c: '192,168,138' },
    { k: 'marid', t: 'مريض', tf: 'مريضة', s: 'thermo', c: '203,152,157' },
    { k: 'mabsout', t: 'مبسوط', tf: 'مبسوطة', s: 'sun', c: '236,201,120' },
    { k: 'mshtaq', t: 'مشتاقلك', s: 'heart', c: '232,142,162' },
    { k: 'zah2an', t: 'زهقان', tf: 'زهقانة', s: 'cloud', c: '152,162,172' },
    { k: 'btrn', t: 'بتمرن', s: 'gym', c: '166,192,150' },
    { k: 'filbait', t: 'في البيت', s: 'home', c: '212,182,152' }
  ];
  function statusLabel(st, slug) {
    if (!st) return '';
    if (slug === 'abouda') return st.t;
    return st.tf || st.t;
  }
  var ICON = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M8 3v18"/>',
    game: '<rect x="3" y="7.5" width="18" height="9" rx="4.5"/><path d="M8 10.2v3M6.5 11.7h3"/><circle cx="16" cy="11" r=".9"/><circle cx="18" cy="13" r=".9"/>',
    plate: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="3.4"/>',
    cup: '<path d="M5 8h11v5a5 5 0 0 1-10 0z"/><path d="M16 9.5h1.8a2.4 2.4 0 0 1 0 4.8H16"/>',
    moon: '<path d="M20 14.2A8.4 8.4 0 0 1 9.8 4 8.4 8.4 0 1 0 20 14.2z"/>',
    case: '<rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/>',
    road: '<path d="M6.5 21 9.5 3"/><path d="M17.5 21 14.5 3"/><path d="M12 6v2M12 11v2M12 16v2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    leaf: '<path d="M5 19c8.5 0 14.5-6 14.5-14.5C11 4.5 5 10.5 5 19z"/><path d="M5 19c3-3.4 6-6.4 9-9"/>',
    battery: '<rect x="3" y="8" width="15" height="8" rx="2.2"/><path d="M20.5 11v2"/><path d="M5.5 12h2.5"/>',
    thermo: '<path d="M14 4.5v9.6a3 3 0 1 1-4 0V4.5a2 2 0 0 1 4 0z"/><path d="M12 9.5v6.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>',
    heart: '<path d="M12 20s-7-4.3-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.7 12 20 12 20z"/>',
    cloud: '<path d="M7 18h10a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6-1.2A3.9 3.9 0 0 0 7 18z"/>',
    gym: '<path d="M4.5 9.5v5M7.5 7.5v9M16.5 7.5v9M19.5 9.5v5M7.5 12h9"/>',
    home: '<path d="M3 10.5 12 3.5l9 7"/><path d="M5.5 9.5V20h13V9.5"/>'
  };
  function g(m, f) { return me && me.who === 'abouda' ? m : f; }

  /* ---------- in-app notifications ---------- */
  var inotQ = [], inotBusy = false;
  function inotTop() {
    if (view === 'home') {
      var h = $('#hero');
      if (h) { var r = h.getBoundingClientRect(); if (r.bottom > 0) return Math.round(r.bottom + 16); }
      return 72;
    }
    return 72;
  }
  var inotSeen = {}, inotSeenAt = 0;
  function inotKey(o) { return (o.t || '') + '|' + (o.b || '') + '|' + (o.view || ''); }
  function inotify(o) {
    var now = Date.now();
    /* مسح الذاكرة كل ١٠ دقائق */
    if (now - inotSeenAt > 600000) { inotSeen = {}; inotSeenAt = now; }
    var k = inotKey(o);
    if (inotSeen[k] && now - inotSeen[k] < 60000) return;   /* نفس الإشعار خلال دقيقة */
    inotSeen[k] = now;
    if (o.view && view === o.view) return;                   /* هو فاتح نفس الشاشة */
    if (inotBusy && inotQ.length >= 2) return;               /* الطابور اتملى */
    inotQ.push(o); pumpInot();
  }
  function pumpInot() {
    if (inotBusy || !inotQ.length) return;
    var box = $('#inot'); if (!box) return;
    inotBusy = true;
    var it = inotQ.shift();
    box.style.top = 'calc(env(safe-area-inset-top) + ' + inotTop() + 'px)';
    box.innerHTML = '<div class="inot-card">' +
      '<span class="inot-ic">' + icon(it.ic || 'heart') + '</span>' +
      '<span class="inot-tx"><span class="inot-t">' + esc(it.t) + '</span>' +
      (it.b ? '<span class="inot-b">' + esc(it.b) + '</span>' : '') + '</span>' +
      '<button class="inot-x">×</button></div>';
    var sp = $('#inotspacer'); if (sp) sp.classList.add('on');
    var card = box.firstChild, closed = false;
    function close() {
      if (closed) return; closed = true;
      card.classList.add('out');
      setTimeout(function () {
        box.innerHTML = '';
        var sp2 = $('#inotspacer'); if (sp2) sp2.classList.remove('on');
        inotBusy = false; pumpInot();
      }, 260);
    }
    card.addEventListener('click', function (e) {
      var isX = e.target && e.target.classList && e.target.classList.contains('inot-x');
      close();
      if (!isX && it.view) go(it.view);
    });
    setTimeout(close, it.ms || 4200);
  }
  function whoIs(slug) { return pname(slug); }

  /* ---------- gendered copy (one source of truth) ---------- */
  var GP = [
    ['اختاري حالتك', 'اختار حالتك'],
    ['اختاري ووصلها على طول', 'اختار ووصلها على طول'],
    ['ابدأي الكلام من «كلامنا»', 'ابدأ الكلام من «كلامنا»'],
    ['فعّلي', 'فعّل'],
    ['فعّلي الإشعارات عشان «وحشتيني» وكلامي يوصلك على طول.', 'فعّل الإشعارات عشان «وحشتيني» وكلامي يوصلك على طول.'],
    ['ثبتي المكان على الشاشة، يبقى زي التطبيق بالظبط.', 'ثبّت المكان على الشاشة، يبقى زي التطبيق بالظبط.'],
    ['ثبتيه', 'ثبّته'],
    ['إزاي تفعّليها', 'إزاي تفعّلها'],
    ['إزاي تفعّليها؟', 'إزاي تفعّلها؟'],
    ['نزّلي التطبيق', 'نزّل التطبيق'],
    ['اقفلي الجهاز ده', 'اقفل الجهاز ده'],
    ['دوسي، وهيوصلك على طول.', 'دوس، وهيوصلك على طول.'],
    ['دوسي عليها، وشوفي هيقولك إيه', 'دوس عليها، وشوف هتقولك إيه'],
    ['لسه مسحبتوش سؤال. دوسي سحب.', 'لسه مسحبتوش سؤال. دوس سحب.'],
    ['احفظي إجابتك', 'احفظ إجابتك'],
    ['احفظي سطر النهاردة', 'احفظ سطر النهاردة'],
    ['اقفليها بإجابتك', 'اقفلها بإجابتك'],
    ['إنتي بتعملي إيه دلوقتي؟', 'إنت بتعمل إيه دلوقتي؟'],
    ['اكتبي إجابتك…', 'اكتب إجابتك…'],
    ['اكتبي…', 'اكتب…'],
    ['اكتبي سطر واحد يوصف النهاردة…', 'اكتب سطر واحد يوصف النهاردة…'],
    ['اكتبي أول حاجة على بالك', 'اكتب أول حاجة على بالك'],
    ['اكتبي كلمة بينا وافتحي', 'اكتب كلمة بينا وافتح'],
    ['اكتبي حاجة الأول', 'اكتب حاجة الأول'],
    ['اكتبي سطر الأول', 'اكتب سطر الأول'],
    ['اكتبي بنعدّ لإيه', 'اكتب بنعدّ لإيه'],
    ['اختاري مين الأول', 'اختار مين الأول'],
    ['اختاري التاريخ', 'اختار التاريخ'],
    ['اسحبي موقف الأول', 'اسحب موقف الأول'],
    ['اسحبي سؤال الأول', 'اسحب سؤال الأول'],
    ['اسحبي موقف', 'اسحب موقف'],
    ['اسحبي سؤال', 'اسحب سؤال'],
    ['اسحبي', 'اسحب'],
    ['دوسي تاني', 'دوس تاني'],
    ['دوسي تاني تبعيها', 'دوس تاني تبعتها'],
    ['عدّلي سطر النهاردة', 'عدّل سطر النهاردة'],
    ['الكلمة غلط، جربي تاني', 'الكلمة غلط، جرب تاني'],
    ['لسه بنجهز… جربي تاني', 'لسه بنجهز… جرب تاني'],
    ['في مشكلة في الاتصال، جربي تاني', 'في مشكلة في الاتصال، جرب تاني'],
    ['الإشعارات مقفولة، شوفي الخطوات تحت', 'الإشعارات مقفولة، شوف الخطوات تحت'],
    ['محتاجة إذن المايك', 'محتاج إذن المايك'],
    ['مسودة — عدّلي الكلام زي ما تحبي، ولما تخلصي اختميها وهي هتقفل عليها.', 'مسودة — عدّل الكلام زي ما تحب، ولما تخلص اختمها وهي هتقفل عليها.'],
    ['سؤال النهاردة مستنياك: ', 'سؤال النهاردة مستنيك: '],
    ['قعدة صفا بدأت، خمس أسئلة مستنياكي', 'قعدة صفا بدأت، خمس أسئلة مستنياك'],
    ['مستنية إجابتها…', 'مستني إجابتها…'],
    ['هي جاوبت، وإجابتها مقفولة لحد ما تجاوبي', 'هي جاوبت، وإجابتها مقفولة لحد ما تجاوب'],
    ['مش عارفة أبدأ', 'مش عارف أبدأ'],
    ['مش عارفة أحفظ', 'مش عارف أحفظ'],
    ['مش عارفة أختمها', 'مش عارف أختمها'],
    ['مش عارفة أسحب', 'مش عارف أسحب'],
    ['مش عارفة أضيف', 'مش عارف أضيف'],
    ['مش عارفة أوصل', 'مش عارف أوصل'],
    ['مش قادرة أجيب الكلام', 'مش قادر أجيب الكلام'],
    [fillNames('أول مرة هنا؟ اختاري كلمة بينا إنتي و%S%، وكل واحد هيدخلها. متنسوهاش.'), fillNames('أول مرة هنا؟ اختار كلمة بينا إنت و%S%، وكل واحد هيدخلها. متنسوهاش.')],
    ['أول واحدة ترجع مبيخسرش حاجة. ارجعي إنتي.', 'أول واحد يرجع مبيخسرش حاجة. ارجع إنت.'],
    ['سحبتي سؤال من الجرة: ', 'سحبت سؤال من الجرة: '],
    ['سحبتي سؤال', 'سحبت سؤال'],
    ['بعتّهوله', 'بعتهولها'],
    ['اقفلي', 'اقفل'],
    ['اختاري', 'اختار'],
    ['دوسي', 'دوس'],
    ['اكتبي', 'اكتب'],
    ['جربي', 'جرب'],
    ['شوفي', 'شوف'],
    ['قوليلي', 'قوللي'],
    ['قولّيلي', 'قولّي'],
    ['مستنياكي', 'مستنياك'],
    ['عارفة', 'عارف'],
    ['قادرة', 'قادر']
  ];
  var GSUB = [
    ['دوسي «عايزة هدنة»', 'دوس «عايز هدنة»'],
    ['دوسي «ضيف مكان»', 'دوس «ضيف مكان»'],
    ['اكتبي إجابتك', 'اكتب إجابتك'],
    ['اكتبي ملاحظة', 'اكتب ملاحظة'],
    ['نزّلي نسخة احتياطية', 'نزّل نسخة احتياطية'],
    ['محتاجة أتكلم', 'محتاج أتكلم'],
    ['محتاجة دعم', 'محتاج دعم'],
    ['عايزة هدنة', 'عايز هدنة'],
    ['بتعملي إيه؟', 'بتعمل إيه؟'],
    ['اختاري حالتك', 'اختار حالتك'],
    ['سحبتي سؤال من الجرة: ', 'سحبت سؤال من الجرة: '],
    ['سحبتي سؤال', 'سحبت سؤال'],
    ['سؤال النهاردة مستنياكي: ', 'سؤال النهاردة مستنيك: ']
  ];
  GP.push(['افتحي الكتاب', 'افتح الكتاب']);
  GP.push(['دوسي وشغّليها، وهتشتغل معاكوا الاتنين', 'دوس وشغّلها، وهتشتغل معاكوا الاتنين']);
  GP.push(['حالتك دلوقتي', 'حالتك دلوقتي']);
  /* دفعة المرحلة ٤: نصوص بتخاطب المستخدم كانت من غير زوج (مؤنث ← مذكر) */
  [
    ['احفظي', 'احفظ'],
    ['احفظي التعديل', 'احفظ التعديل'],
    ['احفظي المكان', 'احفظ المكان'],
    ['احفظي يومي', 'احفظ يومي'],
    ['احفظيها ذكرى', 'احفظها ذكرى'],
    ['اختاري اللي يوصلك', 'اختار اللي يوصلك'],
    ['اختاري حالة، وهي اللي', 'اختار حالة، وهي اللي'],
    ['اختاري صورة', 'اختار صورة'],
    ['اختاري، وهيوصلها على طول', 'اختار، وهيوصلها على طول'],
    ['ادخلي عالم كوكو', 'ادخل عالم كوكو'],
    ['ادخلي عالمه', 'ادخل عالمه'],
    ['اكتبي يومك', 'اكتب يومك'],
    ['اكتبيه، وهيبان عند', 'اكتبه، وهيبان عند'],
    ['اكتبي اللي فاكرة…', 'اكتب اللي فاكره…'],
    ['اكتبي ملاحظة…', 'اكتب ملاحظة…'],
    ['اكتبي موقف حلو حصل بينا…', 'اكتب موقف حلو حصل بينا…'],
    ['اكتبي حاجة كوكو يوصّلها', 'اكتب حاجة كوكو يوصّلها'],
    ['سطر صغير يفضل معاكي…', 'سطر صغير يفضل معاك…'],
    ['عدّلي الذكرى', 'عدّل الذكرى'],
    ['كمّليها', 'كمّلها'],
    ['افتحي', 'افتح'],
    ['افتحيها في سبوتيفاي', 'افتحها في سبوتيفاي'],
    ['اقفلي الكتاب', 'اقفل الكتاب'],
    ['دوسي على الخريطة فوق تحددي المكان', 'دوس على الخريطة فوق تحدد المكان'],
    ['دوسي «ضيف مكان» وحددي أول مكان بينكوا — يفضل بينكوا وبس.', 'دوس «ضيف مكان» وحدد أول مكان بينكوا — يفضل بينكوا وبس.'],
    ['خدي بالك من نفسك', 'خد بالك من نفسك']
  ].forEach(function (p) { GP.push(p); });

  function normAr(x) {
    return String(x).replace(/[\u064B-\u0652\u0670\u0640\u200f\u200e]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ').trim();
  }
  var GF = {}, GM = {};
  GP.forEach(function (p) { GF[normAr(p[0])] = p[1]; GM[normAr(p[1])] = p[0]; });
  function fixG(str) {
    if (!me || !str) return str;
    var t = String(str).trim();
    if (!t) return str;
    var k = normAr(t);
    var r = me.who === 'abouda' ? GF[k] : GM[k];
    if (r !== undefined) return String(str).replace(t, r);
    var out = String(str);
    for (var i = 0; i < GSUB.length; i++) {
      var fem = GSUB[i][0], mas = GSUB[i][1];
      var from = me.who === 'abouda' ? fem : mas;
      var to = me.who === 'abouda' ? mas : fem;
      if (from !== to && out.indexOf(from) >= 0) out = out.split(from).join(to);
    }
    return out;
  }
  function genderPass(root) {
    if (!me || !root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || !/[\u0600-\u06FF]/.test(v)) continue;
      var nv = fixG(v);
      if (nv !== v) n.nodeValue = nv;
    }
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title]') : [];
    Array.prototype.forEach.call(els, function (el) {
      ['placeholder', 'aria-label', 'title'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (!v) return;
        var nv = fixG(v);
        if (nv !== v) el.setAttribute(a, nv);
      });
    });
  }
  var genderStarted = false, genderQueued = false;
  function startGender() {
    if (genderStarted) return;
    if (!me) { setTimeout(startGender, 250); return; }
    genderStarted = true;
    genderPass(document.body);
    [700, 2200, 5000, 9000].forEach(function (t) { setTimeout(function () { genderPass(document.body); }, t); });
    var mo = new MutationObserver(function (muts) {
      if (genderQueued) return;
      var roots = [];
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') { roots.push(m.target.parentNode || m.target); continue; }
        for (var j = 0; j < m.addedNodes.length; j++) {
          var node = m.addedNodes[j];
          if (node.nodeType === 3) roots.push(node.parentNode || node);
          else if (node.nodeType === 1) roots.push(node);
        }
      }
      if (!roots.length) return;
      genderQueued = true;
      requestAnimationFrame(function () {
        genderQueued = false;
        for (var k = 0; k < roots.length; k++) genderPass(roots[k]);
      });
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function byActor(slug, m, f) { return slug === 'abouda' ? m : f; }
  function icon(name, cls) { return '<svg viewBox="0 0 24 24"' + (cls ? ' class="' + cls + '"' : '') + '>' + (ICON[name] || ICON.heart) + '</svg>'; }
  var otherProfile = null, myProfile = null, sheetMode = 'set';
  var sb = window.supabase.createClient(CFG.url, CFG.anon, {
    auth: { persistSession: false, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'mb-auth' }
  });
  var me = null, other = null, channel = null, msgs = [], otherOnline = false;
  var view = 'home', typingTimer = null, myTyping = 0, unread = 0, swReg = null, extraChannels = [];
  var STORE = 'mb-open';

  /* ---------- helpers ---------- */
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function ar(n) { return Number(n).toLocaleString('ar-EG'); }
  /* عدّاد عربي صح: ١ / ٢ / ٣-١٠ / ١١+ */
  function arCount(n, one, two, few, many) {
    n = Number(n) || 0;
    if (n === 1 && one) return one;
    if (n === 2) return two;
    var m = n % 100;
    return ar(n) + ' ' + ((m >= 3 && m <= 10) ? few : many);
  }
  function toast(t) {
    var el = $('#toast'); el.textContent = t; el.classList.add('on');
    clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2400);
  }
  
  function tickOf(m) {
    if (m && m.failed) return '<span class="tick bad">!</span>';
    if (m && m.read_at) return '<span class="tick rd">✓✓</span>';
    return '<span class="tick">✓</span>';
  }
function timeOf(iso) {
    var d = new Date(iso);
    return d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
  function dayOf(iso) {
    var d = new Date(iso), now = new Date();
    var s = function (x) { return new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(); };
    var diff = (s(now) - s(d)) / 86400000;
    if (diff === 0) return 'النهاردة';
    if (diff === 1) return 'امبارح';
    return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
  }
  function dayLabel(iso) {
    var d = new Date(iso), now = new Date();
    var day = dayOf(iso);
    var wd = d.toLocaleDateString('ar-EG', { weekday: 'long' });
    var full = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    if (day === 'النهاردة') return 'النهاردة · ' + wd + ' ' + full;
    if (day === 'امبارح') return 'امبارح · ' + wd + ' ' + full;
    var y = d.getFullYear() !== now.getFullYear() ? ' ' + ard(d.getFullYear()) : '';
    return wd + ' ' + full + y;
  }
  function since(iso) {
    if (!iso) return '';
    var ms = Date.now() - new Date(iso).getTime(), m = Math.floor(ms / 60000);
    if (m < 1) return 'دلوقتي';
    if (m < 60) return 'من ' + arCount(m, '', 'دقيقتين', 'دقائق', 'دقيقة');
    var h = Math.floor(m / 60);
    if (h < 24) return 'من ' + arCount(h, '', 'ساعتين', 'ساعات', 'ساعة');
    var d = Math.floor(h / 24);
    if (d === 1) return 'امبارح';
    return 'من ' + arCount(d, '', 'يومين', 'أيام', 'يوم');
  }
  function esc(s) { return (s || '').replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ---------- gate ---------- */
  var pickedWho = null, gateReady = false;

  function gateMsg(t, ok) { var el = $('#gmsg'); el.textContent = t || ''; el.classList.toggle('ok', !!ok); }

  function pickWho(w) {
    pickedWho = w;
    Array.prototype.forEach.call(document.querySelectorAll('#whopick button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-who') === w);
    });
    $('#pwwrap').classList.remove('hidden');
    $('#gsub').textContent = gateReady
      ? 'اكتب كلمة بينا وافتح'
      : fillNames('أول مرة هنا؟ اختار كلمة بينا إنت و%S%، وكل واحد هيدخلها. متنسوهاش.');
    gateMsg('');
    setTimeout(function () { $('#pwin').focus(); }, 120);
  }

  function callGate(body) {
    return fetch(CFG.url + '/functions/v1/gate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: CFG.anon, Authorization: 'Bearer ' + CFG.anon },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, data: j }; }); });
  }

  function openGate() {
    var pass = $('#pwin').value;
    if (!pickedWho) { gateMsg('اختار مين الأول'); return; }
    if (!pass || pass.length < 4) { gateMsg('كلمة بينا ٤ حروف على الأقل'); return; }
    $('#pwgo').disabled = true; gateMsg('بيفتح…', true);
    callGate({ action: 'open', who: pickedWho, pass: pass }).then(function (res) {
      $('#pwgo').disabled = false;
      if (res.ok && res.data.session) {
        store(STORE, JSON.stringify({ who: pickedWho, session: res.data.session }));
        gateMsg('تمام', true);
        boot(res.data.session, pickedWho);
      } else if (res.status === 429 || (res.data && res.data.error === 'locked')) {
        var mins = Math.max(1, Math.ceil(((res.data && res.data.retry_after) || 900) / 60));
        gateMsg('حاولت كتير — استنى ' + mins + ' دقيقة وجرب تاني');
      } else if (res.data && res.data.error === 'wrong') {
        gateMsg('الكلمة غلط، جرب تاني');
        $('#pwin').value = '';
        $('#pwin').classList.add('shake');
        setTimeout(function () { $('#pwin').classList.remove('shake'); }, 420);
      } else {
        gateMsg('في مشكلة في الاتصال، جرب تاني');
      }
    }).catch(function () { $('#pwgo').disabled = false; gateMsg('مفيش نت دلوقتي'); });
  }

  Array.prototype.forEach.call(document.querySelectorAll('#whopick button'), function (b) {
    b.addEventListener('click', function () { pickWho(b.getAttribute('data-who')); });
  });
  $('#pwgo').addEventListener('click', openGate);
  $('#pwin').addEventListener('keydown', function (e) { if (e.key === 'Enter') openGate(); });

  /* ---------- boot ---------- */
  function boot(session, who) {
    sb.auth.setSession({ access_token: session.access_token, refresh_token: session.refresh_token })
      .then(function () { return sb.auth.getUser(); })
      .then(function (r) {
        var u = r.data && r.data.user;
        me = { who: who, name: NAMES[who], id: (u && u.id) || session.user_id };
        setTimeout(paintMissed, 2000);
        setTimeout(paintHouse, 2200);
        setTimeout(function () { paintHeat(); paintStarter(); }, 2400);
        var mb = document.querySelector('#missbtn span'); if (mb) mb.textContent = g('وحشتيني', 'وحشتني');
        startGender();
        other = who === 'abouda' ? 'shosho' : 'abouda';
        $('#gate').classList.add('hidden');
        $('#app').classList.add('on');
        startCounter();
        paintGreeting();
        loadPhotos();
        wireNav();
        applyDeepTab();
        wireComposer();
        wireSong();
        loadMessages();
        loadProfiles();
        loadPet();
        loadCountdowns();
        loadStory();
        loadDq();
        loadLetters();
        loadLines();
        loadRecap(); loadForgot(); loadWhere(); loadMsgMonth(); loadBeforeAfter();
        loadLists();
        loadJar();
        loadSafa();
        loadGear();
        loadBudget();
        wireBudget();
        loadGuests();
        wireGuests();
        loadAnswers();
        wireQuestions();
        wireTimeline();
        wireJar();
        loadPlaces();
        wirePlaces();
        loadQuiz();
        loadCoupons();
        wireWheel();
        wlLoad();
        chLoad();
        wireDraw();
        wireNeeds();
        trLoad();
        hmLoad();
        loadStory(); loadMoments(); loadOnThisDay();
        wireAlbum();
        wireVoice();
        wireMap();
        wireYear();
        wireFirsts();
        wireOutings();
        loadStats();
        loadTexts();
        homeOrder();
        live();
        touchSeen();
        initPush();
        showBanners();
      })
      .catch(function (e) { if (window.console) console.error('boot', e && (e.message || e)); $('#gate').classList.remove('hidden'); });
  }

  var counterTimer = null;
  function startCounter() {
    var START = new Date(CFG.start || '2026-07-01T00:00:00');
    if (isNaN(START.getTime())) START = new Date('2026-07-01T00:00:00');
    function upd() {
      var ms = Date.now() - START.getTime(); if (ms < 0) ms = 0;
      var d = Math.floor(ms / 86400000), rem = ms % 86400000;
      $('#days').textContent = ar(d);
      $('#tick').textContent = 'باقي ' + pad(Math.floor(rem / 3600000)) + ':' + pad(Math.floor((rem % 3600000) / 60000)) + ':' + pad(Math.floor((rem % 60000) / 1000));
    }
    upd(); clearInterval(counterTimer); counterTimer = setInterval(upd, 1000);
  }
  /* العدّاد يشتغل من أول ما الصفحة تفتح، مش مستني الجلسة */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startCounter);
  else startCounter();

  function paintGreeting() {
    var h = new Date().getHours();
    var g = h < 12 ? 'صباح الخير' : h < 18 ? 'نهارك سعيد' : 'مساء الخير';
    $('#greet').textContent = g + ' يا ' + me.name;
  }

  /* ---------- data ---------- */
  function loadMessages() {
    sb.from('messages').select('id,author_id,author_slug,kind,body,created_at,read_at')
      .order('created_at', { ascending: false }).limit(150)
      .then(function (r) {
        if (r.error) { toast('مش قادر أجيب الكلام'); return; }
        msgs = (r.data || []).reverse();
        renderThread(); renderLast(); markRead(); countMiss(); paintStreak();
      });
  }

  function live() {
    try {
    channel = sb.channel('mabayna', { config: { presence: { key: me.who } } });
    window.__ch = channel;
    channel
      .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, function (p) {
        if (p.eventType === 'DELETE') {
          var del = p.old && p.old.id;
          msgs = msgs.filter(function (x) { return x.id !== del; });
          renderThread(); renderLast(); countMiss(); return;
        }
        var m = p.new;
        if (!m) return;
        var i = msgs.findIndex(function (x) { return x.id === m.id; });
        if (i >= 0) { msgs[i] = m; renderThread(); return; }
        msgs.push(m);
        renderThread(); renderLast(); countMiss();
        paintStreak();
        if (m.author_id !== me.id) {
          if (m.kind === 'ask') openSheet('answer');
          if (view === 'chat') markRead();
          else {
            unread++; paintBadge();
            var from = m.author_slug || other;
            inotify({ ic: 'heart', t: whoIs(from) + ' ' + byActor(from, 'بعتلك رسالة', 'بعتتلك رسالة'),
              b: (m.kind === 'voice' ? 'رسالة صوتية' : (m.body || '')), view: 'chat', ms: 3600 });
          }
        }
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, function (p) {
        var row = p.new;
        if (!row) return;
        if (row.id === me.id) { myProfile = row; }
        else {
          var changed = otherProfile && otherProfile.status_key !== row.status_key;
          otherProfile = row;
          if (changed && row.status_key) {
            var stx = statusByKey(row.status_key);
            inotify({ ic: stx ? stx.s : 'heart', t: NAMES[other] + ' ' + byActor(other, 'بقى', 'بقت') + ': ' + (row.status_text || ''),
              b: byActor(other, 'حالته اتغيرت دلوقتي', 'حالتها اتغيرت دلوقتي'), view: 'home' });
          }
        }
        paintSlots(); paintPresence();
      })
      .on('presence', { event: 'sync' }, function () {
        var st = channel.presenceState();
        otherOnline = Object.keys(st).some(function (k) { return k === other && st[k] && st[k].length; });
        paintPresence();
      })
      .on('broadcast', { event: 'typing' }, function (p) {
        if (!p || !p.payload || p.payload.from === me.who) return;
        showTyping(p.payload.on);
      })
      .subscribe(function (status) {
        if (status === 'SUBSCRIBED') channel.track({ at: new Date().toISOString() });
      });
    setInterval(function () { if (channel) channel.track({ at: new Date().toISOString() }); }, 25000);
    /* one channel per table: several postgres bindings on a single channel proved unreliable */
    extraChannels = [];
    [
      ['pet', function (p) {
        if (!p.new) return;
        var prevAct = petRow && petRow.last_action, prevBy = petRow && petRow.last_by;
        petRow = p.new; paintPet();
        if (p.new.last_by && p.new.last_by !== me.who && (p.new.last_action !== prevAct || p.new.last_by !== prevBy)) {
          var a = p.new.last_action;
          var line = a === 'eat' ? byActor(p.new.last_by, 'أكّله', 'أكّلته')
            : a === 'play' ? byActor(p.new.last_by, 'لعب معاه', 'لعبت معاه')
            : byActor(p.new.last_by, 'اعتنى بيه', 'اعتنتبيه');
          inotify({ ic: 'heart', t: whoIs(p.new.last_by) + ' ' + line, b: 'القط بتاعكوا', view: 'home' });
        }
      }],
      ['dq', function (p) {
        loadDq();
        if (p.eventType === 'INSERT' && p.new && p.new.who !== me.who) {
          inotify({ ic: 'sun', t: whoIs(p.new.who) + ' ' + byActor(p.new.who, 'جاوب', 'جاوبت') + ' على سؤال النهاردة', b: 'شوف إجابتها', view: 'home' });
        }
      }],
      ['photos', function (p) {
        if (p.eventType === 'INSERT' && p.new && p.new.who !== me.who) {
          inotify({ ic: 'heart', t: whoIs(p.new.who) + ' ' + byActor(p.new.who, 'نزّل', 'نزّلت') + ' صورة جديدة', b: 'في صورنا', view: 'photos' });
        }
        loadPhotos();
      }],
      ['letters', function (p) {
        loadLetters();
        if (p.new && p.old && p.old.status !== p.new.status && p.new.status === 'sealed' && p.new.author && p.new.author !== me.who) {
          inotify({ ic: 'book', t: whoIs(p.new.author) + ' ' + byActor(p.new.author, 'ختم', 'ختمت') + ' رسالة', b: '«' + (p.new.title || '') + '»', view: 'us' });
        }
      }],
      ['lists', function (p) {
        loadLists();
        if (p.new && p.new.who && p.new.who !== me.who) {
          if (p.eventType === 'INSERT') {
            inotify({ ic: 'leaf', t: whoIs(p.new.who) + ' ' + byActor(p.new.who, 'ضاف', 'ضافت') + ' حاجة في ' + (p.new.kind === 'wish' ? '«نفسنا فيها»' : '«اللي علينا»'), b: p.new.title || '', view: 'us' });
          } else if (p.eventType === 'UPDATE' && p.old && p.old.done !== p.new.done) {
            inotify({ ic: 'leaf', t: whoIs(p.new.who) + ' ' + byActor(p.new.who, p.new.done ? 'علّم' : 'شال', p.new.done ? 'علّمت' : 'شالت') + ' على حاجة', b: p.new.title || '', view: 'us' });
          }
        }
      }],
      ['jar', function (p) {
        loadJar(); loadSafa();
        if (p.eventType === 'INSERT' && p.new && p.new.by !== me.who) {
          inotify({ ic: 'cloud', t: whoIs(p.new.by) + ' ' + byActor(p.new.by, p.new.kind === 'safa' ? 'بدأ قعدة صفا' : 'سحب سؤال من الجرة', p.new.kind === 'safa' ? 'بدأت قعدة صفا' : 'سحبت سؤال من الجرة'), b: p.new.question || '', view: 'us' });
        }
      }],
      ['jar_answers', function (p) {
        loadJar(); loadSafa();
        if (p.eventType === 'INSERT' && p.new && p.new.who !== me.who) {
          inotify({ ic: 'cloud', t: whoIs(p.new.who) + ' ' + byActor(p.new.who, 'جاوب', 'جاوبت') + ' على سؤال الجرة', b: 'في بينا', view: 'us' });
        }
      }],
      ['countdowns', function (p) {
        loadCountdowns();
        if (p.eventType === 'INSERT' && p.new && p.new.created_by && p.new.created_by !== me.who) {
          inotify({ ic: 'clock', t: whoIs(p.new.created_by) + ' ' + byActor(p.new.created_by, 'ضاف', 'ضافت') + ' مناسبة', b: p.new.title || '', view: 'home' });
        }
      }],
      ['story', function () { loadStory(); loadMoments(); loadOnThisDay(); }],
      ['home', function (p) {
        hmLoad();
        if (p && p.eventType === 'INSERT' && p.new && p.new.kind === 'bill' && p.new.due) {
          inotify({ ic: 'clock', t: 'فاتورة جديدة في «بيتنا»', b: (p.new.title || '') + (p.new.amount ? ' · ' + p.new.amount : ''), view: 'us' });
        }
      }],
      ['truce', function (p) {
        trLoad();
        if (p && p.eventType === 'INSERT' && p.new && p.new.by_who && p.new.by_who !== me.who) {
          inotify({ ic: 'heart', t: whoIs(p.new.by_who) + ' ' + byActor(p.new.by_who, 'طلب', 'طلبت') + ' هدنة', b: 'اكتب اللي مضايقك بهدوء', view: 'us' });
        }
      }],
      ['needs', function (p) {
        ndLoad();
        if (p && p.eventType === 'INSERT' && p.new && p.new.by_who && p.new.by_who !== me.who) {
          inotify({ ic: 'heart', t: whoIs(p.new.by_who) + ' ' + byActor(p.new.by_who, 'محتاج', 'محتاجة') + ' ' + (NEEDT[p.new.kind] || 'حاجة').replace('محتاج ', ''), b: 'من «محتاجك دلوقتي»', view: 'home' });
        }
      }],
      ['strokes', function (p) {
        if (p && p.eventType === 'INSERT' && p.new && p.new.by_who && p.new.by_who !== me.who) {
          drCache.push(p.new);
          var cv = drCv(); if (cv) drDrawStroke(p.new, cv.getContext('2d'));
        }
      }],
      ['coupons', function (p) {
        loadCoupons();
        if (p && p.new && p.new.from_who && p.new.from_who !== me.who) {
          if (p.eventType === 'INSERT') inotify({ ic: 'heart', t: whoIs(p.new.from_who) + ' ' + byActor(p.new.from_who, 'بعتلك', 'بعتتلك') + ' كوبون', b: p.new.title || '', view: 'us' });
          else if (p.eventType === 'UPDATE' && p.new.used) inotify({ ic: 'heart', t: whoIs(qzOther(me.who)) + ' ' + byActor(qzOther(me.who), 'استخدم', 'استخدمت') + ' الكوبون بتاعك', b: p.new.title || '', view: 'us' });
        }
      }],
      ['quiz', function (p) {
        loadQuiz();
        if (p && p.new) {
          var r = p.new;
          if (p.eventType === 'INSERT' && r.asker && r.asker !== me.who) {
            inotify({ ic: 'heart', t: whoIs(r.asker) + ' ' + byActor(r.asker, 'سألك', 'سألتك') + ' سؤال في «تعرفني قد إيه؟»', b: r.q || '', view: 'us' });
          } else if (p.eventType === 'UPDATE' && p.new && p.old) {
            if ((!p.old || !p.old.answer) && p.new.answer && p.new.asker === me.who) {
              inotify({ ic: 'heart', t: whoIs(qzOther(me.who)) + ' ' + byActor(qzOther(me.who), 'رد', 'ردت') + ' على سؤالك', b: p.new.answer, view: 'us' });
            } else if ((!p.old || p.old.correct === null) && p.new.correct !== null && p.new.asker !== me.who) {
              inotify({ ic: 'heart', t: whoIs(p.new.asker) + ' ' + byActor(p.new.asker, 'حكم', 'حكمت') + ' على إجابتك: ' + (p.new.correct ? 'صح' : 'غلط'), b: p.new.q || '', view: 'us' });
            }
          }
        }
      }],
      ['dayline', function (p) {
        loadLines(); loadRecap(); loadForgot(); loadWhere(); loadMsgMonth(); loadBeforeAfter();
        if (p.new && p.new.who && p.new.who !== me.who) {
          inotify({ ic: 'leaf', t: whoIs(p.new.who) + ' ' + byActor(p.new.who, 'كتب', 'كتبت') + ' سطر النهاردة', b: p.new.line || '', view: 'story' });
        }
      }]
    ].forEach(function (pair) {
      var ch = sb.channel('mb_' + pair[0])
        .on('postgres_changes', { event: '*', schema: 'public', table: pair[0] }, pair[1])
        .subscribe();
      extraChannels.push(ch);
    });
    } catch (e) { window.__liveErr = String(e && e.message || e); }
  }

  function tickStatus() {
    if (myProfile && myProfile.status_key) $('#heroAgo').textContent = myProfile.status_at ? since(myProfile.status_at) : '';
    if (otherProfile && otherProfile.status_key) $('#otago').textContent = otherProfile.status_at ? '· ' + since(otherProfile.status_at) : '';
  }
  setInterval(tickStatus, 30000);

  function touchSeen() {
    sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', me.id).then(function () {});
    setInterval(function () {
      if (document.visibilityState === 'visible') sb.from('profiles').update({ last_seen: new Date().toISOString() }).eq('id', me.id).then(function () {});
    }, 60000);
  }

  function paintPresence() {
    var el = $('#presence'), tx = $('#ptext'), st = $('#chatst');
    if (otherOnline) {
      el.classList.add('live'); tx.textContent = NAMES[other] + ' معاك دلوقتي';
      st.classList.add('live'); st.querySelector('span').textContent = 'معاك دلوقتي';
    } else {
      el.classList.remove('live');
      st.classList.remove('live');
      st.querySelector('span').textContent = 'مش هنا دلوقتي';
      sb.from('profiles').select('last_seen').neq('id', me.id).limit(1).then(function (r) {
        var ls = r.data && r.data[0] && r.data[0].last_seen;
        tx.textContent = ls ? 'آخر مرة ' + NAMES[other] + ' ' + byActor(other, 'كان', 'كانت') + ' هنا ' + since(ls) : NAMES[other] + ' مش هنا دلوقتي';
      });
    }
  }

  /* ---------- المثبت ---------- */
  var PIN_IDS = [], pinTarget = null;
  function loadPins() {
    if (!me) return;
    sb.from('pins').select('message_id,created_at').order('created_at', { ascending: false }).then(function (r) {
      if (r.error) return;
      PIN_IDS = (r.data || []).map(function (x) { return String(x.message_id); });
      paintPins();
    });
  }
  function pinBody(id) {
    var m = null;
    for (var i = 0; i < msgs.length; i++) if (String(msgs[i].id) === String(id)) { m = msgs[i]; break; }
    if (!m) return 'رسالة مثبتة';
    if (m.kind === 'voice') return 'رسالة صوتية ' + ar(m.dur || 0) + '″';
    return m.body || 'رسالة مثبتة';
  }
  function paintPins() {
    var host = $('#pinstrip'); if (!host) return;
    if (!PIN_IDS.length) { host.classList.add('hidden'); host.innerHTML = ''; return; }
    var html = '';
    PIN_IDS.slice(0, 5).forEach(function (id) {
      html += '<button class="pinchip" type="button" data-pin="' + id + '">' +
        '<span class="plbl">مثبتة</span><span class="ptxt">' + esc(pinBody(id)) + '</span></button>';
    });
    host.innerHTML = html;
    host.classList.remove('hidden');
    Array.prototype.forEach.call(host.querySelectorAll('[data-pin]'), function (b) {
      b.addEventListener('click', function () { jumpTo(b.getAttribute('data-pin')); });
    });
  }
  function jumpTo(id) {
    var el = document.querySelector('#thread .bub[data-mid="' + id + '"]');
    if (!el) { toast('الرسالة دي مش في آخر ١٥٠ رسالة'); return; }
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    el.classList.add('flashpin');
    setTimeout(function () { el.classList.remove('flashpin'); }, 1700);
  }
  function isPinned(id) { return PIN_IDS.indexOf(String(id)) > -1; }
  function openPinSheet(id) {
    pinTarget = String(id);
    $('#pinbody').textContent = pinBody(id).slice(0, 90);
    $('#pinact').textContent = isPinned(id) ? 'شيلها من المثبت' : 'ثبّتها فوق';
    $('#pinsheet').classList.add('on');
  }
  function closePinSheet() { $('#pinsheet').classList.remove('on'); }
  function togglePin() {
    var id = pinTarget; if (!id) return;
    closePinSheet();
    if (isPinned(id)) {
      PIN_IDS = PIN_IDS.filter(function (x) { return x !== id; });
      paintPins();
      logAct('del', 'pins', 'تثبيت');
      sb.from('pins').delete().eq('message_id', id).then(function (r) { if (r.error) { toast('مقدرتش أشيلها'); loadPins(); } });
      toast('شيلتها من المثبت');
    } else {
      PIN_IDS = [id].concat(PIN_IDS);
      paintPins();
      sb.from('pins').insert({ message_id: Number(id), uid: me.id }).then(function (r) {
        if (r.error) { toast('مقدرتش أثبتها'); loadPins(); }
      });
      toast('ثبتت فوق ✦');
    }
  }
  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand && document.execCommand('copy');
      ta.remove();
      toast(ok ? 'اتنسخ' : 'النسخ مش مسموح هنا');
    } catch (e) { toast('النسخ مش مسموح هنا'); }
  }

  function wirePinPress() {
    var t = $('#thread'); if (!t) return;
    var timer = null, sx = 0, sy = 0;
    t.addEventListener('pointerdown', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.bub[data-mid]') : null;
      if (!b) return;
      sx = e.clientX; sy = e.clientY;
      clearTimeout(timer);
      timer = setTimeout(function () { openPinSheet(b.getAttribute('data-mid')); }, 550);
    });
    t.addEventListener('pointermove', function (e) {
      if (Math.abs(e.clientX - sx) > 12 || Math.abs(e.clientY - sy) > 12) clearTimeout(timer);
    }, { passive: true });
    ['pointerup', 'pointercancel', 'scroll'].forEach(function (ev) {
      t.addEventListener(ev, function () { clearTimeout(timer); }, { passive: true });
    });
    var act = $('#pinact'), cl = $('#pinclose'), rp = $('#pinreply');
    if (act) act.addEventListener('click', togglePin);
    if (cl) cl.addEventListener('click', closePinSheet);
    if (rp) rp.addEventListener('click', function () {
      var id = pinTarget;
      var m = msgs.filter(function (x) { return String(x.id) === String(id); })[0];
      if (m) { replyTo = { id: m.id, slug: m.author_slug, body: m.body || '' }; paintReply(); }
      closePinSheet();
      var inp = $('#msg'); if (inp) inp.focus();
    });
    var pm = $('#pinmoment');
    if (pm) pm.addEventListener('click', function () {
      var id = pinTarget;
      var m = msgs.filter(function (x) { return String(x.id) === String(id); })[0];
      closePinSheet();
      if (!m || !m.body) { toast('مفيش كلام يتحول لذكرى'); return; }
      sb.from('moments').insert({ text: m.body, who: m.author_slug || me.who }).then(function (r) {
        if (r.error) { toast('الذكرى مادخلتش'); return; }
        toast('دخلت البرطمان ✦');
        if (typeof loadMoments === 'function') loadMoments();
      });
    });
    var cp = $('#pincopy');
    if (cp) cp.addEventListener('click', function () {
      var id = pinTarget;
      var m = msgs.filter(function (x) { return String(x.id) === String(id); })[0];
      closePinSheet();
      if (!m || !m.body) { toast('مفيش كلام يتنسخ'); return; }
      var done = function () { toast('اتنسخ'); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(m.body).then(done).catch(function () { legacyCopy(m.body); });
      } else legacyCopy(m.body);
    });
    var rxr = $('#rxrow');
    if (rxr) rxr.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-rx]') : null;
      if (!b) return;
      var v = b.getAttribute('data-rx');
      if (pinTarget) setReaction(pinTarget, v || null);
      closePinSheet();
    });
  }

  /* ---------- thread ---------- */
  var chQ = '', chF = 'all', chSearch = null, chTimer = null;
  var CH_MISS = { miss: 1, squeeze: 1, need_ok: 1 };
  function chKindOf(m) {
    if (m.kind === 'voice') return 'voice';
    if (m.kind === 'photo') return 'photo';
    if (CH_MISS[m.kind]) return 'miss';
    return 'text';
  }
  function chFiltered(list) {
    return list.filter(function (m) {
      if (chF === 'all') return true;
      return chKindOf(m) === chF;
    });
  }
  function chShown() { return chFiltered(chSearch || msgs); }
  function chMark(text) {
    var q = chQ.trim();
    if (!q || !text) return esc(text);
    var out = esc(text), i = out.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return out;
    return out.slice(0, i) + '<mark>' + out.slice(i, i + q.length) + '</mark>' + out.slice(i + q.length);
  }
  function paintChatCount() {
    var el = $('#chcount'); if (!el) return;
    var n = chShown().length;
    var parts = [];
    if (chQ.trim()) parts.push(n ? arCount(n, 'نتيجة واحدة', 'نتيجتين', 'نتائج', 'نتيجة') : 'مفيش نتيجة لـ«' + chQ.trim() + '»');
    else if (chF !== 'all') parts.push(n ? arCount(n, 'رسالة واحدة', 'رسالتين', 'رسائل', 'رسالة') : 'مفيش رسائل بالفلتر ده');
    else if (chSearch) parts.push(arCount(n, 'نتيجة واحدة', 'نتيجتين', 'نتائج', 'نتيجة'));
    el.textContent = parts.join(' · ');
  }
  function runSearch() {
    var q = chQ.trim();
    if (!q) { chSearch = null; renderThread(); paintChatCount(); return; }
    sb.from('messages').select('id,author_id,author_slug,kind,body,created_at,read_at,media_path,dur')
      .ilike('body', '%' + q + '%').order('created_at', { ascending: false }).limit(120)
      .then(function (r) {
        if (r.error) { toast('البحث مش شغال دلوقتي'); return; }
        chSearch = (r.data || []).reverse();
        renderThread(); paintChatCount();
      });
  }
  function jumpToDate(dstr) {
    if (!dstr) return;
    var seps = document.querySelectorAll('#thread .daysep');
    var target = null;
    for (var i = 0; i < seps.length; i++) {
      var d = seps[i].getAttribute('data-day') || '';
      if (d >= dstr) { target = seps[i]; break; }
    }
    if (!target && seps.length) target = seps[seps.length - 1];
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: 'smooth' });
      target.classList.add('hitday');
      setTimeout(function () { target.classList.remove('hitday'); }, 1600);
    } else toast('مفيش كلام في اليوم ده');
  }

  var CH_MARK_KEY = 'mb-chatmark';
  function chMarkAt() { try { return Number(store(CH_MARK_KEY) || 0); } catch (e) { return 0; } }
  function chSetMark(ts) { try { store(CH_MARK_KEY, String(ts || 0)); } catch (e) {} }

  /* بنلم الرسائل المتتالية من نفس الشخص في فقاعة واحدة */
  function chGroups(list) {
    var out = [], cur = null;
    list.forEach(function (m) {
      var k = chKindOf(m);
      var mergeable = (k === 'text');
      var same = cur && mergeable && cur.kind === 'text' && cur.author_id === m.author_id &&
        dayOf(cur.items[cur.items.length - 1].created_at) === dayOf(m.created_at) &&
        (new Date(m.created_at) - new Date(cur.items[cur.items.length - 1].created_at)) < 6 * 60000;
      if (same) { cur.items.push(m); return; }
      cur = { kind: k, author_id: m.author_id, author_slug: m.author_slug, items: [m] };
      out.push(cur);
    });
    return out;
  }

  var replyTo = null;

  function paintReply() {
    var st = $('#replystrip'), tx = $('#replytxt');
    if (!st) return;
    if (!replyTo) { st.classList.add('hidden'); return; }
    var who = pname(replyTo.slug) || '';
    tx.textContent = (who ? who + ': ' : '') + (replyTo.body || '').slice(0, 60);
    st.classList.remove('hidden');
  }

  function quoteOf(m) {
    if (!m.reply_to) return '';
    var p = msgs.filter(function (x) { return String(x.id) === String(m.reply_to); })[0];
    var t = p ? ((p.author_slug === me.who ? 'إنت' : pname(p.author_slug)) + ': ' + (p.body || '')) : 'رسالة قديمة';
    return '<span class="rq">↩ ' + esc(t.slice(0, 70)) + '</span>';
  }

  var FX_WORDS = ['بحبك', 'وحشتيني', 'وحشتينى', 'بحبك أوي'];
  function fxWords(html) {
    if (!html) return html;
    FX_WORDS.forEach(function (w) {
      html = html.split(w).join('<span class="fx-w">' + w + '</span>');
    });
    return html;
  }

  function reactionOf(m) {
    return m.reaction ? '<span class="rx">' + esc(m.reaction) + '</span>' : '';
  }

  function setReaction(id, emoji) {
    var m = msgs.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!m) return;
    m.reaction = emoji;
    renderThread();
    sb.from('messages').update({ reaction: emoji }).eq('id', id).then(function (r) {
      if (r.error) toast('الريأكشن مبعتتش');
    });
  }

  var NOTIF_KEYS = ['text', 'miss', 'photo', 'occ'];
  function notifOn(k) {
    var m = {};
    try { m = JSON.parse(store('mb-notif') || '{}') || {}; } catch (e) { m = {}; }
    return m[k] !== false;
  }
  function paintNotifToggles() {
    Array.prototype.forEach.call(document.querySelectorAll('#notifgrid [data-nk]'), function (b) {
      b.classList.toggle('on', notifOn(b.getAttribute('data-nk')));
    });
  }
  function wireNotifToggles() {
    Array.prototype.forEach.call(document.querySelectorAll('#notifgrid [data-nk]'), function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-nk'), m = {};
        try { m = JSON.parse(store('mb-notif') || '{}') || {}; } catch (e) { m = {}; }
        m[k] = !notifOn(k);
        store('mb-notif', JSON.stringify(m));
        paintNotifToggles();
      });
    });
    paintNotifToggles();
  }

  function logErr(msg, where) {
    try {
      var arr = JSON.parse(store('mb-errs') || '[]') || [];
      arr.unshift({ m: String(msg).slice(0, 160), w: String(where || '').slice(0, 120), t: Date.now() });
      store('mb-errs', JSON.stringify(arr.slice(0, 20)));
    } catch (e) {}
  }

  function paintErrs() {
    var el = $('#errlist'); if (!el) return;
    var arr = [];
    try { arr = JSON.parse(store('mb-errs') || '[]') || []; } catch (e) { arr = []; }
    if (!arr.length) { el.innerHTML = '<div class="err-empty">مفيش أخطاء — تمام</div>'; return; }
    el.innerHTML = arr.slice(0, 8).map(function (e) {
      var d = new Date(e.t);
      return '<div class="err-row"><b>' + esc(e.m) + '</b><span>' + esc(e.w) + ' · ' + d.getDate() + '/' + (d.getMonth() + 1) + ' ' + timeOf(d) + '</span></div>';
    }).join('');
  }

  function wireErrs() {
    window.addEventListener('error', function (e) {
      logErr((e && e.message) || 'error', (e && e.filename ? e.filename.split('/').pop() : '') + ':' + (e && e.lineno || ''));
      paintErrs();
    });
    window.addEventListener('unhandledrejection', function (e) {
      var r = e && e.reason;
      logErr((r && (r.message || r)) || 'promise rejection', 'promise');
      paintErrs();
    });
    var c = $('#errclear');
    if (c) c.addEventListener('click', function () { store('mb-errs', '[]'); paintErrs(); });
    paintErrs();
  }

  function paintNotifCenter() {
    var list = $('#nclist'); if (!list) return;
    var evs = [];
    msgs.forEach(function (m) {
      if (!m.created_at || m.author_id === me.id) return;
      var t = m.kind === 'miss' ? 'وحشتيني' : m.kind === 'think' ? 'فكرت فيك' : m.kind === 'voice' ? 'رسالة صوتية' : m.kind === 'photo' ? 'صورة' : (m.body || '');
      evs.push({ at: m.created_at, ic: m.kind === 'miss' ? '♥' : '·', t: (pname(m.author_slug) || '') + ': ' + String(t).slice(0, 50), go: 'chat' });
    });
    if (typeof photoRows !== 'undefined' && photoRows) photoRows.forEach(function (p) {
      if (p && p.created_at) evs.push({ at: p.created_at, ic: '▣', t: 'صورة جديدة في صورنا', go: 'photos' });
    });
    evs.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
    evs = evs.slice(0, 30);
    if (!evs.length) { list.innerHTML = '<div class="nc-empty">لسه مفيش حاجة جديدة</div>'; return; }
    list.innerHTML = evs.map(function (e) {
      return '<button type="button" class="nc-row" data-go="' + e.go + '"><span class="nc-ic">' + e.ic + '</span><span class="nc-t">' + esc(e.t) + '</span><span class="nc-w">' + timeOf(e.at) + '</span></button>';
    }).join('');
  }

  function paintHeat() {
    var el = $('#heatmap'); if (!el) return;
    var days = 84, out = [], base = new Date(); base.setHours(0, 0, 0, 0);
    var counts = {};
    function bump(d) { if (!d || isNaN(d)) return; var k = d.toDateString(); counts[k] = (counts[k] || 0) + 1; }
    msgs.forEach(function (m) { bump(new Date(m.created_at)); });
    if (typeof photoRows !== 'undefined' && photoRows) photoRows.forEach(function (p) { bump(new Date(p.created_at)); });
    for (var i = days - 1; i >= 0; i--) {
      var d = new Date(base.getTime() - i * 86400000);
      var n = counts[d.toDateString()] || 0;
      var lv = n === 0 ? 0 : n < 4 ? 1 : n < 12 ? 2 : 3;
      out.push('<i class="hm-d lv' + lv + '" title="' + d.getDate() + '/' + (d.getMonth() + 1) + ' — ' + n + '"></i>');
    }
    el.innerHTML = out.join('');
  }

  function paintStarter() {
    var el = $('#starterline'); if (!el) return;
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var today = msgs.filter(function (m) { return m && m.created_at && new Date(m.created_at) >= t0; })
      .sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
    if (!today.length) { el.textContent = 'لسه محدش بدأ الكلام النهاردة'; return; }
    var first = today[0];
    var who = first.author_id === me.id ? 'إنت' : (pname(first.author_slug) || 'الطرف التاني');
    el.textContent = who + ' بدأ الكلام النهاردة الساعة ' + timeOf(first.created_at) + ' — ' + arCount(today.length, 'رسالة واحدة', 'رسالتين', 'رسائل', 'رسالة') + ' لحد دلوقتي';
  }

  function paintChatStat() {
    var el = $('#chstat'); if (!el) return;
    if (!msgs.length) { el.textContent = ''; return; }
    var v = 0, ph = 0, byDay = {};
    msgs.forEach(function (m) {
      if (m.kind === 'voice') v++;
      if (m.kind === 'photo') ph++;
      var d = new Date(m.created_at);
      if (!isNaN(d)) { var k = d.toDateString(); byDay[k] = (byDay[k] || 0) + 1; }
    });
    var best = 0, bestK = '';
    Object.keys(byDay).forEach(function (k) { if (byDay[k] > best) { best = byDay[k]; bestK = k; } });
    var parts = [arCount(msgs.length, 'رسالة واحدة', 'رسالتين', 'رسائل', 'رسالة')];
    if (v) parts.push(arCount(v, 'صوتية', 'صوتيتين', 'صوتيات', 'صوتية'));
    if (ph) parts.push(arCount(ph, 'صورة', 'صورتين', 'صور', 'صورة'));
    if (best) parts.push('أكتر يوم ' + arCount(best, 'رسالة واحدة', 'رسالتين', 'رسائل', 'رسالة'));
    el.textContent = parts.join(' · ');
  }

  /* اقتباس اليوم: رسالة حقيقية من كلامنا بتتغير كل يوم */
  function paintQuote() {
    var el = $('#chquote'); if (!el) return;
    var pool = msgs.filter(function (m) {
      return m.kind === 'text' && m.body && m.body.length >= 15 && m.body.length <= 90 && !/[\n]/.test(m.body);
    });
    if (pool.length < 3) { el.classList.add('hidden'); return; }
    var d = new Date();
    var seed = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000) + d.getFullYear();
    var pick = pool[seed % pool.length];
    el.classList.remove('hidden');
    el.setAttribute('data-mid', pick.id);
    el.innerHTML = '<span class="cq-k">اقتباس النهاردة</span><span class="cq-t">' + esc(pick.body) +
      '</span><span class="cq-d">' + dayLabel(pick.created_at) + ' · ' + (pick.author_id === me.id ? 'أنت' : NAMES[pick.author_slug]) + '</span>';
    el.onclick = function () {
      var node = document.querySelector('#thread [data-mid="' + pick.id + '"]');
      if (!node) { chQ = ''; var qi = $('#chq'); if (qi) qi.value = ''; chSearch = null; chF = 'all'; renderThread(); node = document.querySelector('#thread [data-mid="' + pick.id + '"]'); }
      if (node) { node.scrollIntoView({ block: 'center', behavior: 'smooth' }); node.classList.add('hitday'); setTimeout(function () { node.classList.remove('hitday'); }, 1600); }
    };
  }

  /* ردود سريعة: بتملا الكومبوزر ومش بتبعت لوحدها */
  var REPS = ['وحشتيني', 'عاملة إيه؟', 'بحبك', 'يلا نتكلم شوية'];
  function paintReps() {
    var el = document.querySelector('.chacts'); if (!el || el.querySelector('.chrep')) return;
    REPS.slice().reverse().forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chfree chrep'; b.textContent = r;
      b.onclick = function () {
        var box = $('#box'); if (!box) return;
        box.value = r; box.focus();
        box.dispatchEvent(new Event('input', { bubbles: true }));
      };
      el.insertBefore(b, el.firstChild);
    });
  }

  function paintChatCal() {
    var el = $('#chatcal'); if (!el) return;
    var days = [], i;
    var base = new Date(); base.setHours(0, 0, 0, 0);
    var counts = {};
    msgs.forEach(function (m) {
      if (!m.created_at) return;
      var d = new Date(m.created_at); if (isNaN(d)) return;
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      counts[k] = (counts[k] || 0) + 1;
    });
    for (i = 29; i >= 0; i--) {
      var d = new Date(base.getTime() - i * 86400000);
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      var n = counts[k] || 0;
      var lv = n === 0 ? 0 : n < 4 ? 1 : n < 12 ? 2 : 3;
      days.push('<button type="button" class="cc-d lv' + lv + '" data-d="' + k + '" title="' + n + '"><span>' + d.getDate() + '</span></button>');
    }
    el.innerHTML = days.join('');
  }

  function jumpToKey(k) {
    var parts = String(k).split('-');
    var target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var hit = null;
    for (var i = 0; i < msgs.length; i++) {
      var d = new Date(msgs[i].created_at);
      if (!isNaN(d) && d >= target) { hit = msgs[i]; break; }
    }
    if (!hit) { toast('مفيش كلام في اليوم ده'); return; }
    var node = document.querySelector('#thread [data-mid="' + hit.id + '"]');
    if (node && node.scrollIntoView) node.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  function renderThread() {
    paintPetDiary();
    var t = $('#thread'), html = '', lastDay = '';
    var shown = chShown();
    var mark = chMarkAt(), markDone = false;
    chGroups(shown).forEach(function (grp) {
      var m = grp.items[grp.items.length - 1];
      var first = grp.items[0];
      var day = dayOf(first.created_at);
      if (day !== lastDay) { html += '<div class="daysep" data-day="' + day + '"><span>' + dayLabel(first.created_at) + '</span></div>'; lastDay = day; }
      if (mark && !markDone && new Date(first.created_at).getTime() > mark && chF === 'all' && !chQ.trim()) {
        html += '<div class="newsep"><span>جديد</span></div>'; markDone = true;
      }
      var mine = grp.author_id === me.id;
      if (grp.items.length > 1) {
        var body = grp.items.map(function (x) { return '<span class="bt">' + fxWords(chMark(x.body)) + '</span>'; }).join('');
        html += '<div data-mid="' + m.id + '" class="bub ' + (mine ? 'me' : 'them') + '">' + body +
          '<span class="t">' + timeOf(m.created_at) + (mine ? tickOf(m) : '') + '</span></div>';
        return;
      }
      var day = dayOf(m.created_at);
      if (day !== lastDay) { html += '<div class="daysep"><span>' + dayLabel(m.created_at) + '</span></div>'; lastDay = day; }
      var mine = m.author_id === me.id;
      if (m.kind === 'ask') {
        html += '<div data-mid="' + m.id + '" class="bub ask">' + (mine ? 'سألت: ' : 'بتسألك: ') + esc(m.body || 'بتعملي إيه؟') +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'status') {
        html += '<div data-mid="' + m.id + '" class="bub state">' + icon('heart') + '<span>' + (mine ? 'حالتك: ' : NAMES[m.author_slug] + ' بقت: ') + esc(m.body) + '</span>' +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'voice') {
        html += '<div data-mid="' + m.id + '" class="bub ' + (mine ? 'me' : 'them') + ' voice">' +
          '<button class="vplay" aria-label="شغل"><svg viewBox="0 0 24 24"><path class="ic-play" d="M8 5v14l11-7z"/></svg></button>' +
          '<span class="vwave"><span class="vbar"><i></i></span><canvas></canvas></span>' +
          '<span class="dur">' + ar(m.dur || 0) + '″</span>' +
          '<button class="vrate" type="button" aria-label="سرعة التشغيل">1×</button>' +
          '<audio preload="none" data-path="' + esc(m.media_path || '') + '"></audio></div>';
      } else if (m.kind === 'dq') {
        html += '<div data-mid="' + m.id + '" class="bub ask">' + esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'squeeze') {
        html += '<div data-mid="' + m.id + '" class="bub miss" style="border-color:rgba(226,196,139,.5);background:linear-gradient(180deg,rgba(226,196,139,.2),rgba(226,196,139,.06))">' +
          esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'need_ok') {
        html += '<div data-mid="' + m.id + '" class="bub miss" style="border-color:rgba(226,196,139,.55);background:linear-gradient(180deg,rgba(226,196,139,.22),rgba(226,196,139,.06))">' +
          esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'think') {
        html += '<div data-mid="' + m.id + '" class="bub think">' + esc(m.body || 'فكرت فيك') +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'miss') {
        html += '<div data-mid="' + m.id + '" class="bub miss">' + esc(m.body || '♥') + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else {
        html += '<div data-mid="' + m.id + '" class="bub ' + (mine ? 'me' : 'them') + '">' + quoteOf(m) + fxWords(chMark(m.body)) + reactionOf(m) +
          '<span class="t">' + timeOf(m.created_at) + (mine ? tickOf(m) : '') + '</span></div>';
      }
    });
    if (!shown.length) {
      html = '<div class="chatempty"><div class="ce-orn">✦</div><div class="ce-t">' +
        (chQ.trim() ? 'مفيش رسالة فيها «' + esc(chQ.trim()) + '»' : (msgs.length ? 'مفيش رسائل بالفلتر ده' : 'لسه مفيش كلام بينا')) +
        '</div><div class="ce-s">' + (chQ.trim() || chF !== 'all' ? 'جرّب كلمة تانية أو شيل الفلتر' : g('اكتب أول حاجة على بالك', 'اكتبي أول حاجة على بالك')) +
        '</div></div>' + html;
    } else if (shown.length < 3 && !chQ.trim() && chF === 'all') {
      html = '<div class="chatempty"><div class="ce-orn">✦</div><div class="ce-t">أول كلام بينا</div><div class="ce-s">' +
        g('اكتب أول حاجة على بالك', 'اكتبي أول حاجة على بالك') + '</div></div>' + html;
    }
    t.innerHTML = html;
    paintChatCal();
    paintChatStat();
    paintQuote();
    paintReps();
    (function groupBubbles() {
      var prev = null;
      Array.prototype.forEach.call(t.querySelectorAll('.bub'), function (b) {
        var side = b.classList.contains('me') ? 'me' : (b.classList.contains('them') ? 'them' : null);
        if (!side) { prev = null; return; }
        if (prev === side) b.classList.add('cont');
        prev = side;
      });
      Array.prototype.forEach.call(t.querySelectorAll('.bub.cont'), function (b) {
        var n = b.nextElementSibling;
        if (!n || !n.classList || !n.classList.contains('cont')) b.classList.add('runend');
      });
    })();
    paintJump();
    Array.prototype.forEach.call(t.querySelectorAll('audio[data-path]'), function (a) {
      var p = a.getAttribute('data-path');
      if (p && !a.src) signedUrl(p).then(function (u) { if (u) a.src = u; });
    });
    Array.prototype.forEach.call(t.querySelectorAll('.bub.voice'), function (wrap) {
      var btn = wrap.querySelector('.vplay'), a = wrap.querySelector('audio'), wv = wrap.querySelector('.vwave');
      var rt = wrap.querySelector('.vrate');
      if (rt) rt.addEventListener('click', function (e) {
        e.stopPropagation();
        var fast = a.playbackRate > 1.2;
        a.playbackRate = fast ? 1 : 1.5;
        rt.textContent = fast ? '1×' : '1.5×';
        rt.classList.toggle('on', !fast);
      });
      if (!btn || !a) return;
      var frac = 0;
      var paint = function () {
        var on = !a.paused, ic = btn.querySelector('.ic-play');
        btn.classList.toggle('on', on);
        if (ic) ic.setAttribute('d', on ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5v14l11-7z');
        frac = a.duration ? (a.currentTime / a.duration) : 0;
        paintWave(wv, frac);
      };
      btn.addEventListener('click', function () {
        if (a.paused) {
          Array.prototype.forEach.call(t.querySelectorAll('audio'), function (x) { if (x !== a) x.pause(); });
          a.play().catch(function () {});
        } else { a.pause(); }
        paint();
      });
      a.onplay = paint; a.onpause = paint; a.ontimeupdate = paint;
      a.onloadedmetadata = paint;
      a.onended = function () { a.currentTime = 0; paint(); };
      /* الموجة: نجهزها في الخلفية، والخط العادي بيفضل ظاهر لحد ما تجهز */
      var path = a.getAttribute('data-path');
      if (path) loadWave(path).then(function (peaks) {
        if (!peaks || !wv) return;
        wv._peaks = peaks; wv.classList.add('ready'); paintWave(wv, frac);
      });
      if (wv) {
        var seek = function (e) {
          if (!a.duration) return;
          var r = wv.getBoundingClientRect();
          var f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          a.currentTime = f * a.duration; frac = f; paintWave(wv, f);
        };
        wv.addEventListener('pointerdown', function (e) {
          wv.setPointerCapture(e.pointerId); wv._drag = true; seek(e);
        });
        wv.addEventListener('pointermove', function (e) { if (wv._drag) seek(e); });
        wv.addEventListener('pointerup', function (e) { wv._drag = false; try { wv.releasePointerCapture(e.pointerId); } catch (x) {} });
        wv.addEventListener('pointercancel', function () { wv._drag = false; });
      }
    });
    paintChatCount();
    paintPins();
    if (view === 'chat' && !chQ.trim()) scrollThread();
  }

  function renderLast() {
    var m = msgs[msgs.length - 1];
    if (!m) return;
    $('#lastav').textContent = (m.author_slug === 'abouda') ? 'ع' : 'ش';
    $('#lastwho').textContent = m.author_id === me.id ? 'إنت' : NAMES[m.author_slug];
    $('#lastbody').textContent = m.kind === 'miss' ? ('♥ ' + (m.body || '')) : m.body;
    $('#lastwhen').textContent = since(m.created_at);
  }

  function countMiss() {
    var n = msgs.filter(function (m) { return m.kind === 'miss' && m.author_id !== me.id; }).length;
    $('#misscount').textContent = n ? 'وصلتك ' + arCount(n, 'مرة واحدة', 'مرتين', 'مرات', 'مرة') : '';
  }

  function markRead() {
    if (!me) return;
    var has = msgs.some(function (m) { return m.author_id !== me.id && !m.read_at; });
    unread = 0; paintBadge();
    if (!has) return;
    var now = new Date().toISOString();
    msgs.forEach(function (m) { if (m.author_id !== me.id && !m.read_at) m.read_at = now; });
    sb.from('messages').update({ read_at: now }).is('read_at', null).neq('author_id', me.id).then(function () {});
  }

  function paintBadge() {
    var b = $('#chatbadge');
    if (unread > 0 && view !== 'chat') { b.textContent = unread > 9 ? '٩+' : ar(unread); b.classList.remove('hidden'); }
    else b.classList.add('hidden');
  }

  function showTyping(on) {
    var t = $('#thread'), el = t.querySelector('.typing');
    if (on && !el) {
      el = document.createElement('div'); el.className = 'typing';
      el.innerHTML = '<i></i><i></i><i></i>';
      t.appendChild(el); if (view === 'chat') scrollThread();
    } else if (!on && el) el.remove();
  }

  /* ---------- send ---------- */
  function send(text, kind) {
    if (!me) return;
    var body = (text || '').trim();
    if (!body) return;
    var row = { author_id: me.id, author_slug: me.who, kind: kind || 'text', body: body };
    if (replyTo && replyTo.id) row.reply_to = replyTo.id;
    sb.from('messages').insert(row).select().then(function (r) {
      if (r.error) { toast('الرسالة مبعتتش'); return; }
      var m = r.data && r.data[0];
      if (m && !msgs.some(function (x) { return x.id === m.id; })) { msgs.push(m); renderThread(); renderLast(); }
      notify(kind || 'text', body);
      if (replyTo) { replyTo = null; paintReply(); }
    });
  }

  var notifyLast = { k: '', t: 0 };
  function dndUntil() { return Number(store('mb-dnd') || 0) || 0; }

  function paintDnd() {
    var b = $('#chdnd'); if (!b) return;
    var left = dndUntil() - Date.now();
    if (left > 0) {
      var hh = Math.max(1, Math.round(left / 3600000));
      b.textContent = 'ساكت (' + hh + ' س)';
      b.classList.add('on');
    } else {
      b.textContent = 'اسكت ٣ ساعات';
      b.classList.remove('on');
    }
  }

  function notify(kind, preview) {
    if (Date.now() < dndUntil()) return;
    if (kind === 'think') return;
    var nk = kind === 'miss' ? 'miss' : kind === 'photo' ? 'photo' : 'text';
    if (!notifOn(nk)) return;
    sb.auth.getSession().then(function (r) {
      var tok = r.data && r.data.session && r.data.session.access_token;
      if (!tok) return;
      var now = Date.now();
      if (notifyLast.k === kind && now - notifyLast.t < 12000) return;
      notifyLast.k = kind; notifyLast.t = now;
      var payload = JSON.stringify({ kind: kind, preview: preview, silent: otherOnline, tag: 'mb-' + (kind || 'text') });
      fetch(CFG.url + '/functions/v1/notify-native', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: CFG.anon, Authorization: 'Bearer ' + tok },
        body: payload
      }).catch(function () {});
      fetch(CFG.url + '/functions/v1/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: CFG.anon, Authorization: 'Bearer ' + tok },
        body: payload
      }).catch(function () {});
    });
  }

  /* ---------- status ---------- */
  function statusByKey(k) { for (var i = 0; i < STATUS.length; i++) if (STATUS[i].k === k) return STATUS[i]; return null; }

  function loadProfiles() {
    sb.from('profiles').select('id,slug,display_name,status_key,status_text,status_at,last_seen,push_ver').then(function (r) {
      if (r.error || !r.data) return;
      r.data.forEach(function (p) { if (p.id === me.id) myProfile = p; else otherProfile = p; });
      paintSlots();
      loadDiary();
      loadMoods();
      loadPins();
      repairPush();
      nativeRegister();
      paintSpotify();
    });
  }

  var heroKey = null;
  function paintSlots() {
    var o = otherProfile, oName = pname(other), mp = myProfile || {};
    var mst = mp.status_key ? statusByKey(mp.status_key) : null;
    var hero = $('#hero');
    hero.style.setProperty('--acc', mst ? mst.c : '226,196,139');
    hero.classList.toggle('empty', !mst);
    $('#heroIc').innerHTML = icon(mst ? mst.s : 'heart');
    $('#heroWord').textContent = mst ? (mp.status_text || mst.t) : 'اختار حالتك';
    $('#heroAgo').textContent = mst ? (mp.status_at ? since(mp.status_at) : '') : 'لمسة واحدة وتبقى';
    var hk = mp.status_key || '';
    if (heroKey !== null && hk !== heroKey) {
      var f = $('#heroFace'); f.classList.remove('swap'); void f.offsetWidth; f.classList.add('swap');
    }
    heroKey = hk;

    $('#otname').textContent = oName;
    $('#otav').textContent = other === 'abouda' ? 'ع' : 'ش';
    if (o && o.status_key) {
      var st = statusByKey(o.status_key);
      $('#otstate').textContent = o.status_text || (st ? st.t : '');
      $('#otago').textContent = o.status_at ? '· ' + since(o.status_at) : '';
    } else {
      $('#otstate').textContent = o && o.last_seen ? 'مش هنا دلوقتي' : byActor(other, 'لسه مكتبش حالته', 'لسه مكتبتش حالتها');
      $('#otago').textContent = '';
    }

    var grid = $('#slotgrid'), html = '';
    STATUS.forEach(function (st) {
      var on = mp.status_key === st.k;
      html += '<button class="slot' + (on ? ' on' : '') + '" data-k="' + st.k + '" style="--sc:' + st.c + '">' + icon(st.s) + '<span>' + statusLabel(st, me.who) + '</span></button>';
    });
    grid.innerHTML = html;
    Array.prototype.forEach.call(grid.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { setStatus(b.getAttribute('data-k')); });
    });
    var ab = $('#askbtn'); if (ab) ab.textContent = g('بتعملي إيه؟', 'بتعمل إيه؟');
  }

  function setStatus(key) {
    var st = statusByKey(key);
    if (!st) return;
    var now = new Date().toISOString();
    var label = statusLabel(st, me.who);
    if (myProfile) { myProfile.status_key = st.k; myProfile.status_text = label; myProfile.status_at = now; }
    paintSlots();
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
    var ssts = $('#stsheet'); if (ssts) ssts.classList.remove('on');
    sb.from('profiles').update({ status_key: st.k, status_text: label, status_at: now }).eq('id', me.id).then(function (r) {
      if (r.error) toast('الحالة مبعتتش');
    });
    if (sheetMode === 'answer') send(label, 'status');
  }

  function openSheet(mode) {
    sheetMode = mode;
    var grid = $('#statusgrid'), html = '';
    STATUS.forEach(function (st) {
      var on = myProfile && myProfile.status_key === st.k ? ' on' : '';
      html += '<button class="' + on.trim() + '" data-k="' + st.k + '">' + icon(st.s) + '<span>' + statusLabel(st, me.who) + '</span></button>';
    });
    grid.innerHTML = html;
    Array.prototype.forEach.call(grid.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { closeSheet(); setStatus(b.getAttribute('data-k')); });
    });
    $('#sheeth').textContent = (NAMES[other] || '') + ' ' + byActor(other, 'بيسألك', 'بتسألك');
    $('#sheets').textContent = g('بتعمل إيه دلوقتي؟ اختار وهيوصلها على طول', 'بتعملي إيه دلوقتي؟ اختاري وهيوصلها على طول');
    $('#sheet').classList.add('on');
  }

  function closeSheet() { $('#sheet').classList.remove('on'); }

  function askOther() {
    send(g('بتعملي إيه دلوقتي؟', 'بتعمل إيه دلوقتي؟'), 'ask');
    toast(g('سألتها، هيوصلها إشعار', 'سألته، هيوصل إشعار'));
  }

  /* ---------- يومياتنا ---------- */
  var dyRows = [], dyMood = 0;
  var DY_MOODS = ['تعبان', 'مش أحسن', 'عادي', 'حلو', 'مبسوط'];
  function dyDay() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dyFind(mine) {
    for (var i = 0; i < dyRows.length; i++) {
      var r = dyRows[i];
      if (mine ? r.uid === me.id : r.uid !== me.id) return r;
    }
    return null;
  }
  function loadDiary() {
    if (!me) return;
    sb.from('diary').select('uid,day,woke_at,did,best,hardest,mood').eq('day', dyDay()).then(function (r) {
      if (r.error) return;
      dyRows = r.data || [];
      paintDiary();
    });
  }
  function dyCell(row, label, isMe) {
    var m = row && row.mood ? DY_MOODS[row.mood - 1] : '';
    var t = row ? (row.best || row.did || '') : '';
    return '<div class="dy-p' + (isMe ? ' me' : '') + '">' +
      '<div class="n">' + label + '</div>' +
      (row ? ((m ? '<div class="m">' + m + '</div>' : '') + (t ? '<div class="t">' + esc(t) + '</div>'
              : '<div class="e">' + (isMe ? 'لسه مكتبتش يومك' : 'لسه مكتبتش يومها') + '</div>'))
           : '<div class="e">' + (isMe ? 'لسه مكتبتش يومك' : 'لسه مكتبتش يومها') + '</div>') +
      '</div>';
  }
  function paintDiary() {
    var el = $('#dytwo'); if (!el) return;
    var dl = $('#dyday');
    if (dl) dl.textContent = new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    var mine = dyFind(true), theirs = dyFind(false);
    el.innerHTML = dyCell(mine, 'إنت', true) + dyCell(theirs, pname(other), false);
    var btn = $('#dyopen'); if (btn) btn.textContent = mine ? 'عدّل يومك' : 'اكتب يومك';
  }
  function paintMoods() {
    var g = $('#dymood'); if (!g) return;
    var h = '';
    DY_MOODS.forEach(function (m, i) {
      h += '<button type="button" data-m="' + (i + 1) + '" class="' + (dyMood === i + 1 ? 'on' : '') + '" aria-label="' + m + '"><i></i></button>';
    });
    g.innerHTML = h;
    var cap = $('#dymoodcap');
    if (cap) cap.textContent = dyMood ? DY_MOODS[dyMood - 1] : 'اختار مزاجك';
    Array.prototype.forEach.call(g.querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { dyMood = Number(b.getAttribute('data-m')); paintMoods(); });
    });
  }
  function openDiary() {
    var row = dyFind(true);
    dyMood = row && row.mood ? row.mood : 0;
    $('#dywoke').value = (row && row.woke_at) || '';
    $('#dydid').value = (row && row.did) || '';
    $('#dybest').value = (row && row.best) || '';
    $('#dyhardest').value = (row && row.hardest) || '';
    var sub = $('#dysub');
    if (sub) sub.textContent = row ? 'عدّل يومك، والتعديل هيبان عند ' + (pname(other))
                                   : 'اكتبه، وهيبان عند ' + (pname(other)) + ' على طول';
    paintMoods();
    $('#dysheet').classList.add('on');
  }
  function closeDiary() { $('#dysheet').classList.remove('on'); }
  function saveDiary() {
    var woke = ($('#dywoke').value || '').trim() || null;
    var did = ($('#dydid').value || '').trim() || null;
    var best = ($('#dybest').value || '').trim() || null;
    var hardest = ($('#dyhardest').value || '').trim() || null;
    if (!woke && !did && !best && !hardest && !dyMood) { toast('اكتب حاجة الأول'); return; }
    var row = { uid: me.id, day: dyDay(), woke_at: woke, did: did, best: best, hardest: hardest, mood: dyMood || null };
    closeDiary();
    sb.from('diary').upsert(row, { onConflict: 'uid,day' }).then(function (r) {
      if (r.error) { toast('اليومية مبعتتش، جرّب تاني'); return; }
      toast('يومك اتسجل ✦');
      loadDiary();
      loadMoods();
    });
  }

  /* ---------- سجل المشاعر ---------- */
  var MO_ROWS = [];
  function moMonth() {
    var d = new Date();
    return { y: d.getFullYear(), m: d.getMonth(), days: new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() };
  }
  function moKey(y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); }
  function loadMoods() {
    if (!me) return;
    var mm = moMonth();
    sb.from('diary').select('uid,day,mood').gte('day', moKey(mm.y, mm.m, 1)).lte('day', moKey(mm.y, mm.m, mm.days))
      .then(function (r) {
        if (r.error) return;
        MO_ROWS = r.data || [];
        paintMoodsLog();
      });
  }
  function moGrid(mine, label) {
    var mm = moMonth(), map = {}, filled = 0, d;
    for (var i = 0; i < MO_ROWS.length; i++) {
      var row = MO_ROWS[i];
      var isMine = row.uid === me.id;
      if (isMine !== mine) continue;
      var key = String(row.day).slice(0, 10);
      if (key.indexOf(moKey(mm.y, mm.m, 1).slice(0, 7)) !== 0) continue;
      if (row.mood) { map[key] = row.mood; filled++; }
    }
    var today = new Date(), todayKey = moKey(today.getFullYear(), today.getMonth(), today.getDate());
    var firstDow = new Date(mm.y, mm.m, 1).getDay();
    var h = '<div class="mo-p"><div class="mo-n">' + label + '</div><div class="mo-g">';
    for (var p = 0; p < firstDow; p++) h += '<div class="mo-c pad"></div>';
    for (d = 1; d <= mm.days; d++) {
      var k = moKey(mm.y, mm.m, d), mv = map[k] || 0;
      h += '<div class="mo-c' + (mv ? ' m' + mv : '') + (k === todayKey ? ' today' : '') + '">' + ard(d) + '</div>';
    }
    h += '</div></div>';
    return { html: h, filled: filled };
  }
  var moWeek = true;
  function moWeekGrid(mine, label) {
    var map = {}, filled = 0, out = [];
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var days = [];
    for (var i = 6; i >= 0; i--) { var d = new Date(t0.getTime() - i * 86400000); days.push(d); }
    var keys = {};
    days.forEach(function (d) { keys[moKey(d.getFullYear(), d.getMonth(), d.getDate())] = 1; });
    MO_ROWS.forEach(function (row) {
      if ((row.uid === me.id) !== mine) return;
      var k = String(row.day).slice(0, 10);
      if (keys[k] && row.mood) { map[k] = row.mood; filled++; }
    });
    var DOW = ['أحد', 'اتنين', 'تلاتة', 'أربع', 'خميس', 'جمعة', 'سبت'];
    var h = '<div class="mo-p"><div class="mo-n">' + label + '</div><div class="mo-g wk">';
    days.forEach(function (d) {
      var k = moKey(d.getFullYear(), d.getMonth(), d.getDate()), mv = map[k] || 0;
      h += '<div class="mo-c' + (mv ? ' m' + mv : '') + '"><b>' + DOW[d.getDay()].slice(0, 3) + '</b>' + ard(d.getDate()) + '</div>';
    });
    h += '</div></div>';
    return { html: h, filled: filled };
  }
  function paintMoodsLog() {
    var host = $('#mogrids'); if (!host) return;
    var mm = moMonth();
    var dl = $('#moday');
    if (dl) dl.textContent = moWeek ? 'آخر ٧ أيام' : new Date(mm.y, mm.m, 1).toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' });
    var a = moWeek ? moWeekGrid(true, 'إنت') : moGrid(true, 'إنت');
    var b = moWeek ? moWeekGrid(false, pname(other)) : moGrid(false, pname(other));
    host.innerHTML = a.html + b.html;
    var tg = document.getElementById('motoggle');
    if (tg) tg.textContent = moWeek ? 'الشهر كله' : 'آخر أسبوع';
    var note = $('#monote');
    if (note) {
      var span = moWeek ? ' آخر أسبوع' : ' الشهر ده';
      note.textContent = (a.filled ? 'سجلت ' + arCount(a.filled, 'يوم واحد', 'يومين', 'أيام', 'يوم') + span : 'لسه مسجلتش ولا يوم' + span) +
        ' · ' + (pname(other)) + ': ' + (b.filled ? arCount(b.filled, 'يوم واحد', 'يومين', 'أيام', 'يوم') : 'لسه');
    }
  }

  /* ---------- pet ---------- */
  var petRow = null, petFaceShown = '';
  var PETFRAME = { base: 'sit', happy: 'happy', sad: 'sad', eat: 'eat', play: 'play' };
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function petCalc(p) {
    var now = Date.now();
    var hf = p.last_fed ? (now - new Date(p.last_fed).getTime()) / 3600000 : 18;
    var hp = p.last_played ? (now - new Date(p.last_played).getTime()) / 3600000 : 18;
    var fullness = clamp(p.hunger - hf * 3.1, 0, 100);
    var mood = clamp(p.mood - hp * 2.4 - (100 - fullness) * 0.1, 0, 100);
    var face = 'base';
    if (p.last_face && p.last_face_at && (now - new Date(p.last_face_at).getTime()) < 5 * 60000) face = p.last_face;
    else if (fullness < 25 || mood < 25) face = 'sad';
    else if (fullness > 70 && mood > 70) face = 'happy';
    return { fullness: Math.round(fullness), mood: Math.round(mood), face: face };
  }

  /* حركة كوكو: sprite sheet بدل صورة ساكنة */
  var KOKO_ANIM = { el: null, i: 0, n: 24, t: 0, timer: 0, acting: false };
  function kokoFrameWidth() {
    var el = KOKO_ANIM.el; if (!el) return 0;
    return el.clientWidth;
  }
  function kokoPaint() {
    var el = KOKO_ANIM.el; if (!el) return;
    var fw = kokoFrameWidth();
    el.style.backgroundSize = (fw * KOKO_ANIM.n) + 'px auto';
    el.style.backgroundPosition = (-KOKO_ANIM.i * fw) + 'px 100%';
  }
  function kokoPlay(name, frames, fps, thenIdle) {
    var el = KOKO_ANIM.el; if (!el) return;
    KOKO_ANIM.acting = true;
    el.style.backgroundImage = 'url(./media/anim-' + name + '.webp)';
    KOKO_ANIM.n = frames; KOKO_ANIM.i = 0; kokoPaint();
    clearInterval(KOKO_ANIM.timer);
    KOKO_ANIM.timer = setInterval(function () {
      KOKO_ANIM.i++;
      if (KOKO_ANIM.i >= frames) {
        clearInterval(KOKO_ANIM.timer);
        KOKO_ANIM.acting = false;
        if (thenIdle !== false) kokoIdle();
        return;
      }
      kokoPaint();
    }, Math.round(1000 / fps));
  }
  function kokoIdle() {
    var el = KOKO_ANIM.el; if (!el) return;
    el.style.backgroundImage = 'url(./media/anim-idle.webp)';
    KOKO_ANIM.n = 24; KOKO_ANIM.i = 0; kokoPaint();
    clearInterval(KOKO_ANIM.timer);
    KOKO_ANIM.timer = setInterval(function () {
      if (KOKO_ANIM.acting) return;
      KOKO_ANIM.i = (KOKO_ANIM.i + 1) % KOKO_ANIM.n;
      kokoPaint();
    }, 83);
  }
  window.__kokoPlay = function (n) { if (n === 'pounce') kokoPlay('pounce', 9, 12); };
  function kokoAnimStart() {
    var el = $('#petimg');
    if (!el || !el.classList || !el.classList.contains('kokosp')) return;
    KOKO_ANIM.el = el;
    kokoIdle();
    window.addEventListener('resize', kokoPaint);
    el.addEventListener('click', function () { if (!KOKO_ANIM.acting) kokoPlay('pounce', 9, 12); });
    var act = ['pounce', 'stretch'];
    var k = 0;
    setTimeout(function tick() {
      if (!document.hidden) {
        kokoPlay(act[k % act.length], act[k % act.length] === 'pounce' ? 9 : 6, 12);
        k++;
      }
      setTimeout(tick, 9000 + Math.random() * 4000);
    }, 6000);
  }
  function loadPet() {
    kokoAnimStart();
    sb.from('pet').select('*').eq('id', 1).maybeSingle().then(function (r) {
      if (r.data) { petRow = r.data; paintPet(); }
    });
  }

  function paintPet() {
    if (!petRow) return;
    var st = petCalc(petRow);
    if (st.face !== petFaceShown) {
      var img = $('#petimg');
      img.style.opacity = '0.25';
      setTimeout(function () { img.src = './media/cat-sit.webp'; img.style.opacity = '1'; }, 120);
      petFaceShown = st.face;
    }
    var lv = petRow.level || 1;
    var stageName = lv >= 10 ? 'أسطورة' : lv >= 6 ? 'كبير' : lv >= 3 ? 'شاب' : 'صغير';
    $('#petlevel').textContent = 'مستوى ' + ar(lv) + ' · ' + stageName;
    var nextAt = lv >= 10 ? null : (lv >= 6 ? 450 : lv >= 3 ? 250 : 100);
    petStageProg = nextAt ? ('فاضل ' + ar(Math.max(0, nextAt - (petRow.xp || 0))) + ' نقطة لمرحلة ' + (lv >= 6 ? 'أسطورة' : lv >= 3 ? 'كبير' : 'شاب')) : 'وصل آخر مرحلة';
    var kn = $('#knudge');
    if (kn) {
      var hungry = st.fullness < 25, sad = st.mood < 25;
      var hrs = petRow.last_fed ? (Date.now() - new Date(petRow.last_fed).getTime()) / 3600000 : 0;
      var sick = hrs > 24;
      kn.classList.toggle('hidden', !(hungry || sad || sick));
      if (sick || hungry || sad) {
        $('#knudgetx').textContent = sick ? 'كوكو تعبان شوية — محتاج دوا وراحة' : hungry ? 'كوكو جعان — محتاج أكلة' : 'كوكو زعلان — محتاج حد يلعب معاه';
        var kb = $('#knudgebtn');
        kb.textContent = sick ? 'اديله دوا' : hungry ? 'أكّله' : 'العب معاه';
        kb.onclick = function () { if (sick) petMed(); else petAct(hungry ? 'eat' : 'play'); };
      }
    }
    if (window.__k2d) window.__k2d.setState(st.face === 'sad' ? 'sad' : 'sit');
    $('#fullbar').style.width = st.fullness + '%';
    $('#moodbar').style.width = st.mood + '%';
    $('#barfull').classList.toggle('low', st.fullness < 25);
    $('#barmood').classList.toggle('low', st.mood < 25);
    var nm = petRow.name;
    $('#petname').textContent = nm || 'من غير اسم';
    $('#petnameform').classList.toggle('hidden', !!nm);
    $('#petrename').classList.toggle('hidden', !nm);
    var note = '';
    if (st.face === 'sad') note = g('وحشتني… هاتلي أكل أو العب معايا', 'وحشتيني… هاتلي أكل أو العب معايا');
    else if (petRow.last_by) {
      var who = NAMES[petRow.last_by] || '';
      var when = petRow.last_fed && petRow.last_played
        ? (new Date(petRow.last_fed) > new Date(petRow.last_played) ? petRow.last_fed : petRow.last_played)
        : (petRow.last_fed || petRow.last_played);
      note = (petRow.last_action === 'eat' ? who + ' أكّله' : who + ' لعب معاه') + (when ? ' · ' + since(when) : '');
    } else {
      note = 'مستني أول أكل وأول لعب منكوا';
    }
    $('#petnote').textContent = note;
    paintGift();
    paintPetDiary();
  }

  var petStageProg = '';

  /* مذكرات كوكو: سطر باللي حصل النهاردة من أرقامه الحقيقية */
  function paintPetDiary() {
    var card = $('#petdiary'); if (!card) return;
    if (!petRow) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    loadPetLog();
    if (!kokoRecall.done) { kokoRecall.done = true; kokoRecall(); }
    var st = petCalc(petRow);
    var d = new Date();
    $('#pddate').textContent = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    var dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    var todayN = 0;
    for (var i = 0; i < msgs.length; i++) { if (new Date(msgs[i].created_at).getTime() >= dayStart) todayN++; }
    var out = [];
    if (todayN > 0) out.push('النهاردة اتكلمتوا ' + arCount(todayN, 'مرة واحدة', 'مرتين', 'مرات', 'مرة') + '، وأنا قاعد أسمع.');
    else out.push('النهاردة كان هادي، مفيش كلام بينكوا لسه.');
    if (petRow.last_fed) out.push('آخر أكل كان ' + since(petRow.last_fed) + '.');
    if (petRow.last_played) out.push('آخر مرة لعبتوا معايا ' + since(petRow.last_played) + '.');
    if (st.fullness < 25) out.push('أنا جعان شوية.');
    else if (st.fullness > 70) out.push('شبعان ومرتاح.');
    if (st.mood < 25) out.push('مزاجي تعبان، نفسي حد يلعب معايا.');
    else if (st.mood > 70) out.push('مزاجي حلو النهاردة.');
    if (petRow.last_by && NAMES[petRow.last_by]) out.push('آخر واحد اهتم بيا ' + NAMES[petRow.last_by] + '.');
    out.push('مستوى ' + ar(petRow.level || 1) + ' ولسه بيكبر.');
    if (typeof radioRow !== 'undefined' && radioRow && radioRow.playing) out.push('الراديو شغال دلوقتي وأنا مبسوط بالأغاني.');
    $('#pdtext').textContent = out.join(' ');
    var hr = d.getHours();
    var act = hr >= 6 && hr < 10 ? 'صاحي وبيفطر'
      : hr >= 10 && hr < 14 ? 'بيلعب في الجنينة'
      : hr >= 14 && hr < 18 ? 'وقت القيلولة'
      : hr >= 18 && hr < 22 ? 'سهران معاكوا'
      : 'نايم دلوقتي';
    if (st.fullness < 25) act = 'جعان ومش لاقي أكل';
    else if (st.mood < 25) act = 'زعلان ومستني حد يلعب معاه';
    $('#pdnow').textContent = 'دلوقتي: ' + act + (petStageProg ? ' · ' + petStageProg : '');
    var tk = $('#pettasks');
    if (tk) {
      var fedToday = petRow.last_fed && new Date(petRow.last_fed).toDateString() === d.toDateString();
      var playedToday = petRow.last_played && new Date(petRow.last_played).toDateString() === d.toDateString();
      tk.classList.remove('hidden');
      tk.innerHTML = '<div class="ptk' + (fedToday ? ' done' : '') + '"><i>✓</i><span>أكّله النهاردة</span></div>' +
        '<div class="ptk' + (playedToday ? ' done' : '') + '"><i>✓</i><span>العب معاه النهاردة</span></div>';
    }
  }

  /* كوكو يفتكر: مناسبة النهاردة أو ذكرى قديمة */
  function kokoRecall() {
    var el = $('#pdrecall'); if (!el) return;
    var d = new Date(); var md = d.getMonth() + '-' + d.getDate();
    sb.from('countdowns').select('title,at,yearly').then(function (r) {
      var rows = (r && r.data) || [];
      for (var i = 0; i < rows.length; i++) {
        var c = rows[i]; if (!c.at) continue;
        var p = c.at.split('-');
        if (c.yearly ? (Number(p[1]) - 1 + '-' + Number(p[2])) === md : c.at === dayKey(d)) {
          el.textContent = 'النهاردة ' + c.title + ' — وأنا أول واحد يبارك.';
          el.classList.remove('hidden'); return;
        }
      }
      sb.from('memories').select('title,at').order('at', { ascending: true }).limit(200).then(function (m) {
        var list = ((m && m.data) || []).filter(function (x) { return x.title && x.at && (Date.now() - new Date(x.at).getTime()) > 30 * 86400000; });
        if (!list.length) { el.classList.add('hidden'); return; }
        var pickMem = list[Math.floor(Date.now() / 86400000) % list.length];
        var when = new Date(pickMem.at + 'T00:00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
        el.textContent = 'فاكر لما ' + pickMem.title + '؟ كان ' + when + '.';
        el.classList.remove('hidden');
      }).catch(function () { el.classList.add('hidden'); });
    }).catch(function () { el.classList.add('hidden'); });
  }

  /* سجل أنشطة كوكو: مين أكّله ومين لعّب معاه */
  function loadPetLog() {
    var box = $('#pdlog'); if (!box) return;
    sb.from('audit').select('who,act,tbl,note,at').eq('tbl', 'pet').order('at', { ascending: false }).limit(5).then(function (r) {
      if (r.error) { box.innerHTML = ''; return; }
      var rows = r.data || [];
      if (!rows.length) { box.innerHTML = ''; return; }
      box.innerHTML = rows.map(function (x) {
        var w = whoIs(x.who);
        var what = x.act === 'eat' ? 'أكّله' : x.act === 'play' ? 'لعب معاه' : x.act === 'guest' ? 'قدّمله أكل' : (x.note || x.act || 'اهتم بيه');
        return '<div class="pd-row"><b>' + esc(w) + ' ' + esc(what) + '</b><span>' + agoShort(x.at) + '</span></div>';
      }).join('');
    }).catch(function () { box.innerHTML = ''; });
    var race = $('#pdrace'); if (!race) return;
    var d = new Date();
    var wk = new Date(d.getFullYear(), d.getMonth(), d.getDate() - d.getDay()).toISOString();
    sb.from('audit').select('who,act,note,at').eq('tbl', 'pet').gte('at', wk).limit(200).then(function (r) {
      var rows = (r && r.data) || [];
      var dog = 0, rab = 0, care = {};
      var today = d.toDateString();
      rows.forEach(function (x) {
        if (x.act === 'guest') { if ((x.note || '').indexOf('كلب') >= 0) dog++; else if ((x.note || '').indexOf('رنب') >= 0) rab++; }
        if ((x.act === 'eat' || x.act === 'play') && new Date(x.at).toDateString() === today) {
          var k = x.who || '?';
          if (!care[k]) care[k] = x.act === 'eat' ? 'أكّل' : 'لعب';
        }
      });
      var bits = [];
      if (dog || rab) bits.push('سباق الأسبوع: الكلب ' + ar(dog) + ' · الأرنب ' + ar(rab));
      var cw = Object.keys(care);
      if (cw.length) bits.push('رعاية النهاردة: ' + cw.map(function (k) { return whoIs(k) + ' ' + care[k]; }).join(' · '));
      race.textContent = bits.join(' — ');
      race.classList.toggle('hidden', !bits.length);
    }).catch(function () { race.classList.add('hidden'); });
  }

  /* سيلفي كوكو: صورة بإطاره الحالي وتنزل PNG */
  function petSelfie() {
    var btn = $('#petselfie'); if (!btn || !petRow) return;
    var st = petCalc(petRow);
    var frame = PETFRAME[st.face] || 'sit';
    btn.disabled = true; btn.textContent = 'بناخد الصورة…';
    var im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = function () {
      var W = 1080, H = 1080;
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var x = cv.getContext('2d');
      var g = x.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#1b1410'); g.addColorStop(1, '#0f0b09');
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      var pad = 90, box = 810, top = 140;
      x.save();
      x.beginPath();
      (x.roundRect ? x.roundRect(pad, top, box, box, 40) : x.rect(pad, top, box, box));
      x.clip();
      var s = Math.max(box / im.width, box / im.height);
      x.drawImage(im, pad + (box - im.width * s) / 2, top + (box - im.height * s) / 2, im.width * s, im.height * s);
      x.restore();
      x.strokeStyle = 'rgba(226,196,139,.6)'; x.lineWidth = 4;
      x.beginPath();
      (x.roundRect ? x.roundRect(pad, top, box, box, 40) : x.rect(pad, top, box, box));
      x.stroke();
      x.textAlign = 'center';
      x.fillStyle = '#e2c48b';
      x.font = '700 54px system-ui, "Segoe UI", Tahoma, sans-serif';
      x.fillText(petRow.name || 'كوكو', W / 2, 96);
      x.fillStyle = '#cbb79a';
      x.font = '400 30px system-ui, "Segoe UI", Tahoma, sans-serif';
      var d = new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
      x.fillText(d, W / 2, top + box + 78);
      cv.toBlob(function (blob) {
        btn.disabled = false; btn.textContent = 'سيلفي لكوكو';
        if (!blob) return;
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'koko-selfie-' + new Date().toISOString().slice(0, 10) + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
        toast('السيلفي نزل');
        if (me) {
          var sp = me.who + '/koko-' + Date.now() + '.png';
          sb.storage.from('media').upload(sp, blob, { contentType: 'image/png' }).then(function (r) {
            if (r && r.error) return;
            sb.from('photos').insert({ path: sp, who: me.who }).then(function (r2) {
              if (r2 && !r2.error) toast('والسيلفي اتحفظ في صورنا');
            });
          }).catch(function () {});
        }
      }, 'image/png');
    };
    im.onerror = function () {
      btn.disabled = false; btn.textContent = 'سيلفي لكوكو';
      toast('مقدرناش ناخد الصورة');
    };
    im.src = './media/cat-sit.webp';
  }

  /* شهادة تقدير لكوكو — من أرقامه الحقيقية */
  function petCert() {
    var btn = $('#petcert'); if (!btn || !petRow) return;
    var st = petCalc(petRow);
    var lvl = petRow.level || 1, xp = petRow.xp || 0;
    btn.disabled = true; btn.textContent = 'بنكتبها…';
    var W = 1080, H = 760;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    x.fillStyle = '#15100d'; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(226,196,139,.55)'; x.lineWidth = 6;
    (x.roundRect ? x.roundRect(40, 40, W - 80, H - 80, 28) : x.rect(40, 40, W - 80, H - 80)); x.stroke();
    x.strokeStyle = 'rgba(226,196,139,.25)'; x.lineWidth = 2;
    (x.roundRect ? x.roundRect(58, 58, W - 116, H - 116, 22) : x.rect(58, 58, W - 116, H - 116)); x.stroke();
    x.textAlign = 'center';
    x.fillStyle = '#e2c48b';
    x.font = '700 56px system-ui, "Segoe UI", Tahoma, sans-serif';
    x.fillText('شهادة تقدير', W / 2, 175);
    x.fillStyle = '#cbb79a';
    x.font = '400 28px system-ui, "Segoe UI", Tahoma, sans-serif';
    x.fillText('لأنه أحسن حاجة في اليوم', W / 2, 225);
    x.fillStyle = '#f3e8d8';
    x.font = '700 64px system-ui, "Segoe UI", Tahoma, sans-serif';
    x.fillText(petRow.name || 'كوكو', W / 2, 335);
    var d = new Date();
    var lines = [
      'المستوى ' + ard(lvl) + ' · ' + ard(xp) + ' نقطة',
      (isFinite(st.fullness) ? 'شبعان ' + ard(st.fullness) + '٪' : 'شبعان —') + ' · ' +
      (isFinite(st.mood) ? 'مزاجه ' + ard(st.mood) + '٪' : 'مزاجه —'),
      (petRow.last_by ? 'آخر واحد اهتم بيه: ' + (UID_SLUG[petRow.last_by] || petRow.last_by) : '')
    ];
    x.fillStyle = '#cbb79a';
    x.font = '400 32px system-ui, "Segoe UI", Tahoma, sans-serif';
    lines.forEach(function (t, i) { if (t) x.fillText(t, W / 2, 420 + i * 52); });
    x.fillStyle = 'rgba(226,196,139,.5)';
    x.fillRect(W / 2 - 90, H - 190, 180, 2);
    x.fillStyle = '#9c8b7d';
    x.font = '400 26px system-ui, "Segoe UI", Tahoma, sans-serif';
    x.fillText(d.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' }), W / 2, H - 140);
    cv.toBlob(function (blob) {
      btn.disabled = false; btn.textContent = 'شهادة تقدير';
      if (!blob) return;
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'koko-cert-' + new Date().toISOString().slice(0, 7) + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('الشهادة نزلت');
    }, 'image/png');
  }

  /* ضيف النهاردة: الكلب أو الأرنب بييجي كل كام يوم ويطلب أكل */
  var GUESTS = [
    { who: 'الكلب', want: 'عضمه', line: 'واقف على الباب وبصّ في الأكل' },
    { who: 'الأرنب', want: 'جزرة', line: 'قعد جنب كوكو ومستني حاجة حلوة' }
  ];
  function paintGuest() {
    var card = $('#guestcard'); if (!card) return;
    var d = new Date();
    var dayIdx = Math.floor(d.getTime() / 86400000);
    if (dayIdx % 3 !== 0) { card.classList.add('hidden'); return; }
    var g = GUESTS[dayIdx % GUESTS.length];
    var today = d.toISOString().slice(0, 10);
    var served = '';
    try { served = store('mb-guest') || ''; } catch (e) {}
    card.classList.remove('hidden');
    $('#gctitle').textContent = 'ضيف النهاردة: ' + g.who;
    $('#gcwhen').textContent = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    var btn = $('#gcserve');
    if (served === today) {
      $('#gctext').textContent = g.who + ' أكل ونام مبسوط.';
      btn.disabled = true; btn.textContent = 'تم';
    } else {
      $('#gctext').textContent = g.who + ' ' + g.line + ' — عايز ' + g.want + '.';
      btn.disabled = false; btn.textContent = 'قدّمله ' + g.want;
      btn.onclick = function () {
        if (!petRow) { toast('كوكو لسه بيحمّل'); return; }
        btn.disabled = true;
        var st = petCalc(petRow);
        var xp = (petRow.xp || 0) + 8;
        logAct('guest', 'pet', g.who);
        setTimeout(loadPetLog, 900);
        var row = {
          xp: xp, level: 1 + Math.floor(xp / 50),
          mood: clamp((isFinite(st.mood) ? st.mood : 50) + 12, 0, 100),
          last_by: me.who, last_action: 'guest', updated_at: new Date().toISOString()
        };
        petRow = Object.assign({}, petRow, row);
        paintPet();
        sb.from('pet').update(row).eq('id', 1).then(function (r) {
          if (r && r.error) { toast('مش عارفين نسجلها'); btn.disabled = false; return; }
          try { store('mb-guest', today); } catch (e) {}
          $('#gctext').textContent = g.who + ' أكل ونام مبسوط.';
          btn.textContent = 'تم';
          toast('الضيف شبع ✦');
        });
      };
    }
  }

  function petMed() {
    if (!petRow) return;
    var st = petCalc(petRow);
    var row = {
      last_fed: new Date().toISOString(),
      mood: clamp((isFinite(st.mood) ? st.mood : 50) + 8, 0, 100),
      xp: (petRow.xp || 0) + 2,
      last_by: me.who, last_action: 'med', updated_at: new Date().toISOString()
    };
    row.level = 1 + Math.floor(row.xp / 50);
    petRow = Object.assign({}, petRow, row);
    paintPet();
    logAct('med', 'pet', '');
    setTimeout(loadPetLog, 900);
    sb.from('pet').update(row).eq('id', 1).then(function (r) {
      if (r && r.error) { toast('مش عارفين نسجلها'); return; }
      toast('كوكو بقى أحسن ✦');
    });
  }

  function petAct(action) {
    if (!petRow) return;
    var st = petCalc(petRow);
    var xp = (petRow.xp || 0) + (action === 'eat' ? 6 : 10);
    var row = {
      hunger: action === 'eat' ? clamp(st.fullness + 30, 0, 100) : clamp(st.fullness - 6, 0, 100),
      mood: action === 'eat' ? clamp(st.mood + 6, 0, 100) : clamp(st.mood + 28, 0, 100),
      xp: xp,
      level: 1 + Math.floor(xp / 50),
      last_face: action === 'eat' ? 'eat' : 'play',
      last_face_at: new Date().toISOString(),
      last_by: me.who,
      last_action: action,
      updated_at: new Date().toISOString()
    };
    var dnow = new Date().toDateString();
    var fedWas = petRow.last_fed && new Date(petRow.last_fed).toDateString() === dnow;
    var playWas = petRow.last_played && new Date(petRow.last_played).toDateString() === dnow;
    if (action === 'eat') row.last_fed = new Date().toISOString(); else row.last_played = new Date().toISOString();
    var fedNow = action === 'eat' ? true : fedWas;
    var playNow = action === 'play' ? true : playWas;
    if (fedNow && playNow && !(fedWas && playWas)) {
      row.xp = (row.xp || 0) + 10;
      row.level = 1 + Math.floor(row.xp / 50);
      setTimeout(function () { toast('مهمة النهاردة خلصت ✦ +١٠'); }, 450);
    }
    petRow = Object.assign({}, petRow, row);
    paintPet();
    logAct(action, 'pet', '');
    setTimeout(loadPetLog, 900);
    sb.from('pet').update(row).eq('id', 1).then(function (r) {
      if (r.error) toast('مش عارف أوصل');
    });
  }

  function giftDay() { return new Date().toDateString(); }
  function giftDone() { try { return localStorage.getItem('koko-gift') === giftDay(); } catch (e) { return false; } }
  function paintGift() {
    var b = $('#giftbtn'); if (!b) return;
    b.classList.toggle('done', giftDone());
    b.setAttribute('aria-label', giftDone() ? 'الهدية اتفتحت النهاردة' : 'هدية النهاردة');
  }
  function giftOpen() {
    if (!petRow) return;
    if (giftDone()) { toast('هديتك النهاردة اتفتحت — استنى بكرة'); return; }
    try { localStorage.setItem('koko-gift', giftDay()); } catch (e) {}
    var st = petCalc(petRow);
    var xp = (petRow.xp || 0) + 6;
    var row = { xp: xp, level: 1 + Math.floor(xp / 50), mood: clamp(st.mood + 6, 0, 100), last_face: 'happy', last_face_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    petRow = Object.assign({}, petRow, row);
    paintPet(); paintGift();
    if (window.__kokoPlay) window.__kokoPlay('pounce');
    toast('فتحت هدية النهاردة ✦ +٦');
    sb.from('pet').update(row).eq('id', 1).then(function (r) { if (r.error) toast('مش عارف أوصل'); });
  }

  function petRename() {
    var form = $('#petnameform');
    form.classList.remove('hidden');
    $('#petnameinput').focus();
  }

  function petSaveName() {
    var v = ($('#petnameinput').value || '').trim();
    if (!v) return;
    petRow.name = v;
    paintPet();
    $('#petnameform').classList.add('hidden');
    sb.from('pet').update({ name: v }).eq('id', 1).then(function () { toast('اسمه بقى ' + v); });
  }

  var DQ = [
    'إيه أول حاجة لاحظتها في %S% أول مرة شفتها؟',
    'إيه أكتر حاجة %S% بتعملها وبتضحّكك؟',
    'إيه أول حاجة نفسك تعملوها مع بعض أول ما تتقابلوا؟',
    'إيه أكتر أغنية بقت ليكوا إنت الاتنين؟',
    'لو %S% طلبت منك حاجة دلوقتي، نفسك تطلب إيه؟',
    'إيه أول حاجة هتعملها في بيتكوا؟',
    'إيه أكتر ذكرى بينكوا نفسك ترجع ليها؟',
    'إيه الحاجة اللي نفسك تقولها ل%S% ومقولتهاش؟',
    'إيه أحلى كلام سمعته منها؟',
    'إيه أحلى حاجة في يومك مع %S%؟',
    'لو سافرنا بكرة، تختار فين وليه؟',
    'إيه أكلة نفسك تاكلها من إيدها؟',
    'إيه أول حاجة هتشتريها ل%S% لما الدنيا تتظبط؟',
    'إيه اللي بتعمله %S% وانت بتحبه من غير ما تقولها؟',
    'إيه اللي بيفرق بينكوا وبين أي اتنين تانيين؟',
    'إيه أكتر وقت بتحس فيه إنك محتاجها جنبك؟',
    'إيه الحاجة اللي %S% علمتك إياها؟',
    'إيه أول حاجة هتقولها لو شفتها دلوقتي حالًا؟',
    'إيه الحلم اللي نفسك تحكيه ليها بس لسه مخبي؟',
    'إيه أكتر حاجة بتعملها وبتفتكرها على طول؟',
    'إيه الذكرى اللي متعلقة بأغنية «كلام الناس»؟',
    'إيه أكتر حاجة بتخليك تفتكر يوم ٨ يناير؟',
    'لو كتبت رسالة ل%S% بعد عشر سنين، هتبدأها بإيه؟',
    'إيه الحاجة اللي نفسك تعرفها عنك ومقولتهاش لحد؟',
    'إيه اللي بتحبه في صوتها؟',
    'إيه اللي نفسك تعمله عشان تفرّحها النهاردة؟',
    'إيه أكتر لحظة حسيت فيها إنك محظوظ؟',
    'إيه اللي بتخفيه عن الناس وعايز تقوله ليها بس؟',
    'إيه تفصيلة صغيرة فيها بتلاحظها ومحدش لاحظها؟',
    'إيه اللحظة اللي نفسك تعيشها تاني؟',
    'إيه حاجة صغيرة عملتهالك ومتوقعتهاش؟',
    'إيه الحاجة اللي نفسك تتعلموها سوا؟',
    'إيه أكتر حاجة بتطمنك عليها؟',
    'إيه أحلى تعليق سمعته عنكوا؟',
    'إيه اللي هتعمله أول يوم تتقابلوا فيه بعد الغياب؟',
    'إيه الحاجة اللي بتحس إنها بتفهمها من غير كلام؟',
    'إيه أكتر وقت بتوحشك فيه؟',
    'إيه أكتر ذكرى من يوم ١٣ سبتمبر؟',
    'إيه اللي بتحبه في ضحكتها؟',
    'إيه الحاجة اللي بتخاف تنساها؟',
    'إيه الكلام اللي نفسك تسمعه منها كل يوم؟',
    'إيه أول حاجة عملتها وانت متوتر وعملتها عشانها؟'
  ];

  /* ---------- daily question ---------- */
  var DQ_F = [
    ['%S%', '%A%'], ['إيدها', 'إيده'], ['ضحكتها', 'ضحكته'], ['صوتها', 'صوته'],
    ['بتلاحظها', 'بتلاحظيه'], ['تفرّحها', 'تفرّحه'], ['محتاجها', 'محتاجه'], ['بتفهمها', 'بتفهمه'],
    ['تطمنك عليها', 'تطمنك عليه'], ['بتفتكرها', 'بتفتكره'], ['شفتها', 'شُفته'], ['فيها', 'فيه'],
    ['ليها', 'ليه'], ['منها', 'منه'], ['عليها', 'عليه'], ['وانت بتحبه', 'وانتي بتحبيه'],
    ['بتحبه', 'بتحبيه'], ['بتضحّكك', 'بتضحّكك'], ['تختار', 'تختاري'], ['تاكلها', 'تاكليها'],
    ['هتعملها', 'هتعمليها'], ['هتقولها', 'هتقوليها'], ['كتبت رسالة', 'كتبتي رسالة'],
    ['هتبدأها', 'هتبدأيها'], ['تعمله عشان', 'تعمليه عشان'], ['عايز تقوله', 'عايزة تقوليه'],
    ['حسيت', 'حسيتي'], ['محظوظ', 'محظوظة'], ['سمعته', 'سمعتيه'], ['هتعمله أول', 'هتعمليه أول'],
    ['بتحس إنها', 'بتحس إنه'], ['بتحس', 'بتحسي'], ['لاحظتها', 'لاحظتيها'],
    ['حسيتي فيه', 'حسيتي فيها'], ['وانت متوتر وعملتها عشانها', 'وانتي متوترة وعملتيها عشانه'],
    ['من غير ما تقولها', 'من غير ما تقوليه']
  ];
  function dqText(q) {
    var t = String(q || '');
    if (!me || me.who === 'abouda') return fillNames(t);
    for (var i = 0; i < DQ_F.length; i++) t = t.split(DQ_F[i][0]).join(DQ_F[i][1]);
    return fillNames(t);
  }
  var dqDay = '', dqRows = [], dqQuestion = '';

  function todayKey() { return dayKey(new Date()); }

  function dqPick() {
    var start = new Date('2026-07-01T00:00:00');
    var idx = Math.floor((Date.now() - start.getTime()) / 86400000) % DQ.length;
    if (idx < 0) idx = 0;
    return DQ[idx];
  }

  function loadDq() {
    dqDay = todayKey();
    dqQuestion = dqText(dqPick());
    $('#dqq').textContent = dqQuestion;
    $('#dqday').textContent = new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    sb.from('dq').select('who,answer').eq('day', dqDay).then(function (r) {
      dqRows = r.data || [];
      paintDq();
    });
  }

  function paintDq() {
    var mine = dqRows.find(function (x) { return x.who === me.who; });
    var theirs = dqRows.find(function (x) { return x.who !== me.who; });
    $('#dqbody').classList.toggle('hidden', !!mine);
    var box = $('#dqanswers');
    if (mine && theirs) {
      box.classList.remove('hidden');
      box.innerHTML = '<div class="a"><div class="w">' + NAMES[me.who] + '</div><div class="t">' + esc(mine.answer) + '</div></div>' +
        '<div class="a"><div class="w">' + NAMES[theirs.who] + '</div><div class="t">' + esc(theirs.answer) + '</div></div>';
      $('#dqlock').textContent = 'اتفتح، دي إجابتكوا إنتوا الاتنين';
    } else if (mine) {
      box.classList.remove('hidden');
      box.innerHTML = '<div class="a mine"><div class="w">إجابتك · مقفولة</div><div class="t">' + esc(mine.answer) + '</div></div>';
      $('#dqlock').innerHTML = byActor(other, 'مستني إجابته', 'مستني إجابتها') + '… <button id="dqnudge" style="color:var(--gold);text-decoration:underline;font-size:12px">' + byActor(other, 'فكّره', 'فكّرها') + '</button>';
      var nb = $('#dqnudge');
      if (nb) nb.addEventListener('click', function () {
        send('سؤال النهاردة مستنيك: ' + dqQuestion, 'dq');
        toast(g('فكّرتها', 'فكّرته'));
      });
    } else {
      box.classList.add('hidden');
      $('#dqlock').textContent = theirs ? (byActor(other, 'هو جاوب', 'هي جاوبت') + '، وإجابته مقفولة لحد ما ' + g('تجاوب', 'تجاوبي')) : 'محدش جاوب لسه. إجابتك مقفولة لحد ما ' + g('هما يجاوبوا', 'تجاوبي');
    }
  }

  function saveDq() {
    var v = ($('#dqin').value || '').trim();
    if (!v) { toast('اكتب حاجة الأول'); return; }
    sb.from('dq').insert({ day: dqDay, who: me.who, answer: v }).then(function (r) {
      if (r.error) { toast('مش عارف أحفظ'); return; }
      dqRows = dqRows.filter(function (x) { return x.who !== me.who; }).concat([{ who: me.who, answer: v }]);
      $('#dqin').value = '';
      paintDq();
      toast('اتقفلت ✓');
    });
  }

  /* ---------- squeeze (الشاااكيت) ---------- */
  var actx = null;
  function chime() {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var now = actx.currentTime;
      var notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function (f, i) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = i === 3 ? 'sine' : 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, now + i * 0.075);
        g.gain.exponentialRampToValueAtTime(0.16, now + i * 0.075 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 0.5);
        o.connect(g); g.connect(actx.destination);
        o.start(now + i * 0.075); o.stop(now + i * 0.075 + 0.55);
      });
    } catch (e) {}
  }

  function confetti(el) {
    var r = el.getBoundingClientRect();
    var colors = ['#e2c48b', '#c9576b', '#f4e8d5', '#cfa76b', '#ffd9df'];
    for (var i = 0; i < 26; i++) {
      var c = document.createElement('i');
      c.className = 'conf';
      c.style.left = (r.left + r.width / 2 + (Math.random() * 120 - 60)) + 'px';
      c.style.top = (r.top + 10) + 'px';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--cx', (Math.random() * 200 - 100) + 'px');
      c.style.setProperty('--cy', (60 + Math.random() * 180) + 'px');
      c.style.setProperty('--cr', (Math.random() * 720 - 360) + 'deg');
      document.body.appendChild(c);
      (function (n) { setTimeout(function () { n.remove(); }, 1600); })(c);
    }
  }

  function dayKey(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

  function paintStreak() {
    var days = {};
    msgs.forEach(function (m) { if (m.kind === 'squeeze') days[dayKey(new Date(m.created_at))] = 1; });
    var n = 0, d = new Date();
    if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
    while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    $('#sqstreak').textContent = n > 1 ? 'شاااكيت ' + arCount(n, '', 'يومين', 'أيام', 'يوم') + ' ورا بعض' : (days[dayKey(new Date())] ? 'النهاردة اشتغلت' : '');
  }

  function squeeze() {
    var b = $('#sqbtn');
    b.classList.add('pop'); setTimeout(function () { b.classList.remove('pop'); }, 620);
    chime(); confetti(b);
    if (navigator.vibrate) { try { navigator.vibrate([15, 30, 15]); } catch (e) {} }
    var lines = ['الشااااااااكيت', fillNames('شااااكيت يا %S%'), 'الشااااااكيت ♥', 'شاااااكيت'];
    send(lines[Math.floor(Math.random() * lines.length)], 'squeeze');
    $('#sqnote').textContent = g('وصلتلها ♥', 'وصلتله ♥');
    setTimeout(function () { $('#sqnote').textContent = g('دوس عليها، وشوف هتقولك إيه', 'دوسي عليها، وشوفي هيقولك إيه'); }, 2600);
  }

  /* ---------- نسخة احتياطية ---------- */
  /* ---------- سجل التعديلات + أرقام حكايتنا ---------- */
  var TBL_AR = { messages: 'رسالة', photos: 'صورة', memories: 'ذكرى', places: 'مكان', firsts: 'أول مرة',
    outings: 'خرجة', diary: 'يوميات', story: 'محطة', gear: 'حاجة في الجهاز', guests: 'معزوم',
    countdowns: 'مناسبة', watch: 'فيلم', home: 'حاجة في البيت', pins: 'تثبيت', strokes: 'رسمة' };
  var ACT_AR = { add: 'زوّد', del: 'شال', edit: 'عدّل' };
  function logAct(act, tbl, note) {
    try {
      sb.from('audit').insert({ who: me && me.who, uid: me && me.id, act: act, tbl: tbl, note: note || '' })
        .then(function () {}).catch(function () {});
    } catch (e) {}
  }
  function agoShort(iso) {
    var d = Date.now() - new Date(iso).getTime();
    if (!(d >= 0)) return '';
    if (d < 60000) return 'دلوقتي';
    var m = Math.floor(d / 60000); if (m < 60) return 'من ' + arCount(m, 'دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة');
    var h = Math.floor(m / 60); if (h < 24) return 'من ' + arCount(h, 'ساعة واحدة', 'ساعتين', 'ساعات', 'ساعة');
    var dd = Math.floor(h / 24); return dd === 1 ? 'إمبارح' : 'من ' + arCount(dd, 'يوم واحد', 'يومين', 'أيام', 'يوم');
  }
  var auditDone = false;
  function loadAudit() {
    var box = $('#aulist'); if (!box) return;
    if (auditDone) return; auditDone = true;
    box.innerHTML = '<div class="album-empty">بجيب السجل…</div>';
    sb.from('audit').select('who,act,tbl,note,at').order('at', { ascending: false }).limit(30).then(function (r) {
      if (r.error) { box.innerHTML = '<div class="album-empty">السجل مش جاهز دلوقتي</div>'; return; }
      var rows = r.data || [];
      if (!rows.length) { box.innerHTML = '<div class="album-empty">لسه مفيش حركات مسجلة</div>'; return; }
      box.innerHTML = rows.map(function (x) {
        var what = x.note ? esc(x.note) : (TBL_AR[x.tbl] || x.tbl || 'حاجة');
        return '<div class="au-row"><b>' + esc(whoIs(x.who)) + ' ' + (ACT_AR[x.act] || x.act) + ' ' + what + '</b><span>' + agoShort(x.at) + '</span></div>';
      }).join('');
    }).catch(function () { box.innerHTML = '<div class="album-empty">السجل مش جاهز دلوقتي</div>'; });
  }
  /* النصوص واللينكات الخاصة بتيجي من الداتابيز بعد الدخول، مش من الصفحة */
  /* ترتيب البيت: الحالة → العداد واليوميات → المناسبات → كوكو → المشاعر → وحشتيني */
  function homeOrder() {
    var home = document.getElementById('v-home');
    if (!home) return;
    var gToday = home.querySelector('.grp[data-grp="today"]');
    var gHouse = home.querySelector('.grp[data-grp="house"]');
    if (!gToday) return;
    var gb = gToday.querySelector('.grp-b');
    if (!gb) return;
    var byId = function (id) { return document.getElementById(id); };
    var pet = home.querySelector('.card.petcard');
    var miss = home.querySelector('.card.miss');
    var order = [
      byId('dycard'), home.querySelector('.card.counter'), home.querySelector('.cdhead'), byId('cds'), byId('cdf'),
      pet, byId('mocard'), miss, byId('onthisday')
    ];
    order.forEach(function (el) { if (el && el.parentNode) gb.appendChild(el); });
    Array.prototype.slice.call(gb.children).forEach(function (el) {
      if (order.indexOf(el) === -1) gb.appendChild(el);
    });
    if (gHouse) {
      var hb = gHouse.querySelector('.grp-b');
      var hm = byId('home');
      if (hb && hm && hm.parentNode !== hb) hb.insertBefore(hm, hb.firstChild);
    }
  }

  function loadTexts() {
    sb.from('app_texts').select('k,v').then(function (r) {
      if (r.error || !r.data) return;
      var T = {};
      r.data.forEach(function (x) { T[x.k] = x.v; });
      if (T.name_abouda) NAMES.abouda = T.name_abouda;
      if (T.name_shosho) NAMES.shosho = T.name_shosho;
      var a = $('#spbtn'), i = $('#spimg');
      if (a && T.spotify_url) a.setAttribute('href', T.spotify_url);
      if (i && T.spotify_cover) i.setAttribute('src', T.spotify_cover);
      Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
        var v = T[el.getAttribute('data-t')];
        if (v) el.textContent = v;
      });
      if (me) { me.name = pname(me.who); paintGreeting(); }
      if (typeof paintSlots === 'function') { try { paintSlots(); } catch (e) {} }
    }).catch(function () {});
  }

  function loadStats() {
    var box = $('#stgrid'); if (!box) return;
    var T = [['messages', 'رسالة'], ['photos', 'صورة'], ['memories', 'ذكرى'], ['places', 'مكان'],
      ['firsts', 'أول مرة'], ['outings', 'خرجة'], ['diary', 'يوم كتبتوا فيه']];
    var jobs = T.map(function (t) {
      return sb.from(t[0]).select('*', { count: 'exact', head: true })
        .then(function (r) { return (r && typeof r.count === 'number') ? r.count : null; })
        .catch(function () { return null; });
    });
    Promise.all(jobs).then(function (vals) {
      var st = new Date(CFG.start || '2026-07-01T00:00:00');
      var days = Math.max(0, Math.floor((Date.now() - st.getTime()) / 86400000));
      var html = '<div class="yg"><b>' + ard(days) + '</b><span>يوم مع بعض</span></div>';
      T.forEach(function (t, i) {
        if (vals[i] === null) return;
        html += '<div class="yg"><b>' + ard(vals[i]) + '</b><span>' + t[1] + '</span></div>';
      });
      box.innerHTML = html;
    });
  }

  function restoreFrom(file) {
    var st = $('#restorest');
    function say(t) { if (st) st.textContent = t; }
    var fr = new FileReader();
    fr.onload = function () {
      var obj;
      try { obj = JSON.parse(String(fr.result)); } catch (e) { say('الملف مش نسخة صالحة'); return; }
      if (!obj || obj.app !== 'ما بينّا' || !obj.data) { say('الملف ده مش نسخة من التطبيق'); return; }
      var tables = Object.keys(obj.data).filter(function (t) { return Array.isArray(obj.data[t]) && obj.data[t].length; });
      var rows = tables.reduce(function (a, t) { return a + obj.data[t].length; }, 0);
      if (!rows) { say('النسخة فاضية'); return; }
      var ok = window.confirm('هيتم استرجاع ' + rows + ' صف في ' + tables.length + ' جدول من نسخة ' + String(obj.exported_at || '').slice(0, 10) + '.\nالنسخة الحالية هتتغطى. تكمل؟');
      if (!ok) { say('اتلغى'); return; }
      say('برجّع… (0/' + rows + ')');
      var done = 0, failed = [];
      function chunk(arr, n) { var out = []; for (var i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; }
      var jobs = tables.map(function (t) {
        var parts = chunk(obj.data[t], 200);
        return parts.reduce(function (p, part) {
          return p.then(function () {
            return sb.from(t).upsert(part, { onConflict: 'id' }).then(function (r) {
              if (r.error) failed.push(t); else done += part.length;
              say('برجّع… (' + done + '/' + rows + ')');
            }).catch(function () { failed.push(t); });
          });
        }, Promise.resolve());
      });
      Promise.all(jobs).then(function () {
        var uniq = failed.filter(function (v, i, a) { return a.indexOf(v) === i; });
        say(uniq.length ? ('اترجّع ' + done + ' صف · جداول ما اترجعتش: ' + uniq.join('، ')) : ('اترجّع ' + done + ' صف في ' + tables.length + ' جدول — تمام'));
        toast(uniq.length ? 'الاسترجاع خلص مع شوية جداول' : 'الاسترجاع خلص');
        setTimeout(function () { location.reload(); }, 1600);
      });
    };
    fr.onerror = function () { say('مقدرتش أقرا الملف'); };
    fr.readAsText(file);
  }

  function exportAll() {
    var btn = $('#exportbtn'), st = $('#exportst');
    if (btn) { btn.disabled = true; }
    if (st) st.textContent = 'بجمع الحاجات…';
    var tables = ['messages', 'photos', 'letters', 'dayline', 'dq', 'jar', 'jar_answers', 'lists',
      'countdowns', 'story', 'profiles', 'diary', 'quiz', 'answers', 'truce', 'watch', 'places',
      'moments', 'media', 'gear', 'budget', 'strokes', 'home', 'guests', 'pins', 'pet', 'outings',
      'memories', 'firsts', 'coupons', 'challenge', 'radio', 'needs'];
    var out = { app: 'ما بينّا', exported_at: new Date().toISOString(), who: me && me.who, data: {} };
    var jobs = tables.map(function (t) {
      return sb.from(t).select('*').then(function (r) { out.data[t] = (r && r.data) || []; })
        .catch(function () { out.data[t] = null; });
    });
    Promise.all(jobs).then(function () {
      var rows = 0, got = 0;
      tables.forEach(function (t) { if (out.data[t]) { got++; rows += out.data[t].length; } });
      out.counts = { tables: got, rows: rows };
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var d = new Date();
      a.href = url;
      a.download = 'mabayna-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      if (st) st.textContent = 'نزلت: ' + arCount(rows, 'سطر واحد', 'سطرين', 'سطور', 'سطر') + ' من ' + arCount(got, 'جدول واحد', 'جدولين', 'جداول', 'جدول') + '. الصور نفسها في التخزين الخاص، ومساراتها جوه الملف.';
      if (btn) btn.disabled = false;
    }).catch(function () {
      if (st) st.textContent = 'مش عارف أعمل النسخة دلوقتي';
      if (btn) btn.disabled = false;
    });
  }

  /* ---------- قايمة الجهاز ---------- */
  var gearWho = 'abouda';
  function money(n) { return Math.round(Number(n) || 0).toLocaleString('en-US') + ' ج.م'; }
  /* ---------- ميزانية الفرح والحصالة ---------- */
  var budGoal = 0, budTarget = 0;
  function budSet(id, txt) { var e = $(id); if (e) e.textContent = txt; }
  function budBar(id, part, whole) {
    var e = $(id); if (!e) return;
    var pct = whole > 0 ? Math.max(0, Math.min(100, (part / whole) * 100)) : 0;
    e.style.width = pct.toFixed(1) + '%';
  }
  function loadBudget() {
    if (!$('#budget')) return;
    sb.from('budget').select('id,kind,amount,created_at').order('created_at', { ascending: false }).then(function (r) {
      var rows = (r && r.data) || [];
      var g = rows.filter(function (x) { return x.kind === 'goal'; })[0];
      var t = rows.filter(function (x) { return x.kind === 'target'; })[0];
      budGoal = g ? Number(g.amount) || 0 : 0;
      budTarget = t ? Number(t.amount) || 0 : 0;
      var saved = rows.filter(function (x) { return x.kind === 'saved'; })
        .reduce(function (s, x) { return s + (Number(x.amount) || 0); }, 0);
      var bg = $('#budgoal'); if (bg) bg.textContent = budGoal ? 'السقف: ' + money(budGoal) : 'حدد سقف الميزانية';
      var bt = $('#pigtarget'); if (bt) bt.textContent = budTarget ? 'الهدف: ' + money(budTarget) : 'حدد هدف الحصالة';
      var bf = $('#budfill'); if (bf && bf.parentNode) bf.parentNode.classList.toggle('off', !budGoal);
      var pf = $('#pigfill'); if (pf && pf.parentNode) pf.parentNode.classList.toggle('off', !budTarget);
      budSet('#pigsaved', money(saved));
      budSet('#pigleft', budTarget ? 'فاضل ' + money(Math.max(0, budTarget - saved)) : '');
      budBar('#pigfill', saved, budTarget);
      sb.from('gear').select('price,paid').then(function (g2) {
        var rs = (g2 && g2.data) || [], paid = 0, all = 0;
        rs.forEach(function (x) { var p = Number(x.price) || 0; all += p; if (x.paid) paid += p; });
        budSet('#budpaid', money(paid));
        budSet('#budheld', money(all - paid));
        budSet('#budrest', budGoal ? money(Math.max(0, budGoal - all)) : '—');
        budBar('#budfill', all, budGoal);
        budWarn(all, budGoal);
      });
    });
  }
  /* تنبيه مرة واحدة في اليوم لما نقرب من سقف الميزانية */
  function budWarn(all, goal) {
    if (!goal || all < goal * 0.8) return;
    var k = 'mb-budwarn', day = new Date().toDateString();
    try { if (store(k) === day) return; store(k, day); } catch (e) {}
    var pct = Math.round((all / goal) * 100);
    toast(all >= goal ? 'تعدّيتم سقف الميزانية — ' + ar(pct) + '٪' : 'اقتربتم من سقف الميزانية — ' + ar(pct) + '٪');
  }
  function budUpsert(kind, amount) {
    sb.from('budget').select('id').eq('kind', kind).order('created_at', { ascending: false }).limit(1).then(function (r) {
      var row = (r && r.data && r.data[0]) || null;
      if (row) sb.from('budget').update({ amount: amount }).eq('id', row.id).then(loadBudget);
      else sb.from('budget').insert({ kind: kind, amount: amount }).then(loadBudget);
    });
  }
  function askAmount(label, cur) {
    var v = window.prompt(label, cur ? String(cur) : '');
    if (v === null) return null;
    var n = Number(String(v).replace(/[^0-9.]/g, ''));
    return isNaN(n) ? null : n;
  }
  function wireBudget() {
    var bg = $('#budgoal');
    if (bg) bg.addEventListener('click', function () {
      var n = askAmount('سقف ميزانية الفرح (بالجنيه)', budGoal);
      if (n !== null) budUpsert('goal', n);
    });
    var bt = $('#pigtarget');
    if (bt) bt.addEventListener('click', function () {
      var n = askAmount('هدف الحصالة (بالجنيه)', budTarget);
      if (n !== null && n > 0) budUpsert('target', n);
    });
    var pa = $('#pigadd');
    if (pa) pa.addEventListener('click', function () {
      var el = $('#pigamt'); var n = Number(el && el.value) || 0;
      if (!(n > 0)) return;
      sb.from('budget').insert({ kind: 'saved', amount: n, who: me && me.who }).then(function () {
        if (el) el.value = ''; loadBudget();
      });
    });
    var pi = $('#pigamt');
    if (pi) pi.addEventListener('keydown', function (e) { if (e.key === 'Enter' && pa) pa.click(); });
  }

  /* ---------- المعازيم ---------- */
  var gstSide = 'abouda';
  function loadGuests() {
    if (!$('#guests')) return;
    sb.from('guests').select('id,name,side,cnt,status,created_at').order('created_at', { ascending: true }).then(function (r) {
      var rows = (r && r.data) || [], all = 0, yes = 0, pend = 0;
      rows.forEach(function (g) {
        var c = Number(g.cnt) || 0; all += c;
        if (g.status === 'yes') yes += c; else if (g.status === 'pending') pend += c;
      });
      var set = function (id, t) { var e = $(id); if (e) e.textContent = t; };
      set('#gstall', ar(all)); set('#gstyes', ar(yes)); set('#gstpend', ar(pend));
      var box = $('#gstlist'); if (!box) return;
      if (!rows.length) { box.innerHTML = '<div class="gear-empty">لسه مفيش معازيم — ابدأ ضيف أول اسم</div>'; return; }
      box.innerHTML = rows.map(function (g) {
        var cls = g.status === 'yes' ? ' yes' : g.status === 'no' ? ' no' : '';
        var lbl = g.status === 'yes' ? 'جاي' : g.status === 'no' ? 'مش جاي' : 'لسه';
        return '<div class="gst-row' + cls + '">' +
          '<span class="nm">' + esc(g.name) + '</span>' +
          '<span class="cn">' + ar(Number(g.cnt) || 1) + ' أفراد</span>' +
          '<span class="sd">' + (g.side === 'shosho' ? pname('shosho') : pname('abouda')) + '</span>' +
          '<button class="st" data-st="' + g.id + '">' + lbl + '</button>' +
          '<button class="rm" data-grm="' + g.id + '">\u00d7</button></div>';
      }).join('');
      Array.prototype.forEach.call(box.querySelectorAll('[data-st]'), function (b) {
        b.addEventListener('click', function () {
          var id = Number(b.getAttribute('data-st'));
          var g = rows.filter(function (x) { return Number(x.id) === id; })[0]; if (!g) return;
          var nx = g.status === 'pending' ? 'yes' : g.status === 'yes' ? 'no' : 'pending';
          sb.from('guests').update({ status: nx }).eq('id', id).then(loadGuests);
        });
      });
      Array.prototype.forEach.call(box.querySelectorAll('[data-grm]'), function (b) {
        b.addEventListener('click', function () {
          logAct('del', 'guests', 'معزوم');
          sb.from('guests').delete().eq('id', Number(b.getAttribute('data-grm'))).then(loadGuests);
        });
      });
    });
  }
  function addGuest() {
    var n = ($('#gstname') && $('#gstname').value || '').trim();
    if (!n) return;
    var c = Number($('#gstcnt') && $('#gstcnt').value) || 1;
    if (c < 1) c = 1;
    logAct('add', 'guests', 'معزوم: ' + n);
    sb.from('guests').insert({ name: n, cnt: c, side: gstSide, status: 'pending' }).then(function () {
      $('#gstname').value = ''; $('#gstcnt').value = ''; loadGuests();
    });
  }
  function wireGuests() {
    if (!$('#guests')) return;
    var sb2 = $('#gstside');
    if (sb2) sb2.addEventListener('click', function () {
      gstSide = gstSide === 'abouda' ? 'shosho' : 'abouda';
      sb2.textContent = gstSide === 'abouda' ? pname('abouda') : pname('shosho');
      sb2.setAttribute('data-side', gstSide);
    });
    var ab = $('#gstadd'); if (ab) ab.addEventListener('click', addGuest);
    var nm = $('#gstname'); if (nm) nm.addEventListener('keydown', function (e) { if (e.key === 'Enter') addGuest(); });
  }

  /* ---------- أسئلة قبل الجواز ---------- */
  var QS = {
    money: ['مين هيمسك مصاريف البيت؟','لو حد فينا احتاج فلوس من التاني، نتعامل إزاي؟','هنحوش قد إيه كل شهر؟','لو الفلوس قلّت، إيه أول حاجة هنقصّها؟','نساعد أهلنا بفلوس؟ لحد فين؟'],
    work: ['لو شغل حد فينا طلب نقلة لمدينة تانية، نعمل إيه؟','لو شغل حد فينا واخد وقت أكبر من البيت، نتفق على إيه؟','نفسك حد فينا يبطّل شغل بعد الجواز؟','لو حصل خلاف على وقت الشغل، مين بيحكم؟','إيه حلمك في شغلك اللي نفسك توصله؟'],
    kids: ['عايزين نخلف بعد قد إيه؟','كام طفل نفسنا فيه؟','فيه أسلوب تربية معيّن متفقين عليه؟','لو الدكتور قال حاجة، مين بياخد القرار؟','هل نربّي بالضرب أبدًا؟'],
    family: ['هنزور أهلنا قد إيه؟','لو حد من الأهل دخل في خلاف بينا، نتعامل إزاي؟','حد من الأهل يعرف تفاصيل مشاكلنا؟','لو أهلنا طلبوا حاجة تزعّل التاني، نعمل إيه؟','هنقعد العيد فين؟']
  };
  var QCAT = { money: 'الفلوس', work: 'الشغل', kids: 'العيال', family: 'الأهل' };
  var qCat = 'money', qMap = {};
  function qAll() {
    var out = [];
    Object.keys(QS).forEach(function (c) { QS[c].forEach(function (t, i) { out.push({ key: c + '_' + i, cat: c, text: t }); }); });
    return out;
  }
  function loadAnswers() {
    if (!$('#questions')) return;
    sb.from('answers').select('qkey,who,body').then(function (r) {
      var rows = (r && r.data) || [];
      qMap = {};
      rows.forEach(function (x) { (qMap[x.qkey] = qMap[x.qkey] || {})[x.who] = x.body; });
      var meWho = (me && me.who) || 'abouda';
      var otherWho0 = meWho === 'abouda' ? 'shosho' : 'abouda';
      var otherName0 = otherWho0 === 'abouda' ? pname('abouda') : pname('shosho');
      var all = qAll(), done = 0, done2 = 0;
      all.forEach(function (q) {
        var e = qMap[q.key] || {};
        if ((e[meWho] || '').trim()) done++;
        if ((e[otherWho0] || '').trim()) done2++;
      });
      var pr = $('#qprog'); if (pr) pr.textContent = 'جاوبت ' + ar(done) + ' من ' + ar(all.length) + ' · ' + otherName0 + ' ' + ar(done2);
      paintQuestions();
    });
  }
  function paintQuestions() {
    var box = $('#qlist'); if (!box) return;
    var meWho = (me && me.who) || 'abouda';
    var otherWho = meWho === 'abouda' ? 'shosho' : 'abouda';
    var otherName = otherWho === 'abouda' ? pname('abouda') : pname('shosho');
    var list = QS[qCat] || [];
    box.innerHTML = list.map(function (t, i) {
      var key = qCat + '_' + i;
      var mine = (qMap[key] || {})[meWho] || '';
      var theirs = (qMap[key] || {})[otherWho] || '';
      return '<div class="q-item">' +
        '<div class="q-t">' + ar(i + 1) + '. ' + t + '</div>' +
        '<textarea class="q-a" data-q="' + key + '" rows="2" placeholder="اكتب إجابتك…">' + esc(mine) + '</textarea>' +
        '<div class="q-other">' + (theirs ? '<i>' + otherName + ':</i> ' + esc(theirs) : '<i>' + otherName + '</i> لسه مجاوبش') + '</div>' +
        '</div>';
    }).join('');
    Array.prototype.forEach.call(box.querySelectorAll('.q-a'), function (ta) {
      ta.addEventListener('blur', function () {
        var key = ta.getAttribute('data-q'), body = ta.value.trim();
        if (!body) return;
        sb.from('answers').upsert({ qkey: key, cat: qCat, who: meWho, body: body, updated_at: new Date().toISOString() }, { onConflict: 'qkey,who' }).then(function () {
          (qMap[key] = qMap[key] || {})[meWho] = body;
          var all = qAll(), done = 0, dn2 = 0;
          var ow = meWho === 'abouda' ? 'shosho' : 'abouda';
          var on = ow === 'abouda' ? pname('abouda') : pname('shosho');
          all.forEach(function (q) {
            var e = qMap[q.key] || {};
            if ((e[meWho] || '').trim()) done++;
            if ((e[ow] || '').trim()) dn2++;
          });
          var pr = $('#qprog'); if (pr) pr.textContent = 'جاوبت ' + ar(done) + ' من ' + ar(all.length) + ' · ' + on + ' ' + ar(dn2);
        });
      });
    });
  }
  function wireQuestions() {
    var tabs = $('#qtabs'); if (!tabs) return;
    Array.prototype.forEach.call(tabs.querySelectorAll('.qtab'), function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(tabs.querySelectorAll('.qtab'), function (x) { x.classList.remove('on'); });
        b.classList.add('on'); qCat = b.getAttribute('data-cat'); paintQuestions();
      });
    });
  }

  /* ---------- أماكننا ---------- */
  var plKind = 'been', plPick = null, plMode = false;
  /* إسقاط: ١° طول = 8 وحدات، ١° عرض = 8.96 وحدة (نسبة حقيقية) */
  var PL = { x0: 24.6, y0: 32.9, kx: 8.0, ky: 8.96 };
  function plXY(lat, lng) {
    return { x: (Number(lng) - PL.x0) * PL.kx, y: (PL.y0 - Number(lat)) * PL.ky };
  }
  function plLL(x, y) {
    return { lng: PL.x0 + x / PL.kx, lat: PL.y0 - y / PL.ky };
  }
  function loadPlaces() {
    if (!$('#places')) return;
    sb.from('places').select('id,name,kind,lat,lng,created_at').order('created_at', { ascending: true }).then(function (r) {
      var rows = (r && r.data) || [];
      var pc = $('#plcount'); if (pc) pc.textContent = arCount(rows.length, 'مكان واحد', 'مكانين', 'أماكن', 'مكان');
      var dots = $('#pldots');
      if (dots) {
        var pts = rows.filter(function (p) { return p.lat != null && p.lng != null; }).map(function (p) {
          var c = plXY(p.lat, p.lng);
          return { x: c.x, y: c.y, kind: p.kind };
        });
        /* لو نقطتين فوق بعض، فرّقهم شوية */
        for (var pass = 0; pass < 8; pass++) {
          var moved = false;
          for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) {
            var dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y;
            var d = Math.sqrt(dx * dx + dy * dy) || 0.01;
            if (d < 4.3) {
              var push = (4.3 - d) / 2 + 0.04, ux = dx / d, uy = dy / d;
              pts[i].x -= ux * push; pts[i].y -= uy * push;
              pts[j].x += ux * push; pts[j].y += uy * push;
              moved = true;
            }
          }
          if (!moved) break;
        }
        dots.innerHTML = pts.map(function (p) {
          return '<circle class="pl-dot ' + (p.kind === 'wish' ? 'wish' : 'been') + '" cx="' + p.x.toFixed(2) + '" cy="' + p.y.toFixed(2) + '" r="1.95"/>';
        }).join('');
      }
      var box = $('#pllist'); if (!box) return;
      if (!rows.length) { box.innerHTML = '<div class="gear-empty">لسه مفيش أماكن — ضيف أول مكان روحته أو نفسك فيه</div>'; return; }
      box.innerHTML = rows.map(function (p) {
        var ch = (p.name || '?').trim().charAt(0);
        return '<div class="pl-item">' +
          '<div class="pl-th">' + esc(ch) + '</div>' +
          '<div class="pl-tx"><b>' + esc(p.name) + '</b>' +
          '<i class="' + (p.kind === 'wish' ? 'wish' : 'been') + '">' + (p.kind === 'wish' ? 'نفسنا نروح' : 'روحنا') + '</i></div>' +
          '<button class="rm" data-plrm="' + p.id + '">\u00d7</button></div>';
      }).join('');
      Array.prototype.forEach.call(box.querySelectorAll('[data-plrm]'), function (b) {
        b.addEventListener('click', function () {
          logAct('del', 'places', 'مكان');
          sb.from('places').delete().eq('id', Number(b.getAttribute('data-plrm'))).then(loadPlaces);
        });
      });
    });
  }
  function plAdd() {
    var n = ($('#plname') && $('#plname').value || '').trim();
    if (!n) return;
    var row = { name: n, kind: plKind };
    if (plPick) { row.lat = plPick.lat; row.lng = plPick.lng; }
    sb.from('places').insert(row).then(function () {
      $('#plname').value = ''; plPick = null; plMode = false;
      var hint = $('#plhint'); if (hint) hint.textContent = '';
      var pb = $('#plpick'); if (pb) pb.classList.remove('on');
      loadPlaces();
    });
  }
  function wirePlaces() {
    var card = $('#places'); if (!card) return;
    var kb = $('#plkind');
    if (kb) kb.addEventListener('click', function () {
      plKind = plKind === 'been' ? 'wish' : 'been';
      kb.textContent = plKind === 'been' ? 'روحنا' : 'نفسنا نروح';
      kb.classList.toggle('wish', plKind === 'wish');
    });
    var pb = $('#plpick');
    if (pb) pb.addEventListener('click', function () {
      plMode = !plMode;
      pb.classList.toggle('on', plMode);
      var hint = $('#plhint');
      if (hint) hint.textContent = plMode ? 'دوس على الخريطة تحدد المكان' : '';
    });
    var map = $('#plmap');
    if (map) map.addEventListener('click', function (e) {
      if (!plMode) return;
      var sv = map.createSVGPoint(); sv.x = e.clientX; sv.y = e.clientY;
      var q = sv.matrixTransform(map.getScreenCTM().inverse());
      var ll = plLL(q.x, q.y), lng = ll.lng, lat = ll.lat;
      plPick = { lat: Math.round(lat * 1000) / 1000, lng: Math.round(lng * 1000) / 1000 };
      var hint = $('#plhint'); if (hint) hint.textContent = 'اتحدد ✓ (' + plPick.lat + ', ' + plPick.lng + ')';
      var dots = $('#pldots');
      if (dots) {
        var o = document.getElementById('pltmp');
        if (!o) { o = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); o.id = 'pltmp'; o.setAttribute('r', '2.6'); o.setAttribute('class', 'pl-dot tmp'); dots.appendChild(o); }
        var c = plXY(plPick.lat, plPick.lng);
        o.setAttribute('cx', c.x.toFixed(2)); o.setAttribute('cy', c.y.toFixed(2));
      }
    });
    var ab = $('#pladd'); if (ab) ab.addEventListener('click', plAdd);
    var nm = $('#plname'); if (nm) nm.addEventListener('keydown', function (e) { if (e.key === 'Enter') plAdd(); });
  }

  function loadGear() {
    sb.from('gear').select('id,name,price,who,paid,created_at').order('created_at', { ascending: true }).then(function (r) {
      var list = $('#gearlist'); if (!list) return;
      var rows = (r && r.data) || [];
      if (!rows.length) {
        list.innerHTML = '<div class="gear-empty">لسه مفيش حاجة — ابدأ ضيف أول حاجة</div>';
        $('#geartot').textContent = money(0);
        return;
      }
      var total = 0, paid = 0;
      var html = rows.map(function (g) {
        var p = Number(g.price) || 0;
        total += p; if (g.paid) paid += p;
        return '<div class="gear-row' + (g.paid ? ' done' : '') + '" data-id="' + g.id + '">' +
          '<button class="ck" data-ck="' + g.id + '">✓</button>' +
          '<div class="gbody">' +
            '<span class="nm">' + esc(g.name) + '</span>' +
            '<span class="gsub">' +
              '<span class="wh">' + (g.who === 'shosho' ? pname('shosho') : g.who === 'abouda' ? pname('abouda') : 'الاثنين') + '</span>' +
              '<span class="pr">' + (p ? Math.round(p).toLocaleString('en-US') + ' ج.م' : '—') + '</span>' +
            '</span>' +
          '</div>' +
          '<button class="rm" data-rm="' + g.id + '">×</button>' +
          '</div>';
      }).join('');
      list.innerHTML = html;
      $('#geartot').textContent = money(total) + (paid ? ' · اتدفع ' + money(paid) : '');
      Array.prototype.forEach.call(list.querySelectorAll('[data-ck]'), function (b) {
        b.addEventListener('click', function () {
          var id = Number(b.getAttribute('data-ck'));
          var row = rows.filter(function (x) { return x.id === id; })[0];
          sb.from('gear').update({ paid: !(row && row.paid) }).eq('id', id).then(function () { loadGear(); });
        });
      });
      Array.prototype.forEach.call(list.querySelectorAll('[data-rm]'), function (b) {
        b.addEventListener('click', function () {
          logAct('del', 'gear', 'حاجة من الجهاز');
          sb.from('gear').delete().eq('id', Number(b.getAttribute('data-rm'))).then(function () { loadGear(); });
        });
      });
    });
  }
  function addGear() {
    var nm = ($('#gearname').value || '').trim();
    if (!nm) { toast('اكتب اسم الحاجة'); return; }
    var pr = Number($('#gearprice').value) || 0;
    logAct('add', 'gear', 'جهاز: ' + nm);
    sb.from('gear').insert({ name: nm, price: pr, who: gearWho, paid: false }).then(function (r) {
      if (r.error) { toast('مش عارف أضيف'); return; }
      $('#gearname').value = ''; $('#gearprice').value = '';
      loadGear();
    });
  }

  /* ---------- countdowns ---------- */
  function nextOccasion(c) {
    var d = new Date(c.at + 'T00:00:00');
    var today = new Date(); today.setHours(0, 0, 0, 0);
    if (c.yearly) {
      d.setFullYear(today.getFullYear());
      if (d.getTime() < today.getTime()) d.setFullYear(today.getFullYear() + 1);
    }
    return d;
  }
  function loadCountdowns() {
    sb.from('countdowns').select('id,title,at,created_by,yearly,note').then(function (r) {
      if (!r.data) return;
      var rows = r.data.map(function (c) {
        var d = nextOccasion(c);
        return { c: c, d: d, days: Math.round((d.getTime() - new Date().setHours(0, 0, 0, 0)) / 86400000) };
      }).sort(function (a, b) { return a.days - b.days; });
      var html = '';
      var extra = Math.max(0, rows.length - 2);
      rows.slice(0, 2).forEach(function (x) {
        var c = x.c, days = x.days;
        var when = x.d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
        var unit = days === 0 ? 'النهاردة' : days === 1 ? 'بكرة' : 'يوم';
        html += '<div class="cd' + (days === 0 ? ' today' : '') + '">' +
          (c.created_by === me.who ? '<button class="del" data-cd="' + c.id + '">×</button>' : '') +
          '<div class="n">' + (days === 0 ? '♥' : ar(days)) + '</div>' +
          '<div class="u">' + unit + '</div>' +
          '<div class="t">' + esc(c.title) + '</div>' +
          '<div class="d">' + esc(when) + (c.yearly ? ' · كل سنة' : '') + '</div>' +
          (c.note ? '<div class="nt">' + esc(c.note) + '</div>' : '') +
          '</div>';
      });
      if (extra) html += '<div class="cd more"><div class="t">و' + ar(extra) + ' كمان</div><div class="d">في «المناسبات»</div></div>';
      $('#cds').innerHTML = html || '<div class="cd"><div class="t">لسه مفيش مناسبة</div></div>';
      /* تذكير بالمناسبات القريبة */
      var soon = rows.filter(function (x) { return x.days >= 0 && x.days <= 7; })[0];
      var rEl = $('#remind');
      if (rEl) {
        if (soon) {
          var du = soon.days === 0 ? 'النهاردة' : soon.days === 1 ? 'بكرة' : 'فاضل ' + arCount(soon.days, '', 'يومين', 'أيام', 'يوم');
          var dstr = soon.d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
          rEl.innerHTML = '<span class="rm-ic">✦</span>' +
            '<span class="rm-tx"><b>' + esc(soon.c.title) + '</b>' +
            '<i>' + du + ' · ' + esc(dstr) + '</i></span>' +
            '<span class="rm-go">جهّز</span>';
          rEl.classList.remove('hidden');
        } else {
          rEl.innerHTML = '';
          rEl.classList.add('hidden');
        }
      }
      Array.prototype.forEach.call(document.querySelectorAll('#cds .del'), function (b) {
        b.addEventListener('click', function (e) {
          e.stopPropagation();
          var id = Number(b.getAttribute('data-cd'));
          logAct('del', 'countdowns', 'مناسبة');
          sb.from('countdowns').delete().eq('id', id).then(function () { loadCountdowns(); });
        });
      });
    });
  }

  var cdYearly = false;
  function addCountdown() {
    $('#cdf').classList.toggle('hidden');
    if (!$('#cdf').classList.contains('hidden')) $('#cdtitle').focus();
  }

  function saveCountdown() {
    var t = ($('#cdtitle').value || '').trim();
    var d = $('#cddate').value;
    if (!t) { toast('اكتب بنعدّ لإيه'); return; }
    if (!d) { toast('اختار التاريخ'); return; }
    sb.from('countdowns').insert({ title: t, at: d, created_by: me.who, yearly: cdYearly }).then(function (r) {
      if (r.error) { toast('مش عارف أضيف'); return; }
      $('#cdtitle').value = ''; $('#cddate').value = '';
      cdYearly = false; $('#cdyear').classList.remove('on');
      $('#cdf').classList.add('hidden');
      loadCountdowns();
    });
  }

  /* ---------- story timeline ---------- */
  var tlPath = null;
  function loadStory() {
    sb.from('story').select('id,at,title,note,sort,img').order('sort', { ascending: true }).then(function (r) {
      if (!r.data) return;
      var html = '';
      r.data.forEach(function (s) {
        var when = s.at ? new Date(s.at + 'T00:00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }) : 'قبل كل حاجة';
        html += '<div class="tl"><div class="when">' + esc(when) + '</div><div class="what">' + esc(s.title) + '</div>' +
          (s.note ? '<div class="sub2">' + esc(s.note) + '</div>' : '') +
          (s.img ? '<img class="tl-photo" loading="lazy" decoding="async" alt="" data-tl="' + esc(s.img) + '">' : '') +
          '<button class="tl-rm" data-tlrm="' + s.id + '" aria-label="شيل المحطة">\u00d7</button></div>';
      });
      var box = $('#timeline');
      box.innerHTML = html || '<div class="gear-empty">لسه مفيش محطات — ابدأ من أول يوم ليكم</div>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-tl]'), function (im) {
        signedUrl(im.getAttribute('data-tl')).then(function (u) { if (u) im.src = u; });
      });
      Array.prototype.forEach.call(box.querySelectorAll('[data-tlrm]'), function (b) {
        b.addEventListener('click', function () {
          logAct('del', 'story', 'محطة');
          sb.from('story').delete().eq('id', Number(b.getAttribute('data-tlrm'))).then(loadStory);
        });
      });
      $('#storycount').textContent = arCount(r.data.length, 'محطة واحدة', 'محطتين', 'محطات', 'محطة');
    });
  }
  function tlHint() {
    var h = $('#tldhint'), d = (($('#tldate') || {}).value || '').trim();
    if (!h) return;
    if (!d) { h.textContent = ''; return; }
    h.textContent = new Date(d + 'T00:00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function tlAdd() {
    var t = ($('#tltitle').value || '').trim();
    if (!t) { toast('اكتب اسم المحطة'); return; }
    var d = ($('#tldate').value || '').trim();
    var note = ($('#tlnote').value || '').trim();
    var row = { title: t, note: note || null, at: d || null, sort: d ? Number(d.replace(/-/g, '')) : 99999999, img: tlPath || null };
    sb.from('story').insert(row).then(function (r) {
      if (r.error) { toast('المحطة مازادتش'); return; }
      $('#tltitle').value = ''; $('#tlnote').value = ''; $('#tldate').value = '';
      $('#tlfile').value = ''; tlPath = null;
      var pb = $('#tlpick'); if (pb) { pb.classList.remove('ok'); pb.textContent = '+ صورة'; }
      loadStory(); toast('زادت في حكايتنا');
    });
  }
  function wireTimeline() {
    var pb = $('#tlpick'), fi = $('#tlfile');
    var dt = $('#tldate');
    if (dt && !dt.value) { var n = new Date(); dt.value = n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2); }
    if (dt) { dt.addEventListener('input', tlHint); dt.addEventListener('change', tlHint); tlHint(); }
    if (pb && fi) {
      pb.addEventListener('click', function () { fi.click(); });
      fi.addEventListener('change', function () {
        var f = fi.files && fi.files[0];
        if (!f) return;
        pb.textContent = 'بيرفع…';
        compress(f, 1400).then(function (b) {
          if (!b) { pb.textContent = '+ صورة'; toast('الصورة مش راضية تترفع'); return; }
          var path = me.who + '/tl-' + Date.now() + '.jpg';
          return sb.storage.from('media').upload(path, b, { contentType: 'image/jpeg', upsert: false }).then(function (r) {
            if (r.error) { pb.textContent = '+ صورة'; toast('الصورة مبعتتش'); return; }
            tlPath = path; pb.textContent = '\u2713 الصورة جاهزة'; pb.classList.add('ok');
          });
        });
      });
    }
    var sv = $('#tlsave'); if (sv) sv.addEventListener('click', tlAdd);
  }

  /* ---------- برطمان المواقف الحلوة ---------- */
  function jarOpenDay() { var n = new Date(); return n.getMonth() === 11 && n.getDate() >= 31; }
  function jarDaysLeft() {
    var n = new Date(), end = new Date(n.getFullYear(), 11, 31);
    return Math.max(0, Math.ceil((end - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000));
  }
  function paintSlips(n) {
    var g = $('#jarslips'); if (!g) return;
    var show = Math.min(n, 9), out = '';
    var spots = [[30, 100], [44, 103], [58, 99], [36, 90], [52, 92], [66, 94], [42, 80], [58, 82], [50, 70]];
    for (var i = 0; i < show; i++) {
      var s = spots[i], rot = (i % 2 ? -8 : 7) + (i * 3 % 5);
      out += '<rect class="jar-slip" x="' + s[0] + '" y="' + s[1] + '" width="16" height="9" rx="2" transform="rotate(' + rot + ' ' + (s[0] + 8) + ' ' + (s[1] + 4.5) + ')"/>';
    }
    g.innerHTML = out;
  }
  function loadMoments() {
    var box = $('#jarmomlist'); if (!box) return;
    sb.from('moments').select('id,text,who,created_at').order('created_at', { ascending: false }).then(function (r) {
      var rows = (r && r.data) || [];
      var c = $('#jarmomcount'); if (c) c.textContent = arCount(rows.length, 'موقف واحد', 'موقفين', 'مواقف', 'موقف');
      paintSlips(rows.length);
      var open = jarOpenDay();
      var st = $('#jarmomstate'), card = $('#sweetjar');
      if (card) card.classList.toggle('open', open);
      if (st) {
        if (!rows.length) st.textContent = 'لسه فاضي — حط أول موقف حلو';
        else if (open) st.textContent = 'البرطمان اتفتح — ' + arCount(rows.length, 'موقف', 'موقفين', 'مواقف', 'موقف') + ' مستنيينك';
        else st.textContent = 'بيتفتح ٣١ ديسمبر — فاضل ' + arCount(jarDaysLeft(), 'يوم', 'يومين', 'أيام', 'يوم');
      }
      if (!open) { box.innerHTML = ''; return; }
      if (!rows.length) { box.innerHTML = '<div class="gear-empty">البرطمان فاضي — أول موقف حلو يبدأ من هنا</div>'; return; }
      box.innerHTML = rows.map(function (m) {
        var d = m.created_at ? new Date(m.created_at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) : '';
        return '<div class="jarmom"><div class="jarmom-t">' + esc(m.text) + '</div>' +
          '<div class="jarmom-m">' + esc(whoIs(m.who)) + ' · ' + esc(d) + '</div></div>';
      }).join('');
    });
  }
  function jarAdd() {
    var inp = $('#jarmomin'), t = ((inp && inp.value) || '').trim();
    if (!t) { toast('اكتب الموقف الأول'); return; }
    sb.from('moments').insert({ text: t, who: me.who }).then(function (r) {
      if (r.error) { toast('الموقف مادخلش'); return; }
      inp.value = ''; loadMoments(); toast('دخل البرطمان');
    });
  }
  function wireJar() {
    var b = $('#jarmomsave'); if (b) b.addEventListener('click', jarAdd);
    var i = $('#jarmomin'); if (i) i.addEventListener('keydown', function (e) { if (e.key === 'Enter') jarAdd(); });
  }

  /* ---------- في اليوم ده من سنة ---------- */
  function otdYears(n) {
    var y = new Date().getFullYear(), out = [];
    for (var i = 1; i <= n; i++) out.push(y - i);
    return out;
  }
  function otdRange(y, m, d) {
    var p2 = function (v) { return ('0' + v).slice(-2); };
    var s = y + '-' + p2(m) + '-' + p2(d) + 'T00:00:00';
    return { from: s, to: s.slice(0, 10) + 'T23:59:59' };
  }
  var UID_SLUG = { '56d56d06-6f05-444c-833f-c7e06f96a67d': 'shosho', '398f92bd-e722-4e4c-92a9-504ac2c8f7ab': 'abouda' };
  function otdMonthRange(y, m) {
    var p2 = function (v) { return ('0' + v).slice(-2); };
    var last = new Date(y, m, 0).getDate();
    return { from: y + '-' + p2(m) + '-01T00:00:00', to: y + '-' + p2(m) + '-' + p2(last) + 'T23:59:59',
             dfrom: y + '-' + p2(m) + '-01', dto: y + '-' + p2(m) + '-' + p2(last) };
  }
  function otdJobs(y, m, d, monthMode) {
    var r = monthMode ? otdMonthRange(y, m) : (function () {
      var e = otdRange(y, m, d); e.dfrom = e.from.slice(0, 10); e.dto = e.from.slice(0, 10); return e;
    })();
    var lim = monthMode ? 2 : 3;
    return [
      sb.from('photos').select('id,path,who,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(lim),
      sb.from('story').select('*').gte('at', r.dfrom).lte('at', r.dto),
      sb.from('moments').select('id,text,who,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(lim),
      sb.from('diary').select('*').gte('day', r.dfrom).lte('day', r.dto).limit(lim)
    ];
  }
  function otdCollect(res, y, monthMode) {
    var ph = (res[0] && res[0].data) || [], st = (res[1] && res[1].data) || [];
    var mo = (res[2] && res[2].data) || [], dy = (res[3] && res[3].data) || [];
    var items = [], photos = [];
    st.forEach(function (s) {
      items.push({ t: s.title || 'محطة في حكايتنا', s: 'محطة في حكايتنا', d: s.at });
      if (s.img) photos.push({ path: s.img });
    });
    mo.forEach(function (m2) { items.push({ t: m2.text, s: whoIs(m2.who), d: (m2.created_at || '').slice(0, 10) }); });
    dy.forEach(function (e) {
      var who = whoIs(UID_SLUG[e.uid] || 'shosho');
      var line = e.best || e.did || e.hardest;
      if (line) items.push({ t: line, s: 'سطر النهاردة · ' + who, d: e.day });
    });
    ph.forEach(function (p) { photos.push({ path: p.path }); });
    return { y: y, items: items, photos: photos, n: items.length + photos.length, monthMode: monthMode };
  }
  function otdDraw(groups) {
    var box = $('#otdbody'); if (!box) return;
    var total = 0, html = '';
    groups.forEach(function (g) {
      if (!g.n) return;
      total += g.n;
      html += '<div class="otd-year"><span class="otd-y">' + ar(g.y) + '</span><div class="otd-items">';
      g.items.forEach(function (it) {
        html += '<div class="otd-it"><b>' + esc(it.t) + '</b><i>' + esc(it.s) + (g.monthMode ? ' · نفس الشهر' : '') + '</i></div>';
      });
      html += '</div></div>';
      g.photos.forEach(function (p) {
        html += '<div class="otd-year"><span class="otd-y">' + ar(g.y) + '</span><div class="otd-items">' +
          '<img class="otd-ph" loading="lazy" decoding="async" alt="" data-otd="' + esc(p.path) + '"></div></div>';
      });
    });
    var c = $('#otdcount'); if (c) c.textContent = total ? arCount(total, 'ذكرى واحدة', 'ذكرتين', 'ذكريات', 'ذكرى') : '';
    var ti = $('#otdtitle');
    if (ti) ti.textContent = groups[0] && groups[0].monthMode ? 'في الشهر ده من سنة' : 'في اليوم ده من سنة';
    var card = $('#onthisday');
    if (card) card.classList.toggle('hidden', !total);
    box.innerHTML = html;
    Array.prototype.forEach.call(box.querySelectorAll('[data-otd]'), function (im) {
      signedUrl(im.getAttribute('data-otd')).then(function (u) { if (u) im.src = u; });
    });
  }
  function loadOnThisDay() {
    var box = $('#otdbody'); if (!box) return;
    var now = new Date(), m = now.getMonth() + 1, d = now.getDate();
    var years = otdYears(3), jobs = [];
    years.forEach(function (y) { jobs = jobs.concat(otdJobs(y, m, d, false)); });
    Promise.all(jobs).then(function (res) {
      var groups = years.map(function (y, i) { return otdCollect(res.slice(i * 4, i * 4 + 4), y, false); });
      var total = groups.reduce(function (a, g) { return a + g.n; }, 0);
      if (total) { otdDraw(groups); return; }
      /* مفيش حاجة في نفس اليوم؟ نجيب نفس الشهر من السنين اللي فاتت */
      var jobs2 = [];
      years.forEach(function (y) { jobs2 = jobs2.concat(otdJobs(y, m, d, true)); });
      return Promise.all(jobs2).then(function (res2) {
        var g2 = years.map(function (y, i) { return otdCollect(res2.slice(i * 4, i * 4 + 4), y, true); });
        var tot2 = g2.reduce(function (a, g) { return a + g.n; }, 0);
        if (tot2) { otdDraw(g2); return; }
        var card = $('#onthisday'); if (card) card.classList.add('hidden');
        box.innerHTML = '<div class="gear-empty">لسه مفيش حاجة محفوظة من الشهر ده في سنة فاتت</div>';
      });
    }).catch(function () {
      var card2 = $('#onthisday'); if (card2) card2.classList.add('hidden');
      box.innerHTML = '<div class="gear-empty">مش قادرين نجيب ذكريات النهاردة دلوقتي</div>';
    });
  }

  /* ---------- ألبوم الذكريات ---------- */
  var ALBUM = { open: false, filter: 'all', items: [], q: '', day: '', rand: '', r30: false, asc: false };
  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function albDate(iso) {
    var d = new Date(String(iso || '') + 'T12:00:00');
    if (isNaN(d.getTime())) return String(iso || '');
    return ard(d.getDate()) + ' ' + MONTHS_AR[d.getMonth()] + ' ' + String(d.getFullYear()).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; });
  }
  function openAlbum() { ALBUM.open = true; ALBUM.day = ''; ALBUM.r30 = false; ALBUM.asc = false; var bsr = $('#albSort'); if (bsr) { bsr.classList.remove('on'); bsr.textContent = 'الأقدم الأول'; } var b30 = $('#alb30'); if (b30) b30.classList.remove('on'); var dd = $('#albDay'); if (dd) dd.value = ''; var db2 = $('#albDayBtn'); if (db2) { db2.textContent = 'يوم معين'; db2.classList.remove('on'); } var dx2 = $('#albDayX'); if (dx2) dx2.classList.add('hidden'); $('#albumWrap').classList.add('on'); loadAlbum(); }
  function closeAlbum() {
    ALBUM.open = false;
    $('#albumWrap').classList.remove('on');
    $('#memSheet').classList.remove('on');
  }
  function loadAlbum() {
    var list = $('#albumList'); if (!list) return;
    list.innerHTML = '<div class="album-empty">بنجيب ذكرياتك…</div>';
    Promise.all([
      sb.from('memories').select('*').order('at', { ascending: false }).limit(200),
      sb.from('story').select('*'),
      sb.from('photos').select('id,path,who,created_at').order('created_at', { ascending: false }).limit(120),
      sb.from('moments').select('id,text,who,created_at').order('created_at', { ascending: false }).limit(120),
      sb.from('diary').select('*').order('day', { ascending: false }).limit(120)
    ]).then(function (res) {
      var items = [];
      ((res[0] && res[0].data) || []).forEach(function (m) {
        items.push({ id: m.id, kind: 'memories', at: m.at, title: m.title || '', note: m.note || '', place: m.place || '', photo: m.photo || '', who: m.who || '' });
      });
      ((res[1] && res[1].data) || []).forEach(function (s2) {
        if (!s2.at) return;
        items.push({ kind: 'story', at: s2.at, title: s2.title || 'محطة في حكايتنا', note: '', place: '', photo: s2.img || '', who: '' });
      });
      ((res[2] && res[2].data) || []).forEach(function (p) {
        items.push({ kind: 'photos', at: String(p.created_at || '').slice(0, 10), title: '', note: '', place: '', photo: p.path || '', who: p.who || '' });
      });
      ((res[3] && res[3].data) || []).forEach(function (m2) {
        items.push({ kind: 'moments', at: String(m2.created_at || '').slice(0, 10), title: m2.text || '', note: '', place: '', photo: '', who: m2.who || '' });
      });
      ((res[4] && res[4].data) || []).forEach(function (e) {
        var line = e.best || e.did || e.hardest; if (!line) return;
        items.push({ kind: 'diary', at: e.day, title: line, note: '', place: '', photo: '', who: UID_SLUG[e.uid] || '' });
      });
      items.sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); });
      ALBUM.items = items;
      drawAlbum();
    }).catch(function () {
      list.innerHTML = '<div class="album-empty">مش قادرين نجيب الذكريات دلوقتي</div>';
    });
  }
  function drawAlbum() {
    var list = $('#albumList'); if (!list) return;
    var f = ALBUM.filter;
    var q = String(ALBUM.q || '').trim().toLowerCase();
    var day = ALBUM.day || '';
    var items = ALBUM.items.filter(function (i) {
      if (f === 'abouda' || f === 'shosho') { if (String(i.who || '') !== f) return false; }
      else if (f !== 'all' && i.kind !== f) return false;
      if (day && String(i.at || '').slice(0, 10) !== day) return false;
      if (ALBUM.r30) { var lim = dayKey(new Date(Date.now() - 30 * 86400000)); if (String(i.at || '').slice(0, 10) < lim) return false; }
      if (!q) return true;
      var hay = [i.title, i.note, i.place, albDate(i.at), String(i.at || '')].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
    if (ALBUM.asc) items = items.slice().reverse();
    var c = $('#albumCount');
    if (c) c.textContent = items.length ? arCount(items.length, 'ذكرى واحدة', 'ذكرتين', 'ذكريات', 'ذكرى') : '';
    var inc = items.filter(function (i) {
      return i.kind === 'memories' && i.id && String(i.title || '').trim() && !String(i.note || '').trim() && !String(i.place || '').trim();
    });
    ALBUM.inc = inc;
    if (!items.length) {
      list.innerHTML = q
        ? '<div class="album-empty-q">مفيش ذكرى فيها «' + esc(q) + '» — جرّب كلمة تانية</div>'
        : (day ? '<div class="album-empty">مفيش حاجة محفوظة في ' + albDate(day) + '</div>'
        : (f === 'abouda' || f === 'shosho' ? '<div class="album-empty">مفيش حاجة لسه باسم ' + esc(whoIs(f)) + '</div>'
        : '<div class="album-empty">لسه مفيش ذكريات هنا. دوس «ضيف ذكرى» وابدأ بأول واحدة — هتظهر على طول.</div>'));
      return;
    }
    var html = '';
    /* أكتر مكان رحنا له */
    if (f === 'all' && !q && !day && !ALBUM.r30) {
      var pc = {}, best = '', bn = 0;
      ALBUM.items.forEach(function (i) {
        var pl = String(i.place || '').trim(); if (!pl) return;
        pc[pl] = (pc[pl] || 0) + 1;
        if (pc[pl] > bn) { bn = pc[pl]; best = pl; }
      });
      if (bn >= 2) html += '<div class="mem-top"><span>أكتر مكان رحنا له</span><b>' + esc(best) + '</b><i>' + arCount(bn, 'مرة', 'مرتين', 'مرات', 'مرة') + '</i></div>';
      var nPl = Object.keys(pc).length, nPh = ALBUM.items.filter(function (i) { return !!i.photo; }).length;
      if (ALBUM.items.length >= 3) html += '<div class="mem-stats"><span>' + arCount(ALBUM.items.length, 'ذكرى', 'ذكرتين', 'ذكريات', 'ذكرى') + '</span><span>' + arCount(nPl, 'مكان واحد', 'مكانين', 'أماكن', 'مكان') + '</span><span>' + arCount(nPh, 'صورة واحدة', 'صورتين', 'صور', 'صورة') + '</span></div>';
    }
    /* ذكرى اليوم: نفس الذكرى للاتنين في نفس اليوم */
    if (f === 'all' && !q && !day && items.length > 1) {
      var pool = items.filter(function (i) { return String(i.title || '').trim() || String(i.note || '').trim(); });
      if (pool.length > 1) {
        var k = dayKey(new Date()), h = 0;
        for (var z = 0; z < k.length; z++) h = (h * 31 + k.charCodeAt(z)) >>> 0;
        var pick = pool[h % pool.length];
        ALBUM.today = pick;
        html += '<div class="mem-day"><span class="md-k">ذكرى اليوم</span>' +
          '<div class="mem-d">' + albDate(pick.at) + (pick.who ? ' · ' + esc(whoIs(pick.who)) : '') + '</div>' +
          (pick.title ? '<b>' + esc(pick.title) + '</b>' : '') +
          (pick.note ? '<p>' + esc(pick.note) + '</p>' : '') +
          (pick.place ? '<span class="mem-place">' + esc(pick.place) + '</span>' : '') + '</div>';
      }
    }
    if (inc.length && f === 'all' && !q && !day) {
      html += '<div class="mem-inc"><span>' + arCount(inc.length, 'ذكرى ناقصة واحدة', 'ذكرتين ناقصين', 'ذكريات ناقصة', 'ذكرى ناقصة') + ' — عنوان من غير حكاية ولا مكان</span><button type="button" data-inc="1">كمّلها</button></div>';
    }
    var lastMon = '';
    items.forEach(function (i) {
      var dstr = String(i.at || '').slice(0, 7);
      if (dstr && dstr !== lastMon) {
        lastMon = dstr;
        var mp = dstr.split('-');
        html += '<div class="mem-month">' + MONTHS_AR[(+mp[1] || 1) - 1] + ' ' + String(mp[0]).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }) + '</div>';
      }
      html += '<div class="mem' + (ALBUM.rand && i === ALBUM.rand ? ' rand' : '') + '">' +
        (i.kind === 'memories' && i.id ? '<button class="mem-edit" type="button" data-edit="' + esc(i.id) + '" aria-label="عدّل الذكرى">✎</button>' : '') +
        (i.photo ? '<img class="mem-ph" loading="lazy" alt="" data-alb="' + esc(i.photo) + '">' : '') +
        '<div class="mem-tx"><div class="mem-d">' + albDate(i.at) + (i.who ? ' · ' + esc(whoIs(i.who)) : '') + '</div>' +
        (i.title ? '<b>' + esc(i.title) + '</b>' : '') +
        (i.note ? '<p>' + esc(i.note) + '</p>' : '') +
        (i.place ? '<span class="mem-place">' + esc(i.place) + '</span>' : '') +
        '</div></div>';
    });
    list.innerHTML = html;
    Array.prototype.forEach.call(list.querySelectorAll('[data-alb]'), function (im) {
      signedUrl(im.getAttribute('data-alb')).then(function (u) { if (u) im.src = u; });
    });
    if (ALBUM.rand) {
      var rEl = list.querySelector('.mem.rand');
      if (rEl && rEl.scrollIntoView) rEl.scrollIntoView({ block: 'center' });
    }
  }
  /* ذكرى عشوائية: اختار ذكرى من كل اللي محفوظ ومن غير ما تكرر آخر واحدة */
  function albumRandom() {
    var pool = (ALBUM.items || []).filter(function (i) { return String(i.title || '').trim() || String(i.note || '').trim(); });
    if (!pool.length) { toast('لسه مفيش ذكريات'); return; }
    var pick = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && ALBUM.rand && pick === ALBUM.rand) pick = pool[(pool.indexOf(pick) + 1) % pool.length];
    ALBUM.rand = pick;
    ALBUM.filter = 'all'; ALBUM.q = ''; ALBUM.day = ''; ALBUM.r30 = false;
    var b30 = $('#alb30'); if (b30) b30.classList.remove('on');
    var qq = $('#albumQ'); if (qq) qq.value = '';
    var dd = $('#albDay'); if (dd) dd.value = '';
    var db = $('#albDayBtn'); if (db) { db.textContent = 'يوم معين'; db.classList.remove('on'); }
    var dx = $('#albDayX'); if (dx) dx.classList.add('hidden');
    Array.prototype.forEach.call(document.querySelectorAll('#albumChips .achip[data-f]'), function (c) { c.classList.toggle('on', c.getAttribute('data-f') === 'all'); });
    drawAlbum();
  }

  /* تصدير الذكريات: ملف HTML جاهز يتفتح في أي متصفح ويتطبع */
  function exportAlbum() {
    var btn = $('#albumExp'); if (!btn) return;
    var items = (ALBUM.items || []).slice();
    if (!items.length) { toast('لسه مفيش ذكريات تصدّرها'); return; }
    btn.disabled = true; btn.textContent = 'بنحضّر…';
    var photos = items.filter(function (i) { return i.photo; });
    Promise.all(photos.map(function (i) {
      return signedUrl(i.photo).then(function (u) { return { i: i, u: u || '' }; }).catch(function () { return { i: i, u: '' }; });
    })).then(function (links) {
      var map = {};
      links.forEach(function (l) { map[l.i.photo] = l.u; });
      var html = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<title>ذكرياتنا</title><style>' +
        'body{background:#14100e;color:#f3e8d8;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;margin:0;padding:28px 18px 60px}' +
        'h1{font-size:22px;color:#e2c48b;margin:0 0 6px}p.sub{color:#9c8b7d;font-size:13px;margin:0 0 26px}' +
        '.m{border:1px solid rgba(226,196,139,.22);border-radius:16px;padding:14px;margin:0 0 14px;background:rgba(255,255,255,.03);page-break-inside:avoid}' +
        '.d{color:#c8a97a;font-size:12px;margin-bottom:6px}.t{font-size:16px;margin:0 0 6px}' +
        '.n{font-size:14px;line-height:1.7;color:#e8dcc9;margin:0}.p{display:inline-block;margin-top:8px;font-size:12px;color:#9c8b7d}' +
        'img{width:100%;max-width:420px;border-radius:12px;margin-top:10px;display:block}' +
        '@media print{body{background:#fff;color:#111}.m{border-color:#ddd}.d{color:#8a6a3a}}' +
        '</style></head><body><h1>ذكرياتنا</h1><p class="sub">' + esc(ar(items.length)) + ' ذكرى · اتصرّدت ' +
        esc(new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })) + '</p>';
      items.forEach(function (i) {
        html += '<div class="m"><div class="d">' + esc(albDate(i.at)) + (i.who ? ' · ' + esc(whoIs(i.who)) : '') + '</div>' +
          (i.title ? '<h2 class="t">' + esc(i.title) + '</h2>' : '') +
          (i.note ? '<p class="n">' + esc(i.note) + '</p>' : '') +
          (i.place ? '<span class="p">' + esc(i.place) + '</span>' : '') +
          (i.photo && map[i.photo] ? '<img src="' + esc(map[i.photo]) + '" alt="">' : '') + '</div>';
      });
      html += '</body></html>';
      var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'zekrayatna-' + new Date().toISOString().slice(0, 10) + '.html';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      btn.disabled = false; btn.textContent = 'صدّر ذكرياتنا';
      toast('نزل ملف فيه ' + arCount(items.length, 'ذكرى واحدة', 'ذكرى', 'ذكريات', 'ذكرى') + '');
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'صدّر ذكرياتنا';
      toast('التصدير مش شغال دلوقتي');
    });
  }

  var EDIT_ID = '';
  function paintMemDate() {
    var b = $('#memAtBtn'), v = $('#memAt') ? $('#memAt').value : '';
    if (b) b.textContent = v ? albDate(v) : 'اختار التاريخ';
  }
  function wireMemFields() {
    var d = $('#memAt');
    if (d && !d._wired) {
      d._wired = 1;
      d.addEventListener('change', paintMemDate);
      var btn = $('#memAtBtn');
      if (btn) btn.addEventListener('click', function () {
        try { if (d.showPicker) { d.showPicker(); return; } } catch (e) {}
        d.focus(); d.click();
      });
    }
    var ph = $('#memPhoto');
    if (ph && !ph._wired) {
      ph._wired = 1;
      ph.addEventListener('change', function () {
        var f = (ph.files || [])[0], n = $('#memPhotoName');
        if (n) n.textContent = f ? (f.name || 'صورة جاهزة') : 'مفيش صورة';
      });
    }
  }
  function openMemEdit(id) {
    var it = null;
    (ALBUM.items || []).forEach(function (i) { if (String(i.id) === String(id)) it = i; });
    if (!it) return;
    EDIT_ID = String(id);
    $('#memAt').value = String(it.at || '').slice(0, 10);
    $('#memTitle').value = it.title || '';
    $('#memNote').value = it.note || '';
    $('#memPlace').value = it.place || '';
    $('#memMsg').textContent = '';
    var h = $('#memSheetTitle'); if (h) h.textContent = 'عدّل الذكرى';
    var sv = $('#memSave'); if (sv) sv.textContent = 'احفظ التعديل';
    var fn = $('#memPhotoName'); if (fn) fn.textContent = it.photo ? 'صورة محفوظة' : 'مفيش صورة';
    wireMemFields(); paintMemDate();
    var dl = $('#memDel'); if (dl) { dl.classList.remove('hidden'); dl.classList.remove('confirm'); dl.textContent = 'امسح الذكرى'; }
    $('#memSheet').classList.add('on');
  }
  function resetMemSheet() {
    EDIT_ID = '';
    var dl0 = $('#memDel'); if (dl0) { dl0.classList.add('hidden'); dl0.classList.remove('confirm'); dl0.textContent = 'امسح الذكرى'; }
    var fn = $('#memPhotoName'); if (fn) fn.textContent = 'مفيش صورة';
    wireMemFields(); paintMemDate();
    var h = $('#memSheetTitle'); if (h) h.textContent = 'ذكرى جديدة';
    var sv = $('#memSave'); if (sv) sv.textContent = 'احفظ الذكرى';
    $('#memMsg').textContent = '';
  }
  function saveMemory() {
    var at = $('#memAt').value || new Date().toISOString().slice(0, 10);
    var title = ($('#memTitle').value || '').trim();
    var note = ($('#memNote').value || '').trim();
    var place = ($('#memPlace').value || '').trim();
    var file = ($('#memPhoto').files || [])[0];
    if (!title && !note && !file) { $('#memMsg').textContent = 'اكتب حاجة أو حط صورة'; return; }
    $('#memSave').disabled = true; $('#memMsg').textContent = 'بنحفظ…';
    if (EDIT_ID) {
      sb.from('memories').update({ at: at, title: title, note: note, place: place }).eq('id', EDIT_ID).then(function (r) {
        if (r && r.error) throw r.error;
        logAct('edit', 'memories', 'تعديل ذكرى: ' + title);
        $('#memSave').disabled = false;
        $('#memSheet').classList.remove('on');
        resetMemSheet();
        toast('اتحفظ');
        loadAlbum();
      }).catch(function () {
        $('#memSave').disabled = false;
        $('#memMsg').textContent = 'مش قادرين نحفظ، جرب تاني';
      });
      return;
    }
    var upload = file
      ? sb.storage.from('media').upload('mem/' + Date.now() + '.jpg', file, { contentType: file.type || 'image/jpeg', upsert: false })
          .then(function (r) { if (r.error) throw r.error; return r.data.path; })
      : Promise.resolve('');
    upload.then(function (path) {
      logAct('add', 'memories', 'ذكرى: ' + title);
      return sb.from('memories').insert({ at: at, title: title, note: note, place: place, photo: path, who: me.who });
    }).then(function (r) {
      if (r && r.error) throw r.error;
      $('#memSave').disabled = false; $('#memMsg').textContent = '';
      $('#memTitle').value = ''; $('#memNote').value = ''; $('#memPlace').value = ''; $('#memPhoto').value = '';
      $('#memSheet').classList.remove('on');
      toast('الذكرى اتحفظت');
      loadAlbum();
    }).catch(function () {
      $('#memSave').disabled = false;
      $('#memMsg').textContent = 'مش قادرين نحفظ، جرب تاني';
    });
  }
  /* حذف ذكرى: تأكيد بضغطتين + مهلة تراجع ٣٠ ثانية قبل الحذف الفعلي */
  var DELP = { id: '', item: null, timer: 0 };
  function memDelClick() {
    var dl = $('#memDel'); if (!dl || !EDIT_ID) return;
    if (!dl.classList.contains('confirm')) {
      dl.classList.add('confirm');
      dl.textContent = 'متأكد؟ اضغط تاني';
      return;
    }
    var id = EDIT_ID, it = null;
    (ALBUM.items || []).forEach(function (i) { if (String(i.id) === String(id)) it = i; });
    $('#memSheet').classList.remove('on');
    resetMemSheet();
    memDelSchedule(id, it);
  }
  function memDelSchedule(id, it) {
    if (DELP.timer) clearTimeout(DELP.timer);
    DELP.id = id; DELP.item = it;
    ALBUM.items = (ALBUM.items || []).filter(function (i) { return String(i.id) !== String(id); });
    drawAlbum();
    var bar = $('#undoBar'); if (bar) bar.classList.add('on');
    DELP.timer = setTimeout(function () {
      DELP.timer = 0;
      sb.from('memories').delete().eq('id', id).then(function (r) {
        if (r && r.error) { toast('مش قادرين نمسحها'); }
        else logAct('delete', 'memories', 'مسح ذكرى');
        DELP.id = ''; DELP.item = null;
        var b2 = $('#undoBar'); if (b2) b2.classList.remove('on');
        loadAlbum();
      });
    }, 30000);
  }
  function memDelUndo() {
    if (!DELP.timer) return;
    clearTimeout(DELP.timer); DELP.timer = 0;
    if (DELP.item) { ALBUM.items.push(DELP.item); ALBUM.items.sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); }); }
    DELP.id = ''; DELP.item = null;
    var bar = $('#undoBar'); if (bar) bar.classList.remove('on');
    drawAlbum();
    toast('رجعناها');
  }

  function wireAlbum() {
    var w = $('#albumWrap'); if (!w) return;
    var en = $('#albumentry'); if (en) en.addEventListener('click', openAlbum);
    wireDayCap();
    $('#albumX').addEventListener('click', closeAlbum);
    var ex = $('#albumExp'); if (ex) ex.addEventListener('click', exportAlbum);
    var q = $('#albumQ'), qx = $('#albumQx');
    if (q) {
      q.addEventListener('input', function () {
        ALBUM.q = q.value;
        if (qx) qx.classList.toggle('hidden', !q.value);
        drawAlbum();
      });
    }
    if (qx) qx.addEventListener('click', function () {
      if (q) q.value = '';
      ALBUM.q = ''; qx.classList.add('hidden'); drawAlbum();
    });
    var alist = $('#albumList');
    if (alist) alist.addEventListener('click', function (e) {
      var eb = e.target.closest ? e.target.closest('[data-edit]') : null;
      if (eb) { openMemEdit(eb.getAttribute('data-edit')); return; }
      var ib = e.target.closest ? e.target.closest('[data-inc]') : null;
      if (ib && ALBUM.inc && ALBUM.inc.length) { openMemEdit(ALBUM.inc[0].id); return; }
    });
    $('#albumAdd').addEventListener('click', function () {
      resetMemSheet();
      $('#memAt').value = new Date().toISOString().slice(0, 10);
      $('#memMsg').textContent = '';
      wireMemFields(); paintMemDate();
      $('#memSheet').classList.add('on');
    });
    $('#memX').addEventListener('click', function () { $('#memSheet').classList.remove('on'); resetMemSheet(); });
    var mdl = $('#memDel'); if (mdl) mdl.addEventListener('click', memDelClick);
    var ub = $('#undoBtn'); if (ub) ub.addEventListener('click', memDelUndo);
    $('#memSave').addEventListener('click', saveMemory);
    var db = $('#albDay'), dbb = $('#albDayBtn'), dbx = $('#albDayX');
    function paintDay() {
      if (!dbb) return;
      dbb.classList.toggle('on', !!ALBUM.day);
      dbb.textContent = ALBUM.day ? albDate(ALBUM.day) : 'يوم معين';
      if (dbx) dbx.classList.toggle('hidden', !ALBUM.day);
    }
    if (dbb && db) {
      dbb.addEventListener('click', function () {
        try { if (db.showPicker) { db.showPicker(); return; } } catch (err) {}
        db.focus(); db.click();
      });
      db.addEventListener('change', function () { ALBUM.day = db.value || ''; paintDay(); drawAlbum(); });
    }
    if (dbx) dbx.addEventListener('click', function () { ALBUM.day = ''; if (db) db.value = ''; paintDay(); drawAlbum(); });
    $('#albumChips').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.achip') : null; if (!b) return;
      if (b.id === 'albRand') { albumRandom(); return; }
      if (b.id === 'alb30') { ALBUM.r30 = !ALBUM.r30; b.classList.toggle('on', ALBUM.r30); drawAlbum(); return; }
      if (b.id === 'albSort') { ALBUM.asc = !ALBUM.asc; b.classList.toggle('on', ALBUM.asc); b.textContent = ALBUM.asc ? 'الأحدث الأول' : 'الأقدم الأول'; drawAlbum(); return; }
      if (b.id === 'albDayX' || b.id === 'albDayBtn') return;
      Array.prototype.forEach.call(document.querySelectorAll('.achip'), function (x) { x.classList.toggle('on', x === b); });
      ALBUM.filter = b.getAttribute('data-f');
      drawAlbum();
    });
  }

  /* ---------- خريطة ذكرياتنا ---------- */
  var MAPX = { map: null, layer: null, rows: [], picking: false, lat: null, lng: null, kind: 'been', temp: null };
  var PKINDS = { been: 'روحنا', food: 'أكل', home: 'بيتنا', trip: 'سفر', other: 'حاجة تانية' };
  function pinIcon(kind) {
    return L.divIcon({ className: 'mpin mpin-' + (kind || 'other'), html: '<i></i>', iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -12] });
  }
  function mapInit() {
    if (MAPX.map || typeof L === 'undefined') return;
    MAPX.map = L.map('mapCanvas', { zoomControl: false, attributionControl: true, minZoom: 3, maxZoom: 18 })
      .setView([26.9, 30.6], 6);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16, attribution: 'Esri · OpenStreetMap'
    }).addTo(MAPX.map);
    MAPX.layer = L.layerGroup().addTo(MAPX.map);
    MAPX.map.on('click', function (e) {
      if (!MAPX.picking) return;
      MAPX.lat = e.latlng.lat; MAPX.lng = e.latlng.lng;
      var pk = $('#placePicked');
      if (pk) { pk.textContent = 'اتحدد ✓'; pk.classList.add('ok'); }
      if (MAPX.temp) MAPX.map.removeLayer(MAPX.temp);
      MAPX.temp = L.marker([MAPX.lat, MAPX.lng], { icon: pinIcon(MAPX.kind) }).addTo(MAPX.map);
    });
  }
  function fitPlaces() {
    if (!MAPX.map || !MAPX.rows.length) return;
    var pts = MAPX.rows.map(function (p) { return [Number(p.lat), Number(p.lng)]; })
      .filter(function (q) { return isFinite(q[0]) && isFinite(q[1]); });
    if (!pts.length) return;
    if (pts.length === 1) MAPX.map.setView(pts[0], 13);
    else MAPX.map.fitBounds(pts, { padding: [46, 46], maxZoom: 13 });
  }
  function openMap() {
    $('#mapWrap').classList.add('on');
    mapInit();
    setTimeout(function () { if (MAPX.map) { MAPX.map.invalidateSize(); fitPlaces(); } }, 260);
    loadPlaces();
  }
  function closeMap() {
    $('#mapWrap').classList.remove('on');
    $('#placeSheet').classList.remove('on');
    MAPX.picking = false;
  }
  function loadPlaces() {
    var list = $('#mapList'); if (!list) return;
    if (!list.innerHTML) list.innerHTML = '<div class="album-empty">بنجيب الأماكن…</div>';
    sb.from('places').select('id,name,kind,lat,lng,note,created_at')
      .order('created_at', { ascending: false }).limit(200)
      .then(function (r) {
        MAPX.rows = (r && r.data) || [];
        drawPlaces();
      }).catch(function () {
        list.innerHTML = '<div class="album-empty">مش قادرين نجيب الأماكن دلوقتي</div>';
      });
  }
  function drawPlaces() {
    var list = $('#mapList'); if (!list) return;
    var c = $('#mapCount');
    if (c) c.textContent = MAPX.rows.length ? arCount(MAPX.rows.length, 'مكان واحد', 'مكانين', 'أماكن', 'مكان') : '';
    if (MAPX.layer) MAPX.layer.clearLayers();
    MAPX.rows.forEach(function (p) {
      var la = Number(p.lat), ln = Number(p.lng);
      if (!isFinite(la) || !isFinite(ln)) return;
      var note = p.note ? '<div class="mpop-n">' + esc(p.note) + '</div>' : '';
      L.marker([la, ln], { icon: pinIcon(p.kind) }).addTo(MAPX.layer)
        .bindPopup('<div class="mpop"><b>' + esc(p.name) + '</b><span>' + esc(PKINDS[p.kind] || 'مكان') + '</span>' + note + '</div>');
    });
    fitPlaces();
    if (!MAPX.rows.length) {
      list.innerHTML = '<div class="album-empty">لسه مفيش أماكن على الخريطة.<br>دوس «ضيف مكان» وحدد أول مكان بينكوا — يفضل بينكوا وبس.</div>';
      return;
    }
    list.innerHTML = MAPX.rows.map(function (p) {
      return '<button class="mp-row" type="button" data-id="' + esc(p.id) + '">' +
        '<span class="mp-dot mp-dot-' + esc(p.kind || 'other') + '"></span>' +
        '<span class="mp-tx"><b>' + esc(p.name) + '</b>' +
        (p.note ? '<i>' + esc(p.note) + '</i>' : '') + '</span>' +
        '<span class="mp-k">' + esc(PKINDS[p.kind] || 'مكان') + '</span></button>';
    }).join('');
  }
  function startPlace() {
    MAPX.picking = true; MAPX.lat = null; MAPX.lng = null; MAPX.kind = 'been';
    if (MAPX.temp && MAPX.map) { MAPX.map.removeLayer(MAPX.temp); MAPX.temp = null; }
    $('#placeName').value = ''; $('#placeNote').value = ''; $('#placeMsg').textContent = '';
    var pk = $('#placePicked'); pk.textContent = 'دوس على الخريطة فوق تحدد المكان'; pk.classList.remove('ok');
    Array.prototype.forEach.call(document.querySelectorAll('#placeKinds .mk'), function (b) { b.classList.toggle('on', b.getAttribute('data-k') === 'been'); });
    var hint = $('#mapHint');
    if (hint) { hint.textContent = 'دوس على الخريطة تحدد المكان'; hint.classList.add('on'); }
    $('#placeSheet').classList.add('on');
  }
  function savePlace() {
    var name = ($('#placeName').value || '').trim();
    var note = ($('#placeNote').value || '').trim();
    if (!name) { $('#placeMsg').textContent = 'اكتب اسم المكان'; return; }
    if (MAPX.lat === null) { $('#placeMsg').textContent = 'حدد المكان على الخريطة الأول'; return; }
    $('#placeSave').disabled = true; $('#placeMsg').textContent = 'بنحفظ…';
    sb.from('places').insert({ name: name, kind: MAPX.kind, lat: MAPX.lat, lng: MAPX.lng, note: note })
      .then(function (r) {
        if (r && r.error) throw r.error;
        $('#placeSave').disabled = false; $('#placeMsg').textContent = '';
        $('#placeSheet').classList.remove('on');
        var h2 = $('#mapHint'); if (h2) h2.classList.remove('on');
        MAPX.picking = false;
        if (MAPX.temp && MAPX.map) { MAPX.map.removeLayer(MAPX.temp); MAPX.temp = null; }
        toast('المكان اتحفظ');
        loadPlaces();
      }).catch(function () {
        $('#placeSave').disabled = false;
        $('#placeMsg').textContent = 'مش قادرين نحفظ، جرب تاني';
      });
  }
  function wireMap() {
    var w = $('#mapWrap'); if (!w) return;
    var en = $('#mapentry'); if (en) en.addEventListener('click', openMap);
    $('#mapX').addEventListener('click', closeMap);
    $('#mapAdd').addEventListener('click', startPlace);
    $('#placeX').addEventListener('click', function () {
      $('#placeSheet').classList.remove('on');
      var h3 = $('#mapHint'); if (h3) h3.classList.remove('on');
      MAPX.picking = false;
      if (MAPX.temp && MAPX.map) { MAPX.map.removeLayer(MAPX.temp); MAPX.temp = null; }
    });
    $('#placeSave').addEventListener('click', savePlace);
    $('#placeKinds').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.mk') : null; if (!b) return;
      Array.prototype.forEach.call(document.querySelectorAll('#placeKinds .mk'), function (x) { x.classList.toggle('on', x === b); });
      MAPX.kind = b.getAttribute('data-k');
    });
    $('#mapList').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.mp-row') : null; if (!b || !MAPX.map) return;
      var id = b.getAttribute('data-id');
      var p = MAPX.rows.filter(function (r) { return String(r.id) === String(id); })[0];
      if (!p) return;
      MAPX.map.setView([Number(p.lat), Number(p.lng)], 14, { animate: true });
    });
  }

  /* ---------- حصاد السنة ---------- */
  var YR = { year: new Date().getFullYear(), rows: null };
  var MONTHS_AR2 = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  function yRange(y) { return { from: y + '-01-01', to: y + '-12-31T23:59:59' }; }
  function inYear(d, y) { var s = String(d || ''); return s.slice(0, 4) === String(y); }
  function openYear() {
    $('#yearWrap').classList.add('on');
    loadYear();
  }
  function closeYear() { $('#yearWrap').classList.remove('on'); }
  function loadYear() {
    var y = YR.year, r = yRange(y), body = $('#yearBody');
    $('#yearNum').textContent = ard(y);
    $('#yearSub').textContent = '';
    body.innerHTML = '<div class="album-empty">بنجمع السنة…</div>';
    Promise.all([
      sb.from('messages').select('kind,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(5000),
      sb.from('diary').select('uid,day,mood,best,did,hardest').gte('day', r.from).lte('day', r.to).limit(1000),
      sb.from('memories').select('id,at,title,place').gte('at', r.from).lte('at', r.to).limit(500),
      sb.from('photos').select('id,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(1000),
      sb.from('moments').select('id,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(1000),
      sb.from('story').select('id,at,title').limit(200)
    ]).then(function (res) {
      var msgs = ((res[0] && res[0].data) || []).filter(function (m) { return inYear(m.created_at, y); });
      var diary = ((res[1] && res[1].data) || []).filter(function (d) { return inYear(d.day, y); });
      var mems = ((res[2] && res[2].data) || []).filter(function (m) { return inYear(m.at, y); });
      var ph = ((res[3] && res[3].data) || []).filter(function (m) { return inYear(m.created_at, y); });
      var mo = ((res[4] && res[4].data) || []).filter(function (m) { return inYear(m.created_at, y); });
      var st = ((res[5] && res[5].data) || []).filter(function (m) { return inYear(m.at, y); });
      YR.rows = { msgs: msgs, diary: diary, mems: mems, ph: ph, mo: mo, st: st };
      drawYear();
    }).catch(function () {
      body.innerHTML = '<div class="album-empty">مش قادرين نجمع السنة دلوقتي</div>';
    });
  }
  function drawYear() {
    var y = YR.year, R = YR.rows, body = $('#yearBody');
    var miss = R.msgs.filter(function (m) { return m.kind === 'miss'; }).length;
    var squeeze = R.msgs.filter(function (m) { return m.kind === 'squeeze'; }).length;
    var days = {};
    R.diary.forEach(function (d) { days[d.day] = true; });
    var dayCount = Object.keys(days).length;
    var byMonth = [0,0,0,0,0,0,0,0,0,0,0,0];
    R.msgs.forEach(function (m) { var mi = Number(String(m.created_at).slice(5, 7)) - 1; if (mi >= 0 && mi < 12) byMonth[mi]++; });
    var top = 0;
    byMonth.forEach(function (v, i) { if (v > byMonth[top]) top = i; });
    var maxM = Math.max.apply(null, byMonth) || 1;
    var total = R.msgs.length + R.diary.length + R.mems.length + R.ph.length + R.mo.length + R.st.length;
    if (!total) {
      body.innerHTML = '<div class="album-empty">سنة ' + ard(y) + ' لسه فاضية.<br>كل حاجة بتكتبوها هنا هتتجمع لوحدها في آخر السنة.</div>';
      return;
    }
    var bars = byMonth.map(function (v, i) {
      var h = Math.round((v / maxM) * 54) + 3;
      return '<div class="yb-col' + (i === top && v ? ' top' : '') + '"><i style="height:' + h + 'px"></i><span>' + MONTHS_AR2[i].slice(0, 3) + '</span></div>';
    }).join('');
    var stations = R.st.slice(0, 6).map(function (s2) {
      return '<div class="ys-row"><span class="ys-d">' + albDate(s2.at) + '</span><b>' + esc(s2.title || 'محطة في حكايتنا') + '</b></div>';
    }).join('');
    var memList = R.mems.slice(0, 5).map(function (m) {
      return '<div class="ys-row"><span class="ys-d">' + albDate(m.at) + '</span><b>' + esc(m.title || 'ذكرى') + '</b>' +
        (m.place ? '<i>' + esc(m.place) + '</i>' : '') + '</div>';
    }).join('');
    var best = R.diary.filter(function (d) { return d.best; }).slice(-1)[0];

    body.innerHTML =
      '<div class="year-hero"><span class="yh-k">سنة ' + ard(y) + ' بينا</span>' +
        '<b class="yh-n">' + ard(total) + '</b><span class="yh-s">حاجة اتسجلت بينكوا</span></div>' +
      '<div class="year-grid">' +
        '<div class="yg"><b>' + ard(R.msgs.length) + '</b><span>رسالة</span></div>' +
        '<div class="yg"><b>' + ard(dayCount) + '</b><span>يوم كتبتوا فيه</span></div>' +
        '<div class="yg"><b>' + ard(R.mems.length) + '</b><span>ذكرى</span></div>' +
        '<div class="yg"><b>' + ard(R.ph.length) + '</b><span>صورة</span></div>' +
        '<div class="yg"><b>' + ard(R.mo.length) + '</b><span>موقف حلو</span></div>' +
        '<div class="yg"><b>' + ard(miss) + '</b><span>وحشتيني</span></div>' +
      '</div>' +
      '<div class="year-sec"><h3>شهور السنة</h3><div class="ybars">' + bars + '</div>' +
        '<p class="ycap">أكتر شهر كان فيه كلام: <b>' + MONTHS_AR2[top] + '</b> — ' + ard(byMonth[top]) + ' رسالة</p></div>' +
      (stations ? '<div class="year-sec"><h3>محطات في حكايتنا</h3>' + stations + '</div>' : '') +
      (memList ? '<div class="year-sec"><h3>ذكريات السنة</h3>' + memList + '</div>' : '') +
      (best && best.best ? '<div class="year-quote">«' + esc(best.best) + '»</div>' : '') +
      '<div class="year-foot">العام الجاي كمان مع بعض.</div>';
  }
  /* تصدير حصاد السنة: نفس اللي على الشاشة، في ملف يتطبع PDF */
  function exportYear() {
    var btn = $('#yearExp'); if (!btn) return;
    var body = $('#yearBody'); if (!body) return;
    var html = body.innerHTML;
    if (!html || /album-empty/.test(html)) { toast('السنة دي لسه فاضية'); return; }
    btn.disabled = true; btn.textContent = 'بنحضّر…';
    var y = YR.year;
    var css = 'body{background:#14100e;color:#f3e8d8;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;margin:0;padding:26px 18px 50px}' +
      'h1{font-size:20px;color:#e2c48b;margin:0 0 18px;text-align:center}' +
      '.year-hero{text-align:center;border:1px solid rgba(226,196,139,.28);border-radius:16px;padding:16px;margin:0 0 14px;background:rgba(255,255,255,.03)}' +
      '.yh-k{display:block;font-size:12px;color:#c8a97a}.yh-n{display:block;font-size:34px;color:#e2c48b;margin:4px 0}.yh-s{font-size:12px;color:#9c8b7d}' +
      '.year-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 16px}' +
      '.yg{border:1px solid rgba(226,196,139,.2);border-radius:12px;padding:10px;text-align:center;background:rgba(255,255,255,.02)}' +
      '.yg b{display:block;font-size:19px;color:#e2c48b}.yg span{font-size:10.5px;color:#9c8b7d}' +
      '.year-sec{margin:0 0 16px}.year-sec h3{font-size:13px;color:#c8a97a;margin:0 0 9px}' +
      '.ybars{display:flex;align-items:flex-end;gap:5px;height:70px}.yb-col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px}' +
      '.yb-col i{display:block;width:100%;background:rgba(226,196,139,.35);border-radius:3px}.yb-col.top i{background:#e2c48b}' +
      '.yb-col span{font-size:8.5px;color:#9c8b7d}.ycap{font-size:11.5px;color:#9c8b7d;margin:8px 0 0}' +
      '.ys-row{display:flex;gap:8px;align-items:baseline;padding:6px 0;border-bottom:1px solid rgba(226,196,139,.12);font-size:12.5px}' +
      '.ys-d{color:#c8a97a;font-size:11px}.ys-row i{color:#9c8b7d;font-size:11px}' +
      '.year-quote{border-right:2px solid rgba(226,196,139,.5);padding:8px 11px;margin:0 0 14px;font-size:14px;line-height:1.8}' +
      '.year-foot{text-align:center;font-size:12px;color:#9c8b7d;margin-top:18px}' +
      '@media print{body{background:#fff;color:#111}.year-hero,.yg{border-color:#ddd}h1,.yh-n,.yg b{color:#8a6a3a}}';
    var doc = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>حصاد سنة ' + y + '</title><style>' + css + '</style></head><body>' +
      '<h1>حصاد سنة ' + ard(y) + ' بينا</h1>' + html + '</body></html>';
    var blob = new Blob([doc], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'hasad-' + y + '.html';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    btn.disabled = false; btn.textContent = 'صدّر السنة (PDF)';
    toast('نزل حصاد سنة ' + ard(y));
  }

  function wireYear() {
    var w = $('#yearWrap'); if (!w) return;
    var en = $('#yearentry'); if (en) en.addEventListener('click', openYear);
    var ex = $('#yearExp'); if (ex) ex.addEventListener('click', exportYear);
    $('#yearX').addEventListener('click', closeYear);
    $('#yearPrev').addEventListener('click', function () { YR.year--; loadYear(); });
    $('#yearNext').addEventListener('click', function () { YR.year++; loadYear(); });
  }

  /* ---------- أرشيف أول مرة ---------- */
  var FIRST_DEF = [
    { slug: 'date', t: 'أول خروجة' }, { slug: 'gift', t: 'أول هدية' },
    { slug: 'call', t: 'أول مكالمة طويلة' }, { slug: 'photo', t: 'أول صورة مع بعض' },
    { slug: 'love', t: 'أول «بحبك»' }, { slug: 'fight', t: 'أول خناقة' },
    { slug: 'visit', t: 'أول مرة دخلت بيتنا' }, { slug: 'trip', t: 'أول سفر' },
    { slug: 'cook', t: 'أول مرة طبخنا' }, { slug: 'movie', t: 'أول فيلم مع بعض' }
  ];
  var FST = { rows: [], slug: null, title: '', filter: 'all' };
  function openFirsts() { $('#firstWrap').classList.add('on'); loadFirsts(); }
  function closeFirsts() { $('#firstWrap').classList.remove('on'); $('#firstSheet').classList.remove('on'); }
  function loadFirsts() {
    var list = $('#firstList'); if (!list) return;
    list.innerHTML = '<div class="album-empty">بنجيب أول مراتكوا…</div>';
    sb.from('firsts').select('id,slug,title,at,note').order('at', { ascending: true }).limit(200)
      .then(function (r) { FST.rows = (r && r.data) || []; drawFirsts(); })
      .catch(function () { list.innerHTML = '<div class="album-empty">مش قادرين نجيب الأرشيف دلوقتي</div>'; });
  }
  function drawFirsts() {
    var list = $('#firstList'); if (!list) return;
    var bySlug = {};
    FST.rows.forEach(function (r) { if (r.slug) bySlug[r.slug] = r; });
    var done = FST.rows.filter(function (r) { return r.at || r.note; }).length;
    var c = $('#firstCount');
    if (c) c.textContent = done ? arCount(done, 'أول مرة واحدة', 'أول مرتين', 'أول مرات', 'أول مرة') + ' محفوظة' : '';
    var html = FIRST_DEF.map(function (d) {
      var r = bySlug[d.slug];
      var filled = r && (r.at || r.note);
      return '<button class="fst' + (filled ? ' on' : '') + '" type="button" data-slug="' + d.slug + '" data-title="' + esc(d.t) + '">' +
        '<span class="fst-k">' + esc(d.t) + '</span>' +
        (filled
          ? '<b>' + (r.at ? albDate(r.at) : 'من غير تاريخ') + '</b>' + (r.note ? '<i>' + esc(r.note) + '</i>' : '')
          : '<i>لسه محكيتوهاش — دوس تحكيها</i>') +
        '</button>';
    }).join('');
    var custom = FST.rows.filter(function (r) { return !FIRST_DEF.some(function (d) { return d.slug === r.slug; }); });
    custom.forEach(function (r) {
      html += '<button class="fst on" type="button" data-slug="' + esc(r.slug || '') + '" data-title="' + esc(r.title || 'أول مرة') + '">' +
        '<span class="fst-k">' + esc(r.title || 'أول مرة') + '</span>' +
        '<b>' + (r.at ? albDate(r.at) : 'من غير تاريخ') + '</b>' + (r.note ? '<i>' + esc(r.note) + '</i>' : '') + '</button>';
    });
    html += '<button class="fst add" type="button" data-slug="__new"><span class="fst-k">+ أول مرة تانية</span><i>أي حاجة أول مرة بينكوا</i></button>';
    list.innerHTML = html;
  }
  function firstOpenSheet(slug, title) {
    var row = FST.rows.filter(function (r) { return r.slug === slug; })[0];
    FST.slug = slug; FST.title = title;
    $('#firstSheetTitle').textContent = title;
    $('#firstAt').value = row && row.at ? String(row.at).slice(0, 10) : '';
    $('#firstNote').value = row && row.note ? row.note : '';
    $('#firstMsg').textContent = '';
    $('#firstSheet').classList.add('on');
  }
  function saveFirst() {
    var at = $('#firstAt').value || null;
    var note = ($('#firstNote').value || '').trim();
    if (!at && !note) { $('#firstMsg').textContent = 'حط تاريخ أو احكيها'; return; }
    var row = FST.rows.filter(function (r) { return r.slug === FST.slug; })[0];
    $('#firstSave').disabled = true; $('#firstMsg').textContent = 'بنحفظ…';
    var q = row
      ? sb.from('firsts').update({ at: at, note: note }).eq('id', row.id)
      : sb.from('firsts').insert({ slug: FST.slug, title: FST.title, at: at, note: note });
    logAct('add', 'firsts', 'أول مرة: ' + FST.title);
    q.then(function (r) {
      if (r && r.error) throw r.error;
      $('#firstSave').disabled = false; $('#firstMsg').textContent = '';
      $('#firstSheet').classList.remove('on');
      toast('اتحفظت');
      loadFirsts();
    }).catch(function () {
      $('#firstSave').disabled = false;
      $('#firstMsg').textContent = 'مش قادرين نحفظ، جرب تاني';
    });
  }
  function wireFirsts() {
    var w = $('#firstWrap'); if (!w) return;
    var en = $('#firstentry'); if (en) en.addEventListener('click', openFirsts);
    $('#firstX').addEventListener('click', closeFirsts);
    $('#firstSheetX').addEventListener('click', function () { $('#firstSheet').classList.remove('on'); });
    $('#firstSave').addEventListener('click', saveFirst);
    $('#firstList').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.fst') : null; if (!b) return;
      var slug = b.getAttribute('data-slug');
      var title = b.getAttribute('data-title') || 'أول مرة';
      if (slug === '__new') { firstOpenSheet('custom-' + Date.now(), 'أول مرة'); return; }
      firstOpenSheet(slug, title);
    });
  }

  /* ---------- قائمة خروجاتنا ---------- */
  var OUT = { rows: [], filter: 'all', status: 'want' };
  var OUT_LABEL = { want: 'عايزين نروح', been: 'روحنا', again: 'نكررها' };
  function openOutings() { $('#outWrap').classList.add('on'); loadOutings(); }
  function closeOutings() { $('#outWrap').classList.remove('on'); $('#outSheet').classList.remove('on'); }
  function loadOutings() {
    var list = $('#outList'); if (!list) return;
    list.innerHTML = '<div class="album-empty">بنجيب الخروجات…</div>';
    sb.from('outings').select('id,title,status,note,created_at').order('created_at', { ascending: false }).limit(300)
      .then(function (r) { OUT.rows = (r && r.data) || []; drawOutings(); })
      .catch(function () { list.innerHTML = '<div class="album-empty">مش قادرين نجيب الخروجات دلوقتي</div>'; });
  }
  function drawOutings() {
    var list = $('#outList'); if (!list) return;
    var rows = OUT.rows.filter(function (r) { return OUT.filter === 'all' || r.status === OUT.filter; });
    var c = $('#outCount');
    if (c) c.textContent = OUT.rows.length ? arCount(OUT.rows.length, 'خروجة واحدة', 'خروجة', 'خروجات', 'خروجة') : '';
    if (!rows.length) {
      list.innerHTML = '<div class="album-empty">لسه مفيش خروجات هنا.<br>اكتب أي مكان نفسكوا فيه — ولو روحته دوس عليه وحوّله لـ«روحنا».</div>';
      return;
    }
    list.innerHTML = rows.map(function (r) {
      var next = r.status === 'want' ? 'been' : (r.status === 'been' ? 'again' : 'want');
      return '<div class="out-row st-' + esc(r.status || 'want') + '">' +
        '<button class="out-main" type="button" data-id="' + esc(r.id) + '" data-next="' + next + '">' +
        '<b>' + esc(r.title) + '</b>' + (r.note ? '<i>' + esc(r.note) + '</i>' : '') + '</button>' +
        '<span class="out-k">' + esc(OUT_LABEL[r.status] || 'عايزين نروح') + '</span></div>';
    }).join('');
  }
  function saveOuting() {
    var title = ($('#outTitle').value || '').trim();
    var note = ($('#outNote').value || '').trim();
    if (!title) { $('#outMsg').textContent = 'اكتب اسم المكان'; return; }
    $('#outSave').disabled = true; $('#outMsg').textContent = 'بنحفظ…';
    logAct('add', 'outings', 'خرجة: ' + title);
    sb.from('outings').insert({ title: title, note: note, status: OUT.status }).then(function (r) {
      if (r && r.error) throw r.error;
      $('#outSave').disabled = false; $('#outMsg').textContent = '';
      $('#outTitle').value = ''; $('#outNote').value = '';
      $('#outSheet').classList.remove('on');
      toast('اتضافت');
      loadOutings();
    }).catch(function () {
      $('#outSave').disabled = false;
      $('#outMsg').textContent = 'مش قادرين نحفظ، جرب تاني';
    });
  }
  function wireOutings() {
    var w = $('#outWrap'); if (!w) return;
    var en = $('#outentry'); if (en) en.addEventListener('click', openOutings);
    $('#outX').addEventListener('click', closeOutings);
    $('#outSheetX').addEventListener('click', function () { $('#outSheet').classList.remove('on'); });
    $('#outAdd').addEventListener('click', function () {
      OUT.status = 'want';
      Array.prototype.forEach.call(document.querySelectorAll('#outKinds .mk'), function (b) { b.classList.toggle('on', b.getAttribute('data-s') === 'want'); });
      $('#outMsg').textContent = ''; $('#outTitle').value = ''; $('#outNote').value = '';
      $('#outSheet').classList.add('on');
    });
    $('#outKinds').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.mk') : null; if (!b) return;
      Array.prototype.forEach.call(document.querySelectorAll('#outKinds .mk'), function (x) { x.classList.toggle('on', x === b); });
      OUT.status = b.getAttribute('data-s');
    });
    $('#outSave').addEventListener('click', saveOuting);
    $('#outChips').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.achip') : null; if (!b) return;
      Array.prototype.forEach.call(document.querySelectorAll('#outChips .achip'), function (x) { x.classList.toggle('on', x === b); });
      OUT.filter = b.getAttribute('data-s'); drawOutings();
    });
    $('#outList').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.out-main') : null; if (!b) return;
      var id = b.getAttribute('data-id'), next = b.getAttribute('data-next');
      sb.from('outings').update({ status: next }).eq('id', id).then(function () { loadOutings(); }).catch(function () { toast('مش قادرين نغيّرها دلوقتي'); });
    });
  }

  /* ---------- أرشيف الصوتيات ---------- */
  var VOICE = { rows: [], audio: null, playing: null };
  function openVoice() { $('#voiceWrap').classList.add('on'); loadVoice(); }
  function closeVoice() {
    $('#voiceWrap').classList.remove('on');
    if (VOICE.audio) { try { VOICE.audio.pause(); } catch (e) {} }
    VOICE.playing = null;
  }
  function vTime(s) {
    s = Math.max(0, Math.round(Number(s) || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return ard(m) + ':' + (r < 10 ? '٠' : '') + ard(r);
  }
  function loadVoice() {
    var list = $('#voiceList'); if (!list) return;
    list.innerHTML = '<div class="vempty">بنجيب الصوتيات…</div>';
    sb.from('messages').select('id,author_slug,kind,body,media_path,dur,created_at')
      .eq('kind', 'voice').order('created_at', { ascending: false }).limit(200)
      .then(function (r) {
        VOICE.rows = (r && r.data) || [];
        paintVoice();
      }).catch(function () {
        list.innerHTML = '<div class="vempty">مش قادرين نجيب الصوتيات دلوقتي</div>';
      });
  }
  function paintVoice() {
    var list = $('#voiceList'); if (!list) return;
    var c = $('#voiceCount');
    if (c) c.textContent = VOICE.rows.length ? arCount(VOICE.rows.length, 'رسالة صوتية', 'رسالتين', 'رسائل صوتية', 'رسالة صوتية') : '';
    if (!VOICE.rows.length) {
      list.innerHTML = '<div class="vempty">لسه مفيش رسائل صوتية بينكوا.<br>أول ما تسجّلوا واحدة هتظهر هنا بوقتها.' +
        '<br><button id="voiceGoChat" type="button">سجّل من «كلامنا»</button></div>';
      var g = $('#voiceGoChat');
      if (g) g.addEventListener('click', function () { closeVoice(); go('chat'); });
      return;
    }
    var html = '', lastDay = '';
    VOICE.rows.forEach(function (m) {
      var day = String(m.created_at || '').slice(0, 10);
      if (day !== lastDay) { html += '<div class="voice-day">' + albDate(day) + '</div>'; lastDay = day; }
      var bars = '';
      for (var i = 0; i < 22; i++) {
        var h = 5 + ((i * 7 + (m.id ? String(m.id).length : 3) * 3) % 16);
        bars += '<i style="height:' + h + 'px"></i>';
      }
      html += '<div class="vrow" data-vid="' + esc(m.id) + '">' +
        '<button class="vplay" data-vplay="' + esc(m.id) + '" type="button" aria-label="شغّل">' +
        '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>' +
        '<span class="vbars">' + bars + '</span>' +
        '<span class="vmeta"><b>' + esc(whoIs(m.author_slug)) + '</b>' + vTime(m.dur) + '</span>' +
        '</div>';
    });
    list.innerHTML = html;
    Array.prototype.forEach.call(list.querySelectorAll('[data-vplay]'), function (b) {
      b.addEventListener('click', function () { playVoice(b.getAttribute('data-vplay'), b); });
    });
  }
  function playVoice(id, btn) {
    var m = VOICE.rows.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!m || !m.media_path) return;
    if (VOICE.audio) { try { VOICE.audio.pause(); } catch (e) {} }
    Array.prototype.forEach.call(document.querySelectorAll('.vplay.playing'), function (x) { x.classList.remove('playing'); });
    var a = new Audio();
    VOICE.audio = a;
    signedUrl(m.media_path).then(function (u) {
      if (!u) { toast('مش قادرين نفتح التسجيل'); return; }
      a.src = u;
      a.play().then(function () { btn.classList.add('playing'); }).catch(function () { toast('دوس تشغيل تاني'); });
      a.onended = function () { btn.classList.remove('playing'); };
    });
  }
  function wireVoice() {
    var w = $('#voiceWrap'); if (!w) return;
    var en = $('#voiceentry'); if (en) en.addEventListener('click', openVoice);
    $('#voiceX').addEventListener('click', closeVoice);
  }

  /* ---------- تعرفني قد إيه؟ ---------- */
  var QZBANK = [
    ['أكل', 'إيه أكتر حاجة بحبها في الأكل؟'],
    ['أكل', 'إيه الحاجة اللي عمري ما هطلبها في مطعم؟'],
    ['أكل', 'مشروبي المفضل الصبح إيه؟'],
    ['أكل', 'لو هطلب حاجة دلوقتي، هطلب إيه؟'],
    ['أكل', 'إيه الحلو اللي مقدرش أقاومه؟'],
    ['أكل', 'إيه الأكلة اللي ماما بتعملها أحلى من أي حد؟'],
    ['أكل', 'إيه الحاجة اللي مش بحب طعمها خالص؟'],
    ['أكل', 'لو سافرنا، أول أكلة هدور عليها إيه؟'],
    ['طفولة', 'إيه أول حاجة فاكرها من طفولتي؟'],
    ['طفولة', 'كنت بخاف من إيه وأنا صغير؟'],
    ['طفولة', 'إيه اللعبة اللي كنت بلعبها أكتر من أي حاجة؟'],
    ['طفولة', 'مين كان أعز صاحب ليا في المدرسة؟'],
    ['طفولة', 'إيه الحاجة اللي كنت بحب ألبسها وأنا صغير؟'],
    ['طفولة', 'إيه أكتر حاجة كنت بستنى عشانها في الأسبوع؟'],
    ['طفولة', 'مين في العيلة كان أقرب ليا؟'],
    ['طفولة', 'إيه اللي كنت عايز أطلعله وأنا صغير؟'],
    ['عادات', 'أول حاجة بعملها لما أصحى إيه؟'],
    ['عادات', 'بفضل أشرب الشاي إزاي؟'],
    ['عادات', 'لو زهقت، بعمل إيه؟'],
    ['عادات', 'بنام على إيه؟'],
    ['عادات', 'إيه الحاجة اللي بتعصبني بسرعة؟'],
    ['عادات', 'إيه الحاجة اللي دائمًا بنساها؟'],
    ['عادات', 'إيه المكان اللي بحب أقعد فيه في البيت؟'],
    ['عادات', 'قبل ما أنام، آخر حاجة بعملها إيه؟'],
    ['ذكريات', 'إيه أحلى يوم قضيناه مع بعض؟'],
    ['ذكريات', 'فاكر أول مرة اتكلمنا؟'],
    ['ذكريات', 'إيه أول هدية ادتهالي؟'],
    ['ذكريات', 'إيه أكتر موقف ضحكت فيه لحد ما دمعت عيني؟'],
    ['ذكريات', 'فين أول مكان خرجنا فيه؟'],
    ['ذكريات', 'إيه الحاجة اللي قلتها ولسه فاكرها؟'],
    ['ذكريات', 'إيه أحلى رحلة روحناها؟'],
    ['ذكريات', 'إيه أول حاجة عجبتني فيك؟'],
    ['أحلام', 'لو معايا فلوس مش عارف أعمل بيها إيه، هعمل إيه؟'],
    ['أحلام', 'نفسي أسافر فين؟'],
    ['أحلام', 'البيت اللي نفسي فيه شكله إيه؟'],
    ['أحلام', 'نفسي أشتغل إيه؟'],
    ['أحلام', 'إيه الحاجة اللي نفسي أتعلمها؟'],
    ['أحلام', 'نفسي في يوم من أيامنا يكون إزاي؟'],
    ['أحلام', 'إيه الحاجة اللي نفسي أعملها معاك؟'],
    ['أحلام', 'بعد عشر سنين، نفسي نبقى فين؟']
  ];
  var qzBusy = false;
  function qzOther(w) { return w === 'abouda' ? 'shosho' : 'abouda'; }
  function qzCard() { return $('#quiz'); }

  function qzScore(rows) {
    var mine = 0, theirs = 0;
    rows.forEach(function (r) {
      if (!r.correct) return;
      if (r.asker === me.who) theirs++; else mine++;
    });
    return { mine: mine, theirs: theirs };
  }
  function qzScoreText(s) {
    return '<span class="qz-p">' + whoIs(me.who) + ' <b>' + ar(s.mine) + '</b></span><i class="qz-dot">·</i><span class="qz-p">' + whoIs(qzOther(me.who)) + ' <b>' + ar(s.theirs) + '</b></span>';
  }

  function loadQuiz() {
    var body = $('#qzbody'); if (!body) return;
    sb.from('quiz').select('id,q,cat,asker,answer,correct,round,created_at,judged_at').order('created_at', { ascending: false }).limit(60)
      .then(function (res) {
        var rows = res.data || [];
        var card = qzCard();
        if (card) card.classList.remove('hidden');
        var sc = $('#qzscore'); if (sc) sc.innerHTML = qzScoreText(qzScore(rows));
        var cur = rows[0] || null;
        var rnd = cur ? (cur.round || 1) : 1;
        if (!cur) { qzPaint('idle', { round: rnd, rows: rows }); return; }
        if (cur.correct === null || cur.correct === undefined) {
          if (!cur.answer) {
            if (cur.asker === me.who) qzPaint('wait', { row: cur, why: 'answer', round: rnd });
            else qzPaint('ask', { row: cur, round: rnd });
          } else {
            if (cur.asker === me.who) qzPaint('judge', { row: cur, round: rnd });
            else qzPaint('wait', { row: cur, why: 'judge', round: rnd });
          }
        } else {
          var inRound = rows.filter(function (r) { return (r.round || 1) === rnd; }).length;
          var doneInRound = rows.filter(function (r) { return (r.round || 1) === rnd && r.correct !== null; }).length;
          qzPaint(cur.asker === me.who ? 'verdict-asker' : 'verdict-answerer', { row: cur, round: rnd, inRound: inRound, doneInRound: doneInRound, rows: rows });
        }
      })
      .catch(function () {
        var body2 = $('#qzbody'); if (body2) body2.innerHTML = '<div class="gear-empty">مش قادرين نفتح اللعبة دلوقتي</div>';
      });
  }

  function qzPaint(state, o) {
    var body = $('#qzbody'); if (!body) return;
    var row = o.row || {};
    var meName = whoIs(me.who), otName = whoIs(qzOther(me.who));
    var h = '';
    if (state === 'idle') {
      h = '<div class="qz-idle"><p class="qz-lead">خمس أسئلة، واحد يسأل والتاني يجاوب، واللي سأل هو اللي يحكم صح ولا غلط. وبعد الخمسة تتبدلوا.</p>'
        + '<button class="qz-start" id="qzstart">' + (o.round > 1 ? 'جولة جديدة' : 'يلا نبدأ') + '</button></div>';
    } else if (state === 'ask') {
      h = '<div class="qz-ask"><span class="qz-cat">' + esc(row.cat || '') + '</span>'
        + '<p class="qz-q">' + esc(row.q) + '</p>'
        + '<div class="qz-from">' + esc(whoIs(row.asker)) + ' بيسألك</div>'
        + '<input class="qz-in" id="qzans" type="text" maxlength="120" placeholder="اكتب إجابتك" autocomplete="off">'
        + '<button class="qz-send" id="qzsend">ابعت إجابتك</button></div>';
    } else if (state === 'judge') {
      h = '<div class="qz-judgewrap"><span class="qz-cat">' + esc(row.cat || '') + '</span>'
        + '<p class="qz-q judge">' + esc(row.q) + '</p>'
        + '<div class="qz-from">إجابة ' + esc(otName) + '</div>'
        + '<div class="qz-ans">' + esc(row.answer) + '</div>'
        + '<div class="qz-judge"><button class="qz-yes" id="qzyes">صح ✓</button><button class="qz-no" id="qzno">غلط ✗</button></div></div>';
    } else if (state === 'wait') {
      var t = o.why === 'answer' ? 'مستني إجابة ' + otName + '…' : 'مستني حكم ' + otName + ' على إجابتك…';
      h = '<div class="qz-wait"><p class="qz-q">' + esc(row.q || '') + '</p><div class="qz-wt">' + esc(t) + '</div></div>';
    } else if (state === 'verdict-asker' || state === 'verdict-answerer') {
      var ok = row.correct === true;
      var mineAnswer = row.asker !== me.who;
      h = '<div class="qz-res"><span class="qz-cat">' + esc(row.cat || '') + '</span>'
        + '<p class="qz-q judge">' + esc(row.q) + '</p>'
        + '<div class="qz-ans">' + esc(row.answer) + '</div>'
        + '<div class="qz-verdict ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'صح ✓' : 'غلط ✗') + '</div>';
      if (state === 'verdict-asker') {
        var last = (o.doneInRound >= 5);
        h += '<button class="qz-start qz-next" id="qznext">' + (last ? 'تبدلوا الأدوار — ' + esc(otName) + ' هيسأل' : 'السؤال اللي بعده') + '</button>';
      } else {
        h += '<div class="qz-wt">' + (ok ? 'برافو عليك، عرفتني كويس' : 'معرفتش، السؤال اللي بعده جاي') + '</div>';
      }
      h += '</div>';
    }
    body.innerHTML = h;
    qzWire(state, o);
  }

  function qzWire(state, o) {
    var row = o.row || {};
    var start = $('#qzstart');
    if (start) start.onclick = function () { qzBeginRound(o.round || 1); };
    var send = $('#qzsend');
    if (send) send.onclick = function () { qzAnswer(row); };
    var inp = $('#qzans');
    if (inp) inp.onkeydown = function (e) { if (e.key === 'Enter') qzAnswer(row); };
    var yes = $('#qzyes'); if (yes) yes.onclick = function () { qzJudge(row, true); };
    var no = $('#qzno'); if (no) no.onclick = function () { qzJudge(row, false); };
    var next = $('#qznext');
    if (next) next.onclick = function () { qzNext(o); };
  }

  function qzBeginRound(round) {
    if (qzBusy) return; qzBusy = true;
    sb.from('quiz').select('q').eq('round', round).then(function (res) {
      var used = (res.data || []).map(function (r) { return r.q; });
      var pool = QZBANK.filter(function (b) { return used.indexOf(b[1]) < 0; });
      if (!pool.length) pool = QZBANK.slice();
      var pick = pool[Math.floor(Math.random() * pool.length)];
      return sb.from('quiz').insert({ q: pick[1], cat: pick[0], asker: me.who, round: round }).select().single();
    }).then(function () { qzBusy = false; loadQuiz(); })
      .catch(function () { qzBusy = false; });
  }

  function qzAnswer(row) {
    var inp = $('#qzans'); if (!inp) return;
    var v = (inp.value || '').trim();
    if (!v) { inp.focus(); return; }
    if (qzBusy) return; qzBusy = true;
    var btn = $('#qzsend'); if (btn) { btn.disabled = true; btn.textContent = 'بيبعت…'; }
    sb.from('quiz').update({ answer: v }).eq('id', row.id).then(function () { qzBusy = false; loadQuiz(); })
      .catch(function () { qzBusy = false; if (btn) { btn.disabled = false; btn.textContent = 'ابعت إجابتك'; } });
  }

  function qzJudge(row, ok) {
    if (qzBusy) return; qzBusy = true;
    sb.from('quiz').update({ correct: ok, judged_at: new Date().toISOString() }).eq('id', row.id)
      .then(function () { qzBusy = false; loadQuiz(); })
      .catch(function () { qzBusy = false; });
  }

  function qzNext(o) {
    var row = o.row || {};
    var round = o.round || 1;
    var done = (o.doneInRound || 0);
    if (done >= 5) {
      var nextRound = round + 1;
      if (qzBusy) return; qzBusy = true;
      sb.from('quiz').select('q').eq('round', nextRound).then(function (res) {
        var used = (res.data || []).map(function (r) { return r.q; });
        var pool = QZBANK.filter(function (b) { return used.indexOf(b[1]) < 0; });
        if (!pool.length) pool = QZBANK.slice();
        var pick = pool[Math.floor(Math.random() * pool.length)];
        return sb.from('quiz').insert({ q: pick[1], cat: pick[0], asker: qzOther(me.who), round: nextRound }).select().single();
      }).then(function () { qzBusy = false; loadQuiz(); }).catch(function () { qzBusy = false; });
    } else {
      if (qzBusy) return; qzBusy = true;
      sb.from('quiz').select('q').eq('round', round).then(function (res) {
        var used = (res.data || []).map(function (r) { return r.q; });
        var pool = QZBANK.filter(function (b) { return used.indexOf(b[1]) < 0; });
        if (!pool.length) pool = QZBANK.slice();
        var pick = pool[Math.floor(Math.random() * pool.length)];
        return sb.from('quiz').insert({ q: pick[1], cat: pick[0], asker: row.asker || me.who, round: round }).select().single();
      }).then(function () { qzBusy = false; loadQuiz(); }).catch(function () { qzBusy = false; });
    }
  }

  /* ---------- كوبونات الحب ---------- */
  var CPBANK = ['فطار في السرير', 'مساج نص ساعة', 'ليلة فيلم من اختيارك', 'يوم من غير موبايل',
    'خروجة مفاجأة', 'قهوة الصبح عليّا', 'رحلة يوم واحد', 'أنا اللي بغسل المواعين',
    'سهرة على البحر', 'حاجة من غير ما تطلبها', 'يوم كامل من غير ما حد يقاطعنا', 'عشا بره على حسابي',
    'أنا اللي بصحّيك الصبح', 'جولة بالعربية على البحر', 'يوم كامل بلبسك اللي بتحبه', 'ساعة كلام من غير موبايل',
    'فطار بره قبل الشغل', 'ليلة نجوم على السطح', 'مفيش شغل النهاردة', 'أنا اللي بختار هدومك النهاردة'];
  var cpMode = 'wallet', cpPick = '', cpBusy = false;

  function loadCoupons() {
    sb.from('coupons').select('id,title,from_who,used,used_at,created_at').order('created_at', { ascending: false }).limit(60)
      .then(function (res) { cpPaint(res.data || []); })
      .catch(function () {
        var b = $('#cplist'); if (b) b.innerHTML = '<div class="cp-empty">مش قادرين نجيب الكوبونات دلوقتي</div>';
      });
  }

  function cpDate(s) {
    if (!s) return '';
    try { return new Date(s).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }); } catch (e) { return ''; }
  }

  function cpPaint(rows) {
    var list = $('#cplist'), cnt = $('#cpcount');
    if (!list) return;
    var avail = rows.filter(function (r) { return !r.used; }).length;
    if (cnt) cnt.textContent = rows.length ? arCount(rows.length, 'كوبون واحد', 'كوبونين', 'كوبونات', 'كوبون') : '';
    var h = '';
    rows.forEach(function (r) {
      var mine = r.from_who === me.who;
      var side = r.used
        ? '<span class="cp-stamp">اتستخدم</span>'
        : (mine ? '<span class="cp-wait2">معاه</span>' : '<button class="cp-use" data-cpuse="' + esc(r.id) + '" type="button">استخدمه</button>');
      var meta = (mine ? 'منك لـ' + whoIs(qzOther(me.who)) : 'من ' + whoIs(r.from_who));
      if (r.used) meta += ' · استخدمه ' + cpDate(r.used_at);
      else meta += ' · صالح لمرة واحدة';
      h += '<div class="cp-t' + (r.used ? ' used' : '') + '"><div class="cp-main"><b>' + esc(r.title) + '</b><i>' + esc(meta) + '</i></div>'
        + '<div class="cp-side">' + side + '</div></div>';
    });
    if (!rows.length) h = '<div class="cp-empty">لسه مفيش كوبونات — اعمل أول كوبون واديهاله</div>';
    if (cpMode === 'pick') {
      h += '<div class="cp-pickwrap"><div class="cp-pickh"><b>اختار كوبون تبعته لـ' + esc(whoIs(qzOther(me.who))) + '</b>'
        + '<button class="cp-x" id="cpx" type="button">×</button></div><div class="cp-pick">';
      CPBANK.forEach(function (t, i) {
        h += '<button class="cp-idea' + (cpPick === t ? ' on' : '') + '" data-cpidea="' + i + '" type="button">' + esc(t) + '</button>';
      });
      h += '</div><div class="cp-own"><input id="cpown" type="text" maxlength="80" placeholder="أو اكتب كوبونك" autocomplete="off">'
        + '<button class="cp-send" id="cpsend" type="button"' + (cpPick ? '' : ' disabled') + '>ابعت</button></div></div>';
    }
    list.innerHTML = h;
    var nb = $('#cpnew'); if (nb) nb.classList.toggle('hidden', cpMode === 'pick');
    cpWire();
  }

  function cpWire() {
    var nb = $('#cpnew');
    if (nb) nb.onclick = function () { cpMode = 'pick'; cpPick = ''; loadCoupons(); };
    var x = $('#cpx');
    if (x) x.onclick = function () { cpMode = 'wallet'; cpPick = ''; loadCoupons(); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-cpidea]'), function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-cpidea');
        cpPick = CPBANK[i] || '';
        Array.prototype.forEach.call(document.querySelectorAll('[data-cpidea]'), function (o) { o.classList.toggle('on', o === b); });
        var s = $('#cpsend'); if (s) s.disabled = false;
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-cpuse]'), function (b) {
      b.onclick = function () { cpUse(b.getAttribute('data-cpuse')); };
    });
    var send = $('#cpsend');
    if (send) send.onclick = function () {
      var own = $('#cpown');
      var t = (own && own.value || '').trim() || cpPick;
      if (!t) return;
      cpGive(t);
    };
  }

  function cpGive(title) {
    if (cpBusy) return; cpBusy = true;
    var s = $('#cpsend'); if (s) { s.disabled = true; s.textContent = 'بيبعت…'; }
    sb.from('coupons').insert({ title: title, from_who: me.who, used: false }).then(function () {
      cpBusy = false; cpMode = 'wallet'; cpPick = ''; loadCoupons();
    }).catch(function () { cpBusy = false; if (s) { s.disabled = false; s.textContent = 'ابعت'; } });
  }

  function cpUse(id) {
    if (cpBusy) return; cpBusy = true;
    sb.from('coupons').update({ used: true, used_at: new Date().toISOString() }).eq('id', id)
      .then(function () { cpBusy = false; loadCoupons(); })
      .catch(function () { cpBusy = false; });
  }

  /* ---------- العجلة ---------- */
  var WHL = {
    food: ['كشري', 'بيتزا', 'مشويات', 'سمك', 'مكرونة', 'شاورما', 'فطير', 'طواجن'],
    out: ['البحر', 'البلد', 'قهوة', 'سينما', 'حديقة', 'مول', 'النيل', 'مفاجأة']
  };
  var whKind = 'food', whRot = 0, whBusy = false;

  function whShow(kind) {
    whKind = kind;
    Array.prototype.forEach.call(document.querySelectorAll('#whtabs .whtab'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-wh') === kind);
    });
    var f = $('#whfood'), o = $('#whout');
    if (f) f.classList.toggle('hidden', kind !== 'food');
    if (o) o.classList.toggle('hidden', kind !== 'out');
    var rot = $('#whrot');
    whRot = 0;
    if (rot) { rot.style.transition = 'none'; rot.style.transform = 'rotate(0deg)'; }
    setTimeout(function () { if (rot) rot.style.transition = ''; }, 30);
    var r = $('#whres');
    var last = '';
    try { last = localStorage.getItem('mb_wh_' + kind) || ''; } catch (e) {}
    if (r) r.textContent = last;
  }

  function whSpin() {
    if (whBusy) return;
    whBusy = true;
    var list = WHL[whKind] || [], n = list.length || 8;
    var idx = Math.floor(Math.random() * n);
    var step = 360 / n;
    var target = (360 - ((idx * step) % 360)) % 360;
    var cur = ((whRot % 360) + 360) % 360;
    var add = ((target - cur) + 360) % 360 + 360 * 4;
    whRot += add;
    var rot = $('#whrot');
    if (rot) rot.style.transform = 'rotate(' + whRot + 'deg)';
    var go = $('#whgo'); if (go) { go.disabled = true; go.textContent = 'بتلف…'; }
    var res = $('#whres'); if (res) res.textContent = '';
    setTimeout(function () {
      var win = list[idx] || '';
      if (res) res.textContent = win;
      try { localStorage.setItem('mb_wh_' + whKind, win); } catch (e) {}
      if (go) { go.disabled = false; go.textContent = 'لُف تاني'; }
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
      whBusy = false;
    }, 4300);
  }

  function wireWheel() {
    Array.prototype.forEach.call(document.querySelectorAll('#whtabs .whtab'), function (b) {
      b.onclick = function () { if (!whBusy) whShow(b.getAttribute('data-wh')); };
    });
    var go = $('#whgo'); if (go) go.onclick = whSpin;
    whShow('food');
  }

  /* ---------- هنشوف إيه؟ ---------- */
  var wlKind = 'film', wlBusy = false, wlRows = [], wlDel = '', wlPress = null;

  function wlLoad() {
    sb.from('watch').select('id,title,kind,r_abouda,r_shosho,watched,by_who,created_at').order('created_at', { ascending: false }).limit(60)
      .then(function (res) { wlRows = res.data || []; wlPaint(); })
      .catch(function () { var b = $('#wllist'); if (b) b.innerHTML = '<div class="wl-empty">مش قادرين نجيب القايمة دلوقتي</div>'; });
  }

  function wlStars(r, mine) {
    var v = mine ? (r['r_' + me.who] || 0) : (r['r_' + qzOther(me.who)] || 0);
    if (!mine && !v) return '<span class="wl-norate">لم يقيّم</span>';
    var s = '';
    for (var i = 1; i <= 5; i++) {
      s += mine
        ? '<button class="wl-star' + (i <= v ? ' on' : '') + '" data-wlrate="' + esc(r.id) + '" data-wlv="' + i + '" type="button">★</button>'
        : '<span class="wl-star' + (i <= v ? ' on' : '') + '">★</span>';
    }
    return (mine && !v ? '<span class="wl-norate" style="margin-left:4px">قيّم</span>' : '') + '<span class="wl-stars">' + s + '</span>';
  }

  function wlPaint() {
    var list = $('#wllist'), cnt = $('#wlcount');
    if (!list) return;
    if (cnt) cnt.textContent = wlRows.length ? arCount(wlRows.length, 'واحد في القايمة', 'اتنين في القايمة', 'في القايمة', 'في القايمة') : '';
    if (!wlRows.length) { list.innerHTML = '<div class="wl-empty">القايمة فاضية — ضيف أول حاجة</div>'; wlWire(); return; }
    var h = '';
    wlRows.forEach(function (r) {
      var del = wlDel === r.id;
      h += '<div class="wl-t' + (r.watched ? ' seen' : '') + (del ? ' del' : '') + '" data-wlrow="' + esc(r.id) + '">'
        + '<div class="wl-ic">' + (r.kind === 'series' ? 'مسلسل' : 'فيلم') + '</div>'
        + '<div class="wl-main"><b>' + esc(r.title) + '</b>'
        + '<div class="wl-rates"><span class="wl-rate wl-mine"><b>' + esc(whoIs(me.who)) + '</b>' + wlStars(r, true) + '</span>'
        + '<span class="wl-rate"><b>' + esc(whoIs(qzOther(me.who))) + '</b>' + wlStars(r, false) + '</span></div></div>'
        + (del
          ? '<span class="wl-delbar"><b>أشيله؟</b><button class="wl-yes" data-wldel="' + esc(r.id) + '" type="button">امسح</button><button class="wl-no" data-wlcancel="1" type="button">بلاش</button></span>'
          : (r.watched
            ? '<span class="wl-seen" data-wlseen="' + esc(r.id) + '">شوفناه</span>'
            : '<button class="wl-mark" data-wlseen="' + esc(r.id) + '" type="button">شوفناه</button>'))
        + '</div>';
    });
    list.innerHTML = h;
    wlWire();
  }

  function wlWire() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-wlrate]'), function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        wlRate(b.getAttribute('data-wlrate'), +b.getAttribute('data-wlv'));
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wlseen]'), function (b) {
      b.onclick = function (e) { e.stopPropagation(); wlSeen(b.getAttribute('data-wlseen')); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wldel]'), function (b) {
      b.onclick = function (e) { e.stopPropagation(); wlRemove(b.getAttribute('data-wldel')); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wlcancel]'), function (b) {
      b.onclick = function (e) { e.stopPropagation(); wlDel = ''; wlPaint(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-wlrow]'), function (row) {
      row.onpointerdown = function () {
        var id = row.getAttribute('data-wlrow');
        clearTimeout(wlPress);
        wlPress = setTimeout(function () { wlDel = id; wlPaint(); }, 600);
      };
      row.onpointerup = row.onpointercancel = row.onpointerleave = function () { clearTimeout(wlPress); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('#wlkind .wlk'), function (b) {
      b.onclick = function () {
        wlKind = b.getAttribute('data-wk');
        Array.prototype.forEach.call(document.querySelectorAll('#wlkind .wlk'), function (o) { o.classList.toggle('on', o === b); });
      };
    });
    var send = $('#wlsend');
    if (send) send.onclick = function () {
      var inp = $('#wlin');
      var t = (inp && inp.value || '').trim();
      if (!t || wlBusy) return;
      wlBusy = true; send.disabled = true; send.textContent = 'بيضيف…';
      sb.from('watch').insert({ title: t, kind: wlKind, by_who: me.who }).then(function () {
        wlBusy = false; send.disabled = false; send.textContent = 'ضيف للقايمة';
        if (inp) inp.value = '';
        wlLoad();
      }).catch(function () { wlBusy = false; send.disabled = false; send.textContent = 'ضيف للقايمة'; });
    };
  }

  function wlRate(id, v) {
    if (wlBusy) return; wlBusy = true;
    var upd = {}; upd['r_' + me.who] = v;
    sb.from('watch').update(upd).eq('id', id).then(function () { wlBusy = false; wlLoad(); })
      .catch(function () { wlBusy = false; });
  }

  function wlSeen(id) {
    if (wlBusy) return; wlBusy = true;
    var row = wlRows.filter(function (r) { return r.id === id; })[0] || {};
    sb.from('watch').update({ watched: !row.watched, by_who: me.who }).eq('id', id)
      .then(function () { wlBusy = false; wlLoad(); }).catch(function () { wlBusy = false; });
  }

  function wlRemove(id) {
    if (wlBusy) return; wlBusy = true;
    logAct('del', 'watch', 'فيلم');
    sb.from('watch').delete().eq('id', id).then(function () { wlBusy = false; wlDel = ''; wlLoad(); })
      .catch(function () { wlBusy = false; });
  }

  /* ---------- تحدي الأسبوع ---------- */
  var CHBANK = ['مفيش موبايل على العشا', 'نص ساعة رياضة كل يوم', 'ننام قبل ١٢', 'مفيش سكر أسبوع',
    'نقرا ١٠ صفحة', 'نطبخ حاجة جديدة', 'نصحى نص ساعة بدري'];
  var CHDAYS = ['السبت', 'الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة'];
  var CHLET = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
  var chRow = null, chMode = 'week', chPick = '', chBusy = false;

  function chTodayIdx() { return (new Date().getDay() + 1) % 7; }
  function chWeekStart() {
    var d = new Date();
    var back = (d.getDay() + 1) % 7;
    d.setDate(d.getDate() - back);
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function chMarks(r) { return (r && r.marks) || {}; }

  function chLoad() {
    sb.from('challenge').select('id,title,week_start,marks,created_at').order('created_at', { ascending: false }).limit(1)
      .then(function (res) {
        var r = (res.data || [])[0] || null;
        chRow = (r && r.week_start === chWeekStart()) ? r : null;
        chPaint();
      })
      .catch(function () {
        var b = $('#chbody'); if (b) b.innerHTML = '<div class="ch-empty">مش قادرين نجيب التحدي دلوقتي</div>';
      });
  }

  function chPaint() {
    var body = $('#chbody'), wk = $('#chweek');
    if (!body) return;
    if (wk) wk.textContent = 'الأسبوع ده';
    if (!chRow) {
      if (wk) wk.textContent = '';
      body.innerHTML = '<div class="ch-empty">مفيش تحدي الأسبوع ده — ابدأ واحد</div>';
      if (chMode === 'pick') body.innerHTML += chPickHtml();
      chWire(); return;
    }
    var marks = chMarks(chRow);
    var t = chTodayIdx();
    var h = '<div class="ch-title">' + esc(chRow.title) + '</div>'
      + '<div class="ch-sub">تحدي الأسبوع · يبدأ السبت · النهاردة ' + CHDAYS[t] + '</div>';
    [me.who, qzOther(me.who)].forEach(function (w) {
      var arr = marks[w] || [];
      var mine = w === me.who;
      h += '<div class="ch-prow"><div class="ch-plabel"><b>' + esc(whoIs(w)) + '</b><span>' + ar(arr.length) + '/' + ar(7) + '</span></div><div class="ch-days">';
      for (var i = 0; i < 7; i++) {
        h += '<button class="ch-day' + (arr.indexOf(i) >= 0 ? ' on' : '') + (i === t ? ' today' : '') + '"'
          + (mine ? ' data-chday="' + i + '"' : ' disabled') + ' type="button">' + CHLET[i] + '</button>';
      }
      h += '</div></div>';
    });
    if (chMode === 'pick') h += chPickHtml();
    body.innerHTML = h;
    chWire();
  }

  function chPickHtml() {
    var h = '<div class="ch-pick"><div class="ch-pickh"><b>اختار تحدي الأسبوع</b><button class="ch-x" id="chx" type="button">×</button></div><div class="ch-ideas">';
    CHBANK.forEach(function (t, i) {
      h += '<button class="ch-idea' + (chPick === t ? ' on' : '') + '" data-chidea="' + i + '" type="button">' + esc(t) + '</button>';
    });
    h += '</div><div class="ch-own"><input id="chown" type="text" maxlength="60" placeholder="أو اكتب تحدي" autocomplete="off">'
      + '<button class="ch-send" id="chsend" type="button">ابدأ</button></div></div>';
    return h;
  }

  function chWire() {
    var nb = $('#chnew');
    if (nb) { nb.classList.toggle('hidden', chMode === 'pick'); nb.onclick = function () { chMode = 'pick'; chPick = ''; chPaint(); }; }
    var x = $('#chx');
    if (x) x.onclick = function () { chMode = 'week'; chPick = ''; chPaint(); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-chidea]'), function (b) {
      b.onclick = function () {
        chPick = CHBANK[+b.getAttribute('data-chidea')] || '';
        Array.prototype.forEach.call(document.querySelectorAll('[data-chidea]'), function (o) { o.classList.toggle('on', o === b); });
      };
    });
    var send = $('#chsend');
    if (send) send.onclick = function () {
      var own = $('#chown');
      var t = (own && own.value || '').trim() || chPick;
      if (t) chStart(t);
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-chday]'), function (b) {
      b.onclick = function () { chToggle(+b.getAttribute('data-chday')); };
    });
  }

  function chStart(title) {
    if (chBusy) return; chBusy = true;
    var s = $('#chsend'); if (s) { s.disabled = true; s.textContent = 'بيبدأ…'; }
    var m = {}; m[me.who] = [];
    sb.from('challenge').insert({ title: title, week_start: chWeekStart(), marks: m }).then(function () {
      chBusy = false; chMode = 'week'; chPick = ''; chLoad();
    }).catch(function () { chBusy = false; if (s) { s.disabled = false; s.textContent = 'ابدأ'; } });
  }

  function chToggle(i) {
    if (chBusy || !chRow) return; chBusy = true;
    var marks = chMarks(chRow);
    var arr = (marks[me.who] || []).slice();
    var at = arr.indexOf(i);
    if (at >= 0) arr.splice(at, 1); else arr.push(i);
    marks[me.who] = arr;
    sb.from('challenge').update({ marks: marks }).eq('id', chRow.id).then(function () { chBusy = false; chLoad(); })
      .catch(function () { chBusy = false; });
  }

  /* ---------- رسمتنا ---------- */
  var drColor = '#6d1f30', drW = 4, drEr = false, drDrawing = false, drPts = [], drCache = [], drClearAsk = false;
  function drCv() { return $('#drcv'); }
  function drPt(e) {
    var cv = drCv(); if (!cv) return [0, 0];
    var r = cv.getBoundingClientRect();
    return [Math.round((e.clientX - r.left) / r.width * 640), Math.round((e.clientY - r.top) / r.height * 420)];
  }
  function drDrawStroke(s, ctx) {
    var g = ctx || (drCv() && drCv().getContext('2d'));
    if (!g || !s.path || !s.path.length) return;
    g.strokeStyle = s.color || '#6d1f30';
    g.lineWidth = s.w || 4;
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(s.path[0][0], s.path[0][1]);
    for (var i = 1; i < s.path.length; i++) g.lineTo(s.path[i][0], s.path[i][1]);
    g.stroke();
  }
  function drClearCanvas() {
    var cv = drCv(); if (!cv) return;
    var g = cv.getContext('2d');
    g.fillStyle = '#fdf7ea'; g.fillRect(0, 0, cv.width, cv.height);
  }
  function drRepaint() {
    drClearCanvas();
    var g = drCv().getContext('2d');
    drCache.forEach(function (s) { drDrawStroke(s, g); });
  }
  function drLoad() {
    sb.from('strokes').select('id,path,color,w,by_who').order('created_at', { ascending: true }).limit(300)
      .then(function (res) { drCache = res.data || []; drRepaint(); })
      .catch(function () {});
  }
  function drSetTools() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-drc]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-drc') === drColor && !drEr);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-drw]'), function (b) {
      b.classList.toggle('on', +b.getAttribute('data-drw') === drW);
    });
    var er = $('#drer'); if (er) er.classList.toggle('on', drEr);
  }
  function wireDraw() {
    var cv = drCv(); if (!cv) return;
    drClearCanvas();
    drLoad();
    cv.onpointerdown = function (e) {
      e.preventDefault();
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      drDrawing = true; drPts = [drPt(e)];
    };
    cv.onpointermove = function (e) {
      if (!drDrawing) return;
      e.preventDefault();
      var p = drPt(e);
      var last = drPts[drPts.length - 1];
      if (Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) < 2) return;
      drPts.push(p);
      var g = cv.getContext('2d');
      drDrawStroke({ path: [last, p], color: drEr ? '#fdf7ea' : drColor, w: drEr ? 22 : drW }, g);
    };
    cv.onpointerup = cv.onpointercancel = function () {
      if (!drDrawing) return;
      drDrawing = false;
      if (drPts.length < 2) { drPts = []; return; }
      var s = { path: drPts.slice(), color: drEr ? '#fdf7ea' : drColor, w: drEr ? 22 : drW, by_who: me.who };
      drPts = [];
      sb.from('strokes').insert(s).select().then(function (res) {
        var row = (res.data || [])[0];
        if (row) drCache.push(row);
      }).catch(function () {});
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-drc]'), function (b) {
      b.onclick = function () { drColor = b.getAttribute('data-drc'); drEr = false; drSetTools(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-drw]'), function (b) {
      b.onclick = function () { drW = +b.getAttribute('data-drw'); drEr = false; drSetTools(); };
    });
    var er = $('#drer');
    if (er) er.onclick = function () { drEr = !drEr; drSetTools(); };
    var un = $('#drun');
    if (un) un.onclick = function () {
      var mine = drCache.filter(function (s) { return s.by_who === me.who; });
      var last = mine[mine.length - 1];
      if (!last) return;
      logAct('del', 'strokes', 'خط في الرسمة');
      sb.from('strokes').delete().eq('id', last.id).then(function () {
        drCache = drCache.filter(function (s) { return s.id !== last.id; });
        drRepaint();
      }).catch(function () {});
    };
    var cl = $('#drcl');
    if (cl) cl.onclick = function () {
      if (!drClearAsk) {
        drClearAsk = true; cl.textContent = 'متأكد؟ دوس تاني';
        setTimeout(function () { drClearAsk = false; cl.textContent = 'امسح الكل'; }, 3500);
        return;
      }
      drClearAsk = false; cl.textContent = 'امسح الكل';
      logAct('del', 'strokes', 'مسح الرسمة كلها');
      sb.from('strokes').delete().neq('id', '00000000-0000-0000-0000-000000000000').then(function () {
        drCache = []; drRepaint();
      }).catch(function () {});
    };
    drSetTools();
  }
  /* ---------- محتاج حاجة ---------- */
  var NEEDT = { talk: 'محتاج أتكلم', support: 'محتاج دعم', sit: 'عايز أقعد معاك حتى لو ساكتين', hug: 'محتاج حضن', call: 'محتاج تكلمني', space: 'محتاج سيبني شوية' };
  var ndBusy = false, ndOn = '';

  function ndWhen(ts) {
    var d = (Date.now() - new Date(ts).getTime()) / 60000;
    if (d < 1) return 'دلوقتي';
    if (d < 60) return 'من ' + ar(Math.round(d)) + ' دقيقة';
    if (d < 1440) return 'من ' + ar(Math.round(d / 60)) + ' ساعة';
    return '';
  }

  function ndHide() {
    var bn = $('#needbanner'); if (bn) bn.style.display = 'none';
  }
  function ndLoad() {
    var bn = $('#needbanner'), tx = $('#needbantxt'), s2 = $('#needsent');
    sb.from('needs').select('id,kind,by_who,created_at').order('created_at', { ascending: false }).limit(1)
      .then(function (res) {
        var r = (res.data || [])[0] || null;
        if (!r || r.by_who === me.who || (Date.now() - new Date(r.created_at).getTime()) > 43200000) { ndHide(); if (s2) s2.textContent = ''; return; }
        /* فيه احتياج جديد من التاني — نشوف اتجاوبنا عليه ولا لأ */
        return sb.from('messages').select('id,created_at').eq('kind', 'need_ok').gte('created_at', r.created_at).limit(1).then(function (ok) {
          var answered = ((ok && ok.data) || []).length > 0;
          if (s2) s2.textContent = '';
          if (answered) { ndHide(); return; }
          if (bn && tx) {
            tx.textContent = whoIs(r.by_who) + ' ' + (NEEDT[r.kind] || 'محتاجك') + ' · ' + ndWhen(r.created_at);
            bn.style.display = 'flex';
            bn.setAttribute('data-need-id', r.id);
          }
        });
      }).catch(function () { ndHide(); });
  }

  function wireNeeds() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-needok]'), function (b) {
      b.onclick = function () {
        var what = b.getAttribute('data-needok');
        var txt = what === 'call' ? 'هكلمك دلوقتي' : 'أنا هنا معاك';
        send(txt, 'need_ok');
        ndHide();
        toast('قولهالك');
        if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-need]'), function (b) {
      b.onclick = function () {
        if (ndBusy) return;
        var kind = b.getAttribute('data-need');
        ndBusy = true;
        Array.prototype.forEach.call(document.querySelectorAll('[data-need]'), function (o) { o.classList.toggle('on', o === b); });
        var s = $('#needsent'); if (s) s.textContent = 'بيبعت…';
        sb.from('needs').insert({ kind: kind, by_who: me.who }).then(function () {
          ndBusy = false;
          if (s) s.textContent = 'وصلتله ♥';
          if (navigator.vibrate) { try { navigator.vibrate(14); } catch (e) {} }
          setTimeout(function () {
            Array.prototype.forEach.call(document.querySelectorAll('[data-need]'), function (o) { o.classList.remove('on'); });
            var s2 = $('#needsent'); if (s2) s2.textContent = '';
          }, 3200);
        }).catch(function () {
          ndBusy = false;
          Array.prototype.forEach.call(document.querySelectorAll('[data-need]'), function (o) { o.classList.remove('on'); });
          var s3 = $('#needsent'); if (s3) s3.textContent = 'مش راح… جرّب تاني';
        });
      };
    });
    ndLoad();
  }

  /* ---------- هدنة ---------- */
  var trRow = null, trBusy = false, trEditing = false;
  function trKey(w) { return w === 'abouda' ? 'note_a' : 'note_s'; }
  function trMine(r) { return r ? (r[trKey(me.who)] || '') : ''; }
  function trTheirs(r) { return r ? (r[trKey(qzOther(me.who))] || '') : ''; }

  function trLoad() {
    sb.from('truce').select('id,by_who,note_a,note_s,closed,closed_at,created_at')
      .eq('closed', false).order('created_at', { ascending: false }).limit(1)
      .then(function (res) {
        var r = (res.data || [])[0] || null;
        if (r && (Date.now() - new Date(r.created_at).getTime()) > 86400000) {
          return sb.from('truce').update({ closed: true, closed_at: new Date().toISOString() }).eq('id', r.id)
            .then(function () { trRow = null; trPaint(); });
        }
        trRow = r; trPaint();
      })
      .catch(function () {
        var b = $('#trbody'); if (b) b.innerHTML = '<div class="tr-wait">مش قادرين نفتح الهدنة دلوقتي</div>';
      });
  }

  function trPaint() {
    var body = $('#trbody'), note = $('#trnote');
    if (!body) return;
    if (note) note.textContent = trRow ? 'هدنة مفتوحة' : 'وقت الزعل';
    var h = '';
    if (!trRow) {
      h = '<div class="tr-lead">لو في زعل، دوس «عايز هدنة». كل واحد يكتب اللي مضايقه بهدوء، ومحدش يرد على التاني قبل ما يقرا.</div>'
        + '<button class="tr-go" id="trgo" type="button">عايز هدنة</button>';
    } else {
      var mine = trMine(trRow), theirs = trTheirs(trRow);
      var iStarted = trRow.by_who === me.who;
      if (mine && theirs) {
        h = '<div class="tr-step">اللي مضايق كل واحد</div>'
          + '<div class="tr-note"><b>' + esc(whoIs(me.who)) + '</b><p>' + esc(mine) + '</p></div>'
          + '<div class="tr-note"><b>' + esc(whoIs(qzOther(me.who))) + '</b><p>' + esc(theirs) + '</p></div>'
          + '<button class="tr-close" id="trclose" type="button">خلصنا — نتكلم بهدوء</button>';
      } else if (mine && !trEditing) {
        h = '<div class="tr-step">كلامك محفوظ — ' + esc(whoIs(qzOther(me.who))) + ' لسه ما كتبتش</div>'
          + '<div class="tr-note"><b>أنت كتبت</b><p>' + esc(mine) + '</p></div>'
          + '<div class="tr-acts"><button class="tr-edit" id="tredit" type="button">عدّل</button>'
          + (iStarted ? '<button class="tr-cancel" id="trcancel" type="button">إلغاء الهدنة</button>' : '') + '</div>'
          + '<div class="tr-wait">مستني ' + esc(whoIs(qzOther(me.who))) + ' تكتب…</div>';
      } else {
        h = '<div class="tr-step">اكتب اللي مضايقك — من غير عصبية</div>'
          + '<textarea class="tr-in" id="trin" maxlength="600" placeholder="اللي مضايقني إن…">' + esc(trEditing ? mine : '') + '</textarea>'
          + '<div class="tr-acts">'
          + (trEditing ? '<button class="tr-edit" id="trback" type="button">بلاش تعديل</button>' : '')
          + (iStarted ? '<button class="tr-cancel" id="trcancel" type="button">إلغاء الهدنة</button>' : '') + '</div>'
          + '<button class="tr-send" id="trsend" type="button">' + (trEditing ? 'حفظ التعديل' : 'ابعت') + '</button>'
          + '<div class="tr-wait">مستني ' + esc(whoIs(qzOther(me.who))) + ' تكتب…</div>';
      }
    }
    body.innerHTML = h;
    trWire();
  }

  function trWire() {
    var go = $('#trgo');
    if (go) go.onclick = function () { trStart(); };
    var send = $('#trsend');
    if (send) send.onclick = function () {
      var t = $('#trin'); var v = (t && t.value || '').trim();
      if (v) trSend(v);
    };
    var ed = $('#tredit');
    if (ed) ed.onclick = function () { trEditing = true; trPaint(); };
    var back = $('#trback');
    if (back) back.onclick = function () { trEditing = false; trPaint(); };
    var ca = $('#trcancel');
    if (ca) ca.onclick = function () { trCancel(); };
    var cl = $('#trclose');
    if (cl) cl.onclick = function () { trClose(); };
  }

  function trStart() {
    if (trBusy) return; trBusy = true;
    sb.from('truce').insert({ by_who: me.who }).then(function () { trBusy = false; trLoad(); })
      .catch(function () { trBusy = false; });
  }
  function trSend(v) {
    if (trBusy || !trRow) return; trBusy = true;
    var upd = {}; upd[trKey(me.who)] = v;
    sb.from('truce').update(upd).eq('id', trRow.id).then(function () { trBusy = false; trEditing = false; trLoad(); })
      .catch(function () { trBusy = false; });
  }
  function trCancel() {
    if (trBusy || !trRow) return; trBusy = true;
    sb.from('truce').update({ closed: true, closed_at: new Date().toISOString() }).eq('id', trRow.id)
      .then(function () { trBusy = false; trRow = null; trPaint(); }).catch(function () { trBusy = false; });
  }
  function trClose() {
    if (trBusy || !trRow) return; trBusy = true;
    sb.from('truce').update({ closed: true, closed_at: new Date().toISOString() }).eq('id', trRow.id)
      .then(function () { trBusy = false; trRow = null; trPaint(); }).catch(function () { trBusy = false; });
  }

  /* ---------- بيتنا ---------- */
  var hmKind = 'supply', hmRows = [], hmBusy = false, hmDel = '', hmPress = null;
  var HMKIND = { supply: 'طلبات البيت', chore: 'المهام', bill: 'الفواتير' };

  function hmLoad() {
    sb.from('home').select('id,kind,title,who,done,due,amount,created_at').order('created_at', { ascending: false }).limit(120)
      .then(function (res) { hmRows = res.data || []; hmPaint(); })
      .catch(function () { var b = $('#hmlist'); if (b) b.innerHTML = '<div class="hm-empty">مش قادرين نجيب القايمة دلوقتي</div>'; });
  }

  function hmDue(d) {
    if (!d) return '';
    var t = new Date(d + 'T00:00:00').getTime() - new Date(new Date().toDateString()).getTime();
    var days = Math.round(t / 86400000);
    if (days < 0) return 'فات ميعادها';
    if (days === 0) return 'النهاردة';
    if (days === 1) return 'بكرة';
    return 'بعد ' + arCount(days, 'يوم واحد', 'يومين', 'أيام', 'يوم');
  }

  function hmPaint() {
    var list = $('#hmlist'), cnt = $('#hmcount');
    if (!list) return;
    Array.prototype.forEach.call(document.querySelectorAll('#hmtabs .hmtab'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-hm') === hmKind);
    });
    var rows = hmRows.filter(function (r) { return r.kind === hmKind; });
    var doneN = rows.filter(function (r) { return r.done; }).length;
    if (cnt) cnt.textContent = ar(doneN) + ' من ' + ar(rows.length);
    if (!rows.length) { list.innerHTML = '<div class="hm-empty">مفيش حاجة في ' + HMKIND[hmKind] + ' لسه</div>'; hmWire(); return; }
    var h = '';
    rows.forEach(function (r) {
      var del = hmDel === r.id;
      h += '<div class="hm-r' + (r.done ? ' done' : '') + (del ? ' del' : '') + '" data-hmrow="' + esc(r.id) + '">'
        + '<span class="hm-ck" data-hmtog="' + esc(r.id) + '">✓</span>'
        + '<span class="hm-t" data-hmtog="' + esc(r.id) + '">' + esc(r.title) + '</span>'
        + (r.kind === 'chore' && r.who ? '<span class="hm-who">' + esc(whoIs(r.who)) + '</span>' : '')
        + (r.kind === 'bill' && r.amount ? '<span class="hm-amt">' + esc(r.amount) + '</span>' : '')
        + (r.kind === 'bill' && r.due ? '<span class="hm-due' + ((function () { var s = hmDue(r.due); return s === 'النهاردة' || s === 'بكرة' || s === 'فات ميعادها'; })() ? ' soon' : '') + '">' + esc(hmDue(r.due)) + '</span>' : '')
        + (del
          ? '<span class="hm-delbar"><b>أشيله؟</b><button class="hm-yes" data-hmdel="' + esc(r.id) + '" type="button">امسح</button><button class="hm-no" data-hmcancel="1" type="button">بلاش</button></span>'
          : '')
        + '</div>';
    });
    list.innerHTML = h;
    hmWire();
  }

  function hmWire() {
    Array.prototype.forEach.call(document.querySelectorAll('#hmtabs .hmtab'), function (b) {
      b.onclick = function () { hmKind = b.getAttribute('data-hm'); hmDel = ''; hmPaint(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-hmtog]'), function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        if (hmDel) return;
        hmToggle(b.getAttribute('data-hmtog'));
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-hmdel]'), function (b) {
      b.onclick = function (e) { e.stopPropagation(); hmRemove(b.getAttribute('data-hmdel')); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-hmcancel]'), function (b) {
      b.onclick = function (e) { e.stopPropagation(); hmDel = ''; hmPaint(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-hmrow]'), function (row) {
      row.onpointerdown = function () {
        var id = row.getAttribute('data-hmrow');
        clearTimeout(hmPress);
        hmPress = setTimeout(function () { hmDel = id; hmPaint(); }, 600);
      };
      row.onpointerup = row.onpointercancel = row.onpointerleave = function () { clearTimeout(hmPress); };
    });
    var send = $('#hmsend');
    if (send) send.onclick = function () {
      var inp = $('#hmin');
      var t = (inp && inp.value || '').trim();
      if (!t || hmBusy) return;
      hmBusy = true; send.disabled = true; send.textContent = 'بيضيف…';
      var row = { kind: hmKind, title: t, done: false };
      if (hmKind === 'chore') row.who = me.who;
      sb.from('home').insert(row).then(function () {
        hmBusy = false; send.disabled = false; send.textContent = 'ضيف';
        if (inp) inp.value = '';
        hmLoad();
      }).catch(function () { hmBusy = false; send.disabled = false; send.textContent = 'ضيف'; });
    };
  }

  function hmToggle(id) {
    if (hmBusy) return; hmBusy = true;
    var r = hmRows.filter(function (x) { return x.id === id; })[0] || {};
    sb.from('home').update({ done: !r.done }).eq('id', id).then(function () { hmBusy = false; hmLoad(); })
      .catch(function () { hmBusy = false; });
  }
  function hmRemove(id) {
    if (hmBusy) return; hmBusy = true;
    logAct('del', 'home', 'حاجة من البيت');
    sb.from('home').delete().eq('id', id).then(function () { hmBusy = false; hmDel = ''; hmLoad(); })
      .catch(function () { hmBusy = false; });
  }

  /* ---------- الموجة الصوتية ---------- */
  var waveCache = {}, waveCtx = null, waveJobs = {};
  function waveColors(wv) {
    var bub = wv.closest ? wv.closest('.bub') : null;
    var cs = getComputedStyle(bub || wv).color || 'rgb(226,196,139)';
    var m = cs.match(/\d+(\.\d+)?/g) || [226, 196, 139];
    var r = m[0] | 0, g2 = (m[1] | 0), b2 = (m[2] | 0);
    return { on: 'rgb(' + r + ',' + g2 + ',' + b2 + ')', off: 'rgba(' + r + ',' + g2 + ',' + b2 + ',0.22)' };
  }
  function paintWave(wv, frac) {
    if (!wv) return;
    var cv = wv.querySelector('canvas');
    var peaks = wv._peaks;
    if (!cv) return;
    if (!peaks) return;
    var w = cv.clientWidth || wv.clientWidth, h = cv.clientHeight || 26;
    if (!w || !h) { if (!wv._retry) { wv._retry = requestAnimationFrame(function () { wv._retry = 0; paintWave(wv, frac); }); } return; }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    var g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    var c = waveColors(wv), n = peaks.length, bw = 2, gap = 1;
    var step = (w - bw) / Math.max(1, n - 1);
    var cut = frac * w;
    for (var i = 0; i < n; i++) {
      var x = i * step, amp = Math.max(0.06, peaks[i]);
      var bh = Math.max(2, amp * (h - 4));
      g.fillStyle = (x + bw) <= cut ? c.on : c.off;
      g.fillRect(x, (h - bh) / 2, bw, bh);
    }
  }
  function loadWave(path) {
    if (waveCache[path]) return Promise.resolve(waveCache[path]);
    if (waveJobs[path]) return waveJobs[path];
    var job = signedUrl(path).then(function (u) {
      if (!u) return null;
      return fetch(u).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
        if (!waveCtx) waveCtx = new (window.AudioContext || window.webkitAudioContext)();
        return new Promise(function (res) {
          var p = waveCtx.decodeAudioData(buf, function (ab) { res(ab); }, function () { res(null); });
          if (p && p.then) p.then(function (ab) { res(ab); }).catch(function () { res(null); });
        });
      }).then(function (ab) {
        if (!ab) return null;
        var ch = ab.getChannelData(0), N = 44, block = Math.floor(ch.length / N) || 1, peaks = [];
        for (var i = 0; i < N; i++) {
          var s = i * block, e = Math.min(ch.length, s + block), mx = 0;
          for (var j = s; j < e; j += 3) { var v = ch[j] < 0 ? -ch[j] : ch[j]; if (v > mx) mx = v; }
          peaks.push(Math.min(1, mx * 1.35));
        }
        var top = 0; for (var k = 0; k < peaks.length; k++) if (peaks[k] > top) top = peaks[k];
        if (top > 0) for (var q = 0; q < peaks.length; q++) peaks[q] = peaks[q] / top;
        waveCache[path] = peaks;
        return peaks;
      });
    }).catch(function () { return null; });
    waveJobs[path] = job;
    return job;
  }

  /* ---------- voice notes ---------- */
  var rec = null, recChunks = [], recStart = 0;

  function startRec() {
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('الريكورد مش متاح هنا'); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus'
        : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
      rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      recChunks = [];
      rec.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        sendVoice();
      };
      rec.start();
      recStart = Date.now();
      $('#micbtn').classList.add('rec');
      toast('بيسجل… دوس تاني تبعتها');
    }).catch(function () { toast('محتاج إذن المايك'); });
  }

  function stopRec() {
    $('#micbtn').classList.remove('rec');
    if (rec && rec.state === 'recording') rec.stop();
  }

  function sendVoice() {
    var dur = Math.round((Date.now() - recStart) / 1000);
    if (!recChunks.length || dur < 1) { toast('قصيرة أوي'); return; }
    var blob = new Blob(recChunks, { type: recChunks[0].type || 'audio/webm' });
    var ext = blob.type.indexOf('mp4') >= 0 ? 'm4a' : 'webm';
    var path = 'voice/' + me.who + '/' + Date.now() + '.' + ext;
    toast('بيرفع الصوت…');
    sb.storage.from('media').upload(path, blob, { contentType: blob.type }).then(function (r) {
      if (r.error) { toast('الصوت مبعتش'); return; }
      sb.from('messages').insert({
        author_id: me.id, author_slug: me.who, kind: 'voice', body: 'رسالة صوتية', media_path: path, dur: dur
      }).select().then(function (rr) {
        var m = rr.data && rr.data[0];
        if (m && !msgs.some(function (x) { return x.id === m.id; })) { msgs.push(m); renderThread(); }
        notify('text', 'بعتلك رسالة صوتية');
      });
    });
  }

  /* ---------- situation deck ---------- */
  var DECK = [
    ['لو زعلت منك', 'متعملش حاجة. اقعد جنبها وسيبها تتكلم الأول، وبعدين اتكلم.'],
    ['لو الدنيا ضاقت', 'مش محتاجة حل، محتاجة حد يسمع. اسمع بس.'],
    ['لو اتخانقتوا', 'أول واحد يرجع مبيخسرش حاجة. ارجع إنت.'],
    ['لو بعيدة عنك', 'ابعتلها حاجة صغيرة من غير مناسبة. المفاجأة هي الرسالة.'],
    ['لو فرحانة', 'كبّر فرحها. قولها بصوت عالي إنك مبسوط لها.'],
    ['لو تعبانة', 'مش كل حاجة عايزة كلام. ساعات القعدة الساكتة كفاية.'],
    ['لو مشغولة', 'سيبها في حالها، بس قولها إنك موجود ومش مستعجل.'],
    ['لو يومها وحش', 'افتكرلها حاجة حلوة عملتوها مع بعض، واحكيهالها بالتفصيل.'],
    ['لو حسيت إنها بعيدة', 'اسألها سؤال حقيقي، مش «عاملة إيه».'],
    ['لو عايز تفاجئها', 'حاجة صغيرة في وقت مش متوقع أحسن من حاجة كبيرة في يوم متوقع.'],
    ['لو هي اللي زعلانة ومش بتقول', 'متركزش على «مالك»، ركز إنك موجود.'],
    ['لو إنت اللي غلطت', 'اعتذر من غير «بس». الشرح بعدين.'],
    ['لو حسيت إنك مقصر', 'قولها إنك حاسس، من غير ما تستنى منها تطمنك.'],
    ['لو هي نجحت في حاجة', 'خليك أول واحد يقولها، وأول واحد يفتخر بيها قدام الناس.'],
    ['لو اليوم عدى ومكلمتوش', 'ابعت سطر واحد قبل ما تنام. السطر بيفرق.']
  ];
  var deckIdx = -1;

  function deckDraw() {
    var i; do { i = Math.floor(Math.random() * DECK.length); } while (DECK.length > 1 && i === deckIdx);
    deckIdx = i;
    $('#decktitle').textContent = DECK[i][0];
    $('#deckbody').textContent = DECK[i][1];
    var c = $('#deckcard'); c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip');
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
  }

  function deckSend() {
    if (deckIdx < 0) { toast('اسحب موقف الأول'); return; }
    send(DECK[deckIdx][0] + ' — ' + DECK[deckIdx][1], 'dq');
    toast('بعتهولها');
  }

  /* ---------- question jar + safa ---------- */
  var JAR = [
    'إيه أول حاجة في يومك بتفكر فيها؟',
    'إيه اللي نفسك تسمعه من حد دلوقتي؟',
    'إيه أكتر حاجة بتخاف منها ومقولتهاش؟',
    'إيه أكتر حاجة بتحبها في نفسك؟',
    'إيه اللي بتعمله لما تزعل وانت لوحدك؟',
    'إيه أحلى ذكرى من غير ما تحكيها لأي حد؟',
    'إيه الحاجة اللي نفسك تتغير فيك؟',
    'إيه أكتر حاجة بتطمنك؟',
    'إيه اللي نفسك يحصل السنة الجاية؟',
    'إيه الحاجة اللي بتفتخر إنك عملتها؟',
    'إيه أكتر حاجة بتحس إن محدش فاهمها فيك؟',
    'إيه اللي بتحس إنك محتاج تقوله ومحدش سامعك؟',
    'إيه أحلى حاجة حد قالهالك؟',
    'إيه اللي نفسك تعمله معايا ومش قلته؟',
    'إيه الحاجة اللي بتخليك تحس إنك في مكانك الصح؟',
    'إيه أكتر وقت حسيت فيه إنك كبير؟',
    'إيه اللي نفسك تسامح نفسك عليه؟',
    'إيه الحاجة اللي بتعمله وبتخليك مرتاح؟',
    'إيه أكتر حاجة نفسك أقولها ليك؟',
    'إيه اللي نفسك يبقى بينا بعد سنين؟'
  ];
  var SAFAA = [
    'إيه أكتر حاجة نفسك أسمعها منك دلوقتي؟',
    'إيه الحاجة اللي نفسك تفهمها عني ومش سألتني عنها؟',
    'إيه أكتر لحظة حسيت فيها إنك عايز تسيب كل حاجة وتيجي؟',
    'إيه اللي نفسك نغيروا فينا؟',
    'إيه الحلم اللي نفسك نبدأ فيه بكرة الصبح؟'
  ];
  var jarRow = null, jarAns = [], safaRows = [];

  function loadJar() {
    sb.from('jar').select('id,question,by,created_at,kind').eq('kind', 'jar').order('id', { ascending: false }).limit(1).then(function (r) {
      jarRow = (r.data && r.data[0]) || null;
      if (!jarRow) { $('#jarq').textContent = g('لسه مسحبتوش سؤال. دوس سحب.', 'لسه مسحبتوش سؤال. دوسي سحب.'); $('#jaranswers').innerHTML = ''; return; }
      $('#jarq').textContent = jarText(jarRow.question);
      sb.from('jar_answers').select('who,answer').eq('jar_id', jarRow.id).then(function (r2) {
        jarAns = r2.data || [];
        paintJar();
      });
    });
  }

  var JAR_F = [['وانت لوحدك', 'وانتي لوحدك'], ['تعمله معايا ومش قلته', 'تعمليه معايا ومش قولتيه']];
  function jarText(q) {
    var t = String(q || '');
    if (!me || me.who === 'abouda') return t;
    for (var i = 0; i < JAR_F.length; i++) t = t.split(JAR_F[i][0]).join(JAR_F[i][1]);
    return t;
  }
  function paintJar() {
    var mine = jarAns.find(function (x) { return x.who === me.who; });
    var theirs = jarAns.find(function (x) { return x.who !== me.who; });
    var box = $('#jaranswers');
    if (mine && theirs) {
      box.innerHTML = '<div class="a"><div class="w">' + NAMES[me.who] + '</div><div class="t">' + esc(mine.answer) + '</div></div>' +
        '<div class="a"><div class="w">' + NAMES[theirs.who] + '</div><div class="t">' + esc(theirs.answer) + '</div></div>';
      $('#jarlock').textContent = 'اتفتح، دي إجابتكوا إنتوا الاتنين';
      $('#jarin').value = '';
    } else if (mine) {
      box.innerHTML = '<div class="a mine"><div class="w">إجابتك · مقفولة</div><div class="t">' + esc(mine.answer) + '</div></div>';
      $('#jarlock').textContent = byActor(other, 'مستني إجابته…', 'مستني إجابتها…');
      $('#jarin').value = '';
    } else {
      box.innerHTML = '';
      $('#jarlock').textContent = theirs ? 'هي جاوبت، وإجابتها مقفولة لحد ما تجاوب' : '';
    }
  }

  function drawJar() {
    var q = JAR[Math.floor(Math.random() * JAR.length)];
    sb.from('jar').insert({ question: q, by: me.who, kind: 'jar', day: todayKey() }).then(function (r) {
      if (r.error) { toast('مش عارف أسحب'); return; }
      toast('سحبت سؤال');
      loadJar();
      send('سحبت سؤال من الجرة: ' + q, 'dq');
    });
  }

  function saveJar() {
    if (!jarRow) { toast('اسحب سؤال الأول'); return; }
    var v = ($('#jarin').value || '').trim();
    if (!v) { toast('اكتب إجابتك'); return; }
    sb.from('jar_answers').upsert({ jar_id: jarRow.id, who: me.who, answer: v }, { onConflict: 'jar_id,who' }).then(function (r) {
      if (r.error) { toast('مش عارف أحفظ'); return; }
      jarAns = jarAns.filter(function (x) { return x.who !== me.who; }).concat([{ who: me.who, answer: v }]);
      paintJar();
      toast('اتقفلت ✓');
    });
  }

  function loadSafa() {
    sb.from('jar').select('id,question').eq('kind', 'safa').eq('day', todayKey()).order('id', { ascending: true }).then(function (r) {
      safaRows = r.data || [];
      if (!safaRows.length) { $('#safalist').innerHTML = ''; $('#safastart').classList.remove('hidden'); return; }
      $('#safastart').classList.add('hidden');
      sb.from('jar_answers').select('jar_id,who,answer').in('jar_id', safaRows.map(function (x) { return x.id; })).then(function (r2) {
        var ans = r2.data || [];
        var html = '';
        safaRows.forEach(function (row, i) {
          var mine = ans.find(function (x) { return x.jar_id === row.id && x.who === me.who; });
          var theirs = ans.find(function (x) { return x.jar_id === row.id && x.who !== me.who; });
          html += '<div class="sf"><div class="q">' + ar(i + 1) + '. ' + esc(row.question) + '</div>';
          if (mine && theirs) {
            html += '<div class="ans"><b>' + NAMES[me.who] + '</b>' + esc(mine.answer) + '</div>' +
              '<div class="ans"><b>' + NAMES[theirs.who] + '</b>' + esc(theirs.answer) + '</div>';
          } else if (mine) {
            html += '<div class="ans" style="opacity:.7"><b>إجابتك · مقفولة</b>' + esc(mine.answer) + '</div>';
          } else if (theirs) {
            html += '<div class="ans" style="opacity:.55"><b>' + NAMES[theirs.who] + ' جاوبت</b>مقفولة لحد ما تجاوب</div>';
          }
          if (!mine) html += '<input data-jar="' + row.id + '" placeholder="إجابتك…">';
          html += '</div>';
        });
        $('#safalist').innerHTML = html;
        Array.prototype.forEach.call(document.querySelectorAll('#safalist input'), function (inp) {
          inp.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter') return;
            var v = (inp.value || '').trim(); if (!v) return;
            sb.from('jar_answers').upsert({ jar_id: Number(inp.getAttribute('data-jar')), who: me.who, answer: v }, { onConflict: 'jar_id,who' })
              .then(function () { loadSafa(); });
          });
        });
      });
    });
  }

  function startSafa() {
    var rows = SAFAA.map(function (q) { return { question: q, by: me.who, kind: 'safa', day: todayKey() }; });
    sb.from('jar').insert(rows).then(function (r) {
      if (r.error) { toast('مش عارف أبدأ'); return; }
      loadSafa();
      send('قعدة صفا بدأت، خمس أسئلة مستنياك', 'dq');
    });
  }

  /* ---------- shared lists ---------- */
  var listRows = [];

  function loadLists() {
    sb.from('lists').select('id,kind,title,done,who').order('created_at', { ascending: true }).then(function (r) {
      if (!r.data) return;
      listRows = r.data;
      paintList('wish', '#wishlist');
      paintList('todo', '#todolist');
    });
  }

  function paintList(kind, sel) {
    var box = $(sel);
    var rows = listRows.filter(function (x) { return x.kind === kind; });
    var pending = rows.filter(function (x) { return !x.done; });
    var done = rows.filter(function (x) { return x.done; });
    var html = '';
    pending.concat(done).forEach(function (x) {
      html += '<div class="li' + (x.done ? ' done' : '') + '" data-id="' + x.id + '">' +
        '<span class="ck">' + (x.done ? '✓' : '') + '</span>' +
        '<span class="tx2">' + esc(x.title) + '</span>' +
        (x.who ? '<span class="by">' + NAMES[x.who] + '</span>' : '') + '</div>';
    });
    box.innerHTML = html || '<div class="none">' + (kind === 'wish' ? 'لسه مفيش أمنيات' : 'مفيش حاجة علينا') + '</div>';
    Array.prototype.forEach.call(box.querySelectorAll('.li'), function (el) {
      el.addEventListener('click', function () {
        var id = Number(el.getAttribute('data-id'));
        var row = listRows.find(function (x) { return x.id === id; });
        if (!row) return;
        var done = !row.done;
        row.done = done;
        paintList('wish', '#wishlist'); paintList('todo', '#todolist');
        sb.from('lists').update({ done: done, done_at: done ? new Date().toISOString() : null }).eq('id', id).then(function () {});
      });
    });
  }

  function addItem(kind, inputSel) {
    var v = ($(inputSel).value || '').trim();
    if (!v) return;
    sb.from('lists').insert({ kind: kind, title: v, who: me.who }).then(function (r) {
      if (r.error) { toast('مش عارف أضيف'); return; }
      $(inputSel).value = '';
      loadLists();
    });
  }

  /* ---------- day line ---------- */
  function loadLines() {
    sb.from('dayline').select('day,who,line').order('day', { ascending: false }).limit(30).then(function (r) {
      if (!r.data) return;
      var today = todayKey();
      var mine = r.data.find(function (x) { return x.day === today && x.who === me.who; });
      if (mine) { $('#linein').value = mine.line; $('#linesave').textContent = g('عدّل سطر النهاردة', 'عدّلي سطر النهاردة'); }
      var html = '';
      r.data.forEach(function (x) {
        if (x.day === today) return;
        var d = new Date(x.day + 'T00:00:00').toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
        html += '<div class="ln"><b>' + d + ' · ' + NAMES[x.who] + '</b>' + esc(x.line) + '</div>';
      });
      $('#lines').innerHTML = html;
    });
  }

  function saveLine() {
    var v = ($('#linein').value || '').trim();
    if (!v) { toast('اكتب سطر الأول'); return; }
    sb.from('dayline').upsert({ day: todayKey(), who: me.who, line: v }, { onConflict: 'day,who' }).then(function (r) {
      if (r.error) { toast('مش عارف أحفظ'); return; }
      toast('اتحفظ سطر النهاردة');
      loadLines();
    });
  }

  /* ---------- monthly recap ---------- */
  function photoWord(n) {
    n = Number(n) || 0;
    if (n === 2) return 'صورتين';
    var m = n % 100;
    return (m >= 3 && m <= 10) ? 'صور' : 'صورة';
  }
  /* قبل وبعد: نفس المكان في وقتين */
  function loadBeforeAfter() {
    var card = $('#bacard'); if (!card) return;
    sb.from('memories').select('at,title,place,photo').order('at', { ascending: true }).limit(200).then(function (r) {
      var rows = (r.data || []).filter(function (m) { return m.place && String(m.place).trim() && m.at; });
      var by = {};
      rows.forEach(function (m) { var k = String(m.place).trim(); (by[k] = by[k] || []).push(m); });
      var pick = null, pickPlace = '';
      Object.keys(by).forEach(function (k) {
        if (by[k].length >= 2 && !pick) { pick = by[k]; pickPlace = k; }
      });
      if (!pick) { card.classList.add('hidden'); return; }
      var first = pick[0], last = pick[pick.length - 1];
      card.classList.remove('hidden');
      $('#baplace').textContent = pickPlace;
      var col = function (m, tag) {
        return '<div class="ba-col"><span class="ba-tag">' + tag + '</span>' +
          (m.photo ? '<img alt="" data-ba="' + esc(m.photo) + '">' : '<div class="ba-noimg"></div>') +
          (m.title ? '<b>' + esc(m.title) + '</b>' : '') + '<span>' + esc(albDate(m.at)) + '</span></div>';
      };
      $('#babody').innerHTML = col(first, 'أول مرة') + col(last, 'آخر مرة');
      Array.prototype.forEach.call(card.querySelectorAll('[data-ba]'), function (im) {
        signedUrl(im.getAttribute('data-ba')).then(function (u) { if (u) im.src = u; });
      });
      card.onclick = function () { go('story'); var a = $('#albumentry'); if (a) a.click(); };
    }).catch(function () { card.classList.add('hidden'); });
  }

  /* ذكرى منسية: ذكرى قديمة بتطلع مرة كل شهر، بنفس الاختيار مهما فتحت */
  /* رسالة الشهر: أقوى رسالة حقيقية في الشهر — بالريأكشن، وبعدها الأطول */
  function loadMsgMonth() {
    var card = $('#msgmonth'); if (!card) return;
    var d = new Date();
    var start = new Date(d.getFullYear(), d.getMonth(), 1).toISOString();
    sb.from('messages').select('id,author_id,author_slug,body,kind,created_at,reaction')
      .gte('created_at', start).eq('kind', 'text').order('created_at', { ascending: false }).limit(400)
      .then(function (r) {
        var rows = (r.data || []).filter(function (m) { return m.body && m.body.trim().length >= 12 && m.body.length <= 220; });
        if (!rows.length) { card.classList.add('hidden'); return; }
        var best = rows[0], bestScore = -1;
        rows.forEach(function (m) {
          var score = (m.reaction ? 6 : 0) + Math.min(m.body.length / 20, 6);
          if (score > bestScore) { bestScore = score; best = m; }
        });
        card.classList.remove('hidden');
        $('#mmwhen').textContent = d.toLocaleDateString('ar-EG', { month: 'long' });
        $('#mmbody').innerHTML = esc(best.body.trim()) +
          '<span class="mm-who">' + esc(whoIs(best.author_slug)) + ' · ' + albDate(String(best.created_at || '').slice(0, 10)) + '</span>';
        card.onclick = function () {
          go('chat');
          setTimeout(function () {
            var node = document.querySelector('#thread [data-mid="' + best.id + '"]');
            if (node) { node.scrollIntoView({ block: 'center', behavior: 'smooth' }); node.classList.add('hitday'); setTimeout(function () { node.classList.remove('hitday'); }, 1600); }
          }, 500);
        };
      }).catch(function () { card.classList.add('hidden'); });
  }

  /* حاجة حصلت النهاردة → ذكرى بسطر واحد */
  function wireDayCap() {
    var b = $('#dcsave'); if (!b) return;
    var d = new Date();
    $('#dcday').textContent = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    var last = '';
    try { last = store('mb-daycap') || ''; } catch (e) {}
    var today = d.toISOString().slice(0, 10);
    if (last === today) { $('#dchint').textContent = 'سجلت النهاردة ✦'; b.disabled = true; }
    b.addEventListener('click', function () {
      var inp = $('#dcin'), txt = (inp.value || '').trim();
      if (!txt) { inp.focus(); return; }
      b.disabled = true;
      $('#dchint').textContent = 'بنحفظ…';
      sb.from('memories').insert({ at: today, title: txt.slice(0, 120), note: '', place: '', photo: '', who: me.who }).then(function (r) {
        if (r.error) { b.disabled = false; $('#dchint').textContent = 'مقدرناش نحفظ — جرّب تاني'; return; }
        try { store('mb-daycap', today); } catch (e) {}
        inp.value = '';
        $('#dchint').textContent = 'دخلت ذكرياتنا ✦';
        toast('بقيت ذكرى');
        loadForgot();
        if (ALBUM.open) loadAlbum();
      });
    });
  }

  function loadForgot() {
    var card = $('#forgotcard'); if (!card) return;
    Promise.all([
      sb.from('memories').select('at,title,note,place,photo,who').order('at', { ascending: true }).limit(200),
      sb.from('photos').select('path,who,created_at').order('created_at', { ascending: true }).limit(200)
    ]).then(function (res) {
      var items = [];
      ((res[0] && res[0].data) || []).forEach(function (m) {
        if (!m.at && !m.title && !m.photo) return;
        items.push({ at: m.at || '', title: m.title || '', note: m.note || '', photo: m.photo || '', who: m.who || '' });
      });
      ((res[1] && res[1].data) || []).forEach(function (p) {
        if (!p.path) return;
        items.push({ at: String(p.created_at || '').slice(0, 10), title: '', note: '', photo: p.path, who: p.who || '' });
      });
      var cutoff = Date.now() - 14 * 86400000;
      var old = items.filter(function (i) { return i.at && new Date(i.at + 'T00:00:00').getTime() < cutoff; });
      if (!old.length) old = items;
      if (old.length < 2) { card.classList.add('hidden'); return; }
      var d = new Date();
      var seed = d.getFullYear() * 12 + d.getMonth();
      var pick = old[seed % old.length];
      card.classList.remove('hidden');
      card.setAttribute('data-mid', pick.photo || pick.at);
      $('#fgdate').textContent = fgWhen(pick.at);
      var img = $('#fgphoto');
      if (pick.photo) {
        img.classList.add('on');
        signedUrl(pick.photo).then(function (u) { if (u) img.src = u; });
        img.onclick = function (e) { e.stopPropagation(); if (img.src) showLbUrl(img.src); };
      } else { img.classList.remove('on'); img.onclick = null; }
      var txt = pick.title || pick.note || 'ذكرى من أيامنا';
      $('#fgtx').innerHTML = esc(txt) + (pick.place ? '<span class="fg-d">' + esc(pick.place) + '</span>' : '');
      card.onclick = function () {
        go('story');
        var alb = $('#albumentry'); if (alb) alb.click();
      };
    }).catch(function () { card.classList.add('hidden'); });
  }
  function fgWhen(at) {
    if (!at) return '';
    var d = new Date(at + 'T00:00:00');
    if (isNaN(d)) return '';
    var days = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (days < 1) return 'النهاردة';
    if (days < 30) return 'من ' + arCount(days, 'يوم واحد', 'يومين', 'أيام', 'يوم');
    var months = Math.floor(days / 30);
    if (months < 12) return 'من ' + arCount(months, 'شهر واحد', 'شهرين', 'شهور', 'شهر');
    return 'من ' + ar(Math.floor(months / 12)) + ' سنة';
  }

  /* الصورة دي كانت فين؟ — لعبة من ذكرياتنا اللي فيها مكان */
  var WH = { rows: [], score: 0, done: false, cur: null };
  function loadWhere() {
    var card = $('#wherecard'); if (!card) return;
    sb.from('memories').select('at,title,note,place,photo').order('at', { ascending: false }).limit(200).then(function (r) {
      var rows = (r.data || []).filter(function (m) { return m.place && String(m.place).trim(); });
      var places = {};
      rows.forEach(function (m) { places[String(m.place).trim()] = 1; });
      if (rows.length < 2 || Object.keys(places).length < 3) { card.classList.add('hidden'); return; }
      WH.rows = rows;
      card.classList.remove('hidden');
      try { WH.score = Number(store('mb-whscore') || 0) || 0; } catch (e) { WH.score = 0; }
      whereRound();
    }).catch(function () { card.classList.add('hidden'); });
  }
  function whereRound() {
    var body = $('#whbody'), sc = $('#whscore');
    if (!body) return;
    if (sc) sc.textContent = WH.score ? 'نقطتك ' + ar(WH.score) : '';
    var places = [];
    WH.rows.forEach(function (m) { var p = String(m.place).trim(); if (places.indexOf(p) < 0) places.push(p); });
    var cur = WH.rows[Math.floor(Math.random() * WH.rows.length)];
    WH.cur = cur; WH.done = false;
    var right = String(cur.place).trim();
    var opts = [right];
    while (opts.length < 3 && opts.length < places.length) {
      var p2 = places[Math.floor(Math.random() * places.length)];
      if (opts.indexOf(p2) < 0) opts.push(p2);
    }
    opts.sort(function () { return Math.random() - 0.5; });
    var q = cur.title || cur.note || 'الذكرى دي';
    body.innerHTML = (cur.photo ? '<img class="wh-photo" id="whphoto" alt="" loading="lazy">' : '') +
      '<p class="wh-q">' + esc(q) + ' — كانت فين؟</p><div class="wh-opts" id="whopts">' +
      opts.map(function (o) { return '<button class="wh-opt" type="button" data-p="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') +
      '</div>';
    if (cur.photo) {
      signedUrl(cur.photo).then(function (u) { var im = $('#whphoto'); if (im && u) im.src = u; });
    }
    Array.prototype.forEach.call(body.querySelectorAll('.wh-opt'), function (b) {
      b.addEventListener('click', function () { whereAnswer(b, right); });
    });
  }
  function whereAnswer(btn, right) {
    if (WH.done) return;
    WH.done = true;
    var ok = btn.getAttribute('data-p') === right;
    btn.classList.add(ok ? 'right' : 'wrong');
    Array.prototype.forEach.call(document.querySelectorAll('#whopts .wh-opt'), function (b) {
      if (b.getAttribute('data-p') === right) b.classList.add('right');
    });
    if (ok) {
      WH.score++;
      try { store('mb-whscore', String(WH.score)); } catch (e) {}
      var sc = $('#whscore'); if (sc) sc.textContent = 'نقطتك ' + ar(WH.score);
      toast('صح');
    } else {
      toast('لأ، كانت في ' + right);
    }
    var opts = $('#whopts');
    if (opts && !$('#whnext')) {
      var nb = document.createElement('button');
      nb.id = 'whnext'; nb.className = 'wh-next'; nb.type = 'button'; nb.textContent = 'اللي بعدها';
      nb.onclick = function () { nb.remove(); whereRound(); };
      opts.parentNode.appendChild(nb);
    }
  }

  function loadRecap() {
    var since = new Date(Date.now() - 30 * 86400000).toISOString();
    var jobs = [
      sb.from('messages').select('id', { count: 'exact', head: true }).gte('created_at', since),
      sb.from('messages').select('id', { count: 'exact', head: true }).gte('created_at', since).eq('kind', 'miss'),
      sb.from('messages').select('id', { count: 'exact', head: true }).gte('created_at', since).eq('kind', 'squeeze'),
      sb.from('photos').select('id', { count: 'exact', head: true }).gte('created_at', since)
    ];
    Promise.all(jobs).then(function (res) {
      var vals = res.map(function (r) { return (r && r.count) || 0; });
      var cells = [
        [ar(vals[0]), 'كلمة بينا'],
        [ar(vals[1]), 'وحشتيني'],
        [ar(vals[2]), 'شاااكيت'],
        [ar(vals[3]), photoWord(vals[3])]
      ];
      $('#recapgrid').innerHTML = cells.map(function (c) {
        return '<div class="r"><div class="n">' + c[0] + '</div><div class="l">' + c[1] + '</div></div>';
      }).join('');
    });
  }

  /* ---------- letters ---------- */
  var letters = [], openSlug = null;

  function loadLetters() {
    sb.from('letters').select('*').order('sort', { ascending: true }).then(function (r) {
      if (r.data) { letters = r.data; paintLetters(); }
    });
  }

  function letterState(L) {
    var now = Date.now();
    if (L.status !== 'sealed') return 'draft';
    if (L.opens_at && new Date(L.opens_at).getTime() > now) return 'waiting';
    return 'open';
  }

  function paintLetters() {
    var box = $('#letters'), cap = $('#capsule'), html = '', capHtml = '';
    letters.forEach(function (L) {
      var st = letterState(L);
      var mine = L.author === me.who;
      var badge = st === 'draft' ? (mine ? 'مسودة' : 'لسه بتتكتب') : st === 'waiting' ? 'مقفولة' : (L.opened_at ? 'اتفتحت' : 'مستنياك');
      var seal = st === 'open' ? '♥' : '✦';
      var target = L.slug === 'capsule' ? cap : box;
      var card = '<button class="lt" data-slug="' + L.slug + '">' +
        '<span class="seal' + (st === 'open' ? ' open' : '') + '">' + seal + '</span>' +
        '<span class="tt"><span class="t1">' + esc(L.title) + '</span><span class="t2">' + esc(L.hint || '') + '</span></span>' +
        '<span class="badge2">' + badge + '</span></button>';
      if (L.slug === 'capsule') capHtml = card; else html += card;
    });
    box.innerHTML = html;
    cap.innerHTML = capHtml || '<div class="cap"><div class="t">لسه مفيش كبسولة</div></div>';
    Array.prototype.forEach.call(document.querySelectorAll('.lt'), function (b) {
      b.addEventListener('click', function () { openLetter(b.getAttribute('data-slug')); });
    });
    // capsule countdown
    var C = letters.find(function (x) { return x.slug === 'capsule'; });
    if (C && C.opens_at) {
      var days = Math.ceil((new Date(C.opens_at).getTime() - Date.now()) / 86400000);
      if (days > 0) {
        $('#capsule').insertAdjacentHTML('afterbegin',
          '<div class="cap" style="margin-bottom:9px"><div class="n">' + ar(days) + '</div><div class="u">' + (days === 1 ? 'يوم فاضل' : (days >= 3 && days <= 10 ? 'أيام فاضلة' : 'يوم')) +
          '</div><div class="t">بتتفتح ٢٨ فبراير ٢٠٢٧</div><div class="s">' + (C.status === 'sealed' ? 'مقفولة ومختومة' : 'لسه بتتكتب') + '</div></div>');
      }
    }
  }

  function openLetter(slug) {
    var L = letters.find(function (x) { return x.slug === slug; });
    if (!L) return;
    openSlug = slug;
    var st = letterState(L), mine = L.author === me.who;
    $('#lsheetTitle').textContent = L.title;
    $('#lsheetHint').textContent = L.hint || '';
    var body = $('#lbody'), edit = $('#ledit'), seal = $('#lseal');
    body.classList.add('hidden'); edit.classList.add('hidden'); seal.classList.add('hidden');
    if (st === 'draft') {
      if (mine) {
        edit.classList.remove('hidden'); seal.classList.remove('hidden');
        edit.value = L.body || '';
        $('#lsheetHint').textContent = g('مسودة — عدّل الكلام زي ما تحب، ولما تخلص اختمها وهي هتقفل عليها.', 'مسودة — عدّلي الكلام زي ما تحبي، ولما تخلصي اختميها وهي هتقفل عليها.');
        seal.textContent = 'اختمها';
      } else {
        body.classList.remove('hidden');
        body.textContent = g('لسه بتتكتب… لما تخلص هتلاقيها هنا.', 'لسه بتتكتب… لما تخلصي هتلاقيها هنا.');
      }
    } else if (st === 'waiting') {
      var days = Math.ceil((new Date(L.opens_at).getTime() - Date.now()) / 86400000);
      body.classList.remove('hidden');
      body.textContent = 'مقفولة لحد ما يحين وقتها. فاضل ' + arCount(days, '', 'يومين', 'أيام', 'يوم') + '.';
    } else {
      body.classList.remove('hidden');
      body.textContent = L.body || '';
      if (!L.opened_at) {
        sb.from('letters').update({ opened_at: new Date().toISOString(), opened_by: me.who }).eq('slug', slug).then(function () { loadLetters(); });
      }
    }
    $('#lsheet').classList.add('on');
  }

  function sealLetter() {
    var v = ($('#ledit').value || '').trim();
    if (!v) { toast('اكتب حاجة الأول'); return; }
    sb.from('letters').update({ body: v, status: 'sealed', updated_at: new Date().toISOString() }).eq('slug', openSlug).then(function (r) {
      if (r.error) { toast('مش عارف أختمها'); return; }
      $('#lsheet').classList.remove('on');
      loadLetters();
      toast('اتختمت ✓');
    });
  }

  /* ---------- ui wiring ---------- */
  function applyDeepTab() {
    try {
      var qp = new URLSearchParams(location.search);
      var tb = qp.get('tab');
      if (tb && ['home', 'chat', 'photos', 'story', 'us'].indexOf(tb) >= 0) go(tb);
      if (tb) history.replaceState(null, '', location.pathname);
    } catch (e) {}
  }
  function wireNav() {
    Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
      b.addEventListener('click', function () {
        var g2 = b.getAttribute('data-go');
        if (g2 === 'world') { location.href = './garden.html'; return; }
        go(b.getAttribute('data-view'));
      });
    });
  }

  function scrollThread() {
    var t = document.getElementById('thread');
    if (t) t.scrollTop = t.scrollHeight;
  }

  function go(v) {
    view = v;
    document.body.dataset.view = v;
    if (window.LW) window.LW.switchWorld(v);
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (s) {
      s.classList.toggle('on', s.id === 'v-' + v);
    });
    Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-view') === v);
    });
    var sv = document.getElementById('v-' + v);
    if (sv) {
      sv.classList.remove('enter');
      void sv.offsetWidth;
      sv.classList.add('enter');
      clearTimeout(go._t);
      go._t = setTimeout(function () { sv.classList.remove('enter'); }, 700);
    }
    if (v === 'chat') setTimeout(scrollThread, 40);
    $('#composer').classList.toggle('on', v === 'chat');
    if (v === 'chat') { markRead(); paintBadge(); setTimeout(scrollThread, 60); setTimeout(function () { chSetMark(Date.now()); }, 1200); }
    else window.scrollTo(0, 0);
  }

  function wireComposer() {
    var box = $('#box');
    box.addEventListener('input', function () {
      box.style.height = 'auto';
      box.style.height = Math.min(box.scrollHeight, 120) + 'px';
      if (channel && Date.now() - myTyping > 1200) {
        myTyping = Date.now();
        channel.send({ type: 'broadcast', event: 'typing', payload: { from: me.who, on: true } });
      }
      clearTimeout(typingTimer);
      typingTimer = setTimeout(function () {
        if (channel) channel.send({ type: 'broadcast', event: 'typing', payload: { from: me.who, on: false } });
      }, 2200);
    });
    $('#sendbtn').addEventListener('click', function () {
      var v = box.value; box.value = ''; box.style.height = 'auto'; send(v, 'text');
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey && window.innerWidth > 720) { e.preventDefault(); $('#sendbtn').click(); }
    });
  }

  var missLines = ['وأنا كمان والله.', 'وأكتر.', 'كل يوم.', 'وأنا قاعد مستني.', 'حتى وأنا مشغول.', 'ده أنا بفكر فيكي على طول.'];
  var lastLine = -1;

  function burst(el) {
    var r = el.getBoundingClientRect();
    for (var i = 0; i < 8; i++) {
      var s = document.createElement('span');
      s.className = 'heart'; s.textContent = '♥';
      s.style.left = (r.left + r.width / 2 - 8) + 'px'; s.style.top = (r.top + 8) + 'px';
      s.style.setProperty('--dx', (Math.random() * 170 - 85) + 'px');
      s.style.color = i % 2 ? '#c9576b' : '#e2c48b';
      document.body.appendChild(s);
      (function (n) { setTimeout(function () { n.remove(); }, 1200); })(s);
    }
  }

  function wireNeeds() {
    var ns = $('#needsheet');
    if (!ns) return;
    Array.prototype.forEach.call(ns.querySelectorAll('[data-need]'), function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-need');
        send('محتاجك: ' + t, 'miss');
        ns.classList.remove('on');
        toast('وصلها إنك محتاج ' + t);
      });
    });
    var x = $('#needsheetx');
    if (x) x.addEventListener('click', function () { ns.classList.remove('on'); });
    ns.addEventListener('click', function (e) { if (e.target === ns) ns.classList.remove('on'); });
  }

  function wireMiss() {
    var btn = $('#missbtn');
    btn.addEventListener('click', function () {
      var i; do { i = Math.floor(Math.random() * missLines.length); } while (missLines.length > 1 && i === lastLine);
      lastLine = i;
      $('#missnote').textContent = missLines[i];
      btn.classList.add('beat'); setTimeout(function () { btn.classList.remove('beat'); }, 560);
      burst(btn);
      if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
      var ns = $('#needsheet'); if (ns) ns.classList.add('on');
    });
  }

  /* ---------- photos ---------- */
  var PHOTOS = []; /* شالينا الصور التجريبية: الألبوم يعرض صورهم الحقيقية بس */
  var photoRows = [], signCache = {}, wallSrc = [];
  try { signCache = JSON.parse(localStorage.getItem('mb_sign') || '{}'); } catch (e) { signCache = {}; }

  function signedUrl(path) {
    var c = signCache[path];
    if (c && c.exp > Date.now() + 60000) return Promise.resolve(c.url);
    return sb.storage.from('media').createSignedUrl(path, 604800).then(function (r) {
      if (r.error || !r.data) return null;
      signCache[path] = { url: r.data.signedUrl, exp: Date.now() + 7 * 86400000 - 180000 };
      try { localStorage.setItem('mb_sign', JSON.stringify(signCache)); } catch (e) {}
      return r.data.signedUrl;
    }).catch(function () { return null; });
  }

  function loadPhotos() {
    sb.from('photos').select('id,path,who,created_at').order('created_at', { ascending: false }).limit(120).then(function (r) {
      if (r.data) { photoRows = r.data; renderWall(); }
    });
  }

  /* كارت من صورتين: آخر صورتين، بحدود ذهبية وتاريخ، وينزل PNG */
  function makeCard() {
    var btn = $('#cardmake'); if (!btn) return;
    var rows = photoRows.filter(function (p) { return p.path; }).slice(0, 2);
    if (rows.length < 2) { toast('محتاج صورتين على الأقل'); return; }
    btn.disabled = true; btn.textContent = 'بنعمل الكارت…';
    Promise.all(rows.map(function (p) { return signedUrl(p.path); })).then(function (urls) {
      var imgs = [], done = 0;
      var fail = function () { btn.disabled = false; btn.textContent = 'اعمل كارت من صورتين'; toast('مقدرناش نحمّل الصور'); };
      urls.forEach(function (u, i) {
        if (!u) { fail(); return; }
        var im = new Image();
        im.crossOrigin = 'anonymous';
        im.onload = function () {
          imgs[i] = im;
          if (++done === 2) drawCard(imgs, rows);
        };
        im.onerror = fail;
        im.src = u;
      });
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'اعمل كارت من صورتين';
    });
  }

  function drawCard(imgs, rows) {
    var btn = $('#cardmake');
    var W = 1080, H = 1080;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var x = cv.getContext('2d');
    x.fillStyle = '#14100e'; x.fillRect(0, 0, W, H);
    var pad = 48, gap = 18, cw = (W - pad * 2 - gap) / 2, ch = 760, top = 120;
    var draw = function (im, dx) {
      var s = Math.max(cw / im.width, ch / im.height);
      var dw = im.width * s, dh = im.height * s;
      x.save();
      x.beginPath();
      x.roundRect ? x.roundRect(dx, top, cw, ch, 26) : x.rect(dx, top, cw, ch);
      x.clip();
      x.drawImage(im, dx + (cw - dw) / 2, top + (ch - dh) / 2, dw, dh);
      x.restore();
      x.strokeStyle = 'rgba(226,196,139,.55)'; x.lineWidth = 3;
      x.beginPath();
      x.roundRect ? x.roundRect(dx, top, cw, ch, 26) : x.rect(dx, top, cw, ch);
      x.stroke();
    };
    draw(imgs[0], pad);
    draw(imgs[1], pad + cw + gap);
    x.textAlign = 'center';
    x.fillStyle = '#e2c48b';
    x.font = '700 46px system-ui, "Segoe UI", Tahoma, sans-serif';
    x.fillText('ما بينّا', W / 2, 78);
    x.fillStyle = '#cbb79a';
    x.font = '400 30px system-ui, "Segoe UI", Tahoma, sans-serif';
    var d1 = rows[0].created_at ? albDate(String(rows[0].created_at).slice(0, 10)) : '';
    var d2 = rows[1].created_at ? albDate(String(rows[1].created_at).slice(0, 10)) : '';
    x.fillText(d1, pad + cw / 2, top + ch + 46);
    x.fillText(d2, pad + cw + gap + cw / 2, top + ch + 46);
    x.fillStyle = 'rgba(226,196,139,.5)';
    x.fillRect(W / 2 - 60, H - 118, 120, 2);
    cv.toBlob(function (blob) {
      if (!blob) { btn.disabled = false; btn.textContent = 'اعمل كارت من صورتين'; return; }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'card-' + new Date().toISOString().slice(0, 10) + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      btn.disabled = false; btn.textContent = 'اعمل كارت من صورتين';
      toast('الكارت نزل');
    }, 'image/png');
  }

  function renderWall() {
    var wall = $('#wall'), html = '', n = 0;
    photoRows.forEach(function (p, i) {
      var when = p.created_at ? albDate(String(p.created_at).slice(0, 10)) : '';
      html += '<figure class="new"><img data-up="' + i + '" alt="">' +
        (when ? '<figcaption class="ph-cap">' + esc(when) + '</figcaption>' : '') + '</figure>';
      wallSrc[n++] = '';
    });
    PHOTOS.forEach(function (nm) {
      html += '<figure><img data-seed="' + nm + '" src="./media/photos/' + nm + '.jpg" loading="lazy" alt=""></figure>';
      wallSrc[n++] = './media/photos/' + nm + '.jpg';
    });
    if (!photoRows.length && !PHOTOS.length) {
      wall.innerHTML = '<div class="wall-empty"><div class="we-orn">✦</div>' +
        '<div class="we-t">لسه مفيش صور هنا</div>' +
        '<div class="we-s">أول صورة تحطوها هي اللي هتبدأ الحيط ده — من الموبايل على طول.</div>' +
        '<button class="we-b" id="weadd" type="button">+ صورة من الموبايل</button></div>';
      var wb = wall.querySelector('#weadd');
      if (wb) wb.addEventListener('click', function () { var f = $('#photofile'); if (f) f.click(); });
      $('#photocount').textContent = '';
      var ap = $('#photoadd'); if (ap) ap.classList.add('hidden');
      return;
    }
    wall.innerHTML = html;
    var ap2 = $('#photoadd'); if (ap2) ap2.classList.remove('hidden');
    var cm = $('#cardmake'); if (cm) cm.classList.toggle('hidden', photoRows.length < 2);
    $('#photocount').textContent = arCount(photoRows.length + PHOTOS.length, 'صورة واحدة', 'صورتين', 'صور', 'صورة');
    Array.prototype.forEach.call(wall.querySelectorAll('img'), function (img) {
      img.addEventListener('click', function () {
        var i = Number(img.getAttribute('data-i') || img.getAttribute('data-seed-i') || -1);
        if (i >= 0 && wallSrc[i]) showLbUrl(wallSrc[i]);
      });
    });
    // fill uploaded
    photoRows.forEach(function (p, i) {
      signedUrl(p.path).then(function (u) {
        if (!u) return;
        var img = wall.querySelector('img[data-up="' + i + '"]');
        if (!img) return;
        img.src = u;
        wallSrc[i] = u;
        img.setAttribute('data-i', i);
      });
    });
    Array.prototype.forEach.call(wall.querySelectorAll('img[data-seed]'), function (img) {
      var idx = wallSrc.indexOf('./media/photos/' + img.getAttribute('data-seed') + '.jpg');
      img.setAttribute('data-i', idx);
    });
  }

  function compress(file, max) {
    return new Promise(function (res) {
      var url = URL.createObjectURL(file);
      var im = new Image();
      im.onload = function () {
        var sc = Math.min(1, (max || 1400) / Math.max(im.width, im.height));
        var c = document.createElement('canvas');
        c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { res(b); }, 'image/jpeg', 0.84);
      };
      im.onerror = function () { res(null); };
      im.src = url;
    });
  }

  function uploadPhotos(files) {
    if (!files || !files.length) return;
    var btn = $('#photoadd');
    btn.classList.add('busy'); btn.textContent = 'بيرفع…';
    var arr = Array.prototype.slice.call(files).slice(0, 8);
    var chain = Promise.resolve();
    arr.forEach(function (f, i) {
      chain = chain.then(function () {
        return compress(f).then(function (blob) {
          if (!blob) return;
          var path = me.who + '/' + Date.now() + '-' + i + '.jpg';
          return sb.storage.from('media').upload(path, blob, { contentType: 'image/jpeg', upsert: false })
            .then(function (r) {
              if (r.error) { toast('الصورة مبعتتش'); return; }
              return sb.from('photos').insert({ path: path, who: me.who });
            });
        });
      });
    });
    chain.then(function () {
      btn.classList.remove('busy'); btn.textContent = '+ صورة من الموبايل';
      $('#photofile').value = '';
      loadPhotos();
      toast('نزلت في صورنا');
    }).catch(function () {
      btn.classList.remove('busy'); btn.textContent = '+ صورة من الموبايل';
      toast('في مشكلة في الرفع');
    });
  }

  var cur = 0;
  function showLbUrl(u) { $('#lbimg').src = u; $('#lb').classList.add('on'); }
  $('#lbx').addEventListener('click', function () { $('#lb').classList.remove('on'); });
  $('#lbprev').addEventListener('click', function (e) {
    e.stopPropagation(); cur = (cur + wallSrc.length - 1) % wallSrc.length; if (wallSrc[cur]) $('#lbimg').src = wallSrc[cur];
  });
  $('#lbnext').addEventListener('click', function (e) {
    e.stopPropagation(); cur = (cur + 1) % wallSrc.length; if (wallSrc[cur]) $('#lbimg').src = wallSrc[cur];
  });
  $('#lb').addEventListener('click', function (e) { if (e.target.id === 'lb') $('#lb').classList.remove('on'); });

  /* ---------- monthly book ---------- */
  var bookPages = [], bookIdx = 0;
  function monthName(d) { return d.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' }); }
  function paintBookCard() {
    var d = new Date();
    $('#bookmonth').textContent = monthName(d);
    $('#booktitle').textContent = 'كتاب ' + d.toLocaleDateString('ar-EG', { month: 'long' });
    var start = new Date(d.getFullYear(), d.getMonth(), 1).toISOString();
    sb.from('messages').select('id', { count: 'exact', head: true }).gte('created_at', start).then(function (r) {
      var n = (r && r.count) || 0;
      $('#booksub').textContent = n ? (arCount(n, 'رسالة واحدة الشهر ده · افتحه وشوفه', 'رسالتين الشهر ده · افتحه وشوفه', 'رسائل الشهر ده · افتحه وشوفه', 'رسالة الشهر ده · افتحه وشوفه')) : 'شهركوا كله في صفحات';
    });
  }
  function openBook() {
    var now = new Date();
    var start = new Date(now.getFullYear(), now.getMonth(), 1);
    var iso = start.toISOString();
    var pages = [];
    var jobs = [
      sb.from('messages').select('id,body,author_slug,kind,created_at').gte('created_at', iso).order('created_at', { ascending: true }).limit(400),
      sb.from('photos').select('id,path,who,created_at').gte('created_at', iso).limit(12),
      sb.from('dayline').select('day,who,line').gte('day', start.toISOString().slice(0, 10)).order('day', { ascending: true }),
      sb.from('dq').select('day,who,answer').gte('day', start.toISOString().slice(0, 10)).limit(60)
    ];
    Promise.all(jobs).then(function (res) {
      var msgs = (res[0] && res[0].data) || [];
      var photos = (res[1] && res[1].data) || [];
      var lines = (res[2] && res[2].data) || [];
      var dqs = (res[3] && res[3].data) || [];
      var words = msgs.filter(function (m) { return m.kind === 'text' || m.kind === 'voice'; });
      pages.push('<div class="bp-cover"><div class="big">كتاب ' + esc(now.toLocaleDateString('ar-EG', { month: 'long' })) + '</div>' +
        fillNames('<div class="mid">%A% و%S%</div>') +
        '<div class="sm">' + esc(monthName(now)) + '<br>كل اللي بينا في شهر واحد</div></div>');
      pages.push('<div class="bp-h">الشهر في أرقام</div><div class="bp-nums">' +
        '<div class="bp-num"><b>' + ar(msgs.length) + '</b><span>رسالة</span></div>' +
        '<div class="bp-num"><b>' + ar(photos.length) + '</b><span>صورة</span></div>' +
        '<div class="bp-num"><b>' + ar(lines.length) + '</b><span>سطر كتبتوه</span></div>' +
        '<div class="bp-num"><b>' + ar(dqs.length) + '</b><span>سؤال اتجاوب</span></div></div>');
      if (photos.length) {
        pages.push('<div class="bp-h">صور الشهر</div><div class="bp-photos" id="bookphotos">' +
          photos.map(function (p, i) { return '<img data-bp="' + i + '" alt="">'; }).join('') + '</div>');
      }
      if (words.length) {
        var pick = words.slice(-6).reverse();
        pages.push('<div class="bp-h">من كلامكوا</div>' + pick.map(function (m) {
          return '<div class="bp-msg"><b>' + esc(whoIs(m.author_slug)) + '</b>' + esc((m.body || '').slice(0, 160)) + '</div>';
        }).join(''));
      }
      if (lines.length) {
        pages.push('<div class="bp-h">سطر كل يوم</div>' + lines.slice(-14).map(function (l) {
          return '<div class="bp-line"><b>' + esc(whoIs(l.who)) + ' · ' + esc(l.day) + '</b>' + esc(l.line) + '</div>';
        }).join(''));
      }
      if (dqs.length) {
        pages.push('<div class="bp-h">أسئلة الشهر</div>' + dqs.slice(-6).map(function (q) {
          return '<div class="bp-msg"><b>' + esc(whoIs(q.who)) + '</b>' + esc((q.answer || '').slice(0, 160)) + '</div>';
        }).join(''));
      }
      if (pages.length === 2) pages.push('<div class="bp-empty">الشهر لسه في أوله.<br>اكتبوا واصوروا، والكتاب هيتكتب لوحده.</div>');
      bookPages = pages;
      bookIdx = 0;
      renderBookPage();
      $('#book').classList.add('on');
      if (photos.length) {
        Array.prototype.forEach.call(document.querySelectorAll('#bookphotos img'), function (img) {
          var i = Number(img.getAttribute('data-bp'));
          var p = photos[i];
          if (p) signedUrl(p.path).then(function (u) { if (u) img.src = u; });
        });
      }
    }).catch(function () { toast('الكتاب مش راضي يفتح'); });
  }
  function renderBookPage() {
    $('#bookpage').innerHTML = bookPages[bookIdx] || '';
    $('#bookpage').scrollTop = 0;
    var dots = '';
    for (var i = 0; i < bookPages.length; i++) dots += '<i class="' + (i === bookIdx ? 'on' : '') + '"></i>';
    $('#bookdots').innerHTML = dots;
    $('#bookprev').style.opacity = bookIdx === 0 ? .35 : 1;
    $('#booknext').style.opacity = bookIdx >= bookPages.length - 1 ? .35 : 1;
  }
  function wireBook() {
    paintBookCard();
    $('#bookopen').addEventListener('click', openBook);
    $('#bookclose').addEventListener('click', function () { $('#book').classList.remove('on'); });
    $('#book').addEventListener('click', function (e) { if (e.target.id === 'book') $('#book').classList.remove('on'); });
    $('#bookprev').addEventListener('click', function () { if (bookIdx > 0) { bookIdx--; renderBookPage(); } });
    $('#booknext').addEventListener('click', function () { if (bookIdx < bookPages.length - 1) { bookIdx++; renderBookPage(); } });
  }

  /* ---------- radio ---------- */
  var radioRow = null;
  function paintRadio() {
    var card = $('#radiocard'), a = $('#audio');
    if (!card || !a) return;
    var playing = !!(radioRow && radioRow.playing);
    card.classList.toggle('on', playing);
    $('#radiotrack').textContent = (radioRow && radioRow.track) || 'كلام الناس';
    var by = radioRow && radioRow.by;
    var sub;
    if (playing && by && by !== me.who) {
      sub = whoIs(by) + ' ' + byActor(by, 'شغّلها', 'شغّلتها') + ' — ' + g('دوس تسمع معاها', 'دوسي تسمع معاه');
    } else if (playing) {
      sub = 'شغالة دلوقتي · ' + whoIs(other) + ' ' + byActor(other, 'يقدر', 'تقدر') + g(' يسمع معاك', ' تسمع معاك');
    } else {
      sub = 'دوس وشغّلها، وهتشتغل معاكوا الاتنين';
    }
    $('#radiosub').textContent = sub;
    $('#radiolive').textContent = playing ? 'على الهوا' : '';
    $('#radiolive').classList.toggle('on', playing);
    if (!a.paused) { $('#radiobar').style.width = Math.round((a.currentTime / (a.duration || 1)) * 100) + '%'; }
  }
  function loadRadio() {
    sb.from('radio').select('id,playing,pos,track,by,updated_at').eq('id', 1).maybeSingle().then(function (r) {
      if (!r.data) return;
      radioRow = r.data;
      paintRadio();
    });
  }
  function applyRadio(remote) {
    var a = $('#audio');
    if (!a || !remote) return;
    var prev = radioRow;
    radioRow = remote;
    if (remote.playing && prev && !prev.playing) {
      var pos = Number(remote.pos) || 0;
      var elapsed = (Date.now() - new Date(remote.updated_at).getTime()) / 1000;
      try { a.currentTime = Math.max(0, pos + (isFinite(elapsed) && elapsed > 0 && elapsed < 7200 ? elapsed : 0)); } catch (e) {}
      if (remote.by !== me.who) {
        a.play().catch(function () {
          $('#radiosub').textContent = whoIs(remote.by) + ' ' + byActor(remote.by, 'شغّلها', 'شغّلتها') + ' — ' + g('دوس تسمع معاها', 'دوسي تسمع معاه');
        });
      } else { a.play().catch(function () {}); }
    } else if (!remote.playing && prev && prev.playing) {
      a.pause();
    }
    paintRadio();
  }
  function toggleRadio() {
    var a = $('#audio');
    if (!a) return;
    var willPlay = a.paused;
    var row = { playing: willPlay, pos: Math.round(a.currentTime || 0), track: 'كلام الناس', by: me.who, updated_at: new Date().toISOString() };
    radioRow = row;
    if (willPlay) {
      var sp = $('#spaudio'); if (sp && !sp.paused) { try { sp.pause(); } catch (e) {} }
      a.play().catch(function () {});
    } else { a.pause(); }
    paintRadio();
    sb.from('radio').update(row).eq('id', 1).then(function (r) {
      if (r.error) toast('الراديو مش راضي يشتغل');
    });
  }
  function wireRadio() {
    loadRadio();
    sb.channel('mb_radio')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'radio' }, function (p) {
        if (p.new) applyRadio(p.new);
      })
      .subscribe();
    $('#radioplay').addEventListener('click', toggleRadio);
    var a = $('#audio');
    if (a) {
      a.addEventListener('timeupdate', function () {
        var bar = $('#radiobar');
        if (bar && a.duration) bar.style.width = Math.round((a.currentTime / a.duration) * 100) + '%';
      });
      a.addEventListener('play', function () { $('#radiocard').classList.add('on'); });
      a.addEventListener('pause', function () { $('#radiocard').classList.remove('on'); });
    }
  }

  /* ---------- song ---------- */
  function wireSong() {
    var a = $('#audio'), d = $('#disc'), st = $('#songstate'), bar = $('#songbar');
    d.addEventListener('click', function () {
      if (a.paused) {
        a.play().then(function () { d.classList.add('spin'); st.textContent = 'شغالة'; })
          .catch(function () { st.textContent = g('دوس تاني', 'دوسي تاني'); });
      } else { a.pause(); d.classList.remove('spin'); st.textContent = 'وقفت'; }
    });
    a.addEventListener('timeupdate', function () {
      if (a.duration) bar.style.width = (a.currentTime / a.duration * 100) + '%';
    });
    a.addEventListener('ended', function () { d.classList.remove('spin'); st.textContent = 'خلصت'; });
  }

  /* ---------- push ---------- */
  function b64ToBytes(s) {
    var pad = '='.repeat((4 - s.length % 4) % 4);
    var b = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
    var out = new Uint8Array(b.length);
    for (var i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
    return out;
  }

  /* ---------- spotify playlist ---------- */
  var SP_TRACKS = [{"t": "كلام الناس", "a": "جورج وسوف", "id": "5AXhE2O0TQqQmQzarCPqYJ", "src": "./media/song.mp3"}, {"t": "En Kont Ghaly", "a": "Aida El Ayoubi", "id": "2sWpMT1ssHFpLG8JMlSGSX", "src": "./media/tracks/en-kont-ghaly.mp3"}, {"t": "El Hob Elly Kan", "a": "Mayada El Hennawy", "id": "0qiH7V7xzBu2zTYuAmHeu7"}, {"t": "Laialeena", "a": "Warda", "id": "6QSKHNZWFs7MrEf2nOFcCH", "src": "./media/tracks/laialeena.mp3"}, {"t": "Ala Baly", "a": "Aida El Ayoubi", "id": "4ITlOYD10CGbp5bf79OA0E", "src": "./media/tracks/ala-baly.mp3"}, {"t": "جابوا سيرته", "a": "Assala", "id": "43vnipl0Vc5FYmW3GtntgX", "src": "./media/tracks/gabo-seerto.mp3"}, {"t": "Boaadak Ani", "a": "Assala", "id": "4w3fdjr5QZ8U2QhYp2Dfla", "src": "./media/tracks/boaadak-ani.mp3"}, {"t": "ماتيجي اعدي عليكي", "a": "TUL8TE", "id": "5ks7fVLJY4QRlAALIqJfMR", "src": "./media/tracks/matigi-a3di-3aleiki.mp3"}, {"t": "حبيبي ليه", "a": "TUL8TE", "id": "2OSxxCfS81wcds5RbQ0Ztq", "src": "./media/tracks/habibi-leh.mp3"}, {"t": "Sebeeny", "a": "TUL8TE", "id": "6sACI6FLN0fX29yTCfdtdZ", "src": "./media/tracks/sebeeny.mp3"}, {"t": "El Helwa Di", "a": "Oumeima El Khalil", "id": "44scjmgDEsQ4B2iotvYT4o", "src": "./media/tracks/el-helwa-di.mp3"}, {"t": "James Dean", "a": "Cairokee", "id": "3bN0IZvx7rI9yK0JAYdP2M", "src": "./media/tracks/james-dean.mp3"}, {"t": "Albi Mat", "a": "Georges Al Rassi", "id": "6y4iqpBlCUfTuVe8gK8hFE", "src": "./media/tracks/albi-mat.mp3"}, {"t": "Albi Ou Meftahou", "a": "Farid al-Atrash", "id": "6cDAkzkJAGd7uwnUPoQDpx", "src": "./media/tracks/albi-ou-meftahou.mp3"}, {"t": "Isma'ini BiKilmat", "a": "George Wassouf", "id": "0lXhIDBFD0G7CcS7bJ01oP", "src": "./media/tracks/isma3ini-bikilmat.mp3"}, {"t": "لو تعرف", "a": "Ramy Sabry", "id": "77ZOB2eqNN47xcnNQ08Fws", "src": "./media/tracks/law-te3raf.mp3"}, {"t": "بحكيلك عن الأيام", "a": "Ramy Sabry", "id": "0LBdR8Oub0hKQSuW9KEfvt", "src": "./media/tracks/bahkilek-3an-el-ayam.mp3"}, {"t": "Etghayart", "a": "Tommyy, Rally", "id": "7mfn9jHr5sUyRCMHdHy3x4", "src": "./media/tracks/etghayart.mp3"}, {"t": "Garahouna", "a": "George Wassouf", "id": "7HDHDnI7FnZ9Prbl2Jplcd", "src": "./media/tracks/garahouna.mp3"}, {"t": "Kesert Koul El Nass", "a": "George Wassouf", "id": "53kllclxmxhGgxkzUZryB8", "src": "./media/tracks/kesert-koul-el-nass.mp3"}, {"t": "اللي تعبنا سنين في هواه", "a": "George Wassouf", "id": "1uklfBg9XLDxufo9bCgw1g", "src": "./media/tracks/elly-ta3abna.mp3"}, {"t": "الحب عيبنا", "a": "Ramy Sabry", "id": "7wXCvrSJxHVH0uEAzyY1Ct", "src": "./media/tracks/el-hob-eibna.mp3"}, {"t": "Ragea", "a": "Amr Diab", "id": "73ppBd1Mc3J6JeczDvLF8E", "src": "./media/tracks/ragea.mp3"}, {"t": "3alam Kadaba - From The TV Series Ma Trah Lays Kama Ybdo", "a": "Lege-Cy", "id": "2aLNH70Up5k1lnQXwkqzaW", "src": "./media/tracks/3alam-kadaba.mp3"}, {"t": "Amel Eih Fe Hayatak", "a": "Amer Mounib", "id": "0Qr8nqxIrOHhZ3aUAY8z0z", "src": "./media/tracks/amel-eih.mp3"}, {"t": "Tayeh Fel Amaken", "a": "Nabil", "id": "3DWEmKglQcWrxnABIUd36d", "src": "./media/tracks/tayeh-fel-amaken.mp3"}, {"t": "Hayaty Msh Tamam", "a": "Ramy Sabry", "id": "5QcKfelvu87aGBWq6z7cpS", "src": "./media/tracks/hayaty-msh-tamam.mp3"}, {"t": "Ya Mn Hawah", "a": "Breaking the Boundaries, Abdulrahman Mohammed", "id": "6nIABFnyWmAB2gdEja8mqX", "src": "./media/tracks/ya-mn-hawah.mp3"}, {"t": "لما بيوحشني", "a": "Ramy Sabry", "id": "2Fr20ZrkJikzPU32YFLO43", "src": "./media/tracks/lama-bewahashni.mp3"}, {"t": "Heseeny", "a": "TUL8TE", "id": "6AOmVuYPC8WJN0hzZ1ODIj", "src": "./media/tracks/heseeny.mp3"}, {"t": "Gait Ala Bali", "a": "Amer Mounib", "id": "7BkOW8gtvmAIQc0av9UH6U", "src": "./media/tracks/gait-ala-bali.mp3"}, {"t": "Maool", "a": "Fadel Chaker", "id": "7GFPmRIpmI1qRym5wRtSjZ", "src": "./media/tracks/maool.mp3"}, {"t": "Mat Albi", "a": "Georges Al Rassi", "id": "2KgQEpRdk4ma1Kyo6xrjD9", "src": "./media/tracks/mat-albi.mp3"}];
  var spAudio = null;
  var spCur = -1;
  function paintSpotify() {
    var box = $('#splist'); if (!box) return;
    var html = '';
    SP_TRACKS.forEach(function (t, i) {
      var inner = '<span class="n">' + (i + 1) + '</span>' +
        '<span class="tx"><b>' + esc(t.t) + '</b><i>' + esc(t.a) + '</i></span>';
      if (t.src) {
        html += '<li class="local" data-i="' + i + '"><button class="sprow" data-i="' + i + '">' + inner +
          '<span class="pl"><svg viewBox="0 0 24 24" class="sp-ic-play"><path d="M8 5v14l11-7z"/></svg>' +
          '<svg viewBox="0 0 24 24" class="sp-ic-pause"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></span></button></li>';
      } else {
        html += '<li><a href="https://open.spotify.com/track/' + t.id + '" target="_blank" rel="noopener noreferrer">' + inner +
          '<span class="pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></a></li>';
      }
    });
    box.innerHTML = html;
    var c = $('#spcount'); if (c) c.textContent = arCount(SP_TRACKS.length, 'أغنية واحدة', 'أغنيتين', 'أغاني', 'أغنية');
    var au = $('#spaudio');
    function mark() {
      Array.prototype.forEach.call(box.querySelectorAll('li.local'), function (li) {
        li.classList.toggle('on', String(spCur) === li.getAttribute('data-i'));
      });
    }
    Array.prototype.forEach.call(box.querySelectorAll('.sprow'), function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-i'));
        if (!au) return;
        if (spCur === i && !au.paused) { au.pause(); return; }
        var rd = $('#audio'); if (rd && !rd.paused) { try { rd.pause(); } catch (e) {} }
        spCur = i;
        au.src = SP_TRACKS[i].src;
        au.play().then(mark).catch(function () { toast('الأغنية مش راضية تشتغل'); });
        mark();
      });
    });
    if (au) {
      au.addEventListener('pause', mark);
      au.addEventListener('ended', function () { spCur = -1; mark(); });
    }
  }

  function nativeRegister() {
    if (!window.MbNative || !window.MbNative.register || !me) return;
    try {
      sb.auth.getSession().then(function (r) {
        var s = r.data && r.data.session;
        if (!s) return;
        try { window.MbNative.register(me.id, s.access_token); } catch (e) {}
      });
    } catch (e) {}
  }

  var pushRepaired = false;
  function repairPush() {
    if (pushRepaired) return;
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
    if (store('mb-pushv') === '2') { pushRepaired = true; return; }
    if (!myProfile || myProfile.push_ver === 2) { pushRepaired = true; try { store('mb-pushv', '2'); } catch (e) {} return; }
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    pushRepaired = true;
    navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription().then(function (sub) {
        var old = sub ? sub.unsubscribe().catch(function () {}) : Promise.resolve();
        return old.then(function () {
          return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(CFG.vapid) });
        });
      }).then(function (ns) {
        return saveSub(ns).then(function () {
          try { store('mb-pushv', '2'); } catch (e) {}
          sb.from('profiles').update({ push_ver: 2 }).eq('id', me.id).then(function () {});
        });
      });
    }).catch(function () {});
  }

  function initPush() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' }).then(function (reg) {
      swReg = reg;
      try { reg.update(); } catch (e) {}
      document.addEventListener('visibilitychange', function () { if (!document.hidden) { try { reg.update(); } catch (e) {} } });
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (sub) { saveSub(sub); return; }
      // permission already granted but no live subscription: re-register silently
      if (('Notification' in window) && Notification.permission === 'granted') {
        return swReg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: b64ToBytes(CFG.vapid)
        }).then(saveSub).catch(function () {});
      }
    }).catch(function () {});
  }

  function pushUid(uid) {
    try { caches.open('mb-meta').then(function (c) { c.put(new Request('/__mb_uid'), new Response(String(uid))); }); } catch (e) {}
  }

  function saveSub(sub) {
    var j = sub.toJSON();
    var keys = j.keys || {};
    var ua = navigator.userAgent.slice(0, 180);
    pushUid(me.id);
    return sb.from('push_subs').upsert({
      user_id: me.id, endpoint: j.endpoint, p256dh: keys.p256dh, auth: keys.auth, ua: ua
    }, { onConflict: 'endpoint' }).then(function (r) {
      if (r.error) { toast('الإشعارات مش متسجلة'); return; }
      return sb.from('push_subs').delete().eq('user_id', me.id).eq('ua', ua).neq('endpoint', j.endpoint).then(function () {});
    });
  }

  function askNotifications() {
    if (!pushOK) { paintBanners(); return; }
    if (!swReg) { toast('لسه بنجهز… جرب تاني'); return; }
    Notification.requestPermission().then(function (p) {
      if (p !== 'granted') { paintBanners(); toast('الإشعارات مقفولة، شوفي الخطوات تحت'); return; }
      return swReg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: b64ToBytes(CFG.vapid)
      }).then(function (sub) { saveSub(sub); paintBanners(); toast('تمام، هتوصلك الإشعارات'); });
    }).catch(function () { paintBanners(); toast('الإشعارات مش متاحة من المتصفح ده'); });
  }

  /* ---------- device-aware banners ---------- */
  var UA = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isHuawei = /Huawei|HarmonyOS|HBPC/i.test(UA);
  var isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var pushOK = ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window) && !isHuawei;

  var NOTE_UNSUPPORTED = 'الإشعارات مش متاحة من المتصفح ده. لو معاك كروم على أندرويد أو سفاري على الآيفون، افتحي المكان منه وأضيفيه للشاشة.';
  var NOTE_HUAWEI = 'متصفح هواوي مش بيدعم الإشعارات. لو عندك كروم على نفس الجهاز، افتحي المكان منه.';
  var DENY_ANDROID = 'الإشعارات مقفولة. من كروم: التلات نقط ⋮ ← الإعدادات ← إعدادات المواقع ← الإشعارات ← اسمحي. أو من إعدادات الموبايل ← التطبيقات ← كروم ← الإشعارات.';
  var DENY_IOS = 'الإشعارات مقفولة. من إعدادات الآيفون ← الإشعارات ← ما بينّا ← اسمحي بالإشعارات.';
  var INSTALL_ANDROID = 'من قائمة كروم: التلات نقط ⋮ ← إضافة إلى الشاشة الرئيسية.';
  var INSTALL_HUAWEI = 'من قائمة المتصفح: التلات نقط ⋮ ← إضافة إلى الشاشة الرئيسية.';
  var INSTALL_IOS = 'من سفاري: زرار المشاركة ← إضافة إلى الشاشة الرئيسية ← إضافة. بعدها افتحي المكان من الأيقونة عشان الإشعارات.';
  var INSTALL_IOS_M = 'من سفاري: زرار المشاركة ← إضافة إلى الشاشة الرئيسية ← إضافة. بعدها افتح المكان من الأيقونة عشان الإشعارات.';
  var DENY_ANDROID_M = 'الإشعارات مقفولة. من كروم: التلات نقط ⋮ ← الإعدادات ← إعدادات المواقع ← الإشعارات ← اسمح. أو من إعدادات الموبايل ← التطبيقات ← كروم ← الإشعارات.';
  var DENY_IOS_M = 'الإشعارات مقفولة. من إعدادات الآيفون ← الإشعارات ← ما بينّا ← اسمح بالإشعارات.';

  function paintBanners() {
    var perm = ('Notification' in window) ? Notification.permission : 'unsupported';
    var nb = $('#notifbanner'), note = $('#notifnote'), ib = $('#installbanner');
    var nbtn = $('#notifallow'), ntx = $('#notiftext');

    if (store('mb-nb') === 'off') {
      nb.classList.add('hidden'); note.classList.add('hidden');
    } else if (!pushOK) {
      nb.classList.add('hidden');
      note.textContent = isHuawei ? NOTE_HUAWEI : NOTE_UNSUPPORTED;
      note.classList.remove('hidden');
    } else if (perm === 'granted' || (isIOS && !isStandalone)) {
      nb.classList.add('hidden'); note.classList.add('hidden');
    } else if (perm === 'denied') {
      note.classList.add('hidden'); nb.classList.remove('hidden');
      ntx.textContent = g(isIOS ? DENY_IOS_M : DENY_ANDROID_M, isIOS ? DENY_IOS : DENY_ANDROID);
      nbtn.classList.add('hidden');
    } else {
      note.classList.add('hidden'); nb.classList.remove('hidden');
      ntx.textContent = g('فعّل الإشعارات عشان «وحشتيني» وكلامي يوصلك على طول.', 'فعّلي الإشعارات عشان «وحشتيني» وكلامي يوصلك على طول.');
      nbtn.classList.remove('hidden');
    }

    var itx = $('#installtext'), ibtn = $('#installbtn');
    if (store('mb-ib') === 'off' || isStandalone) { ib.classList.add('hidden'); return; }
    ib.classList.remove('hidden');
    if (isIOS) {
      itx.textContent = g(INSTALL_IOS_M, INSTALL_IOS); ibtn.classList.add('hidden');
    } else if (deferredPrompt) {
      itx.textContent = g('ثبّت المكان على الشاشة، يبقى زي التطبيق بالظبط.', 'ثبتي المكان على الشاشة، يبقى زي التطبيق بالظبط.'); ibtn.classList.remove('hidden');
    } else {
      itx.textContent = isHuawei ? INSTALL_HUAWEI : INSTALL_ANDROID; ibtn.classList.add('hidden');
    }
  }

  function showBanners() { paintBanners(); }

  var HELP = [
    { h: 'أندرويد — كروم (سامسونج وغيرها)', l: [
      ['التثبيت', 'من كروم دوس على التلات نقط ⋮ ← «إضافة إلى الشاشة الرئيسية».', 'من كروم دوسي على التلات نقط ⋮ ← «إضافة إلى الشاشة الرئيسية».'],
      ['الإشعارات', 'افتح المكان من الأيقونة اللي على الشاشة، وبعدها دوس «فعّل». لو مفيش زرار: ⋮ ← الإعدادات ← إعدادات المواقع ← الإشعارات ← اسمح.', 'افتحي المكان من الأيقونة اللي على الشاشة، وبعدها دوسي «فعّلي». لو مفيش زرار: ⋮ ← الإعدادات ← إعدادات المواقع ← الإشعارات ← اسمحي.']
    ] },
    { h: 'آيفون — سفاري', l: [
      ['التثبيت', 'زرار المشاركة (المربع اللي فيه سهم طالع) ← «إضافة إلى الشاشة الرئيسية» ← إضافة.', ''],
      ['الإشعارات', 'لازم تتفتح من الأيقونة اللي على الشاشة، وساعتها هيطلب منك الإذن لوحده.', '']
    ] },
    { h: 'لو الإشعار مش بيوصل والتطبيق مقفول (سامسونج)', l: [
      ['', 'من إعدادات الموبايل ← التطبيقات ← كروم ← البطارية ← «غير مقيّد».', ''],
      ['', 'ومن الإعدادات ← العناية بالبطارية ← «تطبيقات مش بتتوقف» وتأكد إن كروم مش في «التطبيقات النايمة».', ''],
      ['', 'وشوف إن إشعارات كروم نفسها مفتوحة: إعدادات ← التطبيقات ← كروم ← الإشعارات ← اسمح.', 'وشوفي إن إشعارات كروم نفسها مفتوحة: إعدادات ← التطبيقات ← كروم ← الإشعارات ← اسمحي.']
    ] },
    { h: 'هواوي من غير خدمات جوجل', l: [
      ['الإشعارات', 'متصفح هواوي مش بيدعمها. لو عندك كروم، افتح المكان منه.', 'متصفح هواوي مش بيدعمها. لو عندك كروم، افتحي المكان منه.'],
      ['التثبيت', 'من قائمة المتصفح ← «إضافة إلى الشاشة الرئيسية».', '']
    ] }
  ];
  var helpDone = false;
  function paintHelp() {
    if (helpDone) return; helpDone = true;
    var box = $('#helpbody'); if (!box) return;
    var html = '';
    HELP.forEach(function (g1) {
      html += '<div class="helpb"><div class="hb-t">' + g1.h + '</div>';
      g1.l.forEach(function (l) {
        var t = l[2] ? g(l[1], l[2]) : l[1];
        html += '<div class="hb-l">' + (l[0] ? '<b>' + l[0] + ':</b> ' : '') + t + '</div>';
      });
      html += '</div>';
    });
    box.innerHTML = html;
  }
  function openHelp() { paintHelp(); $('#helpsheet').classList.add('on'); }
  function testPushNow() {
    if (!swReg) { toast('لسه بنجهز… جرب تاني'); return; }
    sb.auth.getSession().then(function (r) {
      var tok = r.data && r.data.session && r.data.session.access_token;
      if (!tok) { toast('محتاج تدخل تاني'); return; }
      fetch(CFG.url + '/functions/v1/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: CFG.anon, Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ selfTest: true })
      }).then(function (x) { return x.json(); }).then(function (d) {
        if (!d || !d.results || !d.results.length) { toast('مفيش اشتراك إشعارات متسجل على الجهاز ده'); return; }
        var r0 = d.results[0];
        if (r0.ok) toast('اتبعت (كود ' + r0.status + ') — اقفل التطبيق واستنى');
        else toast('الخدمة رفضت (كود ' + r0.status + ')');
      }).catch(function () { toast('الاختبار مش راضي يبعت'); });
    });
  }

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferredPrompt = e; paintBanners();
  });

  /* ---------- init ---------- */
  function wireAll() {
    wireMiss();
    wireNeeds();
    $('#askbtn').addEventListener('click', askOther);
    $('#feedbtn').addEventListener('click', function () { petAct('eat'); });
    $('#playbtn').addEventListener('click', function () { petAct('play'); });
    var gb = $('#giftbtn'); if (gb) gb.addEventListener('click', giftOpen);
    var psf = $('#petselfie'); if (psf) psf.addEventListener('click', petSelfie);
    var pct = $('#petcert'); if (pct) pct.addEventListener('click', petCert);
    var pmb = $('#petmsgbtn'); if (pmb) pmb.addEventListener('click', function () {
      var box = $('#petmsg'); if (!box) return;
      box.classList.toggle('hidden');
      if (!box.classList.contains('hidden')) { var i = $('#petmsgin'); if (i) i.focus(); }
    });
    var pms = $('#petmsgsend'); if (pms) pms.addEventListener('click', function () {
      var i = $('#petmsgin'); if (!i) return;
      var v = (i.value || '').trim(); if (!v) return;
      send('كوكو جابلك رسالة: ' + v);
      i.value = ''; $('#petmsg').classList.add('hidden');
      toast('كوكو خد الرسالة وطار');
    });
    paintGuest();
    $('#petrename').addEventListener('click', petRename);
    $('#sqbtn').addEventListener('click', squeeze);
    $('#dqsend').addEventListener('click', saveDq);
    wirePinPress();
    (function wireChatBar() {
      var q = $('#chq'), x = $('#chqx');
      if (!q) return;
      var them = $('#chfThem'); if (them) them.textContent = pname(other);
      q.addEventListener('input', function () {
        chQ = q.value || '';
        if (x) x.classList.toggle('hidden', !chQ.trim());
        clearTimeout(chTimer);
        chTimer = setTimeout(runSearch, 350);
      });
      var cal = $('#chatcal');
    if (cal && !cal.getAttribute('data-wired')) {
      cal.setAttribute('data-wired', '1');
      cal.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('[data-d]') : null;
        if (b) jumpToKey(b.getAttribute('data-d'));
      });
    }
    var dbtn = $('#chdatebtn'), din = $('#chdate');
      if (dbtn && din) dbtn.addEventListener('click', function () { try { din.showPicker ? din.showPicker() : din.click(); } catch (e) { din.click(); } });
      if (din) din.addEventListener('change', function () { jumpToDate(din.value); });
      if (x) x.addEventListener('click', function () {
        q.value = ''; chQ = ''; chSearch = null; x.classList.add('hidden');
        renderThread(); paintChatCount();
      });
      Array.prototype.forEach.call(document.querySelectorAll('#chfilters .chf'), function (b) {
        b.addEventListener('click', function () {
          chF = b.getAttribute('data-f');
          Array.prototype.forEach.call(document.querySelectorAll('#chfilters .chf'), function (o) { o.classList.toggle('on', o === b); });
          renderThread();
        });
      });
    })();
    $('#dyopen').addEventListener('click', openDiary);
    $('#dysave').addEventListener('click', saveDiary);
    $('#dyclose').addEventListener('click', closeDiary);
    $('#photoadd').addEventListener('click', function () { $('#photofile').click(); });
    $('#photofile').addEventListener('change', function (e) { uploadPhotos(e.target.files); });
    var cmk = $('#cardmake'); if (cmk) cmk.addEventListener('click', makeCard);
    $('#linesave').addEventListener('click', saveLine);
    $('#wishadd').addEventListener('click', function () { addItem('wish', '#wishin'); });
    $('#deckdraw').addEventListener('click', deckDraw);
    $('#decksend').addEventListener('click', deckSend);
    $('#jardraw').addEventListener('click', drawJar);
    $('#jarsend').addEventListener('click', saveJar);
    $('#safastart').addEventListener('click', startSafa);
    $('#todoadd').addEventListener('click', function () { addItem('todo', '#todoin'); });
    $('#lseal').addEventListener('click', sealLetter);
    Array.prototype.forEach.call(document.querySelectorAll('.toolsbtn'), function (b) {
      b.addEventListener('click', function () { var t = $('#tsheet'); if (t) t.classList.add('on'); loadAudit(); });
    });
  function apkLinkBox(btn, url) {
    var box = document.getElementById('apklink');
    if (!box) {
      box = document.createElement('div');
      box.id = 'apklink';
      box.className = 'apklink';
      btn.parentNode.insertBefore(box, btn.nextSibling);
    }
    box.textContent = '';
    var t = document.createElement('div');
    t.className = 'apk-t';
    t.textContent = 'لو التحميل مبدأش، افتح اللينك ده في كروم:';
    var a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = 'افتح اللينك في كروم';
    var cp = document.createElement('button');
    cp.type = 'button';
    cp.textContent = 'انسخ اللينك';
    cp.addEventListener('click', function () {
      try { navigator.clipboard.writeText(url).then(function () { toast('اتنسخ، الصقه في كروم'); }, function () { toast('مش قادر أنسخ'); }); }
      catch (e) { toast('مش قادر أنسخ'); }
    });
    box.appendChild(t); box.appendChild(a); box.appendChild(cp);
  }

    if ($('#apkdl')) $('#apkdl').addEventListener('click', function () {
      var b = $('#apkdl');
      if (b.disabled) return;
      b.disabled = true;
      toast('بجهز لينك التحميل…');
      sb.storage.from('media').createSignedUrl('Ma_Bayna_v6.apk', 600).then(function (r) {
        b.disabled = false;
        if (r.error || !r.data || !r.data.signedUrl) { toast('مش قادر أجهز لينك التحميل دلوقتي'); return; }
        var u = r.data.signedUrl;
        var wv = /; wv\)/.test(navigator.userAgent) || /Version\/\d+\.\d+.*Mobile Safari/.test(navigator.userAgent) && !/CriOS|FxiOS/.test(navigator.userAgent);
        if (wv) {
          // جوه ويب فيو التحميل بيتلغي، فبنجرب نفتحه في كروم بره التطبيق
          try { location.href = 'intent://' + u.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'; } catch (e) {}
        }
        var a = document.createElement('a');
        a.href = u;
        a.setAttribute('download', 'Ma_Bayna.apk');
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 1500);
        apkLinkBox(b, u);
        toast('التحميل بدأ');
      }).catch(function () { b.disabled = false; toast('مش قادر أجهز لينك التحميل دلوقتي'); });
    });
    if ($('#motoggle')) $('#motoggle').addEventListener('click', function () { moWeek = !moWeek; paintMoodsLog(); });
    var DOTLINES = ['فاكرك', 'خد بالك من نفسك', 'بحبك', 'وحشتني'];
    if ($('#dotgrid')) $('#dotgrid').innerHTML = DOTLINES.map(function (t) { return '<button type="button" data-dot="' + t + '">' + t + '</button>'; }).join('');
    if ($('#dotbtn')) $('#dotbtn').addEventListener('click', function () { $('#dotsheet').classList.add('on'); });
    if ($('#dotsheetx')) $('#dotsheetx').addEventListener('click', function () { $('#dotsheet').classList.remove('on'); });
    if ($('#dotsheet')) $('#dotsheet').addEventListener('click', function (e) { if (e.target.id === 'dotsheet') $('#dotsheet').classList.remove('on'); });
    if ($('#dotgrid')) $('#dotgrid').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-dot]') : null; if (!b) return;
      send('نقطة ع السطر: ' + b.getAttribute('data-dot'));
      $('#dotsheet').classList.remove('on');
      toast('وصلت');
    });
    if ($('#disguisebtn')) $('#disguisebtn').addEventListener('click', function () {
      $('#tsheet').classList.remove('on');
      $('#disguise').classList.remove('hidden');
      var t = $('#disguisetx'); if (t) t.focus();
    });
    if ($('#disguiseoff')) $('#disguiseoff').addEventListener('click', function () { $('#disguise').classList.add('hidden'); });
    if ($('#tsheetx')) $('#tsheetx').addEventListener('click', function () { $('#tsheet').classList.remove('on'); });
    if ($('#tsheet')) $('#tsheet').addEventListener('click', function (e) { if (e.target.id === 'tsheet') $('#tsheet').classList.remove('on'); });
    $('#lclose').addEventListener('click', function () { $('#lsheet').classList.remove('on'); });
    $('#lsheet').addEventListener('click', function (e) { if (e.target.id === 'lsheet') $('#lsheet').classList.remove('on'); });
    $('#micbtn').addEventListener('click', function () {
      if (rec && rec.state === 'recording') stopRec(); else startRec();
    });
    $('#cdadd').addEventListener('click', addCountdown);
    $('#exportbtn').addEventListener('click', exportAll);
    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t && t.id === 'restorefile' && t.files && t.files[0]) restoreFrom(t.files[0]);
    });
    $('#gearadd').addEventListener('click', addGear);
    $('#gearwho').addEventListener('click', function () {
      gearWho = gearWho === 'abouda' ? 'shosho' : 'abouda';
      var b = $('#gearwho');
      b.textContent = gearWho === 'abouda' ? pname('abouda') : pname('shosho');
      b.setAttribute('data-who', gearWho);
    });
    $('#gearname').addEventListener('keydown', function (e) { if (e.key === 'Enter') addGear(); });
    $('#gearprice').addEventListener('keydown', function (e) { if (e.key === 'Enter') addGear(); });
    $('#cdsave').addEventListener('click', saveCountdown);
    $('#cdyear').addEventListener('click', function () {
      cdYearly = !cdYearly;
      $('#cdyear').classList.toggle('on', cdYearly);
    });
    $('#petnamesave').addEventListener('click', petSaveName);
    $('#sheetx').addEventListener('click', closeSheet);
    $('#sheet').addEventListener('click', function (e) { if (e.target.id === 'sheet') closeSheet(); });
    $('#notifallow').addEventListener('click', askNotifications);
    $('#installbtn').addEventListener('click', function () {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt = null;
        setTimeout(paintBanners, 800);
        return;
      }
      paintBanners();
    });
    $('#notifhelp').addEventListener('click', openHelp);
    $('#installhelp').addEventListener('click', openHelp);
    $('#helpbtn').addEventListener('click', openHelp);
    $('#helpclose').addEventListener('click', function () { $('#helpsheet').classList.remove('on'); });
    $('#pushtest').addEventListener('click', testPushNow);
    var lt = $('#localtest');
    if (lt) lt.addEventListener('click', function () {
      navigator.serviceWorker.ready.then(function (reg) {
        return reg.showNotification('اختبار محلي — ما بينّا', {
          body: 'لو الإشعار ده ظهر، يبقى العرض شغال والمنع من نظام الموبايل.',
          icon: './icons/notif-large.png', badge: './icons/badge-heart.png',
          dir: 'rtl', lang: 'ar', tag: 'localtest' + Date.now(), vibrate: [40, 60, 40]
        });
      }).then(function () { toast('اتبعت محلي'); })
        .catch(function (e) { toast('فشل: ' + (e && e.message ? e.message : 'خطأ')); });
    });
    $('#helpsheet').addEventListener('click', function (e) { if (e.target.id === 'helpsheet') $('#helpsheet').classList.remove('on'); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-close]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-close');
        $('#' + id).classList.add('hidden');
        store(id === 'notifbanner' ? 'mb-nb' : 'mb-ib', 'off');
      });
    });
    $('#lockbtn').addEventListener('click', function () {
      drop(STORE);
      if (swReg && swReg.pushManager) swReg.pushManager.getSubscription().then(function (s) { if (s) s.unsubscribe(); });
      location.reload();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { markRead(); paintBadge(); paintBanners(); }
    });
  }

  /* الحاجات اللي كانت طالعة برة «البيت» في الـHTML — نرجّعها جواه */
  function homeTidy() {
    var app = document.getElementById('app'), home = document.getElementById('v-home');
    if (!app || !home) return;
    var moved = [], n = app.nextElementSibling, guard = 0;
    while (n && guard++ < 12) {
      if (n.tagName === 'NAV' || (n.classList && (n.classList.contains('view') || n.classList.contains('sheet')))) break;
      moved.push(n); n = n.nextElementSibling;
    }
    moved.forEach(function (x) { home.appendChild(x); });
  }

  function paintTod() {
    var h = new Date().getHours();
    var k = h < 5 ? 'night' : h < 11 ? 'morning' : h < 16 ? 'day' : h < 19 ? 'sunset' : 'night';
    document.body.setAttribute('data-tod', k);
  }

  function moveBanners() {
    var box = document.querySelector('#tsheet .sheetbox');
    if (!box) return;
    ['notifbanner', 'installbanner'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentNode !== box) {
        var t = document.createElement('div');
        t.className = 'banner-sep';
        var x = document.getElementById('tsheetx');
        if (x && x.parentNode === box) { box.insertBefore(el, x); box.insertBefore(t, el); }
        else { box.appendChild(t); box.appendChild(el); }
      }
    });
  }


  function paintTheme() {
    var t = store('mb-theme') || 'auto';
    document.body.setAttribute('data-theme', t);
    Array.prototype.forEach.call(document.querySelectorAll('#themegrid [data-theme]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-theme') === t);
    });
  }

  function paintChatBg() {
    var b = store('mb-chatbg') || 'plain';
    document.body.setAttribute('data-chatbg', b);
    Array.prototype.forEach.call(document.querySelectorAll('#chatbggrid [data-cbg]'), function (x) {
      x.classList.toggle('on', x.getAttribute('data-cbg') === b);
    });
  }

  function wireChatBg() {
    Array.prototype.forEach.call(document.querySelectorAll('#chatbggrid [data-cbg]'), function (x) {
      x.addEventListener('click', function () { store('mb-chatbg', x.getAttribute('data-cbg')); paintChatBg(); });
    });
    var d = $('#chdnd');
    if (d) d.addEventListener('click', function () {
      if (dndUntil() > Date.now()) { store('mb-dnd', '0'); toast('رجعت الإشعارات'); }
      else { store('mb-dnd', String(Date.now() + 3 * 3600000)); toast('الإشعارات ساكتة ٣ ساعات'); }
      paintDnd();
    });
    paintDnd();
    var bell = $('#bellbtn'), nsheet = $('#notifsheet'), nx = $('#notifsheetx');
    if (bell) bell.addEventListener('click', function () {
      paintNotifCenter();
      if (nsheet) nsheet.classList.add('on');
      var d = $('#beldot'); if (d) d.classList.add('hidden');
      store('mb-notifseen', String(Date.now()));
    });
    if (nx) nx.addEventListener('click', function () { nsheet.classList.remove('on'); });
    if (nsheet) nsheet.addEventListener('click', function (e) { if (e.target === nsheet) nsheet.classList.remove('on'); });
    if ($('#nclist')) $('#nclist').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-go]') : null;
      if (!b) return;
      nsheet.classList.remove('on');
      var v = b.getAttribute('data-go');
      var nb = document.querySelector('nav button[data-view="' + v + '"]');
      if (nb) nb.click();
    });
    var th = $('#chthink');
    if (th) th.addEventListener('click', function () {
      send('فكرت فيك دلوقتي', 'think');
      toast('وصلها إنك افتكرتها ♥');
    });
    var sos = $('#chsos');
    if (sos) sos.addEventListener('click', function () {
      send('اتصل بيا بعد ٥ دقائق', 'miss');
      toast('وصلتلها إشارة النجدة');
    });
    var fb = $('#chfirst');
    if (fb) fb.addEventListener('click', function () {
      if (!msgs.length) { toast('لسه مفيش كلام'); return; }
      var first = msgs[0];
      var node = document.querySelector('#thread [data-mid="' + first.id + '"]');
      if (node && node.scrollIntoView) node.scrollIntoView({ block: 'center', behavior: 'smooth' });
      else toast('أول رسالة مش محمّلة');
    });
    var f = $('#chfree');
    if (f) f.addEventListener('click', function () {
      send(g('كلمني لما تفضى', 'كلميني لما تفضي'), 'miss');
      toast('وصلها إنك مستنيها');
    });
    paintChatBg();
  }

  function wireGroups() {
    var saved = {};
    try { saved = JSON.parse(store('mb-grp') || '{}') || {}; } catch (e) { saved = {}; }
    Array.prototype.forEach.call(document.querySelectorAll('.grp[data-grp]'), function (g) {
      var key = g.getAttribute('data-grp');
      if (saved[key]) g.classList.add('closed');
      var h = g.querySelector('.grp-h');
      if (!h) return;
      if (!h.querySelector('.grp-x')) {
        var x = document.createElement('span');
        x.className = 'grp-x';
        x.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
        h.appendChild(x);
      }
      h.addEventListener('click', function () {
        g.classList.toggle('closed');
        saved[key] = g.classList.contains('closed');
        store('mb-grp', JSON.stringify(saved));
      });
    });
  }

  function wireTheme() {
    Array.prototype.forEach.call(document.querySelectorAll('#themegrid [data-theme]'), function (b) {
      b.addEventListener('click', function () {
        store('mb-theme', b.getAttribute('data-theme'));
        paintTheme();
      });
    });
    paintTheme();
  }

  function paintHouse() {
    var el = $('#housecard'); if (!el) return;
    var t0 = new Date(); t0.setHours(0, 0, 0, 0);
    var nMsg = msgs.filter(function (m) { return m && m.created_at && new Date(m.created_at) >= t0; }).length;
    var nPh = (typeof photoRows !== 'undefined' && photoRows) ? photoRows.filter(function (p) { return p && p.created_at && new Date(p.created_at) >= t0; }).length : 0;
    var parts = [];
    if (nMsg) parts.push(arCount(nMsg, 'رسالة واحدة', 'رسالتين', 'رسائل', 'رسالة'));
    if (nPh) parts.push(arCount(nPh, 'صورة واحدة', 'صورتين', 'صور', 'صورة'));
    $('#hcval').textContent = parts.length ? ('النهاردة ' + parts.join(' و ')) : 'لسه مفيش حاجة النهاردة — ابدأ بكلمة';
    Array.prototype.forEach.call(el.querySelectorAll('[data-go]'), function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-go');
        if (v === 'koko') { location.href = './world.html'; return; }
        var nb = document.querySelector('nav button[data-view="' + v + '"]');
        if (nb) nb.click(); else { document.body.setAttribute('data-view', v); }
        window.scrollTo(0, 0);
      });
    });
  }

  function paintMissed() {
    var el = $('#missedcard'); if (!el) return;
    var prev = Number(store('mb-seen') || 0);
    store('mb-seen', String(Date.now()));
    if (!prev || !msgs.length) { el.classList.add('hidden'); return; }
    var nw = msgs.filter(function (m) {
      return m && m.author_id !== me.id && m.created_at && new Date(m.created_at).getTime() > prev;
    });
    if (!nw.length) { el.classList.add('hidden'); return; }
    var last = nw[nw.length - 1];
    var who = pname(last.author_slug || (last.author_id === me.id ? me.who : other));
    var body = (last.body || (last.kind === 'voice' ? 'رسالة صوتية' : last.kind === 'miss' ? 'وحشتيني' : 'حاجة جديدة'));
    if (body.length > 40) body = body.slice(0, 40) + '…';
    $('#mcnum').textContent = arCount(nw.length, 'رسالة واحدة', 'رسالتين', 'رسائل', 'رسالة') + ' من ' + who;
    $('#mcline').textContent = 'من آخر مرة فتحت: «' + body + '»';
    el.classList.remove('hidden');
  }

  function paintSurprise() {
    var el = $('#surprisecard'); if (!el) return;
    var rows = (photoRows || []).filter(function (p) { return p && p.path; });
    if (!rows.length) { el.classList.add('hidden'); return; }   // مفيش صور حقيقية = مفيش كارت
    var now = new Date();
    var doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    var pickRow = rows[doy % rows.length];
    var img = $('#spphoto');
    $('#spdayx').textContent = ard(now.getDate()) + '/' + ard(now.getMonth() + 1);
    $('#sptx').textContent = 'صورة من أيامنا — دوس عليها تكبر';
    signedUrl(pickRow.path).then(function (u) {
      if (!u) { el.classList.add('hidden'); return; }
      img.src = u;
      el.classList.remove('hidden');
      el.addEventListener('click', function () { showLbUrl(u); });
    });
  }

  function start() {
    paintGateNames();
    homeTidy();
    paintTod();
    wireTheme();
    wireGroups();
    wireChatBg();
    wireNotifToggles();
    wireErrs();
    moveBanners();
    paintSurprise();
    setInterval(paintTod, 600000);
    wireAll();
    wireRadio();
    wireBook();
    startGender();
    var raw = store(STORE);
    if (!raw) { callGate({ action: 'status' }).then(function (r) { gateReady = !!(r.data && r.data.ready); }); return; }
    var saved;
    try { saved = JSON.parse(raw); } catch (e) { drop(STORE); return; }
    if (!saved || !saved.session || !saved.who) { drop(STORE); return; }
    boot(saved.session, saved.who);
  }


  /* ---------- آخر الكلام / الكيبورد ---------- */
  function paintJump() {
    var j = $('#jumpdown'); if (!j) return;
    var far = (document.body.scrollHeight - window.scrollY - window.innerHeight) > 320;
    j.classList.toggle('hidden', !far);
  }
  function wireChatFx() {
    window.addEventListener('scroll', paintJump, { passive: true });
    var hf = $('#heroFace');
    if (hf) hf.addEventListener('click', function () { var sh = $('#stsheet'); if (sh) sh.classList.add('on'); });
    var sx = $('#stsheetx');
    if (sx) sx.addEventListener('click', function () { $('#stsheet').classList.remove('on'); });
    var st = $('#stsheet');
    if (st) st.addEventListener('click', function (e) { if (e.target.id === 'stsheet') st.classList.remove('on'); });
    var j = $('#jumpdown');
    if (j) j.addEventListener('click', function () {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      j.classList.add('hidden');
    });
    if (window.visualViewport) {
      var fix = function () {
        var kb = Math.max(0, window.innerHeight - visualViewport.height - visualViewport.offsetTop);
        document.documentElement.style.setProperty('--kb', kb + 'px');
      };
      visualViewport.addEventListener('resize', fix);
      visualViewport.addEventListener('scroll', fix);
      fix();
    }
  }

  wireChatFx();
  paintGateNames();

  start();
})();
