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
