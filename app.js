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

  // ---------- Actualités : recherche et rubriques ----------
  var list = document.getElementById('newslist');
  if (list) {
    var items = list.querySelectorAll('.newsrow');
    var q = document.getElementById('q');
    var none = document.getElementById('noresult');
    var catBtns = document.querySelectorAll('[data-cat]:not(.newsrow)');
    var cat = 'all';
    function apply() {
      var term = (q.value || '').trim().toLowerCase();
      var shown = 0;
      items.forEach(function (it) {
        var ok = (cat === 'all' || it.getAttribute('data-cat') === cat) &&
                 (!term || it.getAttribute('data-text').indexOf(term) > -1);
        it.hidden = !ok;
        if (ok) shown++;
      });
      none.hidden = shown !== 0;
    }
    q.addEventListener('input', apply);
    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        cat = btn.getAttribute('data-cat');
        catBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        apply();
      });
    });
  }

  // ---------- Partage (articles) ----------
  window.shareArticle = function (title, text, url) {
    var data = { title: title, text: text, url: url || location.href };
    if (navigator.share) { navigator.share(data).catch(function () {}); }
    else if (navigator.clipboard) { navigator.clipboard.writeText(data.url); }
  };
})();
