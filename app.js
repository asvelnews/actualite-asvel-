/* ASVEL NEWS — scripts du site */
(function () {
  'use strict';

  // ---------- Menu mobile ----------
  // Nouvelle mise en page (.nav-toggle / .mainnav)
  var toggle = document.querySelector('.nav-toggle');
  var mainnav = document.getElementById('mainnav');
  if (toggle && mainnav) {
    toggle.addEventListener('click', function () {
      var open = mainnav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
  }
  // Menus déroulants
  var groups = document.querySelectorAll('.navgroup');
  groups.forEach(function (g) {
    var b = g.querySelector('button'), m = g.querySelector('.submenu');
    b.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var open = !m.classList.contains('open');
      groups.forEach(function (o) {
        o.querySelector('.submenu').classList.remove('open');
        o.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (open) { m.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function (ev) {
    if (window.innerWidth <= 900) return;
    groups.forEach(function (g) {
      if (!g.contains(ev.target)) {
        g.querySelector('.submenu').classList.remove('open');
        g.querySelector('button').setAttribute('aria-expanded', 'false');
      }
    });
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    groups.forEach(function (g) {
      g.querySelector('.submenu').classList.remove('open');
      g.querySelector('button').setAttribute('aria-expanded', 'false');
    });
  });

  // Anciennes pages d'articles (.menu-btn / .nav)
  var menuBtn = document.querySelector('.menu-btn');
  var oldNav = document.querySelector('.nav');
  if (menuBtn && oldNav) {
    menuBtn.addEventListener('click', function () { oldNav.classList.toggle('open'); });
  }

  // ---------- Calendrier : filtre par compétition ----------
  var calFilters = document.querySelectorAll('[data-filter]');
  if (calFilters.length) {
    var rows = document.querySelectorAll('tr[data-comp]');
    var months = document.querySelectorAll('tr[data-month]');
    calFilters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        calFilters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        rows.forEach(function (r) {
          var c = r.getAttribute('data-comp');
          var show = f === 'all' || c === f || (f === 'coupes' && c !== 'Betclic ÉLITE' && c !== 'EuroLeague');
          r.hidden = !show;
        });
        // masquer les lignes de mois vides
        months.forEach(function (m) {
          var n = m.nextElementSibling, any = false;
          while (n && !n.hasAttribute('data-month')) { if (!n.hidden) { any = true; break; } n = n.nextElementSibling; }
          m.hidden = !any;
        });
      });
    });
  }

  // ---------- Actualités : recherche, rubriques et tri ----------
  var list = document.getElementById('newslist');
  if (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll('.newsrow'));
    items.forEach(function (it, i) { it.setAttribute('data-pos', i); });
    var q = document.getElementById('q');
    var sort = document.getElementById('sort');
    var none = document.getElementById('noresult');
    var count = document.getElementById('count');
    var catBtns = document.querySelectorAll('.filters [data-cat]');
    var cat = 'all';
    function apply() {
      var term = (q.value || '').trim().toLowerCase();
      var mode = sort ? sort.value : 'recent';
      var sorted = items.slice().sort(function (a, b) {
        if (mode === 'az') return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent, 'fr');
        var d = (+a.getAttribute('data-pos')) - (+b.getAttribute('data-pos'));
        return mode === 'ancien' ? -d : d;
      });
      var shown = 0;
      sorted.forEach(function (it) {
        list.appendChild(it);
        var ok = (cat === 'all' || it.getAttribute('data-cat') === cat) &&
                 (!term || it.getAttribute('data-text').indexOf(term) > -1);
        it.hidden = !ok;
        if (ok) shown++;
      });
      none.hidden = shown !== 0;
      if (count) count.textContent = shown + (shown > 1 ? ' articles' : ' article');
    }
    q.addEventListener('input', apply);
    if (sort) sort.addEventListener('change', apply);
    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        cat = btn.getAttribute('data-cat');
        catBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        apply();
      });
    });
    apply();
  }

  // ---------- Partage (articles) ----------
  document.querySelectorAll('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.title;
      if (navigator.share) { navigator.share({ title: t, url: location.href }).catch(function () {}); }
      else if (navigator.clipboard) {
        navigator.clipboard.writeText(location.href).then(function () { b.textContent = 'Lien copié'; });
      }
    });
  });
  window.shareArticle = function (title, text, url) {
    var data = { title: title, text: text, url: url || location.href };
    if (navigator.share) { navigator.share(data).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(data.url); }
  };
})();

