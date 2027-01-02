(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  function ard(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  /* عدّاد عربي صح: ١ / ٢ / ٣-١٠ / ١١+ */
  function cnt(n, one, two, few, many) {
    n = Number(n) || 0;
    var m = n % 100;
    if (n === 1) return one;
    if (n === 2) return two;
    return ard(n) + ' ' + ((m >= 3 && m <= 10) ? few : many);
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 10); } catch (e) {} }
  function tankDecor() {
    var h = '<div class="tankwave"></div><div class="tankglow"></div>';
    for (var i = 0; i < 7; i++) {
      h += '<div class="bub" style="left:' + (8 + i * 13) + '%;animation-delay:' + (i * 0.7) + 's;animation-duration:' + (4 + i * 0.6) + 's"></div>';
    }
    h += '<svg class="sea" viewBox="0 0 100 30" preserveAspectRatio="none">' +
      '<path d="M0 30c4-8 2-14 6-20 2 6 0 12 4 20zM14 30c3-6 1-12 5-17 2 5 0 11 3 17zM86 30c4-9 2-15 6-21 2 7 0 13 4 21zM96 30c2-5 0-10 4-14 1 4 0 9 2 14z" fill="#2f5a52" opacity=".55"/>' +
      '<path d="M0 30h100v0z" fill="#1d3b38"/></svg>';
    return h;
  }

  /* ================= الصوت ================= */
  var AC = null, master = null, muted = false;
  function audio() {
    if (AC) return AC;
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      master = AC.createGain(); master.gain.value = 0.22; master.connect(AC.destination);
    } catch (e) { AC = null; }
    return AC;
  }
  function tone(f1, f2, dur, type, vol) {
    if (muted || !audio()) return;
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f1, AC.currentTime);
    if (f2) o.frequency.exponentialRampToValueAtTime(Math.max(40, f2), AC.currentTime + dur);
    g.gain.setValueAtTime(0, AC.currentTime);
    g.gain.linearRampToValueAtTime(vol == null ? 0.5 : vol, AC.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
    o.connect(g); g.connect(master);
    o.start(); o.stop(AC.currentTime + dur + 0.03);
  }
  function noise(dur, vol, freq) {
    if (muted || !audio()) return;
    var n = AC.createBufferSource(), len = Math.floor(AC.sampleRate * dur);
    var buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    n.buffer = buf;
    var f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq || 1400;
    var g = AC.createGain(); g.gain.value = vol || 0.3;
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + dur);
    n.connect(f); f.connect(g); g.connect(master);
    n.start();
  }
  var sfx = {
    meow: function () { tone(720, 480, 0.18, 'sawtooth', 0.28); setTimeout(function () { tone(520, 760, 0.16, 'sawtooth', 0.2); }, 150); },
    purr: function () { noise(1.1, 0.16, 380); setTimeout(function () { noise(0.9, 0.12, 340); }, 240); },
    chime: function () { tone(1046, 1046, 0.16, 'sine', 0.22); setTimeout(function () { tone(1568, 1568, 0.26, 'sine', 0.16); }, 90); },
    pop: function () { tone(880, 1320, 0.1, 'sine', 0.2); },
    yum: function () { tone(300, 520, 0.12, 'triangle', 0.24); setTimeout(function () { tone(420, 620, 0.12, 'triangle', 0.2); }, 120); },
    brush: function () { noise(0.14, 0.14, 2400); },
    snore: function () { noise(0.5, 0.08, 300); },
    coin: function () { tone(1200, 1200, 0.08, 'square', 0.12); setTimeout(function () { tone(1800, 1800, 0.12, 'square', 0.1); }, 70); },
    scrub: function () { noise(0.16, 0.13, 3200); },
    water: function () { noise(0.9, 0.2, 900); setTimeout(function () { noise(0.7, 0.14, 1400); }, 260); }
  };

  /* ================= الحالة ================= */
  var PET = 'cat';
  try { PET = String(new URLSearchParams(location.search).get('pet') || 'cat'); } catch (e) {}
  if (['cat', 'dog', 'rabbit'].indexOf(PET) < 0) PET = 'cat';
  var PETART = { dog: 'w-friend-dog.webp', rabbit: 'w-friend-rabbit.webp' };
  var PETNAME = { cat: 'كوكو', dog: 'الكلب', rabbit: 'الأرنب' };
  var PETKIND = { cat: 'القطة', dog: 'الكلب', rabbit: 'الأرنب' };
  var KEY = 'pet-' + PET + '-v1';
  function paintPetIdentity() {
    var t = document.getElementById('portalTitle'), s2 = document.getElementById('portalSub');
    if (t) t.textContent = PET === 'cat' ? 'عالم كوكو' : ('عالم ' + PETKIND[PET]);
    if (s2) s2.textContent = PET === 'cat' ? 'بيت صغير، وقطة كبيرة' : 'بيت صغير، و' + PETKIND[PET] + ' كبيرة';
    var pn = document.getElementById('petname'); if (pn && PET !== 'cat') pn.textContent = S.name;
    if (PET !== 'cat' && PETART[PET]) {
      var sc = document.getElementById('sceneKoko');
      if (sc) sc.src = './media/' + PETART[PET];
      var sl = document.getElementById('sleepKoko'); if (sl) sl.src = './media/' + PETART[PET];
      var et = document.getElementById('eatKoko'); if (et) et.src = './media/' + PETART[PET];
    }
    if (PET !== 'cat') {
      var fd = document.getElementById('friendDog'), fr = document.getElementById('friendRabbit');
      if (fd) fd.style.display = 'none';
      if (fr) fr.style.display = 'none';
    }
  }

  var S = {
    name: PETNAME[PET], coins: 40, xp: 0, level: 1,
    hunger: 78, mood: 74, energy: 68, clean: 72,
    t: Date.now(), sleeping: false,
    owned: ['collar'], worn: { head: null, face: null, neck: 'collar' },
    album: [], ach: [],
    feeds: 0, plays: 0, brushes: 0, teeth: 0, talks: 0, pets: 0, games: 0, sleeps: 0,
    hot: {}, gift: '', intro: false, waters: 0, lastWater: 0, tint: 0, foods: {}, moments: [],
    adopt: '', bday: 0, up: [], decor: [], friends: {}
  };
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw && PET === 'cat') raw = localStorage.getItem('koko-v1');
      if (!raw) return;
      var o = JSON.parse(raw);
      for (var k in S) if (o[k] !== undefined) S[k] = o[k];
      if (!S.worn || typeof S.worn !== 'object') S.worn = { head: null, face: null, neck: null };
    } catch (e) {}
  }

  /* ================= مزامنة مع التطبيق ================= */
  var CFG = {
    url: 'https://phoygqqnwwgxiyjbstho.supabase.co',
    anon: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBob3lncXFud3dneGl5amJzdGhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg1ODQ4OTksImV4cCI6MjExNDE2MDg5OX0.B9oMV60yZ4AgBkcTHFy3ZynB9ZScrycVK_K0NnlMDaU'
  };
  var sess = null;
  function session() {
    if (sess !== null) return sess;
    sess = null;
    try {
      var raw = localStorage.getItem('mb-open');
      if (raw) { var o = JSON.parse(raw); if (o && o.session && o.session.access_token) sess = o; }
    } catch (e) {}
    return sess;
  }
  function who() { var s = session(); return (s && s.who) || 'abouda'; }
  function petGet() {
    var s = session(); if (!s) return Promise.resolve(null);
    return fetch(CFG.url + '/rest/v1/pet?id=eq.1&select=*', {
      headers: { apikey: CFG.anon, Authorization: 'Bearer ' + s.session.access_token }
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (a) { return a && a[0] ? a[0] : null; }).catch(function () { return null; });
  }
  function petPatch(row) {
    var s = session(); if (!s) return;
    fetch(CFG.url + '/rest/v1/pet?id=eq.1', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json', apikey: CFG.anon,
        Authorization: 'Bearer ' + s.session.access_token, Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    }).catch(function () {});
  }
  function dbCalc(p) {
    var now = Date.now();
    var hf = p.last_fed ? (now - new Date(p.last_fed).getTime()) / 3600000 : 18;
    var hp = p.last_played ? (now - new Date(p.last_played).getTime()) / 3600000 : 18;
    var fullness = clamp((p.hunger == null ? 70 : p.hunger) - hf * 3.1, 0, 100);
    var mood = clamp((p.mood == null ? 70 : p.mood) - hp * 2.4 - (100 - fullness) * 0.1, 0, 100);
    return { fullness: Math.round(fullness), mood: Math.round(mood) };
  }
  function syncPush(action) {
    var face = action === 'eat' ? 'eat' : action === 'play' ? 'play' : action === 'sleep' ? 'sad' : 'happy';
    var row = {
      hunger: Math.round(S.hunger), mood: Math.round(S.mood), xp: S.xp, level: S.level,
      last_face: face, last_face_at: new Date().toISOString(),
      last_by: who(), last_action: action === 'eat' ? 'eat' : action === 'play' ? 'play' : 'care',
      updated_at: new Date().toISOString()
    };
    if (action === 'eat') row.last_fed = new Date().toISOString();
    if (action === 'play') row.last_played = new Date().toISOString();
    petPatch(row);
  }

  /* ================= الزمن ================= */
  var RATE = { hunger: 2.1, mood: 1.7, energy: 2.3, clean: 1.1 };
  function upOn(k) { return (S.up || []).indexOf(k) >= 0; }
  function decay() {
    var now = Date.now(), h = (now - (S.t || now)) / 3600000;
    if (h <= 0) { S.t = now; return; }
    var moodRate = RATE.mood * (upOn('rug') ? 0.62 : 1);
    var engRate = RATE.energy * (upOn('bed') ? 0.7 : 1);
    var cleanRate = RATE.clean * (upOn('fountain') ? 0.62 : 1);
    S.hunger = clamp(S.hunger - RATE.hunger * h, 0, 100);
    S.mood = clamp(S.mood - moodRate * h - (S.hunger < 30 ? 0.9 * h : 0), 0, 100);
    if (!S.sleeping) S.energy = clamp(S.energy - engRate * h, 0, 100);
    S.clean = clamp(S.clean - cleanRate * h, 0, 100);
    S.t = now;
  }

  /* ================= الرسم ================= */
  function bar(id, v) {
    var el = $(id);
    el.querySelector('.gtr i').style.width = v + '%';
    el.classList.toggle('low', v < 28);
  }
  function face() {
    var c = $('#cat');
    var st = { happy: false, sad: false, sleep: false, eat: false, talk: false };
    if (S.sleeping) st.sleep = true;
    else if (eating) st.eat = true;
    else if (talking) st.talk = true;
    else if (S.hunger < 26 || S.mood < 30 || S.clean < 22) st.sad = true;
    else if (S.mood > 70 && S.hunger > 55) st.happy = true;

    ['is-happy', 'is-sad', 'is-sleep', 'is-eat', 'is-talk', 'is-play', 'is-groom', 'is-dress'].forEach(function (k) { c.classList.remove(k); });
    if (st.happy) c.classList.add('is-happy');
    if (st.sad) c.classList.add('is-sad');
    if (st.sleep) c.classList.add('is-sleep');
    if (st.eat) c.classList.add('is-eat');
    if (st.talk) c.classList.add('is-talk');
    var grooming = (mode === 'brush') && !st.sleep && !st.eat;
    var playing = !!playingNow && !st.sleep && !st.eat && !grooming;
    var dressed = !st.sleep && !st.eat && !grooming && !playing && !st.talk &&
      !!(S.worn && (S.worn.head || S.worn.face || S.worn.neck));
    if (grooming) c.classList.add('is-groom');
    if (playing) c.classList.add('is-play');
    if (dressed) c.classList.add('is-dress');

    var pose = st.sleep ? 'sleep' : st.eat ? 'eat' : grooming ? 'groom' : playing ? 'play'
      : dressed ? 'dress' : st.happy ? 'happy' : st.sad ? 'sad' : 'sit';
    setPose(pose);
    c.classList.toggle('hideworn', !!(st.sleep || st.eat || grooming || playing || dressed));
    c.classList.toggle('pose-sad', !!st.sad);
  }
  var ACCBOX = {
    crown: [50, 1, 27], hat: [50, 1, 32], bow: [62, 4, 22], flower: [38, 7, 19],
    glasses: [50, 24, 27], collar: [50, 52, 27], scarf: [50, 51, 31], stars: [50, 50, 26]
  };
  var SLOTEL = { head: '#wornHead', face: '#wornFace', neck: '#wornNeck' };
  function applyTint() {
    var f = S.tint ? 'hue-rotate(' + (S.tint * 45) + 'deg)' : '';
    $$('img').forEach(function (im) { if ((im.getAttribute('src') || '').indexOf('w-koko') >= 0) im.style.filter = f; });
  }
  function accessories() {
    ['head', 'face', 'neck'].forEach(function (slot) {
      var el = $(SLOTEL[slot]);
      if (!el) return;
      var k = S.worn[slot];
      if (!k) { el.style.display = 'none'; return; }
      var src = './media/w-i-' + k + '.webp';
      if (el.getAttribute('src') !== src) el.setAttribute('src', src);
      var b = ACCBOX[k] || [50, 20, 28];
      el.style.display = 'block';
      el.style.left = b[0] + '%';
      el.style.top = b[1] + '%';
      el.style.width = b[2] + '%';
    });
  }
  function render() {
    bar('#gHunger', Math.round(S.hunger));
    bar('#gMood', Math.round(S.mood));
    bar('#gEnergy', Math.round(S.energy));
    bar('#gClean', Math.round(S.clean));
    $('#coinNum').textContent = ard(S.coins);
    $('#lvlChip').textContent = 'مستوى ' + ard(S.level);
    $('#catName').textContent = S.name;
    face();
    accessories();
    applyTint();
    paintGift();
    paintOcc();
    paintDecor();
    need();
  }
  function need() {
    var el = $('#needBub');
    if (S.sleeping) { el.classList.remove('on'); return; }
    var n = null, a = '';
    if (S.hunger < 34) { n = '🍗'; a = 'feed'; }
    else if (S.energy < 30) { n = '💤'; a = 'sleep'; }
    else if (S.clean < 32) { n = '💧'; a = 'brush'; }
    else if (S.mood < 38) { n = '🎾'; a = 'play'; }
    if (n) { el.textContent = n; el.setAttribute('data-act', a); el.classList.add('on'); }
    else { el.classList.remove('on'); el.removeAttribute('data-act'); }
  }

  /* ================= الكلام ================= */
  var bubbleT = null;
  function say(tx, ms) {
    var b = $('#bubble');
    $('#bubbleTx').textContent = tx;
    b.classList.add('on');
    clearTimeout(bubbleT);
    bubbleT = setTimeout(function () { b.classList.remove('on'); }, ms || 4600);
  }
  var talking = false, eating = false;

  /* ================= جزيئات ================= */
  function fx(kind, x, y, n) {
    var layer = $('#fx');
    n = n || 5;
    for (var i = 0; i < n; i++) {
      var d = document.createElement('div');
      if (kind === 'spark') {
        d.className = 'spark';
        d.style.left = (x + rnd(-18, 18)) + '%';
        d.style.top = (y + rnd(-10, 10)) + '%';
      } else {
        d.className = 'p';
        d.textContent = kind;
        d.style.left = (x + rnd(-14, 14)) + '%';
        d.style.top = (y + rnd(-8, 8)) + '%';
        d.style.animationDelay = (i * 70) + 'ms';
      }
      layer.appendChild(d);
      (function (el) { setTimeout(function () { el.remove(); }, 1800); })(d);
    }
  }
  function zzz() {
    var layer = $('#fx');
    for (var i = 0; i < 3; i++) {
      var d = document.createElement('div');
      d.className = 'zzz';
      d.textContent = i === 1 ? 'z' : 'Z';
      d.style.left = (56 + i * 4) + '%';
      d.style.top = (34 - i * 3) + '%';
      d.style.animationDelay = (i * 900) + 'ms';
      d.style.fontSize = (13 + i * 4) + 'px';
      layer.appendChild(d);
      (function (el) { setTimeout(function () { el.remove(); }, 9000); })(d);
    }
  }
  function toast(t) {
    var el = $('#toast');
    el.textContent = t; el.classList.add('on');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('on'); }, 2200);
  }

  /* ================= لحظات كوكو ================= */
  function addMoment(t) {
    S.moments = S.moments || [];
    S.moments.unshift({ t: t, at: Date.now() });
    S.moments = S.moments.slice(0, 40);
  }
  /* ================= معرض صور الحيوانات ================= */
  function signPath(path) {
    var s = session(); if (!s) return Promise.resolve(null);
    return fetch(CFG.url + '/storage/v1/object/sign/media/' + path, {
      method: 'POST',
      headers: {
        apikey: CFG.anon,
        Authorization: 'Bearer ' + s.session.access_token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ expiresIn: 604800 })
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.signedURL) return null;
        return CFG.url + '/storage/v1' + j.signedURL;
      }).catch(function () { return null; });
  }
  function petPhotos() {
    var s = session(); if (!s) return Promise.resolve([]);
    return fetch(CFG.url + '/rest/v1/photos?select=path,who,created_at&path=like.*koko*&order=created_at.desc&limit=18', {
      headers: { apikey: CFG.anon, Authorization: 'Bearer ' + s.session.access_token }
    }).then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { return Array.isArray(rows) ? rows : []; })
      .catch(function () { return []; });
  }
  function petGallerySheet() {
    openSheet('صور الحيوانات', '<p class="sheet-sub">جارٍ تجهيز الصور…</p>');
    petPhotos().then(function (rows) {
      if (!rows.length) {
        openSheet('صور الحيوانات', '<p class="sheet-sub">لا توجد صور للحيوانات بعد.</p>' +
          '<p class="sheet-sub">من التطبيق: افتح تبويب كوكو واضغط «سيلفي كوكو» — تُحفظ الصورة في «صورنا» وتظهر هنا.</p>');
        return;
      }
      Promise.all(rows.map(function (x) { return signPath(x.path); })).then(function (urls) {
        var h = '<p class="sheet-sub">' + cnt(rows.length, 'صورة واحدة للحيوانات', 'صورتان للحيوانات', 'صور للحيوانات', 'صورة للحيوانات') + '.</p><div class="petgal">';
        rows.forEach(function (x, i) {
          if (!urls[i]) return;
          h += '<a class="pg" href="' + urls[i] + '" target="_blank" rel="noopener">' +
            '<img src="' + urls[i] + '" alt="" loading="lazy"></a>';
        });
        h += '</div>';
        openSheet('صور الحيوانات', h);
      });
    });
  }

  function momentsHtml() {
    var m = S.moments || [];
    if (!m.length) return '<p class="sheet-sub">لسه مفيش لحظات محفوظة.</p>';
    return '<div class="moments">' + m.map(function (x) {
      var d = new Date(x.at);
      return '<div class="mo"><span>' + x.t + '</span><i>' + d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) + '</i></div>';
    }).join('') + '</div>';
  }

  /* ================= التطور ================= */
  function addXP(n) {
    S.xp += n;
    var lv = 1 + Math.floor(S.xp / 60);
    if (lv > S.level) {
      S.level = lv;
      sfx.chime();
      toast('كوكو بقى مستوى ' + ard(lv) + ' ✦');
      addMoment('كوكو بقى مستوى ' + ard(lv));
      fx('✨', 50, 45, 8);
      setTimeout(function () { say(pick(['كبرت! مستوى ' + ard(lv), 'شوفت؟ بقيت مستوى ' + ard(lv) + ' ✦'])); }, 900);
    }
  }
  function addCoins(n) { S.coins = Math.max(0, S.coins + n); }
  function unlock(k) {
    if (S.album.indexOf(k) >= 0) return;
    var st = STICKERS.filter(function (x) { return x.k === k; })[0];
    if (!st) return;
    S.album.push(k);
    sfx.chime();
    toast('حاجة جديدة في حاجاته: ' + st.n);
  }
  var STICKERS = [
    { k: 'fish', n: 'سمكة', ic: '🐟' }, { k: 'yarn', n: 'كرة صوف', ic: '🧶' },
    { k: 'fly', n: 'فراشة', ic: '🦋' }, { k: 'star', n: 'نجمة', ic: '⭐' },
    { k: 'heart', n: 'قلب', ic: '💛' }, { k: 'crown', n: 'تاج', ic: '👑' },
    { k: 'flower', n: 'وردة', ic: '🌸' }, { k: 'tooth', n: 'سنان لامع', ic: '🦷' },
    { k: 'bowl', n: 'صحن فاضي', ic: '🍽' }, { k: 'moon', n: 'قمر', ic: '🌙' },
    { k: 'bell', n: 'جرس', ic: '🔔' }, { k: 'key', n: 'مفتاح', ic: '🗝' }
  ];
  var ACH = [
    { k: 'firstfeed', n: 'أول لقمة', done: function () { return S.feeds >= 1; } },
    { k: 'feeds10', n: '١٠ أكلات', done: function () { return S.feeds >= 10; } },
    { k: 'groom', n: 'شعر حرير', done: function () { return S.brushes >= 5; } },
    { k: 'teeth5', n: 'سنان نضيفة', done: function () { return S.teeth >= 5; } },
    { k: 'games5', n: 'لاعب جامد', done: function () { return S.games >= 5; } },
    { k: 'lvl5', n: 'مستوى ٥', done: function () { return S.level >= 5; } },
    { k: 'dress', n: 'كوكو شيك', done: function () { return !!(S.worn.head || S.worn.face || (S.worn.neck && S.worn.neck !== 'collar')); } },
    { k: 'album8', n: 'جامع حاجات', done: function () { return S.album.length >= 8; } }
  ];
  function checkAch() {
    ACH.forEach(function (a) {
      if (S.ach.indexOf(a.k) < 0 && a.done()) {
        S.ach.push(a.k);
        setTimeout(function () { toast('إنجاز: ' + a.n + ' ✦'); sfx.chime(); }, 400);
      }
    });
  }

  /* ================= الأكل ================= */
  var FOODS = [
    { k: 'sardine', n: 'سردين', ic: '🐟', p: 0, h: 15, m: 4 },
    { k: 'tuna', n: 'تونة', ic: '🥫', p: 8, h: 27, m: 9 },
    { k: 'milk', n: 'لبن', ic: '🥛', p: 5, h: 12, m: 13 },
    { k: 'chicken', n: 'فراخ', ic: '🍗', p: 12, h: 35, m: 11 },
    { k: 'treat', n: 'بسكوت', ic: '🍪', p: 6, h: 9, m: 17 },
    { k: 'sushi', n: 'سوشي', ic: '🍣', p: 18, h: 30, m: 21 },
    { k: 'cake', n: 'تورتة', ic: '🍰', p: 22, h: 20, m: 27 },
    { k: 'bigfish', n: 'سمكة كبيرة', ic: '🐠', p: 15, h: 40, m: 15 }
  ];
  function feedSheet() {
    var fav = favFood();
    var h = '<p class="sheet-sub">اختار حاجة كوكو ياكلها. السردين ببلاش، والباقي بدراهم.</p>' +
      (fav ? '<p class="sheet-sub fav">' + fav + '</p>' : '') + '<div class="grid">';
    FOODS.forEach(function (f) {
      h += '<button class="item' + (f.p > S.coins ? ' poor' : '') + '" data-food="' + f.k + '">' +
        '<span class="ic"><img src="./media/w-i-' + f.k + '.webp" alt=""></span><span class="nm">' + f.n + '</span>' +
        '<span class="pr">' + (f.p === 0 ? '<b class="free">ببلاش</b>' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.6v8.8"/></svg>' + ard(f.p)) + '</span></button>';
    });
    h += '</div>';
    openSheet('أكل كوكو', h);
  }
  function doFeed(k) {
    var f = FOODS.filter(function (x) { return x.k === k; })[0];
    if (!f) return;
    if (f.p > S.coins) { toast('مفيش دراهم كفاية'); return; }
    S.coins -= f.p;
    closeSheet();
    eating = true; S.sleeping = false;
    $('#night').classList.remove('on');
    $('#bowlFood').innerHTML = '<img src="./media/w-i-' + f.k + '.webp" alt="">';
    $('#bowlFood').style.opacity = '1';
    face(); render();
    sfx.yum();
    say(pick(['ممم… ' + f.n + '!', 'جوعت والله', 'حاجة حلوة يا ' + f.n]));
    setTimeout(function () { fx('💛', 50, 66, 4); }, 700);
    setTimeout(function () {
      eating = false;
      S.hunger = clamp(S.hunger + f.h, 0, 100);
      S.mood = clamp(S.mood + f.m, 0, 100);
      S.feeds++;
      S.foods = S.foods || {}; S.foods[f.k] = (S.foods[f.k] || 0) + 1;
      addXP(7);
      $('#bowlFood').style.opacity = '.25';
      syncPush('eat');
      if (S.feeds >= 10) unlock('bowl');
      render(); checkAch(); save();
      say(pick(['شبعت ✦', 'دلوقتي أنا مبسوط', 'تسلم إيدك']));
    }, 2600);
    save();
  }

  /* ================= الكلام ================= */
  var REPLIES = {
    greet: ['أهلاً بيك ✦ وحشتني', 'أنا هنا، قاعد على السجادة', 'نورت عالمي'],
    love: ['وأنا كمان بحبك ♥', 'قلبي بيدق بسرعة لما تيجي', 'بتخليني أسعد قطة'],
    food: ['جعان شوية… في طبق جنبي 👀', 'سردين؟ أي حاجة، بس بسرعة', 'بطني بتكلم'],
    sleep: ['عيني بتقفل، خدني للسرير', 'نعسان… بس مش عايز أسيبك', 'لو نمت دقيقتين هبقى حديد'],
    name: ['أنا كوكو، ساكن هنا', 'كوكو… اللي على الكارت برة'],
    joke: ['قطة دخلت مطعم قالت للويتر: حليب بس، من غير كلام', 'أنا مش كسول، أنا في وضع الطاقة الموفرة', 'أنا بفهم في الأكل أكتر من الطبخ'],
    miss: ['وأنا وحشتني أكتر', 'كنت بستنى صوتك', 'تعالى كل يوم'],
    who: ['أنا قطة الاتنين، عبوه وشوشو', 'بحبكم كلكم، كل واحد على طريقته'],
    thanks: ['العفو يا سيدي ✦', 'أي خدمة', 'ده واجبي'],
    love2: ['بصلي كده تاني، أنا بحب لما تبصلي', 'إيدك دافية', 'فضل كده شوية'],
    def: ['همم… ممكن أكل بدل الكلام؟', 'أنا معاك، بس مش فاهم حاجة', 'كلمني عن السمك', 'حلو الكلام ده، كمل', 'أنا قطة بسيطة، محتاج أكل وحب']
  };
  function replyTo(tx) {
    var t = (tx || '').trim();
    if (!t) return '';
    if (/ازيك|إزيك|اخبارك|أخبارك|عامل ايه|ازاى|إزاي/.test(t)) return pick(REPLIES.greet);
    if (/بحبك|حبيب|حبك|قلبي/.test(t)) return pick(REPLIES.love);
    if (/اكل|أكل|جوع|جعان|سردين|سمك/.test(t)) return pick(REPLIES.food);
    if (/نوم|نعسان|نام|تعبان/.test(t)) return pick(REPLIES.sleep);
    if (/اسمك|مين انت|مين إنت|انت مين/.test(t)) return pick(REPLIES.name);
    if (/نكتة|هزر|ضحك|ضحكني|فكاهة/.test(t)) return pick(REPLIES.joke);
    if (/وحشتني|مشتاق|وحشني/.test(t)) return pick(REPLIES.miss);
    if (/بتحب مين|مين بتحب|شوشو|عبوده|عبود/.test(t)) return pick(REPLIES.who);
    if (/شكرا|شكرًا|تسلم/.test(t)) return pick(REPLIES.thanks);
    if (/شكلك|حلو|جميل|قمر/.test(t)) return pick(REPLIES.love2);
    if (S.hunger < 40) return pick(REPLIES.food);
    return pick(REPLIES.def);
  }
  var log = [];
  function talkSheet() {
    var h = '<p class="sheet-sub">اكتب لكوكو أي حاجة، أو دوس على واحدة من دول.</p>' +
      '<div class="chips">' +
      ['إزيك يا كوكو', 'بحبك', 'إيه أخبارك', 'هزّرني', 'قولي حاجة حلوة', 'عايز أكل؟', 'وحشتني', 'إنت مين؟'].map(function (c) {
        return '<button class="chip" data-say="' + c + '">' + c + '</button>';
      }).join('') + '</div>' +
      '<div class="log" id="sayLog"></div>' +
      '<div class="sayrow"><input id="sayIn" placeholder="اكتب لكوكو…" maxlength="80"><button id="sayGo">ابعت</button></div>';
    openSheet('كلم كوكو', h);
    paintLog();
    var inp = $('#sayIn');
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendSay(); });
    $('#sayGo').addEventListener('click', sendSay);
    $$('.chip').forEach(function (b) { b.addEventListener('click', function () { sendSay(b.getAttribute('data-say')); }); });
  }
  function paintLog() {
    var el = $('#sayLog'); if (!el) return;
    el.innerHTML = log.slice(-8).map(function (m) {
      return '<div class="ln ' + (m.me ? 'me' : 'cat') + '">' + m.t + '</div>';
    }).join('');
    el.scrollTop = el.scrollHeight;
  }
  function sendSay(force) {
    var inp = $('#sayIn');
    var tx = force || (inp ? inp.value : '');
    if (!tx) return;
    if (inp) inp.value = '';
    log.push({ me: true, t: tx });
    paintLog();
    talking = true; face();
    sfx.meow();
    S.talks++;
    setTimeout(function () {
      var r = replyTo(tx);
      log.push({ me: false, t: r });
      paintLog();
      say(r, 5200);
      talking = false;
      S.mood = clamp(S.mood + 3, 0, 100);
      addXP(3);
      render(); save();
    }, 700);
  }

  /* ================= التمشيط والسنان ================= */
  var mode = null, prog = 0, lastMove = 0, playingNow = false;
  function startMode(m) {
    if (S.sleeping) { toast('كوكو نايم… صحّيه الأول'); return; }
    mode = m; prog = 0;
    $$('.dk').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-act') === m); });
    if (m === 'brush') { say('امشطلي شعري بإيدك ✨', 6000); sfx.purr(); }
    else { say('افرشلي سناني… بلطف 🪥', 6000); }
    $('#cat').classList.add('is-brush');
    if (typeof face === 'function') face();
  }
  function stopMode() {
    mode = null; prog = 0;
    $$('.dk').forEach(function (b) { b.classList.remove('on'); });
    $('#cat').classList.remove('is-brush');
    if (typeof face === 'function') face();
  }
  function stroke() {
    if (!mode) return;
    var now = Date.now();
    if (now - lastMove < 90) return;
    lastMove = now;
    prog += mode === 'brush' ? 14 : 13;
    if (mode === 'brush') { fx('✨', 50, 55, 2); sfx.brush(); }
    else { fx('💧', 50, 60, 2); sfx.brush(); }
    S.clean = clamp(S.clean + (mode === 'brush' ? 2.4 : 1.8), 0, 100);
    render();
    if (prog >= 100) {
      var m = mode;
      stopMode();
      S.clean = 100;
      S.mood = clamp(S.mood + (m === 'brush' ? 9 : 6), 0, 100);
      if (m === 'brush') { S.brushes++; if (roomLevel('groom') >= 2) S.mood = clamp(S.mood + 3, 0, 100); unlock('flower'); fx('💛', 50, 45, 5); say('شعري بقى حرير ✦'); }
      else { S.teeth++; unlock('tooth'); fx('✨', 50, 45, 5); say('سناني لامعة! ✨'); }
      addXP(8); sfx.chime(); render(); checkAch(); syncPush('care'); save();
    }
  }

  /* ================= النوم ================= */
  var sleepT = null;
  function toggleSleep() {
    if (S.sleeping) { wake(); return; }
    if (S.energy > 92) { toast('كوكو مش نعسان، عنده طاقة'); say('مش نعسان… تعالى نلعب'); return; }
    S.sleeping = true;
    $('#night').classList.add('on');
    $$('.dk').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-act') === 'sleep'); });
    var sl = $('.dk[data-act="sleep"] span'); if (sl) sl.textContent = 'صحّي';
    say(pick(['تصبح على خير 🌙', 'دقيقتين وهصحى', 'نومة صغيرة']), 4000);
    face();
    zzz();
    S.sleepT = setInterval(function () {
      S.energy = clamp(S.energy + 2.4, 0, 100);
      S.mood = clamp(S.mood + 0.5, 0, 100);
      if (Math.random() < 0.35) sfx.snore();
      render();
      if (S.energy >= 100) wake();
    }, 900);
    render(); save();
  }
  function wake() {
    if (!S.sleeping) return;
    S.sleeping = false;
    clearInterval(S.sleepT);
    $('#night').classList.remove('on');
    $$('.dk').forEach(function (b) { b.classList.remove('on'); });
    var sl = $('.dk[data-act="sleep"] span'); if (sl) sl.textContent = 'نوم';
    S.sleeps++;
    unlock('moon');
    addXP(6);
    face(); render(); checkAch(); syncPush('sleep'); save();
    sfx.meow();
    say(pick(['صباح الخير ✦', 'نمت كويس والله', 'فوقت… في أكل؟']));
  }

  /* ================= اللبس والسوق ================= */
  var ACC = [
    { k: 'collar', n: 'طوق', ic: '🔔', p: 0, slot: 'neck' },
    { k: 'bow', n: 'فيونكة', ic: '🎀', p: 30, slot: 'head' },
    { k: 'flower', n: 'وردة', ic: '🌸', p: 45, slot: 'head' },
    { k: 'glasses', n: 'نضارة', ic: '🕶', p: 60, slot: 'face' },
    { k: 'scarf', n: 'كوفية', ic: '🧣', p: 70, slot: 'neck' },
    { k: 'stars', n: 'عقد نجوم', ic: '✨', p: 90, slot: 'neck' },
    { k: 'crown', n: 'تاج', ic: '👑', p: 150, slot: 'head' },
    { k: 'hat', n: 'قبعة ساحر', ic: '🎩', p: 200, slot: 'head' }
  ];
  function dressSheet() {
    var h = '<p class="sheet-sub">دوس على أي حاجة يلبسها كوكو. اللي مقفول بيتشرى من السوق.</p><div class="grid">';
    ACC.forEach(function (a) {
      var own = S.owned.indexOf(a.k) >= 0;
      var on = S.worn[a.slot] === a.k;
      h += '<button class="item' + (own ? '' : ' locked') + (on ? ' on' : '') + '" data-acc="' + a.k + '">' +
        (on ? '<span class="tick">✦</span>' : '') +
        '<span class="ic"><img src="./media/w-i-' + a.k + '.webp" alt=""></span><span class="nm">' + a.n + '</span>' +
        '<span class="pr">' + (own ? 'عنده' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.6v8.8"/></svg>' + ard(a.p)) + '</span></button>';
    });
    h += '</div>';
    h += '<p class="sheet-sub">لون كوكو</p><div class="tints">';
    for (var i = 0; i < 5; i++) h += '<button class="tint' + (S.tint === i ? ' on' : '') + '" data-tint="' + i + '" type="button"><i style="filter:hue-rotate(' + (i * 45) + 'deg)"></i></button>';
    h += '</div>';
    openSheet('لبس كوكو', h);
  }
  function doTint(n) {
    S.tint = Number(n) || 0;
    applyTint(); save(); sfx.pop();
    dressSheet();
  }
  function doDress(k) {
    var a = ACC.filter(function (x) { return x.k === k; })[0];
    if (!a) return;
    if (S.owned.indexOf(k) < 0) { toast('لسه مقفول، اشتريه من السوق'); return; }
    if (S.worn[a.slot] === k) { S.worn[a.slot] = null; sfx.pop(); }
    else { S.worn[a.slot] = k; sfx.chime(); if (a.slot === 'head') unlock('crown'); }
    accessories(); checkAch(); save();
    dressSheet();
    say(pick(['شكلي حلو؟', 'بص عليّ', 'لبست حاجة جديدة ✦']));
  }
  function favFood() {
    var f = S.foods || {}, best = null, n = 0;
    for (var k in f) if (f[k] > n) { n = f[k]; best = k; }
    if (!best) return '';
    var food = FOODS.filter(function (x) { return x.k === best; })[0];
    return food ? ('أكتر أكلة بيحبها: ' + food.n + ' (' + cnt(n, 'مرة واحدة', 'مرتين', 'مرات', 'مرة') + ')') : '';
  }
  function shopSheet() {
    var fav = favFood();
    var h = '<p class="sheet-sub">اللي معاك: ' + cnt(S.coins, 'درهم واحد', 'درهمين', 'دراهم', 'درهم') + '. اشتري أكل أو حاجات تلبسها.</p>' +
      (fav ? '<p class="sheet-sub fav">' + fav + '</p>' : '') +
      '<div class="grid">';
    ACC.forEach(function (a) {
      var own = S.owned.indexOf(a.k) >= 0;
      h += '<button class="item' + (own ? ' on' : '') + (own ? '' : (a.p > S.coins ? ' poor' : '')) + '" data-buy="' + a.k + '">' +
        '<span class="ic"><img src="./media/w-i-' + a.k + '.webp" alt=""></span><span class="nm">' + a.n + '</span>' +
        '<span class="pr">' + (own ? '<b class="free">عنده</b>' : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.6v8.8"/></svg>' + ard(a.p)) + '</span></button>';
    });
    h += '</div><p class="sheet-sub" style="margin-top:14px">الدراهم بتجيبها من الألعاب والاهتمام بكوكو.</p>';
    openSheet('سوق الحارة', h);
  }
  function buy(k) {
    var a = ACC.filter(function (x) { return x.k === k; })[0];
    if (!a) return;
    if (S.owned.indexOf(k) >= 0) { toast('عندك أصلاً'); return; }
    if (a.p > S.coins) { toast('مفيش دراهم كفاية، العب شوية'); return; }
    S.coins -= a.p; S.owned.push(k); S.worn[a.slot] = k;
    sfx.coin(); addXP(10); accessories(); render(); save(); shopSheet();
    toast('كوكو بقى عنده ' + a.n);
    say(pick(['حلوة دي ✦', 'شكراً يا سيدي', 'بص شكلي!']));
  }

  /* ================= الألبوم ================= */
  function albumSheet() {
    var h = '<p class="sheet-sub">حاجات كوكو اللي جمعتها. الباقي بيتفتح من الألعاب والاهتمام.</p><div class="alb">';
    STICKERS.forEach(function (s) {
      var on = S.album.indexOf(s.k) >= 0;
      h += '<div class="st' + (on ? '' : ' lock') + '"><span class="ic">' + (on ? s.ic : '❔') + '</span><span class="nm">' + (on ? s.n : 'مقفول') + '</span></div>';
    });
    h += '</div>';
    var ad = adoptDate();
    if (ad) {
      h += '<p class="sheet-sub">عيد ميلاد كوكو: ' + ad.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) +
        (bdayYears() > 1 ? ' · بقى ' + cnt(bdayYears(), 'سنة واحدة', 'سنتين', 'سنوات', 'سنة') : '') + '</p>';
    }
    h += '<button class="galbtn" data-gallery="1" type="button">صور الحيوانات ✦</button>';
    h += '<p class="sheet-sub">مناسبات جاية</p>';
    occasions().forEach(function (o) {
      var dd = daysTo(o.at);
      h += '<div class="occrow"><span class="ocn">' + o.n + '</span>' +
        '<span class="ocd">' + o.at.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) + '</span>' +
        '<span class="ocw' + (dd === 0 ? ' now' : '') + '">' + (dd === 0 ? 'النهاردة' : dd === 1 ? 'بكرة' : 'بعد ' + cnt(dd, 'يوم واحد', 'يومين', 'أيام', 'يوم')) + '</span></div>';
    });
    h += '<p class="sheet-sub">لحظات كوكو</p>' + momentsHtml();
    h += '</div><div class="ach">';
    ACH.forEach(function (a) {
      var on = S.ach.indexOf(a.k) >= 0;
      h += '<div class="row' + (on ? ' done' : '') + '"><span class="dot"></span><span>' + a.n + '</span></div>';
    });
    h += '</div>';
    openSheet('حاجات كوكو', h);
  }

  /* ================= الألعاب ================= */
  var game = null;
  function playSheet() {
    var h = '<p class="sheet-sub">اختار لعبة. كل ما تلعب أحسن، الدراهم تزيد ومزاج كوكو يعلى.</p><div class="grid two">' +
      '<button class="item" data-game="fish"><span class="ic">🐟</span><span class="nm">صيد السمك</span><span class="pr">دراهم</span></button>' +
      '<button class="item" data-game="ball"><span class="ic">🧶</span><span class="nm">كرة الصوف</span><span class="pr">دراهم</span></button>' +
      '<button class="item" data-game="fly"><span class="ic">🦋</span><span class="nm">الفراشة</span><span class="pr">دراهم</span></button>' +
      '<button class="item" data-game="race"><span class="ic">🍽️</span><span class="nm">مين يأكل كوكو الأول</span><span class="pr">ببلاش</span></button>' +
      '<button class="item" data-game="pet"><span class="ic">💛</span><span class="nm">دلع كوكو</span><span class="pr">ببلاش</span></button>' +
      '</div>';
    openSheet('وقت اللعب', h);
  }
  function openGame(title, score, cls) {
    playingNow = true;
    if (typeof face === 'function') face();
    $('#gameTitle').textContent = title;
    $('#gameScore').textContent = score || '';
    $('#gameWrap').classList.add('on');
    $('#gameStage').className = 'game-stage' + (cls ? ' ' + cls : '');
    $('#gameStage').innerHTML = '';
    $('#gameFoot').innerHTML = '';
  }
  function closeGame() {
    playingNow = false;
    if (typeof face === 'function') face();
    if (game && game.stop) game.stop();
    game = null;
    $('#gameWrap').classList.remove('on');
    $('#gameStage').innerHTML = '';
    $('#gameFoot').innerHTML = '';
  }
  function gameEnd(title, score, coins, win) {
    if (game && game.stop) game.stop();
    game = null;
    S.games++; S.plays++;
    addCoins(coins); addXP(6 + coins);
    S.mood = clamp(S.mood + 10, 0, 100);
    if (win) { S.wins = (S.wins || 0) + 1; }
    addMoment((win ? 'كسبنا في ' : 'لعبنا ') + title);
    sfx.coin();
    render(); checkAch(); syncPush('play'); save();
    $('#gameStage').innerHTML = '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:20px">' +
      '<div style="font-family:Aref;font-size:26px;color:#fdf3e2">' + title + '</div>' +
      '<div style="font-size:13px;color:#c3ae97">' + score + '</div>' +
      '<div style="font-size:15px;color:#e2c48b;margin-top:6px">+' + cnt(coins, 'درهم واحد', 'درهمين', 'دراهم', 'درهم') + ' ✦</div></div>';
    $('#gameFoot').innerHTML = '<div class="gmsg">عايز تلعب تاني؟</div>' +
      '<button class="gbtn" id="againBtn">تاني</button><button class="gbtn ghost" id="doneBtn">خلصنا</button>';
    var again = $('#againBtn'), done = $('#doneBtn');
    if (again) again.addEventListener('click', function () { $('#gameStage').innerHTML = ''; $('#gameFoot').innerHTML = ''; startGame(gameKind); });
    if (done) done.addEventListener('click', closeGame);
  }
  var gameKind = null;
  function startGame(kind) {
    gameKind = kind;
    if (kind === 'fish') gameFish();
    else if (kind === 'ball') gameBall();
    else if (kind === 'fly') gameFly();
    else if (kind === 'pet') { closeGame(); petCat(null, true); }
    else if (kind === 'race') gameRace();
  }
  /* مين يأكل كوكو الأول: ٥ لقيمات بأسرع وقت */
  function gameRace() {
    openGame('مين يأكل كوكو الأول', '٠', '');
    var stage = $('#gameStage');
    var got = 0, t0 = performance.now(), running = true, cur = null;
    stage.innerHTML = '<div class="race-wrap"><img class="race-koko" src="./media/w-koko-open.webp" alt=""><div class="race-plate" id="racePlate"></div></div>';
    $('#gameFoot').innerHTML = '<div class="gmsg">دوس على الأكل أول ما يظهر — أول ما تخلص ٥ لقيمات الوقت بيتسجل</div>';
    function spawn() {
      if (!running) return;
      var plate = $('#racePlate'); if (!plate) return;
      var f = pick(FOODS.slice(0, 5));
      plate.innerHTML = '<button class="race-food" type="button"><img src="./media/w-i-' + f.k + '.webp" alt=""></button>';
      cur = plate.firstChild;
      cur.style.left = (10 + Math.random() * 60) + '%';
      cur.style.top = (10 + Math.random() * 55) + '%';
      cur.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
        got++;
        $('#gameScore').textContent = ard(got);
        sfx.pop();
        if (got >= 5) { finish(); } else { spawn(); }
      });
    }
    function finish() {
      running = false;
      var ms = Math.round(performance.now() - t0);
      var best = S.raceBest || 0;
      var rec = !best || ms < best;
      if (rec) S.raceBest = ms;
      save();
      gameEnd('خلصت في ' + (ms / 1000).toFixed(1) + ' ث', '', rec ? 6 : 3, rec);
      if (rec) toast('رقم قياسي جديد');
    }
    spawn();
  }

  /* صيد السمك */
  function gameFish() {
    openGame('صيد السمك', '٠', 'water');
    var stage = $('#gameStage');
    stage.innerHTML = tankDecor() + '<div class="fish" id="fish"><svg viewBox="0 0 52 36">' +
      '<path d="M4 18c6-8 13-11 21-11 4 0 7 1 9 3-2 2-3 5-3 8s1 6 3 8c-2 2-5 3-9 3-8 0-15-3-21-11z" fill="#e0a63f" stroke="#8a5f2e" stroke-width="1.2"/>' +
      '<path d="M34 18l12-6v12z" fill="#c98a52" stroke="#8a5f2e" stroke-width="1"/>' +
      '<circle cx="12" cy="15" r="1.8" fill="#2a1418"/><path d="M8 18h-4" stroke="#2a1418" stroke-width="1.2"/></svg></div>';
    var fish = $('#fish'), t0 = performance.now(), caught = 0, running = true;
    $('#gameFoot').innerHTML = '<div class="gmsg">دوس على السمكة بسرعة قبل ما تسبقك</div>';
    var x = 50, y = 50, vx = 0.9, vy = 0.4, dir = 1;
    stage.addEventListener('pointerdown', hit);
    function hit(e) {
      if (!running) return;
      var r = stage.getBoundingClientRect();
      var mx = ((e.clientX - r.left) / r.width) * 100, my = ((e.clientY - r.top) / r.height) * 100;
      var d = Math.hypot(mx - x, (my - y) * 1.6);
      var paw = document.createElement('div');
      paw.className = 'paw'; paw.style.left = mx + '%'; paw.style.top = my + '%';
      stage.appendChild(paw);
      setTimeout(function () { paw.remove(); }, 500);
      if (d < 12) {
        caught++; sfx.pop(); buzz(14);
        $('#gameScore').textContent = ard(caught);
        x = rnd(14, 86); y = rnd(20, 80);
        vx = (Math.random() < 0.5 ? -1 : 1) * (0.9 + caught * 0.28);
        vy = rnd(-0.7, 0.7);
        fish.style.opacity = '0';
        setTimeout(function () { fish.style.opacity = '1'; }, 120);
      }
    }
    function loop(now) {
      if (!running) return;
      var el = (now - t0) / 1000;
      x += vx * 0.6; y += vy * 0.5;
      if (x < 10 || x > 90) { vx *= -1; dir = vx > 0 ? 1 : -1; }
      if (y < 16 || y > 84) vy *= -1;
      fish.style.left = x + '%';
      fish.style.top = y + '%';
      fish.style.transform = 'translate(-50%,-50%) scaleX(' + (dir > 0 ? -1 : 1) + ')';
      var left = Math.max(0, 22 - el);
      $('#gameScore').textContent = ard(caught) + ' · ' + ard(Math.ceil(left)) + 'ث';
      if (left <= 0) { running = false; stage.removeEventListener('pointerdown', hit); gameEnd('خلص الوقت', 'صطت ' + cnt(caught, 'سمكة واحدة', 'سمكتين', 'سمكات', 'سمكة'), caught * 4, caught > 0); return; }
      requestAnimationFrame(loop);
    }
    game = { stop: function () { running = false; stage.removeEventListener('pointerdown', hit); } };
    requestAnimationFrame(loop);
  }
  /* كرة الصوف */
  function gameBall() {
    openGame('كرة الصوف', '٠');
    var stage = $('#gameStage');
    stage.innerHTML = '<div class="gfloor"></div><div class="ball" id="ball"></div>';
    var ball = $('#ball');
    var x = 50, y = 40, vy = 0, vx = 0, score = 0, misses = 0, started = false, running = true;
    var floor = 86;
    $('#gameFoot').innerHTML = '<div class="gmsg">دوس على الشاشة تضرب الكورة قبل ما تقع</div>';
    stage.addEventListener('pointerdown', tap);
    function tap(e) {
      if (!running) return;
      var r = stage.getBoundingClientRect();
      var mx = ((e.clientX - r.left) / r.width) * 100;
      started = true;
      vy = -2.15; vx = (mx - x) * 0.05;
      score++; sfx.pop(); buzz(12);
      $('#gameScore').textContent = ard(score) + ' · ♥ ' + ard(3 - misses);
      var paw = document.createElement('div');
      paw.className = 'paw'; paw.style.left = x + '%'; paw.style.top = y + '%';
      stage.appendChild(paw); setTimeout(function () { paw.remove(); }, 500);
    }
    function loop() {
      if (!running) return;
      if (!started) {
        y = 40 + Math.sin(Date.now() / 420) * 2.5;
        ball.style.left = x + '%'; ball.style.top = y + '%';
        requestAnimationFrame(loop); return;
      }
      vy += 0.052; x += vx; y += vy;
      if (x < 8) { x = 8; vx = Math.abs(vx); }
      if (x > 92) { x = 92; vx = -Math.abs(vx); }
      if (y < 6) { y = 6; vy = Math.abs(vy); }
      if (y > floor) {
        y = floor; misses++; vy = 0; vx = 0;
        sfx.pop();
        if (misses >= 3) { running = false; stage.removeEventListener('pointerdown', tap); gameEnd('الكرة وقعت', 'ضربتها ' + cnt(score, 'مرة واحدة', 'مرتين', 'مرات', 'مرة'), Math.max(2, Math.round(score / 2)), score > 10); return; }
        $('#gameScore').textContent = ard(score) + ' · ♥ ' + ard(3 - misses);
        started = false;
      }
      ball.style.left = x + '%'; ball.style.top = y + '%';
      requestAnimationFrame(loop);
    }
    game = { stop: function () { running = false; stage.removeEventListener('pointerdown', tap); } };
    requestAnimationFrame(loop);
  }
  /* الفراشة */
  function gameFly() {
    openGame('الفراشة', '٠', 'garden');
    var stage = $('#gameStage');
    stage.innerHTML = '<div class="tankglow"></div><svg class="sea" viewBox="0 0 100 30" preserveAspectRatio="none">' +
      '<path d="M0 30c4-10 2-16 6-24 2 8 0 16 4 24zM14 30c3-7 1-13 5-19 2 6 0 12 3 19zM30 30c2-6 0-11 4-16 1 5 0 10 2 16zM62 30c3-8 1-14 5-20 2 6 0 13 3 20zM78 30c2-5 0-10 4-15 1 4 0 9 2 15zM94 30c2-6 0-11 4-17 1 5 0 11 2 17z" fill="#3d5c3f" opacity=".6"/></svg>' +
      '<div class="bfly" id="fly"><svg viewBox="0 0 44 34">' +
      '<path d="M22 17C16 6 6 4 4 10s4 12 12 12z" fill="#c98a52" opacity=".95"/>' +
      '<path d="M22 17c6-11 16-13 18-7s-4 12-12 12z" fill="#e0a63f" opacity=".95"/>' +
      '<path d="M22 17C17 26 9 28 7 23s5-10 11-9z" fill="#b0713e" opacity=".9"/>' +
      '<path d="M22 17c5 9 13 11 15 6s-5-10-11-9z" fill="#d59a5c" opacity=".9"/>' +
      '<path d="M22 12v10" stroke="#4a2a1c" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M22 12l-3-5M22 12l3-5" stroke="#4a2a1c" stroke-width="1.2" stroke-linecap="round"/></svg></div>';
    var fly = $('#fly'), x = 50, y = 45, tx = 50, ty = 45, taps = 0, running = true;
    $('#gameFoot').innerHTML = '<div class="gmsg">دوس عليها ٦ مرات قبل ما تطير</div>';
    var t0 = performance.now();
    function next() { tx = rnd(12, 88); ty = rnd(16, 84); }
    next();
    stage.addEventListener('pointerdown', hit);
    function hit(e) {
      if (!running) return;
      var r = stage.getBoundingClientRect();
      var mx = ((e.clientX - r.left) / r.width) * 100, my = ((e.clientY - r.top) / r.height) * 100;
      if (Math.hypot(mx - x, (my - y) * 1.5) < 16) {
        taps++; sfx.pop(); buzz(12); $('#gameScore').textContent = ard(taps);
        var paw = document.createElement('div');
        paw.className = 'paw'; paw.style.left = mx + '%'; paw.style.top = my + '%';
        stage.appendChild(paw); setTimeout(function () { paw.remove(); }, 500);
        if (taps >= 6) { running = false; stage.removeEventListener('pointerdown', hit); gameEnd('مسكتها!', 'ست لمسات وطارت', 26, true); return; }
        next();
      }
    }
    function loop(now) {
      if (!running) return;
      var el = (now - t0) / 1000;
      x += (tx - x) * 0.05; y += (ty - y) * 0.05 + Math.sin(el * 3) * 0.6;
      x = Math.max(12, Math.min(88, x)); y = Math.max(16, Math.min(84, y));
      if (Math.hypot(tx - x, ty - y) < 4) next();
      fly.style.left = x + '%'; fly.style.top = y + '%';
      var left = Math.max(0, 20 - el);
      $('#gameScore').textContent = ard(taps) + ' · ' + ard(Math.ceil(left)) + 'ث';
      if (left <= 0) { running = false; stage.removeEventListener('pointerdown', hit); gameEnd('طارت', 'لمستها ' + cnt(taps, 'مرة واحدة', 'مرتين', 'مرات', 'مرة'), taps * 2, false); return; }
      requestAnimationFrame(loop);
    }
    game = { stop: function () { running = false; stage.removeEventListener('pointerdown', hit); } };
    requestAnimationFrame(loop);
  }

  /* ================= دلع القطة ================= */
  var petCool = 0;
  function petCat(e, bonus) {
    var now = Date.now();
    if (S.sleeping) { toast('كوكو نايم… سيبه يرتاح'); return; }
    if (now - petCool < 900) return;
    petCool = now;
    S.pets++;
    S.mood = clamp(S.mood + (bonus ? 6 : 2), 0, 100);
    addXP(1);
    sfx.purr(); buzz(18);
    fx('💛', 50, 50, 3);
    $('#cat').classList.add('is-pet');
    setTimeout(function () { $('#cat').classList.remove('is-pet'); }, 700);
    if (S.pets >= 20) unlock('heart');
    if (Math.random() < 0.35) say(pick(['خرخرخر…', 'إيدك حلوة', 'كمان ♥', 'أنا بتاعك']));
    render(); save();
  }

  /* ================= الشيت ================= */
  function openSheet(title, html) {
    $('#sheetWrap').classList.toggle('hi', !!(typeof MAP !== 'undefined' && MAP.on));
    $('#sheetTitle').textContent = title;
    $('#sheetBody').innerHTML = html;
    $('#sheetWrap').classList.add('on');
    $('#sheetBody').scrollTop = 0;
  }
  function closeSheet() { $('#sheetWrap').classList.remove('on'); }

  /* ================= تطوير البيت ================= */
  var UPG = [
    { k: 'bed', n: 'سرير وثير', p: 60, d: 'الطاقة بتقل أبطأ — كوكو بيرتاح أحسن.', ic: '<svg viewBox="0 0 24 24"><path d="M3 17v-6h18v6"/><path d="M3 17v2M21 17v2"/><path d="M6 11V8h6v3"/></svg>' },
    { k: 'rug', n: 'سجادة ناعمة', p: 45, d: 'مزاج كوكو بيفضل عالي أطول.', ic: '<svg viewBox="0 0 24 24"><rect x="3.5" y="7" width="17" height="10" rx="2"/><path d="M7 10h10M7 14h10"/></svg>' },
    { k: 'lamp', n: 'لمبة دافئة', p: 40, d: 'نور دافي بالليل ومزاج أحسن.', ic: '<svg viewBox="0 0 24 24"><path d="M9 17h6M10 20h4"/><path d="M12 3a6 6 0 0 0-3.4 10.9V17h6.8v-3.1A6 6 0 0 0 12 3z"/></svg>' },
    { k: 'fountain', n: 'نافورة مية', p: 70, d: 'كوكو بيفضل نضيف أطول.', ic: '<svg viewBox="0 0 24 24"><path d="M4 19h16"/><path d="M7 19c0-3 2-4 5-4s5 1 5 4"/><path d="M12 15V7"/><path d="M9 9c0-2 1.4-3 3-3s3 1 3 3"/></svg>' }
  ];
  var DECOR = [
    { k: 'frame', n: 'لوحة القطة والقمر', p: 55, lvl: 1, d: 'لوحة صغيرة على الحيطة، قطة تحت القمر.' },
    { k: 'plant', n: 'نبات في الركن', p: 45, lvl: 3, d: 'نبات أخضر في ركن الأوضة.' }
  ];
  function decOn(k) { return (S.decor || []).indexOf(k) >= 0; }
  function paintDecor() {
    var f = $('#dFrame'); if (f) f.classList.toggle('on', decOn('frame'));
    var p2 = $('#dPlant'); if (p2) p2.classList.toggle('on', decOn('plant'));
  }
  function buyDecor(k) {
    var d = null;
    DECOR.forEach(function (x) { if (x.k === k) d = x; });
    if (!d) return;
    if (decOn(k)) { toast('ده موجود في البيت ✦'); return; }
    if (S.level < d.lvl) { toast('بيفتح في مستوى ' + ard(d.lvl)); return; }
    if (S.coins < d.p) { toast('مفيش دراهم كفاية — العب أو دلّع كوكو'); return; }
    S.coins -= d.p;
    S.decor = (S.decor || []).concat([k]);
    sfx.coin(); addXP(10); render(); save(); upSheet();
    toast('اتحط في البيت: ' + d.n + ' ✦');
    say(pick(['بيتي بقى أحلى ✦', 'حلوة دي!', 'شكراً يا سيدي']));
  }

  function upSheet() {
    var h = '<p class="sheet-sub">اللي معاك: ' + cnt(S.coins, 'درهم واحد', 'درهمين', 'دراهم', 'درهم') + '. كل تطوير بيغيّر حاجة حقيقية في البيت.</p><div class="upgrid">';
    UPG.forEach(function (u) {
      var on = upOn(u.k);
      h += '<button class="up' + (on ? ' done' : '') + '" data-up="' + u.k + '" type="button">' +
        '<span class="uic">' + u.ic + '</span>' +
        '<span class="utx"><b>' + u.n + '</b><span>' + u.d + '</span></span>' +
        '<span class="upr">' + (on ? 'متطبّق ✦' : cnt(u.p, 'درهم واحد', 'درهمين', 'دراهم', 'درهم')) + '</span></button>';
    });
    h += '</div><p class="sheet-sub">التطويرات بتفضل معاك على طول.</p>';
    h += '<p class="upsec">ديكور البيت</p><div class="upgrid">';
    DECOR.forEach(function (d) {
      var on = decOn(d.k), soon = S.level < d.lvl;
      h += '<button class="up' + (on ? ' done' : '') + (soon ? ' soon' : '') + '" data-decor="' + d.k + '" type="button">' +
        '<span class="uic"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 15l3-4 3 3 2-2 2 3"/></svg></span>' +
        '<span class="utx"><b>' + d.n + '</b><span>' + d.d + '</span></span>' +
        '<span class="upr">' + (on ? 'في البيت ✦' : soon ? 'مستوى ' + ard(d.lvl) : cnt(d.p, 'درهم واحد', 'درهمين', 'دراهم', 'درهم')) + '</span></button>';
    });
    h += '</div>';
    openSheet('تطوير البيت', h);
  }
  function buyUp(k) {
    var u = null;
    UPG.forEach(function (x) { if (x.k === k) u = x; });
    if (!u) return;
    if (upOn(k)) { toast('ده متطبّق خلاص ✦'); return; }
    if (S.coins < u.p) { toast('مفيش دراهم كفاية — العب أو دلّع كوكو'); return; }
    S.coins -= u.p;
    S.up = (S.up || []).concat([k]);
    if (k === 'rug') S.mood = clamp(S.mood + 8, 0, 100);
    if (k === 'lamp') S.mood = clamp(S.mood + 6, 0, 100);
    if (k === 'bed') S.energy = clamp(S.energy + 10, 0, 100);
    if (k === 'fountain') S.clean = clamp(S.clean + 12, 0, 100);
    sfx.coin(); addXP(12); render(); save(); upSheet();
    toast('اتعمل: ' + u.n + ' ✦');
    say(pick(['حلو أوي كده!', 'بيتي بقى أحلى ✦', 'شكراً يا سيدي']));
  }

  /* ================= عالم كوكو: الخريطة والأبواب ================= */
  var MAP = { on: false, back: false };
  var WORLDS = [
    { k: 'teeth', n: 'الحمام', d: 'كوكو القطة', img: 'w-room-bath-cat.webp', open: function () { openBath(); } },
    { k: 'eat', n: 'المطبخ', d: 'أكل وحاجة سخنة', img: 'w-kitchen.webp', open: function () { openEat(); } },
    { k: 'sleep', n: 'أوضة النوم', d: 'نوم وتغطية', img: 'w-room-night.webp', open: function () { openSleep(); } },
    { k: 'play', n: 'الجنينة', d: 'لعب وجري', img: 'w-room-garden.webp', open: function () { openPlay(); } },
    { k: 'groom', n: 'التسريح', d: 'تمشيط الفرو', img: 'w-room-groom.webp', open: function () { openGroom(); } },
    { k: 'dress', n: 'الدولاب', d: 'لبس وطوق', img: 'w-room-dress.webp', open: function () { openDress(); } },
  ];
  /* مستويات الغرف — البيت بيكبر مع الاستخدام */
  var ROOMLV = {
    teeth: function () { return S.teeth || 0; },
    eat: function () { return S.feeds || 0; },
    sleep: function () { return S.sleeps || 0; },
    play: function () { return S.plays || 0; },
    groom: function () { return S.grooms || 0; },
    dress: function () { return S.dresses || 0; }
  };
  function roomLevel(k) {
    var f = ROOMLV[k]; if (!f) return 1;
    return Math.min(3, 1 + Math.floor(f() / 4));
  }
  function stars(n) { var s = ''; for (var i = 0; i < 3; i++) s += i < n ? '★' : '☆'; return s; }

  function renderMap() {
    var box = $('#mapDoors'); if (!box) return;
    var html = '';
    WORLDS.forEach(function (w) {
      html += '<button class="door' + (w.soon ? ' locked' : '') + '" data-world="' + w.k + '" type="button">' +
        (w.soon ? '' : '<img src="./media/' + w.img + '" alt="">') +
        (w.soon ? '<span class="soon">قريب</span>' : '') +
        '<span class="door-tx"><b>' + w.n + '</b><span>' + (w.soon ? 'لسه بتتبني' : w.d) + '</span>' +
        (w.soon ? '' : '<span class="door-lv">' + stars(roomLevel(w.k)) + '</span>') + '</span>' +
        '</button>';
    });
    box.innerHTML = html;
  }
  var SURPRISES = [
    'لقيت تحت الكنبة كورة قديمة — لعبة سريعة؟',
    'في ركن الأوضة ورقة صغيرة مكتوب عليها «بحبك».',
    'كوكو خبّى حاجة حلوة ورا الوسادة.',
    'لقيت عملة معدنية في جيب الباب — خدها.',
    'شميت ريحة حاجة سخنة جاية من المطبخ.',
  ];
  var FRIENDS = {
    dog: { n: 'الكلب', lines: ['هاف هاف! مبسوط إنك جيت', 'الكلب بيجري حوالين الأوضة', 'عايز نلعب؟ هاف!'] },
    rabbit: { n: 'الأرنب', lines: ['الأرنب بينطط من الفرح', 'الأرنب بيشم الجزرة', 'خد جزرة 🥕'] }
  };
  function petFriend(k) {
    var f = FRIENDS[k]; if (!f) return;
    var today = new Date().toDateString();
    var line = pick(f.lines);
    S.friends = S.friends || {};
    if (S.friends[k] !== today) {
      S.friends[k] = today;
      addCoins(2);
      addXP(3);
      S.mood = clamp(S.mood + 4, 0, 100);
      sfx.pop();
      toast(line + ' · +درهمين');
    } else {
      toast(line);
    }
    render(); save();
  }
  function mapSurprise() {
    var s = pick(SURPRISES);
    addCoins(3);
    say(s, 4200);
    toast('+٣ عملات');
    save();
  }
  var TRIPS = [
    ['المطبخ', 'علبة توابل قديمة'],
    ['الجنينة', 'ورقة شجر لامعة'],
    ['الحمام', 'فقاعة صابون كبيرة'],
    ['أوضة النوم', 'ريشة من المخدة'],
    ['التسريح', 'مشط صغير'],
    ['الدولاب', 'زرار دهبي'],
  ];
  function mapTrip() {
    var t = pick(TRIPS);
    addMoment('راح ' + t[0] + ' وجاب ' + t[1]);
    addXP(4); addCoins(2);
    say('رحت ' + t[0] + ' وجبتلك ' + t[1], 4200);
    toast('رحلة جديدة ✦');
    save();
  }
  function openMap() {
    MAP.on = true;
    renderMap();
    var sub = $('#mapSub');
    if (sub) sub.textContent = 'اختار باب وادخل';
    $('#mapWrap').classList.add('on');
    $('#world').classList.add('in-map');
    sfx.pop();
  }
  function closeMap() {
    MAP.on = false;
    $('#mapWrap').classList.remove('on');
    $('#world').classList.remove('in-map');
  }
  function enterWorld(k) {
    var w = null;
    for (var i = 0; i < WORLDS.length; i++) if (WORLDS[i].k === k) w = WORLDS[i];
    if (!w) return;
    if (w.soon) { toast('الباب ده لسه بيتجدد… قريب'); return; }
    closeMap();
    MAP.back = true;
    w.open();
  }
  function wireMap() {
    var wrap = $('#mapWrap'); if (!wrap) return;
    var back = $('#mapBack'), doors = $('#mapDoors');
    if (back) back.addEventListener('click', function (e) { e.stopPropagation(); closeMap(); });
    var sb = $('#mapSur'); if (sb) sb.addEventListener('click', function (e) { e.stopPropagation(); mapSurprise(); });
    var tb = $('#mapTrip'); if (tb) tb.addEventListener('click', function (e) { e.stopPropagation(); mapTrip(); });
    if (doors) doors.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.door') : null;
      if (!b) return;
      e.stopPropagation();
      enterWorld(b.getAttribute('data-world'));
    });
  }

  /* ================= مشهد الحمام ================= */
  var BATH = { on: false, prog: 0, ready: false, drag: false, last: 0, strokes: 0, idle: null };
  var MOUTH = { x: 0.44, y: 0.41 };  /* فم كوكو في الفريم المفتوح */
  var PAW = { x: 0.265, y: 0.552 };  /* الإيد اللي ماسكة الفرشة */
  function bathBar(v) {
    var b = $('#brushBar'); if (b) b.style.width = Math.max(0, Math.min(100, v)) + '%';
  }
  function bathHint(t) { var h = $('#sceneHint'); if (h) h.textContent = t; }
  function kokoSrc(src) {
    if (PET !== 'cat' && PETART[PET]) src = PETART[PET];
    var k = $('#sceneKoko'); if (k && k.src.indexOf(src) === -1) k.src = './media/' + src;
  }
  function bathTilt(deg) { var k = $('#sceneKoko'); if (k) k.style.setProperty('--tilt', deg.toFixed(2) + 'deg'); }
  function openBath() {
    if (S.sleeping) { toast('كوكو نايم… صحّيه الأول'); return; }
    BATH.on = true; BATH.prog = 0; BATH.ready = false; BATH.drag = false; BATH.strokes = 0;
    bathBar(0); bathTilt(0);
    var f = $('#foam'); if (f) f.innerHTML = '';
    kokoSrc('w-koko-sit.webp');
    var k = $('#sceneKoko'); if (k) k.classList.remove('scrub', 'shake');
    var tz = $('#tapZone'); if (tz) tz.classList.remove('on');
    var st = $('#wStream'); if (st) st.classList.remove('on');
    var br = $('#brush'); if (br) { br.classList.remove('hidden'); br.style.display = ''; }
    BATH.ready = true; BATH.prog = 100; bathBar(100);
    bathHint('دوس على كوكو');
    var n = $('#sceneNote'); if (n) n.textContent = 'قطة صغيرة، فرو برتقالي، وعيون عسلي';
    $('#sceneWrap').classList.add('on');
    $('#world').classList.add('in-scene');
    say('أنا كوكو، وده بيتي 🐈', 4200);
    sfx.pop();
  }
  var CAT = { n: 0 };
  function catPurr() {
    if (!BATH.on) return;
    CAT.n++;
    var sp = $('#splash');
    if (sp) { sp.innerHTML = ''; sp.classList.remove('on'); void sp.offsetWidth; sp.classList.add('on'); }
    var s2 = $('#sceneBath');
    if (s2) { s2.classList.remove('purr'); void s2.offsetWidth; s2.classList.add('purr'); }
    sfx.pop();
    S.mood = clamp(S.mood + 6, 0, 100);
    S.energy = clamp((S.energy || 60) + 3, 0, 100);
    addXP(3);
    bathHint(CAT.n > 2 ? 'كوكو مبسوطة منك' : 'مواء! 🐾');
    var n = $('#sceneNote'); if (n) n.textContent = 'مزاج +٦';
    if (CAT.n === 2) say('مياو… تعالى العب معايا', 3000);
    save(); render(); syncPush('cat');
  }

  function closeBath() {
    BATH.on = false; BATH.drag = false;
    clearTimeout(BATH.idle);
    $('#sceneWrap').classList.remove('on');
    $('#world').classList.remove('in-scene');
    var k = $('#sceneKoko'); if (k) { k.classList.remove('scrub', 'shake'); }
    var st = $('#wStream'); if (st) st.classList.remove('on');
    if (MAP.back) { MAP.back = false; openMap(); }
  }
  function bathFoam(x, y) {
    var layer = $('#foam'); if (!layer) return;
    var sr = $('#sceneBath').getBoundingClientRect();
    if (layer.children.length > 30) layer.removeChild(layer.firstChild);
    var d = document.createElement('i');
    d.style.left = (x - sr.left + rnd(-13, 13)) + 'px';
    d.style.top = (y - sr.top + rnd(-10, 10)) + 'px';
    d.style.width = rnd(8, 16).toFixed(1) + 'px';
    d.style.height = d.style.width;
    layer.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 950);
  }
  function bathScrub(e) {
    if (!BATH.on || BATH.ready) return;
    var now = Date.now();
    var k = $('#sceneKoko'); if (!k) return;
    var r = k.getBoundingClientRect();
    var mx = r.left + r.width * MOUTH.x, my = r.top + r.height * MOUTH.y;
    var dx = e.clientX - mx, dy = e.clientY - my;
    var inside = Math.abs(dx) < r.width * 0.32 && Math.abs(dy) < r.height * 0.24;
    if (!inside) { bathHint('قرّب الفرشة من بقّه'); return; }
    if (now - BATH.last < 55) return;
    BATH.last = now;
    BATH.prog = Math.min(100, BATH.prog + 3.2);
    bathBar(BATH.prog);
    BATH.strokes++;
    /* بقّه مفتوح والفرشة جواه */
    kokoSrc('w-koko-open.webp');
    k.classList.add('scrub');
    bathTilt(Math.max(-3.2, Math.min(3.2, (dx / (r.width * 0.32)) * 3.2)));
    bathFoam(mx, my);
    bathFoam(mx, my);
    sfx.scrub();
    if (BATH.strokes % 9 === 0) {
      k.classList.add('shake');
      kokoSrc('w-koko-squint.webp');
      setTimeout(function () {
        if (!BATH.on) return;
        k.classList.remove('shake');
        if (!BATH.ready) kokoSrc('w-koko-open.webp');
      }, 560);
    }
    clearTimeout(BATH.idle);
    BATH.idle = setTimeout(function () {
      if (!BATH.on || BATH.ready) return;
      k.classList.remove('scrub');
      bathTilt(0);
      kokoSrc('w-koko-sit.webp');
    }, 900);
    if (BATH.prog >= 100) {
      BATH.ready = true;
      clearTimeout(BATH.idle);
      k.classList.remove('scrub');
      bathTilt(0);
      bathHint('برّاف! دوس على الحنفية واشطف');
      var tz = $('#tapZone'); if (tz) tz.classList.add('on');
      var br = $('#brush'); if (br) { br.classList.add('hidden'); br.style.display = 'none'; }
      var n = $('#sceneNote'); if (n) n.textContent = 'دوس على الحنفية عشان تشطف';
      say('سناني بقت بتلمع! ✨', 4000);
      sfx.chime();
    }
  }
  function bathSplash() {
    var sp = $('#splash'); if (!sp) return;
    sp.innerHTML = '';
    for (var i = 0; i < 10; i++) {
      var d = document.createElement('i');
      d.style.setProperty('--dx', rnd(-26, 26).toFixed(0) + 'px');
      d.style.setProperty('--dy', rnd(-22, 10).toFixed(0) + 'px');
      d.style.animationDelay = (i * 40) + 'ms';
      sp.appendChild(d);
    }
    setTimeout(function () { if (sp) sp.innerHTML = ''; }, 900);
  }
  function bathRinse() {
    if (!BATH.ready) return;
    BATH.ready = false;
    var st = $('#wStream'); if (st) st.classList.add('on');
    sfx.water();
    setTimeout(function () { sfx.water(); }, 380);
    bathSplash();
    var sp2 = setInterval(bathSplash, 340);
    var f = $('#foam'); if (f) f.innerHTML = '';
    var tz = $('#tapZone'); if (tz) tz.classList.remove('on');
    kokoSrc('w-koko-squint.webp');
    bathHint('مية بتجري… بشطف بقّه');
    setTimeout(function () { kokoSrc('w-koko-happy.webp'); }, 700);
    setTimeout(function () { clearInterval(sp2); var s2 = $('#wStream'); if (s2) s2.classList.remove('on'); }, 1500);
    var n = $('#sceneNote'); if (n) n.textContent = 'نضافة +٢٥ · طاقة +٥';
    bathHint('خلصنا! سنان كوكو بقت لامعة');
    S.clean = clamp(S.clean + 25, 0, 100);
    S.mood = clamp(S.mood + 6, 0, 100);
    S.teeth++; S.hot.teeth = 1;
    addXP(10); save(); render(); syncPush('care'); checkAch();
    fx('✨', 50, 52, 5);
    setTimeout(function () { toast('سنان كوكو بقت لامعة ✨'); }, 700);
    setTimeout(function () { closeBath(); render(); }, 2100);
  }
  function wireBath() {
    var wrap = $('#sceneWrap');
    if (!wrap) return;
    var back = $('#sceneBack'), tz = $('#tapZone'), br = $('#brush'), sc = $('#sceneBath');
    if (back) back.addEventListener('click', function (e) { e.stopPropagation(); closeBath(); });
    if (tz) tz.addEventListener('click', function (e) { e.stopPropagation(); bathRinse(); });
    var move = function (e) {
      if (!BATH.on) return;
      var k = $('#sceneKoko');
      if (br && k && !BATH.ready) {
        var r = sc.getBoundingClientRect();
        var kr = k.getBoundingClientRect();
        var px = kr.left + kr.width * PAW.x, py = kr.top + kr.height * PAW.y;
        var ang = Math.atan2(e.clientY - py, e.clientX - px) * 180 / Math.PI;
        var dist = Math.max(58, Math.min(150, Math.hypot(e.clientX - px, e.clientY - py)));
        br.style.left = (px - r.left) + 'px';
        br.style.top = (py - r.top) + 'px';
        br.style.width = dist + 'px';
        br.style.transform = 'translateY(-50%) rotate(' + ang.toFixed(1) + 'deg)';
      }
      if (BATH.drag) bathScrub(e);
    };
    sc.addEventListener('pointerdown', function (e) {
      if (!BATH.on) return;
      if (e.cancelable) e.preventDefault();
      BATH.drag = true;
      if (br && !BATH.ready) { br.classList.remove('hidden'); }
      move(e);
    });
    sc.addEventListener('pointermove', move);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
      sc.addEventListener(ev, function () { BATH.drag = false; });
    });
  }

  /* ================= مشهد الدولاب ================= */
  var DRS = { on: false, busy: false, count: 0 };
  function openDress() {
    DRS.on = true; DRS.busy = false; DRS.count = 0;
    var k = $('#dressKoko'); if (k) { k.src = './media/w-koko-dress.webp'; k.classList.remove('pop'); }
    var h = $('#dressHint'); if (h) h.textContent = 'دوس عشان يتبختر قدام المراية';
    var n = $('#dressNote'); if (n) n.textContent = '';
    $('#dressWrap').classList.add('on');
    $('#world').classList.add('in-scene');
    say('الدولاب! هلبس الفيونكة دي 🎀', 3800);
    sfx.pop();
  }
  function closeDress() {
    DRS.on = false;
    $('#dressWrap').classList.remove('on');
    $('#world').classList.remove('in-scene');
    if (MAP.back) { MAP.back = false; openMap(); }
  }
  function dressRound() {
    if (!DRS.on || DRS.busy) return;
    DRS.busy = true;
    var k = $('#dressKoko'); if (k) k.classList.add('pop');
    var sp = $('#dressSpark');
    if (sp) {
      sp.innerHTML = '';
      for (var i = 0; i < 6; i++) sp.innerHTML += '<i style="left:' + (30 + Math.random() * 40) + '%;bottom:' + (22 + Math.random() * 20) + '%;animation-delay:' + (i * 0.1) + 's"></i>';
    }
    sfx.pop();
    setTimeout(function () { if (k) k.classList.remove('pop'); DRS.busy = false; }, 700);
    DRS.count++;
    S.mood = clamp(S.mood + 7, 0, 100);
    S.dresses = (S.dresses || 0) + 1;
    addXP(4);
    var h = $('#dressHint');
    if (h) h.textContent = DRS.count > 2 ? 'قمر والله — كفاية دلع' : 'تاني تاني!';
    var n = $('#dressNote'); if (n) n.textContent = 'مزاج +٧';
    if (DRS.count === 2) say('شكلي حلو؟ 🎀', 3000);
    save(); render(); syncPush('dress');
  }
  function wireDress() {
    var wrap = $('#dressWrap'); if (!wrap) return;
    $('#dressBack').addEventListener('click', closeDress);
    var sc = $('#sceneDress');
    if (sc) sc.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.scene-back')) return;
      dressRound();
    });
  }

  /* ================= مشهد التسريح ================= */
  var GRM = { on: false, busy: false, count: 0 };
  function openGroom() {
    GRM.on = true; GRM.busy = false; GRM.count = 0;
    var k = $('#groomKoko'); if (k) { k.src = './media/w-koko-groom.webp'; k.classList.remove('shine'); }
    var h = $('#groomHint'); if (h) h.textContent = 'دوس على الفرو عشان يتمشط';
    var n = $('#groomNote'); if (n) n.textContent = '';
    $('#groomWrap').classList.add('on');
    $('#world').classList.add('in-scene');
    say('وقت التسريح… هطلع أحلى قطة 💫', 3800);
    sfx.pop();
  }
  function closeGroom() {
    GRM.on = false;
    $('#groomWrap').classList.remove('on');
    $('#world').classList.remove('in-scene');
    if (MAP.back) { MAP.back = false; openMap(); }
  }
  function groomRound() {
    if (!GRM.on || GRM.busy) return;
    GRM.busy = true;
    var k = $('#groomKoko'); if (k) k.classList.add('shine');
    var sp = $('#groomSpark');
    if (sp) {
      sp.innerHTML = '';
      for (var i = 0; i < 6; i++) sp.innerHTML += '<i style="left:' + (32 + Math.random() * 36) + '%;bottom:' + (20 + Math.random() * 18) + '%;animation-delay:' + (i * 0.1) + 's"></i>';
    }
    sfx.purr();
    setTimeout(function () { if (k) k.classList.remove('shine'); GRM.busy = false; }, 900);
    GRM.count++;
    S.mood = clamp(S.mood + 6, 0, 100);
    S.grooms = (S.grooms || 0) + 1;
    addXP(4);
    var h = $('#groomHint');
    if (h) h.textContent = GRM.count > 2 ? 'الفرو بيلمع — كفاية كده' : 'كمّل… ناعم أوي';
    var n = $('#groomNote'); if (n) n.textContent = 'مزاج +٦';
    if (GRM.count === 3) say('شكلي حلو كده؟ ✨', 3000);
    save(); render(); syncPush('groom');
  }
  function wireGroom() {
    var wrap = $('#groomWrap'); if (!wrap) return;
    $('#groomBack').addEventListener('click', closeGroom);
    var sc = $('#sceneGroom');
    if (sc) sc.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.scene-back')) return;
      groomRound();
    });
  }

  /* ================= مشهد الجنينة ================= */
  var PLY = { on: false, rounds: 0, busy: false };
  function plantDry() {
    if (!S.lastWater) return true;
    return (Date.now() - S.lastWater) > 8 * 3600000;
  }
  function paintPlant() {
    var box = $('#plantBox'); if (!box) return;
    var n = Math.min(4, S.waters || 0);
    box.classList.remove('s2', 's3', 's4');
    if (n >= 2) box.classList.add('s' + n);
    var dry = plantDry();
    box.classList.toggle('dry', dry);
    var im = $('#plantImg');
    if (im) im.src = dry ? './media/w-plant-dry.webp' : './media/w-plant.webp';
    var h = $('#playHint');
    if (h) h.textContent = dry ? 'دوس على العشب يلعب · النبتة عطشانة' : 'دوس على العشب يلعب';
  }
  function waterPlant() {
    if (!plantDry()) { say('لسه ريّانة، هاتسيها شوية'); return; }
    S.lastWater = Date.now();
    S.waters = (S.waters || 0) + 1;
    addXP(3); save(); paintPlant();
    sfx.water();
    say(S.waters >= 4 ? 'شكرًا! النبتة بقت كبيرة ✦' : 'شكرًا! النبتة بقت أحلى');
  }
  function openPlay() {
    PLY.on = true; PLY.rounds = 0; PLY.busy = false;
    var k = $('#playKoko'); if (k) { k.src = './media/w-koko-play.webp'; k.classList.remove('hop'); }
    var h = $('#playHint'); if (h) h.textContent = 'دوس على العشب يلعب';
    var n = $('#playNote'); if (n) n.textContent = '';
    $('#playWrap').classList.add('on');
    paintPlant();
    $('#world').classList.add('in-scene');
    say('جنينة! يلا نجري 🎾', 3800);
    sfx.pop();
  }
  function closePlay() {
    PLY.on = false;
    $('#playWrap').classList.remove('on');
    $('#world').classList.remove('in-scene');
    if (MAP.back) { MAP.back = false; openMap(); }
  }
  function playRound() {
    if (!PLY.on || PLY.busy) return;
    PLY.busy = true;
    var k = $('#playKoko'); if (k) { k.classList.add('hop'); }
    var sp = $('#playSpark');
    if (sp) {
      sp.innerHTML = '';
      for (var i = 0; i < 5; i++) sp.innerHTML += '<i style="left:' + (30 + Math.random() * 40) + '%;bottom:' + (14 + Math.random() * 12) + '%;animation-delay:' + (i * 0.12) + 's"></i>';
    }
    sfx.pop();
    setTimeout(function () { if (k) k.classList.remove('hop'); PLY.busy = false; }, 620);
    PLY.rounds++;
    S.energy = clamp((S.energy || 0) - 6, 0, 100);
    S.mood = clamp(S.mood + 8, 0, 100);
    S.plays = (S.plays || 0) + 1;
    addXP(5);
    var h = $('#playHint');
    if (h) h.textContent = PLY.rounds > 2 ? 'كوكو مبسوط — دوس تاني لو عايز' : 'يلا تاني!';
    var n = $('#playNote');
    if (n) n.textContent = 'طاقة −٦ · مزاج +٨';
    if (S.mood > 88 && PLY.rounds === 2) say('أنا أسعد قطة في العالم ✨', 3200);
    save(); render(); syncPush('play');
  }
  function wirePlay() {
    var wrap = $('#playWrap'); if (!wrap) return;
    $('#playBack').addEventListener('click', closePlay);
    var pb = $('#plantBox');
    if (pb) pb.addEventListener('click', function (e) { e.stopPropagation(); waterPlant(); });
    var sc = $('#scenePlay');
    if (sc) sc.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('.scene-back')) return;
      if (e.target.closest && e.target.closest('.plantbox')) return;
      playRound();
    });
  }

  /* ================= مشهد النوم ================= */
  var SLP = { on: false, tucked: false, dark: false };
  function openSleep() {
    SLP.on = true; SLP.tucked = false; SLP.dark = false;
    var k = $('#sleepKoko'); if (k) { k.src = './media/w-koko-sit.webp'; k.classList.remove('lie'); }
    var nd = $('#nightDim'); if (nd) nd.classList.remove('on');
    var lp = $('#lampBtn'); if (lp) lp.classList.remove('on');
    var zz = $('#zzz'); if (zz) zz.innerHTML = '';
    var h = $('#sleepHint'); if (h) h.textContent = 'دوس على السرير عشان ينام';
    var n = $('#sleepNote'); if (n) n.textContent = '';
    $('#sleepWrap').classList.add('on');
    $('#world').classList.add('in-scene');
    say('أنا تعبان… يلا ننام 🌙', 4000);
    sfx.pop();
  }
  function closeSleep() {
    SLP.on = false;
    $('#sleepWrap').classList.remove('on');
    $('#world').classList.remove('in-scene');
    if (MAP.back) { MAP.back = false; openMap(); }
  }
  function sleepTuck() {
    if (!SLP.on || SLP.tucked) return;
    SLP.tucked = true;
    var k = $('#sleepKoko'); if (k) { k.src = './media/w-koko-sleep-blanket.webp'; k.classList.add('lie'); }
    var lp = $('#lampBtn'); if (lp) lp.classList.add('on');
    var h = $('#sleepHint'); if (h) h.textContent = 'خلاص نام… دوس على اللمبة';
    var n = $('#sleepNote'); if (n) n.textContent = 'طاقة +٢٠ · مزاج +٤';
    sfx.purr();
    S.sleeping = true;
    S.energy = clamp((S.energy || 0) + 20, 0, 100);
    S.mood = clamp(S.mood + 4, 0, 100);
    S.sleeps = (S.sleeps || 0) + 1;
    addXP(8); save(); render(); syncPush('sleep');
  }
  function sleepLights() {
    if (!SLP.on || SLP.dark) return;
    SLP.dark = true;
    var nd = $('#nightDim'); if (nd) nd.classList.add('on');
    var lp = $('#lampBtn'); if (lp) lp.classList.remove('on');
    var zz = $('#zzz');
    if (zz) {
      var html = '';
      for (var i = 0; i < 3; i++) html += '<i style="left:' + (i * 26) + 'px;animation-delay:' + (i * 0.9) + 's">z</i>';
      zz.innerHTML = html;
    }
    var h = $('#sleepHint'); if (h) h.textContent = 'نوركوكو… تصبح على خير';
    var n = $('#sleepNote'); if (n) n.textContent = 'كوكو نايم. اقفل من السهم وهو صاحي بكرة';
    sfx.chime();
    toast('نوركوكو… تصبح على خير');
  }
  function wireSleep() {
    var wrap = $('#sleepWrap'); if (!wrap) return;
    var back = $('#sleepBack'), sc = $('#sceneSleep'), lamp = $('#lampBtn');
    if (back) back.addEventListener('click', function (e) { e.stopPropagation(); closeSleep(); });
    if (lamp) lamp.addEventListener('click', function (e) { e.stopPropagation(); sleepLights(); });
    if (sc) sc.addEventListener('click', function (e) {
      if (!SLP.on) return;
      var lp = $('#lampBtn');
      if (lp && lp.classList.contains('on')) return;
      if (e.cancelable) e.preventDefault();
      sleepTuck();
    });
  }

  /* ================= مشهد الأكل ================= */
  var EAT = { on: false, drag: null, busy: false };
  function openEat() {
    if (S.sleeping) { toast('كوكو نايم… صحّيه الأول'); return; }
    EAT.on = true; EAT.busy = false;
    var k = $('#eatKoko'); if (k) { k.src = './media/w-koko-sit.webp'; k.classList.remove('eating'); }
    var tr0 = $('#eatTray'); if (tr0) tr0.classList.remove('gone');
    var b = $('#eatBowl'); if (b) { b.classList.remove('placed', 'hot'); b.innerHTML = '<span>الطبق</span>'; }
    var h = $('#eatHint'); if (h) h.textContent = 'اسحب حاجة من الصينية وحطها في الطبق';
    var n = $('#eatNote'); if (n) n.textContent = favFood() || 'كل حاجة ليها سعرها… السردين ببلاش';
    var tray = $('#eatTray');
    if (tray) {
      var html = '';
      FOODS.slice(0, 5).forEach(function (f) {
        html += '<button class="foodchip' + (f.p > S.coins ? ' poor' : '') + '" data-k="' + f.k + '" type="button">' +
          '<img src="./media/w-i-' + f.k + '.webp" alt=""><span>' + f.n + '</span></button>';
      });
      tray.innerHTML = html;
    }
    $('#eatWrap').classList.add('on');
    $('#world').classList.add('in-scene');
    say('جوعان! إيه الأكلة النهاردة؟ 🍽', 4000);
    sfx.pop();
  }
  function closeEat() {
    EAT.on = false;
    $('#eatWrap').classList.remove('on');
    $('#world').classList.remove('in-scene');
    var d = $('#dragFood'); if (d) d.classList.remove('on');
    if (MAP.back) { MAP.back = false; openMap(); }
  }
  function eatServe(k) {
    var f = FOODS.filter(function (x) { return x.k === k; })[0];
    if (!f) return;
    if (f.p > S.coins) { toast('مفيش دراهم كفاية'); return; }
    EAT.busy = true;
    S.coins -= f.p;
    var b = $('#eatBowl');
    if (b) { b.classList.add('placed'); b.innerHTML = '<span>حط هنا</span>'; }
    var kk = $('#eatKoko'); if (kk) { kk.src = './media/w-koko-eat.webp'; kk.classList.add('eating'); }
    var tr = $('#eatTray'); if (tr) tr.classList.add('gone');
    var h = $('#eatHint'); if (h) h.textContent = 'كوكو بياكل… استنى شوية';
    var n = $('#eatNote'); if (n) n.textContent = f.n + ' · شبع +' + f.h + ' · مزاج +' + f.m;
    sfx.yum();
    say(pick(['ممم… ' + f.n + '!', 'جوعت والله', 'حاجة حلوة يا ' + f.n]));
    S.hunger = clamp(S.hunger + f.h, 0, 100);
    S.mood = clamp(S.mood + f.m, 0, 100);
    S.feeds++; S.hot.feed = 1;
    addXP(6); save(); render(); syncPush('eat');
    fx('💛', 50, 62, 4);
    setTimeout(function () {
      if (kk) { kk.src = './media/w-koko-happy.webp'; kk.classList.remove('eating'); }
      var tr2 = $('#eatTray'); if (tr2) tr2.classList.remove('gone');
      if (h) h.textContent = 'شبع! دوس على السهم ترجع للبيت';
      if (b) { b.classList.remove('placed'); b.innerHTML = '<span>حط هنا</span>'; }
      EAT.busy = false;
      toast('كوكو شبع 🍽');
    }, 2600);
  }
  function wireEat() {
    var wrap = $('#eatWrap');
    if (!wrap) return;
    var sc = $('#eatScene'), tray = $('#eatTray'), back = $('#eatBack'), df = $('#dragFood'), bowl = $('#eatBowl');
    if (back) back.addEventListener('click', function (e) { e.stopPropagation(); closeEat(); });
    var chip = null;
    tray.addEventListener('pointerdown', function (e) {
      var b = e.target.closest ? e.target.closest('.foodchip') : null;
      if (!b || EAT.busy) return;
      if (e.cancelable) e.preventDefault();
      chip = b.getAttribute('data-k');
      if (df) {
        df.src = './media/w-i-' + chip + '.webp';
        df.classList.add('on');
        df.style.left = e.clientX + 'px';
        df.style.top = e.clientY + 'px';
      }
    });
    sc.addEventListener('pointermove', function (e) {
      if (!chip) return;
      if (df) { df.style.left = e.clientX + 'px'; df.style.top = e.clientY + 'px'; }
      var br = bowl.getBoundingClientRect();
      var over = e.clientX > br.left - 30 && e.clientX < br.right + 30 && e.clientY > br.top - 30 && e.clientY < br.bottom + 30;
      bowl.classList.toggle('hot', over);
    });
    sc.addEventListener('pointerup', function (e) {
      if (!chip) return;
      var br = bowl.getBoundingClientRect();
      var over = e.clientX > br.left - 30 && e.clientX < br.right + 30 && e.clientY > br.top - 30 && e.clientY < br.bottom + 30;
      var k = chip;
      chip = null;
      if (df) df.classList.remove('on');
      bowl.classList.remove('hot');
      if (over) eatServe(k);
    });
    sc.addEventListener('pointercancel', function () {
      chip = null;
      if (df) df.classList.remove('on');
      bowl.classList.remove('hot');
    });
  }

  /* ================= الأفعال ================= */
  function act(a) {
    audio();
    if (mode && a !== 'brush' && a !== 'teeth') stopMode();
    if (S.sleeping && a !== 'sleep' && a !== 'album') { toast('كوكو نايم… صحّيه الأول'); return; }
    S.hot[a] = 1;
    var hb = $('.hotspot[data-act="' + a + '"]'); if (hb) hb.classList.add('used');
    if (a === 'feed') openEat();
    else if (a === 'map') openMap();
    else if (a === 'talk') talkSheet();
    else if (a === 'play') playSheet();
    else if (a === 'sleep') toggleSleep();
    else if (a === 'brush') startMode('brush');
    else if (a === 'teeth') openBath();
    else if (a === 'dress') dressSheet();
    else if (a === 'album') albumSheet();
    else if (a === 'shop') shopSheet();
    save();
  }

  /* ================= التشغيل ================= */
  function bind() {
    $$('.dk').forEach(function (b) {
      b.addEventListener('click', function () { act(b.getAttribute('data-act')); });
    });
    $$('.hotspot').forEach(function (b) {
      b.addEventListener('click', function () { act(b.getAttribute('data-act')); });
    });
    $('#needBub').addEventListener('click', function () {
      var a = $('#needBub').getAttribute('data-act');
      if (a) act(a);
    });
    var fd = $('#friendDog'), fr = $('#friendRabbit');
    if (fd) fd.addEventListener('click', function (e) { e.stopPropagation(); petFriend('dog'); });
    if (fr) fr.addEventListener('click', function (e) { e.stopPropagation(); petFriend('rabbit'); });
    var oc = $('#occChip');
    if (oc) oc.addEventListener('click', function (e) { e.stopPropagation(); occSheet(); });
    var mu = $('#mapUp');
    if (mu) mu.addEventListener('click', function (e) { e.stopPropagation(); upSheet(); });
    var gb = $('#giftBox');
    if (gb) gb.addEventListener('click', function (e) { e.stopPropagation(); giftSheet(); });
    var cb = $('#cakeBox');
    if (cb) cb.addEventListener('click', function (e) { e.stopPropagation(); bdaySheet(); });
    $('#sheetX').addEventListener('click', closeSheet);
    $('#sheetBack').addEventListener('click', closeSheet);
    $('#gameX').addEventListener('click', closeGame);
    $('#sndBtn').addEventListener('click', function () {
      muted = !muted;
      $('#sndBtn').classList.toggle('muted', muted);
      if (!muted) { audio(); sfx.pop(); }
      try { localStorage.setItem('koko-mute', muted ? '1' : '0'); } catch (e) {}
    });
    // تفويض داخل الشيت
    $('#sheetBody').addEventListener('click', function (e) {
      var t = e.target.closest('[data-food],[data-acc],[data-buy],[data-game],[data-tint],[data-giftbox],[data-giftclose],[data-blow],[data-up],[data-decor],[data-gallery]');
      if (!t) return;
      if (t.hasAttribute('data-gallery')) petGallerySheet();
      else if (t.hasAttribute('data-decor')) buyDecor(t.getAttribute('data-decor'));
      else if (t.hasAttribute('data-up')) buyUp(t.getAttribute('data-up'));
      else if (t.hasAttribute('data-giftclose')) closeSheet();
      else if (t.hasAttribute('data-blow')) blowCandles();
      else if (t.hasAttribute('data-giftbox')) openGift();
      else if (t.hasAttribute('data-tint')) doTint(t.getAttribute('data-tint'));
      else if (t.hasAttribute('data-food')) doFeed(t.getAttribute('data-food'));
      else if (t.hasAttribute('data-acc')) doDress(t.getAttribute('data-acc'));
      else if (t.hasAttribute('data-buy')) buy(t.getAttribute('data-buy'));
      else if (t.hasAttribute('data-game')) { closeSheet(); startGame(t.getAttribute('data-game')); }
    });
    // لمس القطة
    var cat = $('#cat'), dragging = false;
    cat.addEventListener('pointerdown', function (e) {
      audio();
      if (mode) { dragging = true; stroke(); }
      else petCat(e);
    });
    window.addEventListener('pointermove', function (e) {
      if (dragging) stroke();
    });
    window.addEventListener('pointerup', function () { dragging = false; });
    // تحديث دوري
    setInterval(function () {
      if (S.sleeping) return;
      decay(); render(); save();
    }, 30000);
    // كلام من نفسه
    setInterval(function () {
      if (S.sleeping || talking || eating || mode) return;
      if (document.hidden) return;
      if (Math.random() > 0.45) return;
      var t;
      if (S.hunger < 34) t = pick(['بطني بتكلم 🍗', 'في سردين؟', 'جعان…']);
      else if (S.energy < 30) t = pick(['عيني بتقفل 💤', 'محتاج نومة']);
      else if (S.clean < 30) t = pick(['شعري بقى مش ولابد', 'مشطلي 🫧']);
      else if (S.mood < 40) t = pick(['مليت شوية', 'تعالى نلعب 🎾']);
      else t = pick(['أنا هنا ✦', 'الجو حلو النهاردة', 'بتعمل إيه؟', 'افتكرت لما جبتلي سردين', 'بحب صوتك', 'تعالى اقعد جنبي']);
      say(t, 4200);
    }, 26000);
  }

  /* ================= صندوق الهدايا ================= */
  function todayKey() { return new Date().toDateString(); }
  function giftReady() { return S.gift !== todayKey(); }
  function bdayToday() {
    if (!S.adopt) return false;
    var a = new Date(S.adopt), n = new Date();
    if (isNaN(a.getTime())) return false;
    if (n.getFullYear() <= a.getFullYear()) return false;
    return n.getMonth() === a.getMonth() && n.getDate() === a.getDate() && S.bday !== n.getFullYear();
  }
  function paintGift() {
    var g = $('#giftBox'); if (g) g.classList.toggle('on', giftReady() && !S.sleeping);
    var ck = $('#cakeBox'); if (ck) ck.classList.toggle('on', bdayToday() && !S.sleeping);
  }
  var GIFTS = [
    { k: 'coins', ic: 'coin', n: 'دراهم', amt: 35 },
    { k: 'xp', ic: 'star', n: 'خبرة', amt: 14 },
    { k: 'treat', ic: 'treat', n: 'حاجة حلوة', amt: 1 }
  ];
  var GICON = {
    coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.8v8.4M9.6 10.4h4.8M9.6 13.6h4.8"/></svg>',
    box: '<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M3.4 7.6h17.2v3.2H3.4zM12 7.6v12.4"/><path d="M12 7.4C10.4 4.6 7 4.4 7 6.3c0 1.6 3 1.3 5 1.1zM12 7.4c1.6-2.8 5-3 5-1.1 0 1.6-3 1.3-5 1.1z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 4l2.4 5.1 5.6.7-4.1 3.9 1.1 5.5-5-2.8-5 2.8 1.1-5.5L4 9.8l5.6-.7z"/></svg>',
    treat: '<svg viewBox="0 0 24 24"><path d="M6 9h12l-1.6 8.2a3 3 0 0 1-2.9 2.4h-3a3 3 0 0 1-2.9-2.4z"/><path d="M9 9c0-2 1.3-3 3-3s3 1 3 3"/></svg>'
  };
  function giftSheet() {
    if (!giftReady()) { toast('هدية النهاردة خلصت، تعالى بكرة ✦'); return; }
    var h = '<p class="sheet-sub">هدية النهاردة مستنياك. اختار صندوق واحد وافتحه.</p><div class="giftgrid">';
    for (var i = 0; i < 3; i++) {
      h += '<button class="giftpick" data-giftbox="' + i + '">' + GICON.box + '<span>صندوق ' + ard(i + 1) + '</span></button>';
    }
    h += '</div>';
    openSheet('صندوق هدايا', h);
  }
  function openGift() {
    if (!giftReady()) return;
    S.gift = todayKey();
    var g = pick(GIFTS);
    var title = '', sub = '';
    if (g.k === 'coins') { addCoins(g.amt); title = 'خدت ' + cnt(g.amt, 'درهم واحد', 'درهمين', 'دراهم', 'درهم'); sub = 'الدراهم بتشتري أكل وحاجات تلبسها.'; }
    else if (g.k === 'xp') { addXP(g.amt); title = 'خدت ' + ard(g.amt) + ' خبرة'; sub = 'كوكو قرّب يطلع مستوى جديد.'; }
    else { S.hunger = clamp(S.hunger + 18, 0, 100); S.mood = clamp(S.mood + 10, 0, 100); title = 'حاجة حلوة لكوكو'; sub = 'أكلها وفرحان، شبع ومزاجه عالي.'; }
    sfx.coin();
    addMoment('فتحت هدية النهاردة');
    render(); save();
    var h = '<div class="giftwin"><div class="gw-ic">✦</div><b>' + title + '</b><span>' + sub + '</span>' +
      '<button data-giftclose="1">تمام</button></div>';
    openSheet('هدية النهاردة', h);
    say(pick(['شكراً يا سيدي ✦', 'أنا مبسوط!', 'أحلى هدية ♥']), 4200);
  }

  /* ================= عيد ميلاد كوكو ================= */
  function adoptDate() {
    var a = new Date(S.adopt);
    return isNaN(a.getTime()) ? null : a;
  }
  function bdayYears() {
    var a = adoptDate(); if (!a) return 1;
    return Math.max(1, new Date().getFullYear() - a.getFullYear());
  }
  function nextOn(month, day) {
    var n = new Date(), y = n.getFullYear();
    var d = new Date(y, month, day);
    if (d.getTime() < new Date(y, n.getMonth(), n.getDate()).getTime()) d = new Date(y + 1, month, day);
    return d;
  }
  function daysTo(d) {
    var t = new Date(), a = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var b = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((b - a) / 86400000);
  }
  function occasions() {
    var out = [];
    var a = adoptDate();
    if (a) out.push({ k: 'bday', n: 'عيد ميلاد كوكو', at: nextOn(a.getMonth(), a.getDate()) });
    out.push({ k: 'newyear', n: 'سنة جديدة', at: nextOn(0, 1) });
    out.sort(function (x, y) { return x.at - y.at; });
    return out;
  }
  function occToday() {
    var t = new Date();
    var o = occasions().filter(function (x) { return daysTo(x.at) === 0; })[0];
    return o || null;
  }
  function paintOcc() {
    var el = $('#occChip'); if (!el) return;
    var o = occToday();
    if (!o || S.sleeping) { el.classList.remove('on'); return; }
    el.textContent = o.n + ' ✦';
    el.classList.add('on');
  }
  function occSheet() {
    var list = occasions();
    var h = '<p class="sheet-sub">المناسبات اللي جاية في عالم كوكو.</p><div class="occlist">';
    list.forEach(function (o) {
      var dd = daysTo(o.at);
      var when = dd === 0 ? 'النهاردة' : dd === 1 ? 'بكرة' : 'بعد ' + cnt(dd, 'يوم واحد', 'يومين', 'أيام', 'يوم');
      h += '<div class="occrow"><span class="ocn">' + o.n + '</span>' +
        '<span class="ocd">' + o.at.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) + '</span>' +
        '<span class="ocw' + (dd === 0 ? ' now' : '') + '">' + when + '</span></div>';
    });
    h += '</div><p class="sheet-sub">في يوم المناسبة كوكو بيعمل حاجة خاصة.</p>';
    openSheet('مناسبات كوكو', h);
  }
  function bdaySheet() {
    var h = '<img class="bdayimg" src="./media/w-cake.webp" alt="">' +
      '<p class="sheet-sub" style="text-align:center">النهاردة عيد ميلاد كوكو ✦</p>' +
      '<p class="sheet-sub" style="text-align:center">كوكو بقى ' + cnt(bdayYears(), 'سنة واحدة', 'سنتين', 'سنوات', 'سنة') + ' معاك.</p>' +
      '<div class="giftwin"><button data-blow="1">اطفي الشموع</button></div>';
    openSheet('عيد ميلاد كوكو', h);
  }
  function blowCandles() {
    var n = new Date().getFullYear();
    if (S.bday === n) return;
    S.bday = n;
    addCoins(100);
    S.mood = clamp(S.mood + 25, 0, 100);
    addMoment('عيد ميلاد كوكو — سنة ' + bdayYears());
    addXP(25);
    sfx.coin();
    fx('spark', 50, 45, 14);
    fx('✨', 50, 40, 8);
    say('كل سنة وأنا معاك ✦', 5200);
    render(); save();
    closeSheet();
    toast('كل سنة وكوكو معاك ✦ +١٠٠ درهم');
  }

  function boot() {
    load();
    paintPetIdentity();
    if (!S.adopt) { S.adopt = new Date().toISOString(); save(); }
    try { muted = localStorage.getItem('koko-mute') === '1'; } catch (e) {}
    $('#sndBtn').classList.toggle('muted', muted);
    decay();
    render();
    bind();
    // ساعة الغرفة
    var hr = new Date().getHours();
    var night = hr >= 18 || hr < 6;
    applyTime(night);
    initScene();
    wireBath();
    wireMap();
    wireEat();
    wireSleep();
    wirePlay();
    wireGroom();
    wireDress();
    (function wireCat() {
      var sc = $('#sceneBath');
      if (sc) sc.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.scene-back')) return;
        catPurr();
      });
    })();
    // مزامنة
    petGet().then(function (row) {
      if (!row) return;
      var st = dbCalc(row);
      S.hunger = st.fullness; S.mood = st.mood;
      if (row.name) S.name = row.name;
      if (typeof row.level === 'number') S.level = row.level;
      if (typeof row.xp === 'number') S.xp = row.xp;
      render();
    });
    // بوابة
    setTimeout(function () {
      $('#portal').classList.add('gone');
      $('#world').classList.add('on');
      setTimeout(function () {
        say(pick(['وصلت! أنا كوكو ✦', 'أهلاً بيك في عالمي', 'أخيراً جيت، كنت بستنى']), 5000);
        sfx.meow();
      }, 700);
    }, 1250);
    paintGift();
    if (bdayToday()) {
      setTimeout(function () { say('النهاردة عيد ميلادي ✦', 5200); }, 2600);
    } else if (giftReady()) {
      setTimeout(function () { say('في هدية مستنياك تحت ✦', 4600); }, 2600);
    }
  }

  /* ================= المشهد الحي ================= */
  var POSES = { sit: 'koko-sit', happy: 'koko-happy', sad: 'koko-sad', sleep: 'koko-sleep', eat: 'koko-eat', play: 'koko-play', groom: 'koko-groom', dress: 'koko-dress' };
  var curPose = 'sit', dayOverride = null;
  function setPose(p) {
    if (p === curPose) return;
    var img = $('#koko');
    if (!img) return;
    curPose = p;
    img.src = './media/w-' + POSES[p] + '.webp';
    var c = $('#cat');
    c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap');
  }
  function applySeason() {
    var rt = $('#roomart');
    if (!rt) return;
    var m = new Date().getMonth() + 1;
    var k = '';
    if (m === 12 || m === 1 || m === 2) k = 'winter';
    else if (m === 6 || m === 7 || m === 8) k = 'summer';
    else if (m === 3 || m === 4) k = 'ramadan';
    else if (m === 5) k = 'eid';
    ['winter', 'summer', 'ramadan', 'eid'].forEach(function (x) { rt.classList.toggle('season-' + x, x === k); });
  }
  function applyTime(night) {
    var rt = $('#roomart');
    if (!rt) return;
    var day = dayOverride === null ? !night : dayOverride;
    rt.classList.toggle('day', day);
    applySeason();
    var lg = rt.querySelector('.lampglow');
    if (lg) lg.style.opacity = day ? '.35' : '1';
  }
  function dust() {
    var box = $('#dust');
    if (!box || box.childNodes.length) return;
    var n = 16, h = '';
    for (var i = 0; i < n; i++) {
      var x = (Math.random() * 96 + 2).toFixed(1);
      var y = (Math.random() * 80 + 15).toFixed(1);
      var d = (Math.random() * 9 + 7).toFixed(1);
      var dl = (Math.random() * 9).toFixed(1);
      var sc = (Math.random() * 1.1 + .6).toFixed(2);
      h += '<i style="left:' + x + '%;top:' + y + '%;animation-duration:' + d + 's;animation-delay:-' + dl + 's;transform:scale(' + sc + ')"></i>';
    }
    box.innerHTML = h;
  }
  function initScene() {
    dust();
    var win = $('#winTap');
    if (win) win.addEventListener('click', function () {
      var rt = $('#roomart');
      dayOverride = !rt.classList.contains('day');
      applyTime(false);
      sfx.pop();
      toast(dayOverride ? 'صباح… الدنيا نورت' : 'ليل هادي، أحلى وقت');
    });
    var art = $('#art'), stage = $('#stage'), raf = 0;
    if (stage && art) {
      var move = function (px, py) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          art.style.transform = 'translate3d(' + (px * -10).toFixed(2) + 'px,' + (py * -8).toFixed(2) + 'px,0) scale(1.03)';
        });
      };
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        move((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
      }, { passive: true });
    }
    // تحميل مسبق للأوضاع والأغراض
    setTimeout(function () {
      Object.keys(POSES).forEach(function (k) { var i = new Image(); i.src = './media/w-' + POSES[k] + '.webp'; });
      ACC.forEach(function (a) { var i = new Image(); i.src = './media/w-i-' + a.k + '.webp'; });
    }, 1600);
  }

  // للاختبار
  window.__koko = { S: S, act: act, say: say, render: render, feed: doFeed, startGame: startGame, save: save };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
