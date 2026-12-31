(function () {
  'use strict';
  var CFG = window.MB;
  var $ = function (s) { return document.querySelector(s); };
  var NAMES = { abouda: 'عبوده', shosho: 'شوشو' };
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
  function inotify(o) { inotQ.push(o); pumpInot(); }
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
  function whoIs(slug) { return NAMES[slug] || (slug === 'abouda' ? 'عبوده' : 'شوشو'); }

  /* ---------- gendered copy (one source of truth) ---------- */
  var GP = [
    ['اختاري حالتك من تحت', 'اختار حالتك من تحت'],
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
    ['أول مرة هنا؟ اختاري كلمة بينا إنتي وشوشو، وكل واحد هيدخلها. متنسوهاش.', 'أول مرة هنا؟ اختار كلمة بينا إنت وشوشو، وكل واحد هيدخلها. متنسوهاش.'],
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
    ['سحبتي سؤال من الجرة: ', 'سحبت سؤال من الجرة: '],
    ['سحبتي سؤال', 'سحبت سؤال'],
    ['سؤال النهاردة مستنياكي: ', 'سؤال النهاردة مستنيك: ']
  ];
  GP.push(['افتحي الكتاب', 'افتح الكتاب']);
  GP.push(['دوسي وشغّليها، وهتشتغل معاكوا الاتنين', 'دوس وشغّلها، وهتشتغل معاكوا الاتنين']);
  GP.push(['حالتك دلوقتي', 'حالتك دلوقتي']);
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
      if (n.__gdone === v) continue;
      var nv = fixG(v);
      if (nv !== v) { n.nodeValue = nv; n.__gdone = nv; } else { n.__gdone = v; }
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
        for (var k = 0; k < roots.length && k < 20; k++) genderPass(roots[k]);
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
      : 'أول مرة هنا؟ اختار كلمة بينا إنت وشوشو، وكل واحد هيدخلها. متنسوهاش.';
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
        loadRecap();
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
        wireGroups();
        live();
        touchSeen();
        initPush();
        showBanners();
      })
      .catch(function () { $('#gate').classList.remove('hidden'); });
  }

  function startCounter() {
    var START = new Date(CFG.start);
    function upd() {
      var ms = Date.now() - START.getTime(); if (ms < 0) ms = 0;
      var d = Math.floor(ms / 86400000), rem = ms % 86400000;
      $('#days').textContent = ar(d);
      $('#tick').textContent = 'باقي ' + pad(Math.floor(rem / 3600000)) + ':' + pad(Math.floor((rem % 3600000) / 60000)) + ':' + pad(Math.floor((rem % 60000) / 1000));
    }
    upd(); setInterval(upd, 1000);
  }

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
          inotify({ ic: 'heart', t: whoIs(p.new.by_who) + ' ' + byActor(p.new.by_who, 'محتاج', 'محتاجة') + ' ' + (NEEDT[p.new.kind] || 'حاجة').replace('محتاج ', ''), b: 'دوس عليه من «لو محتاج حاجة»', view: 'home' });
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
        loadLines(); loadRecap();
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

  /* ---------- thread ---------- */
  function renderThread() {
    var t = $('#thread'), html = '', lastDay = '';
    msgs.forEach(function (m) {
      var day = dayOf(m.created_at);
      if (day !== lastDay) { html += '<div class="daysep">' + day + '</div>'; lastDay = day; }
      var mine = m.author_id === me.id;
      if (m.kind === 'ask') {
        html += '<div class="bub ask">' + (mine ? 'سألت: ' : 'بتسألك: ') + esc(m.body || 'بتعملي إيه؟') +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'status') {
        html += '<div class="bub state">' + icon('heart') + '<span>' + (mine ? 'حالتك: ' : NAMES[m.author_slug] + ' بقت: ') + esc(m.body) + '</span>' +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'voice') {
        html += '<div class="bub ' + (mine ? 'me' : 'them') + ' voice">' +
          '<button class="vplay" aria-label="شغل"><svg viewBox="0 0 24 24"><path class="ic-play" d="M8 5v14l11-7z"/></svg></button>' +
          '<span class="vwave"><span class="vbar"><i></i></span><canvas></canvas></span>' +
          '<span class="dur">' + ar(m.dur || 0) + '″</span>' +
          '<audio preload="none" data-path="' + esc(m.media_path || '') + '"></audio></div>';
      } else if (m.kind === 'dq') {
        html += '<div class="bub ask">' + esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'squeeze') {
        html += '<div class="bub miss" style="border-color:rgba(226,196,139,.5);background:linear-gradient(180deg,rgba(226,196,139,.2),rgba(226,196,139,.06))">' +
          esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'miss') {
        html += '<div class="bub miss">' + esc(m.body || '♥') + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else {
        html += '<div class="bub ' + (mine ? 'me' : 'them') + '">' + esc(m.body) +
          '<span class="t">' + timeOf(m.created_at) + (mine && m.read_at ? ' · اتقرت' : '') + '</span></div>';
      }
    });
    if (msgs.length < 3) {
      html = '<div class="chatempty"><div class="ce-orn">✦</div><div class="ce-t">' +
        (msgs.length ? 'أول كلام بينا' : 'لسه مفيش كلام بينا') + '</div><div class="ce-s">' +
        g('اكتب أول حاجة على بالك', 'اكتبي أول حاجة على بالك') + '</div></div>' + html;
    }
    t.innerHTML = html;
    Array.prototype.forEach.call(t.querySelectorAll('audio[data-path]'), function (a) {
      var p = a.getAttribute('data-path');
      if (p && !a.src) signedUrl(p).then(function (u) { if (u) a.src = u; });
    });
    Array.prototype.forEach.call(t.querySelectorAll('.bub.voice'), function (wrap) {
      var btn = wrap.querySelector('.vplay'), a = wrap.querySelector('audio'), wv = wrap.querySelector('.vwave');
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
    if (view === 'chat') window.scrollTo(0, document.body.scrollHeight);
  }

  function renderLast() {
    var m = msgs[msgs.length - 1];
    if (!m) return;
    $('#lastav').textContent = NAMES[m.author_slug] === 'عبوده' ? 'ع' : 'ش';
    $('#lastwho').textContent = m.author_id === me.id ? 'إنت' : NAMES[m.author_slug];
    $('#lastbody').textContent = m.kind === 'miss' ? ('♥ ' + (m.body || '')) : m.body;
    $('#lastwhen').textContent = since(m.created_at);
  }

  function countMiss() {
    var n = msgs.filter(function (m) { return m.kind === 'miss' && m.author_id !== me.id; }).length;
    $('#misscount').textContent = n ? 'وصلتك ' + ar(n) + ' مرة' : '';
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
      t.appendChild(el); if (view === 'chat') window.scrollTo(0, document.body.scrollHeight);
    } else if (!on && el) el.remove();
  }

  /* ---------- send ---------- */
  function send(text, kind) {
    if (!me) return;
    var body = (text || '').trim();
    if (!body) return;
    var row = { author_id: me.id, author_slug: me.who, kind: kind || 'text', body: body };
    sb.from('messages').insert(row).select().then(function (r) {
      if (r.error) { toast('الرسالة مبعتتش'); return; }
      var m = r.data && r.data[0];
      if (m && !msgs.some(function (x) { return x.id === m.id; })) { msgs.push(m); renderThread(); renderLast(); }
      notify(kind || 'text', body);
    });
  }

  function notify(kind, preview) {
    sb.auth.getSession().then(function (r) {
      var tok = r.data && r.data.session && r.data.session.access_token;
      if (!tok) return;
      var payload = JSON.stringify({ kind: kind, preview: preview, silent: otherOnline });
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
      repairPush();
      nativeRegister();
      paintSpotify();
    });
  }

  var heroKey = null;
  function paintSlots() {
    var o = otherProfile, nm = NAMES[other] || 'شوشو', mp = myProfile || {};
    var mst = mp.status_key ? statusByKey(mp.status_key) : null;
    var hero = $('#hero');
    hero.style.setProperty('--acc', mst ? mst.c : '226,196,139');
    hero.classList.toggle('empty', !mst);
    $('#heroIc').innerHTML = icon(mst ? mst.s : 'heart');
    $('#heroWord').textContent = mst ? (mp.status_text || mst.t) : 'اختار حالتك من تحت';
    $('#heroAgo').textContent = mst ? (mp.status_at ? since(mp.status_at) : '') : 'لمسة واحدة وتبقى';
    var hk = mp.status_key || '';
    if (heroKey !== null && hk !== heroKey) {
      var f = $('#heroFace'); f.classList.remove('swap'); void f.offsetWidth; f.classList.add('swap');
    }
    heroKey = hk;

    $('#otname').textContent = nm;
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

  /* ---------- pet ---------- */
  var petRow = null, petFaceShown = '';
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

  function loadPet() {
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
      setTimeout(function () { img.src = './media/pet/' + st.face + '.jpg'; img.style.opacity = '1'; }, 120);
      petFaceShown = st.face;
    }
    $('#petlevel').textContent = 'مستوى ' + ar(petRow.level || 1);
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
    if (action === 'eat') row.last_fed = new Date().toISOString(); else row.last_played = new Date().toISOString();
    petRow = Object.assign({}, petRow, row);
    paintPet();
    sb.from('pet').update(row).eq('id', 1).then(function (r) {
      if (r.error) toast('مش عارف أوصل');
    });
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
    'إيه أول حاجة لاحظتها في شوشو أول مرة شفتها؟',
    'إيه أكتر حاجة شوشو بتعملها وبتضحّكك؟',
    'إيه أول حاجة نفسك تعملوها مع بعض أول ما تتقابلوا؟',
    'إيه أكتر أغنية بقت ليكوا إنت الاتنين؟',
    'لو شوشو طلبت منك حاجة دلوقتي، نفسك تطلب إيه؟',
    'إيه أول حاجة هتعملها في بيتكوا؟',
    'إيه أكتر ذكرى بينكوا نفسك ترجع ليها؟',
    'إيه الحاجة اللي نفسك تقولها لشوشو ومقولتهاش؟',
    'إيه أحلى كلام سمعته منها؟',
    'إيه أحلى حاجة في يومك مع شوشو؟',
    'لو سافرنا بكرة، تختار فين وليه؟',
    'إيه أكلة نفسك تاكلها من إيدها؟',
    'إيه أول حاجة هتشتريها لشوشو لما الدنيا تتظبط؟',
    'إيه اللي بتعمله شوشو وانت بتحبه من غير ما تقولها؟',
    'إيه اللي بيفرق بينكوا وبين أي اتنين تانيين؟',
    'إيه أكتر وقت بتحس فيه إنك محتاجها جنبك؟',
    'إيه الحاجة اللي شوشو علمتك إياها؟',
    'إيه أول حاجة هتقولها لو شفتها دلوقتي حالًا؟',
    'إيه الحلم اللي نفسك تحكيه ليها بس لسه مخبي؟',
    'إيه أكتر حاجة بتعملها وبتفتكرها على طول؟',
    'إيه الذكرى اللي متعلقة بأغنية «كلام الناس»؟',
    'إيه أكتر حاجة بتخليك تفتكر يوم ٨ يناير؟',
    'لو كتبت رسالة لشوشو بعد عشر سنين، هتبدأها بإيه؟',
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
    ['شوشو', 'عبوده'], ['إيدها', 'إيده'], ['ضحكتها', 'ضحكته'], ['صوتها', 'صوته'],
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
    if (!me || me.who === 'abouda') return t.replace(/شوشو/g, NAMES[other] || 'شوشو');
    for (var i = 0; i < DQ_F.length; i++) t = t.split(DQ_F[i][0]).join(DQ_F[i][1]);
    return t;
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
    var lines = ['الشااااااااكيت', 'شااااكيت يا شوشو', 'الشااااااكيت ♥', 'شاااااكيت'];
    send(lines[Math.floor(Math.random() * lines.length)], 'squeeze');
    $('#sqnote').textContent = g('وصلتلها ♥', 'وصلتله ♥');
    setTimeout(function () { $('#sqnote').textContent = g('دوس عليها، وشوف هتقولك إيه', 'دوسي عليها، وشوفي هيقولك إيه'); }, 2600);
  }

  /* ---------- نسخة احتياطية ---------- */
  function exportAll() {
    var btn = $('#exportbtn'), st = $('#exportst');
    if (btn) { btn.disabled = true; }
    if (st) st.textContent = 'بجمع الحاجات…';
    var tables = ['messages', 'photos', 'letters', 'dayline', 'dq', 'jar', 'jar_answers', 'lists', 'countdowns', 'story', 'profiles'];
    var out = { app: 'ما بينّا', exported_at: new Date().toISOString(), who: me && me.who, data: {} };
    var jobs = tables.map(function (t) {
      return sb.from(t).select('*').then(function (r) { out.data[t] = (r && r.data) || []; })
        .catch(function () { out.data[t] = null; });
    });
    Promise.all(jobs).then(function () {
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var d = new Date();
      a.href = url;
      a.download = 'mabayna-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      if (st) st.textContent = 'نزلت. الصور نفسها في التخزين الخاص، ومساراتها جوه الملف.';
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
      });
    });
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
          '<span class="sd">' + (g.side === 'shosho' ? 'شوشو' : 'عبوده') + '</span>' +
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
    sb.from('guests').insert({ name: n, cnt: c, side: gstSide, status: 'pending' }).then(function () {
      $('#gstname').value = ''; $('#gstcnt').value = ''; loadGuests();
    });
  }
  function wireGuests() {
    if (!$('#guests')) return;
    var sb2 = $('#gstside');
    if (sb2) sb2.addEventListener('click', function () {
      gstSide = gstSide === 'abouda' ? 'shosho' : 'abouda';
      sb2.textContent = gstSide === 'abouda' ? 'عبوده' : 'شوشو';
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
      var otherName0 = otherWho0 === 'abouda' ? 'عبوده' : 'شوشو';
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
    var otherName = otherWho === 'abouda' ? 'عبوده' : 'شوشو';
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
          var on = ow === 'abouda' ? 'عبوده' : 'شوشو';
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
              '<span class="wh">' + (g.who === 'shosho' ? 'شوشو' : g.who === 'abouda' ? 'عبوده' : 'الاثنين') + '</span>' +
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
          sb.from('gear').delete().eq('id', Number(b.getAttribute('data-rm'))).then(function () { loadGear(); });
        });
      });
    });
  }
  function addGear() {
    var nm = ($('#gearname').value || '').trim();
    if (!nm) { toast('اكتب اسم الحاجة'); return; }
    var pr = Number($('#gearprice').value) || 0;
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
      rows.forEach(function (x) {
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
  function loadOnThisDay() {
    var box = $('#otdbody'); if (!box) return;
    var now = new Date(), m = now.getMonth() + 1, d = now.getDate();
    var years = otdYears(3), jobs = [];
    years.forEach(function (y) {
      var r = otdRange(y, m, d);
      jobs.push(sb.from('photos').select('id,path,who,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(3));
      jobs.push(sb.from('story').select('id,title,img,at').eq('at', r.from.slice(0, 10)));
      jobs.push(sb.from('moments').select('id,text,who,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(3));
    });
    Promise.all(jobs).then(function (res) {
      var total = 0, html = '';
      years.forEach(function (y, i) {
        var ph = (res[i * 3] && res[i * 3].data) || [];
        var st = (res[i * 3 + 1] && res[i * 3 + 1].data) || [];
        var mo = (res[i * 3 + 2] && res[i * 3 + 2].data) || [];
        var n = ph.length + st.length + mo.length;
        if (!n) return;
        total += n;
        var rowOpen = '<div class="otd-year"><span class="otd-y">' + ar(y) + '</span><div class="otd-items">';
        if (st.length || mo.length) {
          html += rowOpen;
          st.forEach(function (s) {
            html += '<div class="otd-it"><b>' + esc(s.title) + '</b><i>محطة في حكايتنا</i></div>';
          });
          mo.forEach(function (m2) {
            html += '<div class="otd-it"><b>' + esc(m2.text) + '</b><i>' + esc(whoIs(m2.who)) + '</i></div>';
          });
          html += '</div></div>';
        }
        ph.forEach(function (p) {
          html += rowOpen + '<img class="otd-ph" loading="lazy" decoding="async" alt="" data-otd="' + esc(p.path) + '"></div></div>';
        });
      });
      var c = $('#otdcount'); if (c) c.textContent = total ? arCount(total, 'ذكرى واحدة', 'ذكرتين', 'ذكريات', 'ذكرى') : '';
      var card = $('#onthisday');
      if (card) card.classList.toggle('hidden', !total);
      box.innerHTML = html || '<div class="gear-empty">لسه مفيش حاجة حصلت النهاردة في سنة فاتت — أول ذكرى هتجيلك السنة الجاية</div>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-otd]'), function (im) {
        signedUrl(im.getAttribute('data-otd')).then(function (u) { if (u) im.src = u; });
      });
    }).catch(function () {
      var card2 = $('#onthisday'); if (card2) card2.classList.add('hidden');
      box.innerHTML = '<div class="gear-empty">مش قادرين نجيب ذكريات النهاردة دلوقتي</div>';
    });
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
      sb.from('strokes').delete().neq('id', '00000000-0000-0000-0000-000000000000').then(function () {
        drCache = []; drRepaint();
      }).catch(function () {});
    };
    drSetTools();
  }
  /* ---------- محتاج حاجة ---------- */
  var NEEDT = { hug: 'محتاج حضن', call: 'محتاج تكلمني', space: 'محتاج سيبني شوية' };
  var ndBusy = false, ndOn = '';

  function ndWhen(ts) {
    var d = (Date.now() - new Date(ts).getTime()) / 60000;
    if (d < 1) return 'دلوقتي';
    if (d < 60) return 'من ' + ar(Math.round(d)) + ' دقيقة';
    if (d < 1440) return 'من ' + ar(Math.round(d / 60)) + ' ساعة';
    return '';
  }

  function ndLoad() {
    sb.from('needs').select('id,kind,by_who,created_at').order('created_at', { ascending: false }).limit(1)
      .then(function (res) {
        var r = (res.data || [])[0] || null;
        var s = $('#needsent'); if (!s) return;
        if (r && r.by_who !== me.who && (Date.now() - new Date(r.created_at).getTime()) < 86400000) {
          s.textContent = whoIs(r.by_who) + ' ' + (NEEDT[r.kind] || 'محتاج حاجة') + ' · ' + ndWhen(r.created_at);
        } else {
          s.textContent = '';
        }
      }).catch(function () {});
  }

  function wireNeeds() {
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
    return 'بعد ' + ar(days) + ' يوم';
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
    sb.from('home').delete().eq('id', id).then(function () { hmBusy = false; hmDel = ''; hmLoad(); })
      .catch(function () { hmBusy = false; });
  }

  /* ---------- أقسام بينا ---------- */
  function wireGroups() {
    function open(gid) {
      Array.prototype.forEach.call(document.querySelectorAll('#v-us .grp'), function (g) {
        g.classList.toggle('open', g.getAttribute('data-grp') === gid);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#ushub .hub-t'), function (t) {
      t.onclick = function () {
        open(t.getAttribute('data-grp'));
        var g = document.querySelector('#v-us .grp[data-grp="' + t.getAttribute('data-grp') + '"]');
        if (g) setTimeout(function () { g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('#v-us .grp-h'), function (h) {
      h.onclick = function () {
        var g = h.parentNode;
        var was = g.classList.contains('open');
        Array.prototype.forEach.call(document.querySelectorAll('#v-us .grp'), function (o) { o.classList.remove('open'); });
        if (!was) g.classList.add('open');
      };
    });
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
          '<div class="cap" style="margin-bottom:9px"><div class="n">' + ar(days) + '</div><div class="u">' + (days === 1 ? 'يوم فاضل' : 'يوم') +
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
      b.addEventListener('click', function () { go(b.getAttribute('data-view')); });
    });
  }

  function go(v) {
    view = v;
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (s) {
      s.classList.toggle('on', s.id === 'v-' + v);
    });
    Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-view') === v);
    });
    $('#composer').classList.toggle('on', v === 'chat');
    if (v === 'chat') { markRead(); paintBadge(); setTimeout(function () { window.scrollTo(0, document.body.scrollHeight); }, 60); }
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

  function wireMiss() {
    var btn = $('#missbtn');
    btn.addEventListener('click', function () {
      var i; do { i = Math.floor(Math.random() * missLines.length); } while (missLines.length > 1 && i === lastLine);
      lastLine = i;
      $('#missnote').textContent = missLines[i];
      btn.classList.add('beat'); setTimeout(function () { btn.classList.remove('beat'); }, 560);
      burst(btn);
      if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
      send(g('وحشتيني', 'وحشتني'), 'miss');
      if (view !== 'chat') toast('وصلتلها ♥');
    });
  }

  /* ---------- photos ---------- */
  var PHOTOS = ['p17','p05','p09','p11','p13','p18','p14','p21','p16','p26','p23','p29','p24','p34','p07','p36','p06','p39'];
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

  function renderWall() {
    var wall = $('#wall'), html = '', n = 0;
    photoRows.forEach(function (p, i) {
      html += '<figure class="new"><img data-up="' + i + '" alt=""></figure>';
      wallSrc[n++] = '';
    });
    PHOTOS.forEach(function (nm) {
      html += '<figure><img data-seed="' + nm + '" src="./media/photos/' + nm + '.jpg" loading="lazy" alt=""></figure>';
      wallSrc[n++] = './media/photos/' + nm + '.jpg';
    });
    wall.innerHTML = html;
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
      $('#booksub').textContent = n ? (ar(n) + ' رسالة الشهر ده · افتحه وشوفه') : 'شهركوا كله في صفحات';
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
        '<div class="mid">عبوده وشوشو</div>' +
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
    $('#askbtn').addEventListener('click', askOther);
    $('#feedbtn').addEventListener('click', function () { petAct('eat'); });
    $('#playbtn').addEventListener('click', function () { petAct('play'); });
    $('#petrename').addEventListener('click', petRename);
    $('#sqbtn').addEventListener('click', squeeze);
    $('#dqsend').addEventListener('click', saveDq);
    $('#photoadd').addEventListener('click', function () { $('#photofile').click(); });
    $('#photofile').addEventListener('change', function (e) { uploadPhotos(e.target.files); });
    $('#linesave').addEventListener('click', saveLine);
    $('#wishadd').addEventListener('click', function () { addItem('wish', '#wishin'); });
    $('#deckdraw').addEventListener('click', deckDraw);
    $('#decksend').addEventListener('click', deckSend);
    $('#jardraw').addEventListener('click', drawJar);
    $('#jarsend').addEventListener('click', saveJar);
    $('#safastart').addEventListener('click', startSafa);
    $('#todoadd').addEventListener('click', function () { addItem('todo', '#todoin'); });
    $('#lseal').addEventListener('click', sealLetter);
    $('#lclose').addEventListener('click', function () { $('#lsheet').classList.remove('on'); });
    $('#lsheet').addEventListener('click', function (e) { if (e.target.id === 'lsheet') $('#lsheet').classList.remove('on'); });
    $('#micbtn').addEventListener('click', function () {
      if (rec && rec.state === 'recording') stopRec(); else startRec();
    });
    $('#cdadd').addEventListener('click', addCountdown);
    $('#exportbtn').addEventListener('click', exportAll);
    $('#gearadd').addEventListener('click', addGear);
    $('#gearwho').addEventListener('click', function () {
      gearWho = gearWho === 'abouda' ? 'shosho' : 'abouda';
      var b = $('#gearwho');
      b.textContent = gearWho === 'abouda' ? 'عبوده' : 'شوشو';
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
  'use strict';
  var CFG = window.MB;
  var $ = function (s) { return document.querySelector(s); };
  var NAMES = { abouda: 'عبوده', shosho: 'شوشو' };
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
  function inotify(o) { inotQ.push(o); pumpInot(); }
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
  function whoIs(slug) { return NAMES[slug] || (slug === 'abouda' ? 'عبوده' : 'شوشو'); }

  /* ---------- gendered copy (one source of truth) ---------- */
  var GP = [
    ['اختاري حالتك من تحت', 'اختار حالتك من تحت'],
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
    ['أول مرة هنا؟ اختاري كلمة بينا إنتي وشوشو، وكل واحد هيدخلها. متنسوهاش.', 'أول مرة هنا؟ اختار كلمة بينا إنت وشوشو، وكل واحد هيدخلها. متنسوهاش.'],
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
    ['سحبتي سؤال من الجرة: ', 'سحبت سؤال من الجرة: '],
    ['سحبتي سؤال', 'سحبت سؤال'],
    ['سؤال النهاردة مستنياكي: ', 'سؤال النهاردة مستنيك: ']
  ];
  GP.push(['افتحي الكتاب', 'افتح الكتاب']);
  GP.push(['دوسي وشغّليها، وهتشتغل معاكوا الاتنين', 'دوس وشغّلها، وهتشتغل معاكوا الاتنين']);
  GP.push(['حالتك دلوقتي', 'حالتك دلوقتي']);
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
      if (n.__gdone === v) continue;
      var nv = fixG(v);
      if (nv !== v) { n.nodeValue = nv; n.__gdone = nv; } else { n.__gdone = v; }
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
        for (var k = 0; k < roots.length && k < 20; k++) genderPass(roots[k]);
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
      : 'أول مرة هنا؟ اختار كلمة بينا إنت وشوشو، وكل واحد هيدخلها. متنسوهاش.';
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
        loadRecap();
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
        wireGroups();
        live();
        touchSeen();
        initPush();
        showBanners();
      })
      .catch(function () { $('#gate').classList.remove('hidden'); });
  }

  function startCounter() {
    var START = new Date(CFG.start);
    function upd() {
      var ms = Date.now() - START.getTime(); if (ms < 0) ms = 0;
      var d = Math.floor(ms / 86400000), rem = ms % 86400000;
      $('#days').textContent = ar(d);
      $('#tick').textContent = 'باقي ' + pad(Math.floor(rem / 3600000)) + ':' + pad(Math.floor((rem % 3600000) / 60000)) + ':' + pad(Math.floor((rem % 60000) / 1000));
    }
    upd(); setInterval(upd, 1000);
  }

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
          inotify({ ic: 'heart', t: whoIs(p.new.by_who) + ' ' + byActor(p.new.by_who, 'محتاج', 'محتاجة') + ' ' + (NEEDT[p.new.kind] || 'حاجة').replace('محتاج ', ''), b: 'دوس عليه من «لو محتاج حاجة»', view: 'home' });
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
        loadLines(); loadRecap();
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

  /* ---------- thread ---------- */
  function renderThread() {
    var t = $('#thread'), html = '', lastDay = '';
    msgs.forEach(function (m) {
      var day = dayOf(m.created_at);
      if (day !== lastDay) { html += '<div class="daysep">' + day + '</div>'; lastDay = day; }
      var mine = m.author_id === me.id;
      if (m.kind === 'ask') {
        html += '<div class="bub ask">' + (mine ? 'سألت: ' : 'بتسألك: ') + esc(m.body || 'بتعملي إيه؟') +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'status') {
        html += '<div class="bub state">' + icon('heart') + '<span>' + (mine ? 'حالتك: ' : NAMES[m.author_slug] + ' بقت: ') + esc(m.body) + '</span>' +
          '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'voice') {
        html += '<div class="bub ' + (mine ? 'me' : 'them') + ' voice">' +
          '<button class="vplay" aria-label="شغل"><svg viewBox="0 0 24 24"><path class="ic-play" d="M8 5v14l11-7z"/></svg></button>' +
          '<span class="vwave"><span class="vbar"><i></i></span><canvas></canvas></span>' +
          '<span class="dur">' + ar(m.dur || 0) + '″</span>' +
          '<audio preload="none" data-path="' + esc(m.media_path || '') + '"></audio></div>';
      } else if (m.kind === 'dq') {
        html += '<div class="bub ask">' + esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'squeeze') {
        html += '<div class="bub miss" style="border-color:rgba(226,196,139,.5);background:linear-gradient(180deg,rgba(226,196,139,.2),rgba(226,196,139,.06))">' +
          esc(m.body) + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else if (m.kind === 'miss') {
        html += '<div class="bub miss">' + esc(m.body || '♥') + '<span class="t">' + timeOf(m.created_at) + '</span></div>';
      } else {
        html += '<div class="bub ' + (mine ? 'me' : 'them') + '">' + esc(m.body) +
          '<span class="t">' + timeOf(m.created_at) + (mine && m.read_at ? ' · اتقرت' : '') + '</span></div>';
      }
    });
    if (msgs.length < 3) {
      html = '<div class="chatempty"><div class="ce-orn">✦</div><div class="ce-t">' +
        (msgs.length ? 'أول كلام بينا' : 'لسه مفيش كلام بينا') + '</div><div class="ce-s">' +
        g('اكتب أول حاجة على بالك', 'اكتبي أول حاجة على بالك') + '</div></div>' + html;
    }
    t.innerHTML = html;
    Array.prototype.forEach.call(t.querySelectorAll('audio[data-path]'), function (a) {
      var p = a.getAttribute('data-path');
      if (p && !a.src) signedUrl(p).then(function (u) { if (u) a.src = u; });
    });
    Array.prototype.forEach.call(t.querySelectorAll('.bub.voice'), function (wrap) {
      var btn = wrap.querySelector('.vplay'), a = wrap.querySelector('audio'), wv = wrap.querySelector('.vwave');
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
    if (view === 'chat') window.scrollTo(0, document.body.scrollHeight);
  }

  function renderLast() {
    var m = msgs[msgs.length - 1];
    if (!m) return;
    $('#lastav').textContent = NAMES[m.author_slug] === 'عبوده' ? 'ع' : 'ش';
    $('#lastwho').textContent = m.author_id === me.id ? 'إنت' : NAMES[m.author_slug];
    $('#lastbody').textContent = m.kind === 'miss' ? ('♥ ' + (m.body || '')) : m.body;
    $('#lastwhen').textContent = since(m.created_at);
  }

  function countMiss() {
    var n = msgs.filter(function (m) { return m.kind === 'miss' && m.author_id !== me.id; }).length;
    $('#misscount').textContent = n ? 'وصلتك ' + ar(n) + ' مرة' : '';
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
      t.appendChild(el); if (view === 'chat') window.scrollTo(0, document.body.scrollHeight);
    } else if (!on && el) el.remove();
  }

  /* ---------- send ---------- */
  function send(text, kind) {
    if (!me) return;
    var body = (text || '').trim();
    if (!body) return;
    var row = { author_id: me.id, author_slug: me.who, kind: kind || 'text', body: body };
    sb.from('messages').insert(row).select().then(function (r) {
      if (r.error) { toast('الرسالة مبعتتش'); return; }
      var m = r.data && r.data[0];
      if (m && !msgs.some(function (x) { return x.id === m.id; })) { msgs.push(m); renderThread(); renderLast(); }
      notify(kind || 'text', body);
    });
  }

  function notify(kind, preview) {
    sb.auth.getSession().then(function (r) {
      var tok = r.data && r.data.session && r.data.session.access_token;
      if (!tok) return;
      var payload = JSON.stringify({ kind: kind, preview: preview, silent: otherOnline });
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
      repairPush();
      nativeRegister();
      paintSpotify();
    });
  }

  var heroKey = null;
  function paintSlots() {
    var o = otherProfile, nm = NAMES[other] || 'شوشو', mp = myProfile || {};
    var mst = mp.status_key ? statusByKey(mp.status_key) : null;
    var hero = $('#hero');
    hero.style.setProperty('--acc', mst ? mst.c : '226,196,139');
    hero.classList.toggle('empty', !mst);
    $('#heroIc').innerHTML = icon(mst ? mst.s : 'heart');
    $('#heroWord').textContent = mst ? (mp.status_text || mst.t) : 'اختار حالتك من تحت';
    $('#heroAgo').textContent = mst ? (mp.status_at ? since(mp.status_at) : '') : 'لمسة واحدة وتبقى';
    var hk = mp.status_key || '';
    if (heroKey !== null && hk !== heroKey) {
      var f = $('#heroFace'); f.classList.remove('swap'); void f.offsetWidth; f.classList.add('swap');
    }
    heroKey = hk;

    $('#otname').textContent = nm;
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

  /* ---------- pet ---------- */
  var petRow = null, petFaceShown = '';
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

  function loadPet() {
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
      setTimeout(function () { img.src = './media/pet/' + st.face + '.jpg'; img.style.opacity = '1'; }, 120);
      petFaceShown = st.face;
    }
    $('#petlevel').textContent = 'مستوى ' + ar(petRow.level || 1);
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
    if (action === 'eat') row.last_fed = new Date().toISOString(); else row.last_played = new Date().toISOString();
    petRow = Object.assign({}, petRow, row);
    paintPet();
    sb.from('pet').update(row).eq('id', 1).then(function (r) {
      if (r.error) toast('مش عارف أوصل');
    });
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
    'إيه أول حاجة لاحظتها في شوشو أول مرة شفتها؟',
    'إيه أكتر حاجة شوشو بتعملها وبتضحّكك؟',
    'إيه أول حاجة نفسك تعملوها مع بعض أول ما تتقابلوا؟',
    'إيه أكتر أغنية بقت ليكوا إنت الاتنين؟',
    'لو شوشو طلبت منك حاجة دلوقتي، نفسك تطلب إيه؟',
    'إيه أول حاجة هتعملها في بيتكوا؟',
    'إيه أكتر ذكرى بينكوا نفسك ترجع ليها؟',
    'إيه الحاجة اللي نفسك تقولها لشوشو ومقولتهاش؟',
    'إيه أحلى كلام سمعته منها؟',
    'إيه أحلى حاجة في يومك مع شوشو؟',
    'لو سافرنا بكرة، تختار فين وليه؟',
    'إيه أكلة نفسك تاكلها من إيدها؟',
    'إيه أول حاجة هتشتريها لشوشو لما الدنيا تتظبط؟',
    'إيه اللي بتعمله شوشو وانت بتحبه من غير ما تقولها؟',
    'إيه اللي بيفرق بينكوا وبين أي اتنين تانيين؟',
    'إيه أكتر وقت بتحس فيه إنك محتاجها جنبك؟',
    'إيه الحاجة اللي شوشو علمتك إياها؟',
    'إيه أول حاجة هتقولها لو شفتها دلوقتي حالًا؟',
    'إيه الحلم اللي نفسك تحكيه ليها بس لسه مخبي؟',
    'إيه أكتر حاجة بتعملها وبتفتكرها على طول؟',
    'إيه الذكرى اللي متعلقة بأغنية «كلام الناس»؟',
    'إيه أكتر حاجة بتخليك تفتكر يوم ٨ يناير؟',
    'لو كتبت رسالة لشوشو بعد عشر سنين، هتبدأها بإيه؟',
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
    ['شوشو', 'عبوده'], ['إيدها', 'إيده'], ['ضحكتها', 'ضحكته'], ['صوتها', 'صوته'],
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
    if (!me || me.who === 'abouda') return t.replace(/شوشو/g, NAMES[other] || 'شوشو');
    for (var i = 0; i < DQ_F.length; i++) t = t.split(DQ_F[i][0]).join(DQ_F[i][1]);
    return t;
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
    var lines = ['الشااااااااكيت', 'شااااكيت يا شوشو', 'الشااااااكيت ♥', 'شاااااكيت'];
    send(lines[Math.floor(Math.random() * lines.length)], 'squeeze');
    $('#sqnote').textContent = g('وصلتلها ♥', 'وصلتله ♥');
    setTimeout(function () { $('#sqnote').textContent = g('دوس عليها، وشوف هتقولك إيه', 'دوسي عليها، وشوفي هيقولك إيه'); }, 2600);
  }

  /* ---------- نسخة احتياطية ---------- */
  function exportAll() {
    var btn = $('#exportbtn'), st = $('#exportst');
    if (btn) { btn.disabled = true; }
    if (st) st.textContent = 'بجمع الحاجات…';
    var tables = ['messages', 'photos', 'letters', 'dayline', 'dq', 'jar', 'jar_answers', 'lists', 'countdowns', 'story', 'profiles'];
    var out = { app: 'ما بينّا', exported_at: new Date().toISOString(), who: me && me.who, data: {} };
    var jobs = tables.map(function (t) {
      return sb.from(t).select('*').then(function (r) { out.data[t] = (r && r.data) || []; })
        .catch(function () { out.data[t] = null; });
    });
    Promise.all(jobs).then(function () {
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var d = new Date();
      a.href = url;
      a.download = 'mabayna-' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + '.json';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      if (st) st.textContent = 'نزلت. الصور نفسها في التخزين الخاص، ومساراتها جوه الملف.';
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
      });
    });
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
          '<span class="sd">' + (g.side === 'shosho' ? 'شوشو' : 'عبوده') + '</span>' +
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
    sb.from('guests').insert({ name: n, cnt: c, side: gstSide, status: 'pending' }).then(function () {
      $('#gstname').value = ''; $('#gstcnt').value = ''; loadGuests();
    });
  }
  function wireGuests() {
    if (!$('#guests')) return;
    var sb2 = $('#gstside');
    if (sb2) sb2.addEventListener('click', function () {
      gstSide = gstSide === 'abouda' ? 'shosho' : 'abouda';
      sb2.textContent = gstSide === 'abouda' ? 'عبوده' : 'شوشو';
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
      var otherName0 = otherWho0 === 'abouda' ? 'عبوده' : 'شوشو';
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
    var otherName = otherWho === 'abouda' ? 'عبوده' : 'شوشو';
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
          var on = ow === 'abouda' ? 'عبوده' : 'شوشو';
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
              '<span class="wh">' + (g.who === 'shosho' ? 'شوشو' : g.who === 'abouda' ? 'عبوده' : 'الاثنين') + '</span>' +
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
          sb.from('gear').delete().eq('id', Number(b.getAttribute('data-rm'))).then(function () { loadGear(); });
        });
      });
    });
  }
  function addGear() {
    var nm = ($('#gearname').value || '').trim();
    if (!nm) { toast('اكتب اسم الحاجة'); return; }
    var pr = Number($('#gearprice').value) || 0;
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
      rows.forEach(function (x) {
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
  function loadOnThisDay() {
    var box = $('#otdbody'); if (!box) return;
    var now = new Date(), m = now.getMonth() + 1, d = now.getDate();
    var years = otdYears(3), jobs = [];
    years.forEach(function (y) {
      var r = otdRange(y, m, d);
      jobs.push(sb.from('photos').select('id,path,who,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(3));
      jobs.push(sb.from('story').select('id,title,img,at').eq('at', r.from.slice(0, 10)));
      jobs.push(sb.from('moments').select('id,text,who,created_at').gte('created_at', r.from).lte('created_at', r.to).limit(3));
    });
    Promise.all(jobs).then(function (res) {
      var total = 0, html = '';
      years.forEach(function (y, i) {
        var ph = (res[i * 3] && res[i * 3].data) || [];
        var st = (res[i * 3 + 1] && res[i * 3 + 1].data) || [];
        var mo = (res[i * 3 + 2] && res[i * 3 + 2].data) || [];
        var n = ph.length + st.length + mo.length;
        if (!n) return;
        total += n;
        var rowOpen = '<div class="otd-year"><span class="otd-y">' + ar(y) + '</span><div class="otd-items">';
        if (st.length || mo.length) {
          html += rowOpen;
          st.forEach(function (s) {
            html += '<div class="otd-it"><b>' + esc(s.title) + '</b><i>محطة في حكايتنا</i></div>';
          });
          mo.forEach(function (m2) {
            html += '<div class="otd-it"><b>' + esc(m2.text) + '</b><i>' + esc(whoIs(m2.who)) + '</i></div>';
          });
          html += '</div></div>';
        }
        ph.forEach(function (p) {
          html += rowOpen + '<img class="otd-ph" loading="lazy" decoding="async" alt="" data-otd="' + esc(p.path) + '"></div></div>';
        });
      });
      var c = $('#otdcount'); if (c) c.textContent = total ? arCount(total, 'ذكرى واحدة', 'ذكرتين', 'ذكريات', 'ذكرى') : '';
      var card = $('#onthisday');
      if (card) card.classList.toggle('hidden', !total);
      box.innerHTML = html || '<div class="gear-empty">لسه مفيش حاجة حصلت النهاردة في سنة فاتت — أول ذكرى هتجيلك السنة الجاية</div>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-otd]'), function (im) {
        signedUrl(im.getAttribute('data-otd')).then(function (u) { if (u) im.src = u; });
      });
    }).catch(function () {
      var card2 = $('#onthisday'); if (card2) card2.classList.add('hidden');
      box.innerHTML = '<div class="gear-empty">مش قادرين نجيب ذكريات النهاردة دلوقتي</div>';
    });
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
      sb.from('strokes').delete().neq('id', '00000000-0000-0000-0000-000000000000').then(function () {
        drCache = []; drRepaint();
      }).catch(function () {});
    };
    drSetTools();
  }
  /* ---------- محتاج حاجة ---------- */
  var NEEDT = { hug: 'محتاج حضن', call: 'محتاج تكلمني', space: 'محتاج سيبني شوية' };
  var ndBusy = false, ndOn = '';

  function ndWhen(ts) {
    var d = (Date.now() - new Date(ts).getTime()) / 60000;
    if (d < 1) return 'دلوقتي';
    if (d < 60) return 'من ' + ar(Math.round(d)) + ' دقيقة';
    if (d < 1440) return 'من ' + ar(Math.round(d / 60)) + ' ساعة';
    return '';
  }

  function ndLoad() {
    sb.from('needs').select('id,kind,by_who,created_at').order('created_at', { ascending: false }).limit(1)
      .then(function (res) {
        var r = (res.data || [])[0] || null;
        var s = $('#needsent'); if (!s) return;
        if (r && r.by_who !== me.who && (Date.now() - new Date(r.created_at).getTime()) < 86400000) {
          s.textContent = whoIs(r.by_who) + ' ' + (NEEDT[r.kind] || 'محتاج حاجة') + ' · ' + ndWhen(r.created_at);
        } else {
          s.textContent = '';
        }
      }).catch(function () {});
  }

  function wireNeeds() {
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
    return 'بعد ' + ar(days) + ' يوم';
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
    sb.from('home').delete().eq('id', id).then(function () { hmBusy = false; hmDel = ''; hmLoad(); })
      .catch(function () { hmBusy = false; });
  }

  /* ---------- أقسام بينا ---------- */
  function wireGroups() {
    function open(gid) {
      Array.prototype.forEach.call(document.querySelectorAll('#v-us .grp'), function (g) {
        g.classList.toggle('open', g.getAttribute('data-grp') === gid);
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('#ushub .hub-t'), function (t) {
      t.onclick = function () {
        open(t.getAttribute('data-grp'));
        var g = document.querySelector('#v-us .grp[data-grp="' + t.getAttribute('data-grp') + '"]');
        if (g) setTimeout(function () { g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('#v-us .grp-h'), function (h) {
      h.onclick = function () {
        var g = h.parentNode;
        var was = g.classList.contains('open');
        Array.prototype.forEach.call(document.querySelectorAll('#v-us .grp'), function (o) { o.classList.remove('open'); });
        if (!was) g.classList.add('open');
      };
    });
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
          '<div class="cap" style="margin-bottom:9px"><div class="n">' + ar(days) + '</div><div class="u">' + (days === 1 ? 'يوم فاضل' : 'يوم') +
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
      b.addEventListener('click', function () { go(b.getAttribute('data-view')); });
    });
  }

  function go(v) {
    view = v;
    Array.prototype.forEach.call(document.querySelectorAll('.view'), function (s) {
      s.classList.toggle('on', s.id === 'v-' + v);
    });
    Array.prototype.forEach.call(document.querySelectorAll('#nav button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-view') === v);
    });
    $('#composer').classList.toggle('on', v === 'chat');
    if (v === 'chat') { markRead(); paintBadge(); setTimeout(function () { window.scrollTo(0, document.body.scrollHeight); }, 60); }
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

  function wireMiss() {
    var btn = $('#missbtn');
    btn.addEventListener('click', function () {
      var i; do { i = Math.floor(Math.random() * missLines.length); } while (missLines.length > 1 && i === lastLine);
      lastLine = i;
      $('#missnote').textContent = missLines[i];
      btn.classList.add('beat'); setTimeout(function () { btn.classList.remove('beat'); }, 560);
      burst(btn);
      if (navigator.vibrate) { try { navigator.vibrate(18); } catch (e) {} }
      send(g('وحشتيني', 'وحشتني'), 'miss');
      if (view !== 'chat') toast('وصلتلها ♥');
    });
  }

  /* ---------- photos ---------- */
  var PHOTOS = ['p17','p05','p09','p11','p13','p18','p14','p21','p16','p26','p23','p29','p24','p34','p07','p36','p06','p39'];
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

  function renderWall() {
    var wall = $('#wall'), html = '', n = 0;
    photoRows.forEach(function (p, i) {
      html += '<figure class="new"><img data-up="' + i + '" alt=""></figure>';
      wallSrc[n++] = '';
    });
    PHOTOS.forEach(function (nm) {
      html += '<figure><img data-seed="' + nm + '" src="./media/photos/' + nm + '.jpg" loading="lazy" alt=""></figure>';
      wallSrc[n++] = './media/photos/' + nm + '.jpg';
    });
    wall.innerHTML = html;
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
      $('#booksub').textContent = n ? (ar(n) + ' رسالة الشهر ده · افتحه وشوفه') : 'شهركوا كله في صفحات';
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
        '<div class="mid">عبوده وشوشو</div>' +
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
    $('#askbtn').addEventListener('click', askOther);
    $('#feedbtn').addEventListener('click', function () { petAct('eat'); });
    $('#playbtn').addEventListener('click', function () { petAct('play'); });
    $('#petrename').addEventListener('click', petRename);
    $('#sqbtn').addEventListener('click', squeeze);
    $('#dqsend').addEventListener('click', saveDq);
    $('#photoadd').addEventListener('click', function () { $('#photofile').click(); });
    $('#photofile').addEventListener('change', function (e) { uploadPhotos(e.target.files); });
    $('#linesave').addEventListener('click', saveLine);
    $('#wishadd').addEventListener('click', function () { addItem('wish', '#wishin'); });
    $('#deckdraw').addEventListener('click', deckDraw);
    $('#decksend').addEventListener('click', deckSend);
    $('#jardraw').addEventListener('click', drawJar);
    $('#jarsend').addEventListener('click', saveJar);
    $('#safastart').addEventListener('click', startSafa);
    $('#todoadd').addEventListener('click', function () { addItem('todo', '#todoin'); });
    $('#lseal').addEventListener('click', sealLetter);
    $('#lclose').addEventListener('click', function () { $('#lsheet').classList.remove('on'); });
    $('#lsheet').addEventListener('click', function (e) { if (e.target.id === 'lsheet') $('#lsheet').classList.remove('on'); });
    $('#micbtn').addEventListener('click', function () {
      if (rec && rec.state === 'recording') stopRec(); else startRec();
    });
    $('#cdadd').addEventListener('click', addCountdown);
    $('#exportbtn').addEventListener('click', exportAll);
    $('#gearadd').addEventListener('click', addGear);
    $('#gearwho').addEventListener('click', function () {
      gearWho = gearWho === 'abouda' ? 'shosho' : 'abouda';
      var b = $('#gearwho');
      b.textContent = gearWho === 'abouda' ? 'عبوده' : 'شوشو';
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

  function start() {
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

  start();
})();