/* ---------- Animations : intro au chargement + apparition au défilement ---------- */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Intro : une seule fois par visite (session)
  if (root.classList.contains('an-intro')) {
    var box = document.createElement('div');
    box.id = 'an-intro';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="an-i-in"><div class="an-i-logo"><span>ASVEL</span><span class="an-i-news">NEWS</span></div>' +
      '<div class="an-i-tag">L’actu de l’ASVEL, chaque jour</div></div>';
    document.body.appendChild(box);
    root.classList.remove('an-intro');
    try { sessionStorage.setItem('an-intro', '1'); } catch (e) {}
    var done = false;
    var close = function () {
      if (done) return; done = true;
      box.classList.add('an-out');
      startReveal(true);
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 800);
    };
    box.addEventListener('click', close);
    setTimeout(close, 1900);
  } else {
    startReveal(false);
  }

  function startReveal(afterIntro) {
    if (reduce || !('IntersectionObserver' in window)) return;
    var sel = 'main section, main article, main .aside-block, main .countdown, main .stories > *, main table, main figure, main .card, main .lead, footer';
    var all = Array.prototype.slice.call(document.querySelectorAll(sel));
    var targets = all.filter(function (el) {
      if (el.matches('.stories > *')) return true;
      for (var p = el.parentElement; p; p = p.parentElement) { if (all.indexOf(p) !== -1) return false; }
      return true;
    });
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('an-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    var i = 0;
    targets.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var visible = r.top < vh && r.bottom > 0;
      if (visible && !afterIntro) return; // déjà à l'écran : on n'y touche pas (pas de clignotement)
      el.classList.add('an-reveal');
      if (visible) { el.style.setProperty('--an-d', (0.15 + 0.08 * i++) + 's'); }
      else if (el.matches('.stories > *')) { el.style.setProperty('--an-d', (0.08 * (Array.prototype.indexOf.call(el.parentNode.children, el) % 4)) + 's'); }
      io.observe(el);
    });
  }
})();

/* ---------- Nouvel An : spectacle de feux d'artifice (images + sons réalistes) ---------- */
(function () {
  'use strict';
  var D = window.ASVEL || {}, cfg = D.modeNouvelAn;
  if (!cfg || !cfg.actif) return;
  var now = new Date(), iso = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
  if ((cfg.du && iso < cfg.du) || (cfg.au && iso > cfg.au)) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIDNIGHT = new Date(cfg.minuit || '2027-01-01T00:00:00+01:00').getTime();
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };

  /* ===================== SONS ===================== */
  var AC = null, master = null, wet = null, echoIn = null, soundOn = store.get('ny-son') === '1', nbuf = null;
  function audio() {
    if (AC) { if (AC.state === 'suspended') AC.resume(); return AC; }
    var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    AC = new C();
    var comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.connect(AC.destination);
    master = AC.createGain(); master.gain.value = 0.9; master.connect(comp);
    // réverbération (écho entre les immeubles)
    var len = AC.sampleRate * 3.2, ir = AC.createBuffer(2, len, AC.sampleRate);
    for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    var conv = AC.createConvolver(); conv.buffer = ir; wet = AC.createGain(); wet.gain.value = 0.6; wet.connect(conv); conv.connect(comp);
    echoIn = AC.createGain(); [[0.21, 0.32], [0.47, 0.18], [0.83, 0.09]].forEach(function (e) { var dl = AC.createDelay(2); dl.delayTime.value = e[0]; var eg = AC.createGain(); eg.gain.value = e[1]; var lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; echoIn.connect(dl); dl.connect(lp); lp.connect(eg); eg.connect(comp); eg.connect(wet); });
    nbuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); var nd = nbuf.getChannelData(0); for (var k = 0; k < nd.length; k++) nd[k] = Math.random() * 2 - 1;
    return AC;
  }
  function out(x, W) {
    var g = AC.createGain(), p = AC.createStereoPanner ? AC.createStereoPanner() : null;
    if (p) { p.pan.value = Math.max(-1, Math.min(1, (x / W) * 2 - 1)) * 0.85; g.connect(p); p.connect(master); p.connect(wet); p.connect(echoIn); }
    else { g.connect(master); g.connect(wet); g.connect(echoIn); }
    return g;
  }
  function noiseSrc(t, dur) { var s = AC.createBufferSource(); s.buffer = nbuf; s.start(t, Math.random()); s.stop(t + dur); return s; }
  function sndLaunch(x, W, dur, whistle) {
    if (!soundOn || !AC) return; var t = AC.currentTime, o = out(x, W);
    // départ : "pouf" du mortier
    var thump = AC.createOscillator(), tg = AC.createGain(); thump.frequency.setValueAtTime(160, t); thump.frequency.exponentialRampToValueAtTime(45, t + 0.18);
    tg.gain.setValueAtTime(0.7, t); tg.gain.exponentialRampToValueAtTime(0.001, t + 0.22); thump.connect(tg); tg.connect(o); thump.start(t); thump.stop(t + 0.25);
    // souffle de la montée
    var n = noiseSrc(t, dur + 0.1), bp = AC.createBiquadFilter(), g = AC.createGain(); bp.type = 'bandpass'; bp.Q.value = 3;
    bp.frequency.setValueAtTime(700, t); bp.frequency.exponentialRampToValueAtTime(3200, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(bp); bp.connect(g); g.connect(o);
    if (whistle) { // sifflet
      var w = AC.createOscillator(), wg = AC.createGain(); w.type = 'sine'; w.frequency.setValueAtTime(900, t + 0.05); w.frequency.exponentialRampToValueAtTime(2600, t + dur);
      wg.gain.setValueAtTime(0.0001, t); wg.gain.exponentialRampToValueAtTime(0.09, t + 0.15); wg.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.05);
      w.connect(wg); wg.connect(o); w.start(t); w.stop(t + dur + 0.1);
    }
  }
  function sndBurst(x, W, size, crackle, delay) {
    if (!soundOn || !AC) return; var t = AC.currentTime + (delay || 0), o = out(x, W);
    // claquement sec
    var c = noiseSrc(t, 0.08), hp = AC.createBiquadFilter(), cg = AC.createGain(); hp.type = 'highpass'; hp.frequency.value = 1200;
    cg.gain.setValueAtTime(1.0 * size, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.07); c.connect(hp); hp.connect(cg); cg.connect(o);
    // détonation
    var n = noiseSrc(t, 3), lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; var f0 = rnd(2600, 5200);
    lp.frequency.setValueAtTime(f0, t); lp.frequency.exponentialRampToValueAtTime(rnd(120, 220), t + 1.2 + size * 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1.5 * size, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + 1.6 + size * 1.2); n.connect(lp); lp.connect(g); g.connect(o);
    // grondement grave
    var b = AC.createOscillator(), bg = AC.createGain(); b.type = 'sine'; b.frequency.setValueAtTime(rnd(80, 110), t); b.frequency.exponentialRampToValueAtTime(28, t + 0.9);
    bg.gain.setValueAtTime(1.3 * size, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 1.1); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 1.2);
    if (crackle) { // grésillement des paillettes
      for (var i = 0; i < 46; i++) {
        var tt = t + 0.45 + Math.random() * 1.6, s = noiseSrc(tt, 0.04), f = AC.createBiquadFilter(), sg = AC.createGain();
        f.type = 'bandpass'; f.frequency.value = rnd(2500, 7000); f.Q.value = 1.5; sg.gain.setValueAtTime(rnd(0.15, 0.5), tt); sg.gain.exponentialRampToValueAtTime(0.001, tt + 0.03);
        s.connect(f); f.connect(sg); sg.connect(o);
      }
    }
  }

  function sndSalute(x, W) { // le gros BOUM final
    if (!soundOn || !AC) return; var t = AC.currentTime + 0.05, o = out(x, W);
    var c = noiseSrc(t, 0.12), hp = AC.createBiquadFilter(), cg = AC.createGain(); hp.type = 'highpass'; hp.frequency.value = 900;
    cg.gain.setValueAtTime(2.2, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.12); c.connect(hp); hp.connect(cg); cg.connect(o);
    var n = noiseSrc(t, 5), lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(7000, t); lp.frequency.exponentialRampToValueAtTime(90, t + 3.5);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(2.6, t + 0.008); g.gain.exponentialRampToValueAtTime(0.001, t + 4.5); n.connect(lp); lp.connect(g); g.connect(o);
    [60, 42].forEach(function (f, i) { var b = AC.createOscillator(), bg = AC.createGain(); b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(20, t + 2.2);
      bg.gain.setValueAtTime(i ? 1.4 : 2, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 2.4); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 2.5); });
  }
  function sndSizzle(x, W, dur) { // scintillement prolongé des lettres
    if (!soundOn || !AC) return; var o = out(x, W), t0 = AC.currentTime + 0.3;
    for (var i = 0; i < dur * 38; i++) { var tt = t0 + Math.random() * dur, s = noiseSrc(tt, 0.03), f = AC.createBiquadFilter(), sg = AC.createGain();
      f.type = 'bandpass'; f.frequency.value = rnd(3000, 8000); f.Q.value = 2; sg.gain.setValueAtTime(rnd(0.05, 0.22), tt); sg.gain.exponentialRampToValueAtTime(0.001, tt + 0.025); s.connect(f); f.connect(sg); sg.connect(o); }
  }

  /* ===================== MOTEUR DE FEUX ===================== */
  function Show(canvas, night) {
    var ctx = canvas.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, night ? 2 : 1.5);
    var rockets = [], parts = [], smoke = [], flashes = [], self = this, last = 0, alive = true, screenFlash = 0;
    function size() { W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (night) { ctx.fillStyle = '#04050b'; ctx.fillRect(0, 0, W, H); } }
    size(); window.addEventListener('resize', size);
    var BRIGHT = [['#ffd56b', '#fff4cf'], ['#ff3b4e', '#ffd0d6'], ['#3cff8f', '#d6ffe7'], ['#4fa3ff', '#dceeff'], ['#c46bff', '#f2ddff'], ['#ff8a2a', '#ffe0c2'], ['#ffffff', '#ffd56b'], ['#ff4fb8', '#ffe1f3']];
    var DEEP = [['#D4A017', '#B5121B'], ['#B5121B', '#D4A017'], ['#1F9D55', '#D4A017'], ['#2563EB', '#E0A800'], ['#9333EA', '#E11D48'], ['#E11D48', '#F59E0B']];
    var PAL = night ? BRIGHT : DEEP;
    this.W = function () { return W; };
    this.launch = function (x, opts) {
      opts = opts || {};
      if (x == null) {
        if (!night) { var g = (W - 1180) / 2; x = g > 120 ? (Math.random() < 0.5 ? rnd(30, g - 30) : rnd(W - g + 30, W - 30)) : rnd(W * 0.1, W * 0.9); }
        else x = rnd(W * 0.1, W * 0.9);
      }
      var ty = night ? rnd(H * 0.12, H * 0.45) : rnd(H * 0.15, H * 0.45), dur = rnd(1.0, 1.6) * (night ? 1 : 0.85), whistle = Math.random() < 0.3;
      rockets.push({ x: x, y: H + 5, sx: x, sy: H + 5, tx: x + rnd(-60, 60), ty: ty, t: 0, dur: dur, big: !!opts.big, type: opts.type, wob: rnd(0, 6.28) });
      sndLaunch(x, W, dur, whistle);
    };
    function add(p) { if (p.form || parts.length < (night ? 4500 : 1500)) parts.push(p); }
    this.salute = function () {
      var x = W / 2, y = H * 0.42; screenFlash = 1;
      flashes.push({ x: x, y: y, r: Math.max(W, H) * 0.8, life: -0.05, c: '#fff' });
      for (var i = 0; i < 420; i++) { var a = rnd(0, 6.283), v = rnd(3, 13); add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rnd(0.5, 1.3), c: Math.random() < 0.5 ? '#ffffff' : '#fff2b0', drag: 0.93, g: 0.04, sz: 2.6, tr: true, glitter: true, px: x, py: y }); }
      for (var k = 0; k < 10; k++) smoke.push({ x: x + rnd(-120, 120), y: y + rnd(-80, 80), r: rnd(60, 120), life: 0, max: rnd(4, 6) });
      sndSalute(x, W);
    };
    this.writeText = function (str, hold) {
      var oc = document.createElement('canvas'), w = Math.floor(W), h = Math.floor(H); oc.width = w; oc.height = h; var o = oc.getContext('2d');
      var fs = Math.min(h * 0.26, (w * 0.92) / (str.length * 0.5)); o.font = '400 ' + fs + 'px Anton, Impact, "Arial Narrow", sans-serif'; o.textAlign = 'center'; o.textBaseline = 'middle';
      var cy = h * 0.42; o.fillStyle = '#fff'; o.fillText(str, w / 2, cy);
      var tw = o.measureText(str).width, x0 = w / 2 - tw / 2, cut1 = x0 + o.measureText('ASVEL').width, cut2 = x0 + o.measureText('ASVEL_').width;
      var data = o.getImageData(0, 0, w, h).data, step = Math.max(3, Math.round(fs / 21)), cx = w / 2, n = 0;
      for (var yy = 0; yy < h; yy += step) for (var xx = 0; xx < w; xx += step) {
        if (data[(yy * w + xx) * 4 + 3] > 128) {
          var col = xx < cut1 ? (Math.random() < 0.85 ? '#2BC26B' : '#b9ffd6') : xx < cut2 ? '#ffd56b' : (Math.random() < 0.85 ? '#ffffff' : '#c9ffe0');
          var a = rnd(0, 6.283), r0 = rnd(0, 30);
          add({ form: true, sx: cx + Math.cos(a) * r0, sy: cy + Math.sin(a) * r0, x: cx, y: cy, px: cx, py: cy, tx: xx + rnd(-1, 1), ty: yy + rnd(-1, 1), ft: 0, delay: rnd(0, 0.25), hold: hold + rnd(0, 0.6),
            c: col, sz: Math.max(1.3, step * 0.4), life: 0, max: 2, drag: 0.97, g: 0.02, vx: 0, vy: 0, tr: true, glitter: true, gold: false });
          n++;
        }
      }
      sndSizzle(cx, W, hold);
      return n;
    };
    function burst(x, y, big, forced, palO) {
      var types = ['chrysanthemum', 'peony', 'ring', 'willow', 'glitter', 'palm', 'crossette', 'doublering', 'brocade'];
      var type = forced || types[Math.floor(Math.random() * types.length)], pal = palO || PAL[Math.floor(Math.random() * PAL.length)];
      var sc = (night ? 1 : 0.6) * (big ? 1.35 : 1) * (W < 700 ? 0.7 : 1), n = Math.floor((night ? 170 : 90) * (big ? 1.5 : 1));
      var sp = 6.2 * sc;
      var mk = function (a, v, o) {
        o = o || {}; add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: o.max || rnd(1.3, 2.1), c: o.c || (Math.random() < 0.85 ? pal[0] : pal[1]),
          drag: o.drag || 0.958, g: o.g || 0.055, sz: o.sz || (night ? 2.2 : 2), tr: o.tr !== false, glitter: !!o.glitter, split: !!o.split, gold: !!o.gold, px: x, py: y });
      };
      if (type === 'ring' || type === 'doublering') {
        var tilt = rnd(0.35, 1), rot = rnd(0, 6.28);
        for (var i = 0; i < n * 0.7; i++) { var a = i / (n * 0.7) * 6.283, cx = Math.cos(a), cy = Math.sin(a) * tilt, ang = Math.atan2(cx * Math.sin(rot) + cy * Math.cos(rot), cx * Math.cos(rot) - cy * Math.sin(rot)); mk(ang, sp * Math.hypot(cx, cy)); }
        if (type === 'doublering') for (var j = 0; j < n * 0.5; j++) mk(j / (n * 0.5) * 6.283, sp * 0.5, { c: pal[1] });
      } else if (type === 'willow' || type === 'brocade') {
        for (var k = 0; k < n; k++) mk(rnd(0, 6.283), sp * rnd(0.3, 1) * 0.9, { max: rnd(2.8, 3.8), drag: 0.972, g: 0.03, c: type === 'brocade' ? '#ffcf5a' : '#ffb84d', gold: true, glitter: type === 'brocade', sz: night ? 1.8 : 1.8 });
      } else if (type === 'palm') {
        for (var m = 0; m < 9; m++) { var aa = m / 9 * 6.283 + rnd(-0.1, 0.1); for (var q = 0; q < 14; q++) mk(aa + rnd(-0.05, 0.05), sp * rnd(0.75, 1.05), { max: rnd(1.8, 2.4), g: 0.045 }); }
      } else if (type === 'crossette') {
        for (var z = 0; z < 26; z++) mk(rnd(0, 6.283), sp * rnd(0.6, 0.9), { split: true, max: 0.9 });
      } else {
        for (var r = 0; r < n; r++) mk(rnd(0, 6.283), sp * Math.cbrt(Math.random()), { glitter: type === 'glitter' });
      }
      flashes.push({ x: x, y: y, r: (big ? 260 : 170) * sc, life: 0, c: pal[0] });
      if (night) for (var s = 0; s < 6; s++) smoke.push({ x: x + rnd(-40, 40) * sc, y: y + rnd(-30, 30) * sc, r: rnd(30, 60) * sc, life: 0, max: rnd(3, 5) });
      var dist = night ? rnd(0.08, 0.3) : 0.05; // le son arrive après la lumière
      sndBurst(x, W, (big ? 1 : 0.7) * (night ? 1 : 0.7), type === 'glitter' || type === 'brocade' || type === 'crossette', dist);
    }
    this.burst = burst;
    function frame(tn) {
      if (!alive) return;
      var dt = Math.min(0.05, (tn - (last || tn)) / 1000); last = tn; var st = dt * 60;
      if (self.onTick) self.onTick(dt);
      if (night) { ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(4,5,11,0.22)'; ctx.fillRect(0, 0, W, H); }
      else ctx.clearRect(0, 0, W, H);
      // fumée
      for (var s = smoke.length - 1; s >= 0; s--) { var m = smoke[s]; m.life += dt; if (m.life > m.max) { smoke.splice(s, 1); continue; } m.r += 9 * dt; m.y -= 4 * dt;
        var a = 0.035 * (1 - m.life / m.max); var gr = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r); gr.addColorStop(0, 'rgba(150,150,170,' + a + ')'); gr.addColorStop(1, 'rgba(150,150,170,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283); ctx.fill(); }
      if (screenFlash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, screenFlash) * 0.85 + ')'; ctx.fillRect(0, 0, W, H); screenFlash -= dt * 2.2; }
      ctx.globalCompositeOperation = night ? 'lighter' : 'source-over';
      // éclairs de l'explosion
      for (var f = flashes.length - 1; f >= 0; f--) { var fl = flashes[f]; fl.life += dt; var al = Math.max(0, (night ? 0.5 : 0.25) - fl.life * 2.2); if (al <= 0) { flashes.splice(f, 1); continue; }
        var g2 = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r); g2.addColorStop(0, night ? 'rgba(255,245,220,' + al + ')' : 'rgba(232,170,40,' + al + ')'); g2.addColorStop(1, 'rgba(255,245,220,0)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(fl.x, fl.y, fl.r, 0, 6.283); ctx.fill(); }
      // fusées qui montent + étincelles
      for (var i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i]; r.t += dt; var u = Math.min(1, r.t / r.dur), e = 1 - Math.pow(1 - u, 2.2);
        var nx = r.sx + (r.tx - r.sx) * e + Math.sin(r.t * 14 + r.wob) * 1.2, ny = r.sy + (r.ty - r.sy) * e;
        for (var k = 0; k < 3; k++) add({ x: nx, y: ny, vx: rnd(-0.6, 0.6), vy: rnd(0.4, 1.6), life: 0, max: rnd(0.3, 0.7), c: night ? '#ffcf7a' : '#D4A017', drag: 0.94, g: 0.04, sz: 1.4, tr: false, glitter: false, px: nx, py: ny });
        ctx.globalAlpha = 1; ctx.fillStyle = night ? '#fff7e0' : '#B5121B'; ctx.beginPath(); ctx.arc(nx, ny, night ? 2.4 : 2, 0, 6.283); ctx.fill();
        r.x = nx; r.y = ny;
        if (u >= 1) { burst(r.x, r.y, r.big, r.type); rockets.splice(i, 1); }
      }
      // particules
      for (var j = parts.length - 1; j >= 0; j--) {
        var p = parts[j];
        if (p.form) {
          p.ft += dt; var uu = Math.max(0, Math.min(1, (p.ft - p.delay) / 1.1)), c1 = 1.70158, eb = 1 + (c1 + 1) * Math.pow(uu - 1, 3) + c1 * Math.pow(uu - 1, 2);
          p.px = p.x; p.py = p.y; p.x = p.sx + (p.tx - p.sx) * eb; p.y = p.sy + (p.ty - p.sy) * eb;
          var tw = uu < 1 ? 1 : (Math.random() < 0.88 ? 1 : 0.25);
          ctx.globalAlpha = tw; ctx.strokeStyle = p.c; ctx.lineWidth = p.sz * 0.8; ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
          ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * (uu < 1 ? 0.8 : 0.65), 0, 6.283); ctx.fill();
          if (p.ft > p.hold) { p.form = false; p.life = 0; p.max = rnd(1.6, 2.8); p.vx = rnd(-0.35, 0.35); p.vy = rnd(-0.2, 0.4); p.g = 0.025; p.drag = 0.975; p.gold = true; }
          continue;
        }
        p.life += dt; if (p.life > p.max) {
          if (p.split) for (var z = 0; z < 4; z++) { var ang = z * 1.5708 + rnd(-0.3, 0.3); add({ x: p.x, y: p.y, vx: Math.cos(ang) * 2.6, vy: Math.sin(ang) * 2.6, life: 0, max: rnd(0.6, 1), c: p.c, drag: 0.95, g: 0.05, sz: 1.8, tr: true, glitter: true, px: p.x, py: p.y }); }
          parts.splice(j, 1); continue; }
        var drg = Math.pow(p.drag, st); p.vx *= drg; p.vy = p.vy * drg + p.g * st; p.px = p.x; p.py = p.y; p.x += p.vx * st; p.y += p.vy * st;
        var lf = 1 - p.life / p.max, alp = Math.pow(lf, p.gold ? 0.7 : 1.2);
        if (p.glitter && p.life > 0.35) alp *= Math.random() < 0.45 ? 1.2 : 0.1;
        ctx.globalAlpha = Math.min(1, alp);
        if (p.tr) { ctx.strokeStyle = p.c; ctx.lineWidth = p.sz * (0.5 + lf * 0.7); ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke(); }
        ctx.fillStyle = p.gold && night && lf < 0.6 ? '#ff9a3a' : p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * (0.45 + lf * 0.55), 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    this.stop = function () { alive = false; window.removeEventListener('resize', size); };
    this.busy = function () { return rockets.length + parts.length; };
  }

  /* ===================== INTERFACE ===================== */
  var ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  var dock = document.createElement('div'); dock.className = 'ny-dock';
  var showBtn = document.createElement('button'); showBtn.type = 'button'; showBtn.className = 'ny-sound ny-go'; showBtn.innerHTML = '🎆 Lancer le feu d’artifice';
  var sndBtn = document.createElement('button'); sndBtn.type = 'button'; sndBtn.className = 'ny-sound';
  function paint() { sndBtn.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); sndBtn.innerHTML = soundOn ? ICON_ON : ICON_OFF; sndBtn.setAttribute('aria-label', soundOn ? 'Couper le son' : 'Activer le son'); sndBtn.title = soundOn ? 'Couper le son' : 'Activer le son'; }
  sndBtn.addEventListener('click', function () { soundOn = !soundOn; store.set('ny-son', soundOn ? '1' : '0'); if (soundOn) audio(); paint(); });
  paint();
  if (!reduce) { dock.appendChild(showBtn); dock.appendChild(sndBtn); document.body.appendChild(dock); }
  if (soundOn) { var unlock = function () { audio(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); }; window.addEventListener('pointerdown', unlock); window.addEventListener('keydown', unlock); }

  // bandeau compte à rebours
  var band = document.createElement('div'); band.className = 'ny-band'; band.setAttribute('role', 'note'); band.title = 'Lancer le feu d’artifice';
  var mast = document.querySelector('.masthead') || document.querySelector('header');
  if (mast && mast.parentNode) mast.parentNode.insertBefore(band, mast); else document.body.insertBefore(band, document.body.firstChild);
  var pad = function (n) { return ('0' + n).slice(-2); }, finaleDone = false;
  function tick() {
    var ms = MIDNIGHT - Date.now();
    if (ms > 0) {
      var s = Math.floor(ms / 1000), j = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      band.innerHTML = '<span>✨ Bientôt <b>2027</b></span><span class="ny-cd">' + (j ? j + '<i>j</i>' : '') + pad(h) + '<i>h</i>' + pad(m) + '<i>min</i>' + pad(sec) + '<i>s</i></span><span class="ny-hint">· clique pour lancer le feu d’artifice</span>';
    } else {
      band.innerHTML = '<span>🎆 Bonne année <b>2027</b> !</span><span>Allez l’ASVEL</span><span class="ny-hint">· clique pour lancer le feu d’artifice</span>';
      if (!finaleDone) { finaleDone = true; if (ms > -60000 && !reduce) openShow(true); }
    }
  }
  tick(); setInterval(tick, 1000);
  if (reduce) return;
  band.addEventListener('click', function () { openShow(false); });
  showBtn.addEventListener('click', function () { openShow(false); });

  // petits feux discrets sur les côtés de la page (fond blanc)
  var amb = document.createElement('canvas'); amb.className = 'ny-canvas'; amb.setAttribute('aria-hidden', 'true'); document.body.appendChild(amb);
  var ambient = new Show(amb, false), nextA = 1.5, paused = false;
  ambient.onTick = function (dt) { if (paused || document.hidden) return; nextA -= dt; if (nextA <= 0) { ambient.launch(null, { big: Math.random() < 0.2 }); nextA = rnd(2.5, 5); } };

  // LE SPECTACLE : ciel de nuit plein écran
  var showing = false;
  function openShow(finale) {
    if (showing) return; showing = true; paused = true;
    if (!soundOn) { soundOn = true; store.set('ny-son', '1'); paint(); }
    audio();
    var ov = document.createElement('div'); ov.className = 'ny-show';
    ov.innerHTML = '<canvas aria-hidden="true"></canvas><button type="button" class="ny-close">Fermer ✕</button>';
    document.body.appendChild(ov); document.documentElement.classList.add('ny-lock');
    requestAnimationFrame(function () { ov.classList.add('on'); });
    var sh = new Show(ov.querySelector('canvas'), true), T = location.hash === '#ny-test' ? 104 : 0, next = 0.3, closed = false, BOOM = 110, LEN = 122, boomDone = false, textDone = false;
    var script = [ [0.4, 'peony', 0.5], [1.5, 'ring', 0.3], [2.0, 'ring', 0.7], [3.3, 'willow', 0.5], [4.7, 'chrysanthemum', 0.25], [5.0, 'chrysanthemum', 0.75], [6.6, 'crossette', 0.5], [8.0, 'palm', 0.35], [8.4, 'palm', 0.65], [9.6, 'brocade', 0.5] ];
    // rythme : vagues calmes / intenses, comme un vrai feu d'artifice
    function pace(t) {
      if (t < 11) return null;
      if (t < 30) return [0.9, 1.6, 0.25];
      if (t < 40) return [0.35, 0.7, 0.5];   // 1re salve
      if (t < 60) return [1.0, 1.8, 0.2];
      if (t < 70) return [0.3, 0.6, 0.55];   // 2e salve
      if (t < 85) return [0.8, 1.5, 0.3];
      if (t < 95) return [0.25, 0.5, 0.6];   // 3e salve
      if (t < 107) return [0.1, 0.22, 0.8];  // bouquet final
      return null;
    }
    sh.onTick = function (dt) {
      if (closed) return; T += dt;
      while (script.length && script[0][0] <= T) { var s = script.shift(); sh.launch(sh.W() * s[2], { type: s[1], big: true }); }
      var p = pace(T);
      if (p) { next -= dt; if (next <= 0) { sh.launch(null, { big: Math.random() < p[2] }); if (Math.random() < p[2]) sh.launch(null); next = rnd(p[0], p[1]); } }
      if (T >= BOOM && !boomDone) { boomDone = true; sh.salute(); }
      if (T >= BOOM + 0.35 && !textDone) { textDone = true; sh.writeText('ASVEL_NEWS', 6.5);
        [0.12, 0.88].forEach(function (fx, i) { setTimeout(function () { sh.burst(sh.W() * fx, window.innerHeight * 0.25, true, i ? 'doublering' : 'ring', ['#2BC26B', '#ffffff']); }, 400 + i * 250); });
      }
      if (T >= LEN && !closed) close();
    };
    function close() {
      if (closed) return; closed = true; ov.classList.remove('on');
      setTimeout(function () { sh.stop(); if (ov.parentNode) ov.parentNode.removeChild(ov); document.documentElement.classList.remove('ny-lock'); showing = false; paused = false; }, 900);
    }
    ov.querySelector('.ny-close').addEventListener('click', close);
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
  }
})();
