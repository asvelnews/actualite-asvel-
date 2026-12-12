/* ASVEL NEWS — affiche les données de donnees.js dans les pages.
   Ne pas modifier : pour mettre le site à jour, modifie seulement donnees.js */
(function () {
  'use strict';
  var D = window.ASVEL;
  if (!D) return;

  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var MC = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var J = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  var BASE = document.documentElement.getAttribute('data-base') || '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dt(iso) { var p = iso.split('-'); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function shortDate(iso) { var d = dt(iso); return d.getDate() + ' ' + MC[d.getMonth()]; }
  function dayDate(iso) { var d = dt(iso); return J[d.getDay()] + ' ' + d.getDate() + ' ' + MC[d.getMonth()]; }
  function longDate(iso) {
    var p = iso.split('-'), d = dt(iso);
    if (p.length < 3) return MOIS[d.getMonth()].charAt(0).toUpperCase() + MOIS[d.getMonth()].slice(1) + ' ' + d.getFullYear();
    return d.getDate() + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function hasScore(m) { return m.asvel !== null && m.asvel !== undefined && m.adverse !== null && m.adverse !== undefined; }
  function played(m) { return hasScore(m) || m.resultat === 'V' || m.resultat === 'D'; }
  function win(m) { return hasScore(m) ? m.asvel > m.adverse : m.resultat === 'V'; }
  function matchup(m) { return m.domicile ? 'ASVEL – ' + m.adversaire : m.adversaire + ' – ASVEL'; }
  function score(m) { if (!hasScore(m)) return ''; return m.domicile ? m.asvel + '-' + m.adverse : m.adverse + '-' + m.asvel; }
  function isCup(c) { return c !== 'Betclic ÉLITE' && c !== 'EuroLeague'; }
  function byDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }

  var ALL = (D.matchs || []).slice().sort(byDate);
  var PLAYED = ALL.filter(played);
  var UPCOMING = ALL.filter(function (m) { return !played(m); });

  function record(comp, list) {
    var w = 0, l = 0;
    (list || PLAYED).forEach(function (m) { if (played(m) && m.competition === comp) { if (win(m)) w++; else l++; } });
    return w + '-' + l;
  }
  function rank(list) {
    for (var i = 0; i < list.length; i++) if (/ASVEL/.test(list[i].equipe)) return i + 1;
    return '–';
  }

  // ---------- bandeau des scores ----------
  function scorebar(el) {
    var h = '';
    if (UPCOMING[0]) {
      var n = UPCOMING[0];
      h += '<a class="score" href="' + BASE + 'calendrier.html"><small>Prochain · ' + shortDate(n.date) + '</small><span>' +
        esc(matchup(n)) + ' · <b>' + esc(n.competition) + '</b></span></a>';
    }
    PLAYED.slice(-8).reverse().forEach(function (m) {
      var w = win(m);
      h += '<div class="score"><small>' + shortDate(m.date) + ' · ' + esc(m.competition) + '</small><span>' +
        esc(matchup(m)) + ' <b class="' + (w ? 'w' : 'l') + '">' + score(m) + ' ' + (w ? 'V' : 'D') + '</b></span></div>';
    });
    el.innerHTML = '<span class="scorebar-label">Scores ASVEL</span><div class="ticker"><div class="ticker-track">' +
      '<div class="ticker-group">' + h + '</div><div class="ticker-group" aria-hidden="true">' + h + '</div></div></div>';
  }

  // ---------- tableau de matchs ----------
  function games(el) {
    var src = el.getAttribute('data-source') || 'matchs';
    var list = (D[src] || []).slice().sort(byDate);
    var comp = el.getAttribute('data-comp') || 'all';
    var mode = el.getAttribute('data-mode') || 'all';
    var limit = +el.getAttribute('data-limit') || 0;
    var months = el.getAttribute('data-months') !== 'no';
    var showComp = el.getAttribute('data-showcomp') !== 'no';
    list = list.filter(function (m) {
      if (comp === 'coupes' && !isCup(m.competition)) return false;
      if (comp !== 'all' && comp !== 'coupes' && m.competition !== comp) return false;
      if (mode === 'played' && !played(m)) return false;
      if (mode === 'upcoming' && played(m)) return false;
      return true;
    });
    if (el.getAttribute('data-order') === 'desc') list.reverse();
    if (limit) list = list.slice(0, limit);
    if (!list.length) { el.innerHTML = '<p class="empty">' + esc(el.getAttribute('data-empty') || 'Aucun match.') + '</p>'; return; }
    if (el.hasAttribute('data-compactgame')) {
      el.innerHTML = list.map(function (m) {
        var d = dt(m.date);
        return '<div class="fixture"><time datetime="' + m.date + '">' + J[d.getDay()] + '<br>' + d.getDate() + ' ' + MC[d.getMonth()] +
          '</time><div><strong>' + esc(matchup(m)) + ' <span class="res ' + (win(m) ? 'w' : 'l') + '">' + (win(m) ? 'V' : 'D') + '</span>' + score(m) +
          '</strong><small>' + esc(m.competition) + ' · ' + esc(m.salle) + '</small></div></div>';
      }).join('');
      return;
    }
    var rows = '', cur = '';
    list.forEach(function (m) {
      var d = dt(m.date), key = d.getFullYear() + '-' + d.getMonth();
      if (months && key !== cur) {
        cur = key;
        rows += '<tr class="month-row"><td colspan="' + (showComp ? 5 : 4) + '">' + MOIS[d.getMonth()].charAt(0).toUpperCase() + MOIS[d.getMonth()].slice(1) + ' ' + d.getFullYear() + '</td></tr>';
      }
      var res = played(m)
        ? '<span class="res ' + (win(m) ? 'w' : 'l') + '">' + (win(m) ? 'V' : 'D') + '</span><b>' + score(m) + '</b>'
        : '<span class="comp">' + (m.heure ? esc(m.heure) : 'À venir') + '</span>';
      var c = showComp ? '<td class="comp">' + esc(m.competition) + (m.journee ? ' · J' + m.journee : '') + '</td>' : '';
      var jr = (!showComp && m.journee) ? ' <span class="comp">J' + m.journee + '</span>' : '';
      rows += '<tr><td>' + dayDate(m.date) + jr + '</td>' + c + '<td class="team">' + esc(matchup(m)) + '</td><td class="hide-sm">' +
        esc(m.salle) + '</td><td class="num score-cell">' + res + '</td></tr>';
    });
    el.innerHTML = '<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Date</th>' +
      (showComp ? '<th scope="col">Compétition</th>' : '') +
      '<th scope="col">Match</th><th scope="col" class="hide-sm">Salle</th><th scope="col" class="num">Score</th></tr></thead><tbody>' +
      rows + '</tbody></table></div>';
  }

  // ---------- prochains matchs (colonne) ----------
  function fixtures(el) {
    var src = el.getAttribute('data-source') || 'matchs';
    var list = (D[src] || []).slice().sort(byDate).filter(function (m) { return !played(m); });
    var limit = +el.getAttribute('data-limit') || 5;
    if (!list.length) { el.innerHTML = '<p class="empty">' + esc(el.getAttribute('data-empty') || 'Aucun match programmé.') + '</p>'; return; }
    el.innerHTML = list.slice(0, limit).map(function (m) {
      var d = dt(m.date);
      return '<div class="fixture"><time datetime="' + m.date + '">' + J[d.getDay()] + '<br>' + d.getDate() + ' ' + MC[d.getMonth()] +
        '</time><div><strong>' + esc(matchup(m)) + '</strong><small>' + esc(m.competition) + (m.journee ? ' · ' + m.journee + 'e journée' : '') +
        ' · ' + esc(m.salle) + (m.heure ? ', ' + esc(m.heure) : '') + '</small></div></div>';
    }).join('');
  }

  // ---------- classements ----------
  function standing(el) {
    var which = el.getAttribute('data-standing');
    var limit = +el.getAttribute('data-limit') || 0;
    var compact = el.hasAttribute('data-compact');
    var bet = which === 'betclic';
    var list = bet ? D.classementBetclic : D.classementEuroLeague;
    var cuts = bet ? [8] : [6, 10];
    var rows = '';
    list.forEach(function (t, i) {
      var pos = i + 1, us = /ASVEL/.test(t.equipe);
      if (limit && pos > limit && !us) return;
      var mj = bet ? t.joues : t.victoires + t.defaites;
      var cls = (us ? 'us ' : '') + (!limit && cuts.indexOf(pos) > -1 ? 'cut' : '');
      var extra = '';
      if (bet && !compact) {
        var diff = t.pointsPour - t.pointsContre;
        extra = '<td class="num hide-sm">' + t.pointsPour + '</td><td class="num hide-sm">' + t.pointsContre + '</td><td class="num">' + (diff > 0 ? '+' : '') + diff + '</td>';
      }
      rows += '<tr class="' + cls + '"><td class="num">' + pos + '</td><td class="team">' + esc(t.equipe) + '</td><td class="num">' + mj +
        '</td><td class="num">' + t.victoires + '</td><td class="num">' + t.defaites + '</td><td class="num">' + Math.round(100 * t.victoires / (mj || 1)) + '%</td>' + extra + '</tr>';
    });
    var eh = (bet && !compact) ? '<th scope="col" class="num hide-sm">Pts+</th><th scope="col" class="num hide-sm">Pts−</th><th scope="col" class="num">Diff</th>' : '';
    el.innerHTML = '<div class="table-wrap"><table class="data' + (compact ? ' compact' : '') + '"><thead><tr><th scope="col" class="num">#</th><th scope="col">Équipe</th>' +
      '<th scope="col" class="num">MJ</th><th scope="col" class="num">V</th><th scope="col" class="num">D</th><th scope="col" class="num">%</th>' + eh +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  // ---------- effectif ----------
  var POSTES = ['Meneur', 'Arrière', 'Ailier', 'Ailier / Ailier fort', 'Ailier fort', 'Pivot'];
  function roster(el) {
    var list = (D.effectif || []).slice().sort(function (a, b) {
      var pa = POSTES.indexOf(a.poste), pb = POSTES.indexOf(b.poste);
      if (pa < 0) pa = 99; if (pb < 0) pb = 99;
      return pa - pb || a.numero - b.numero;
    });
    function taille(p) { return p.taille ? (p.taille / 100).toFixed(2).replace('.', ',') + ' m' : '—'; }
    el.innerHTML = '<div class="table-wrap"><table class="data"><thead><tr><th scope="col" class="num">N°</th><th scope="col">Joueur</th><th scope="col">Poste</th>' +
      '<th scope="col" class="num">Taille</th><th scope="col" class="hide-sm">Nationalité</th></tr></thead><tbody>' +
      list.map(function (p, i) {
        return '<tr><td class="num"><b>' + esc(p.numero) + '</b></td><td class="team"><button type="button" class="player-link" data-i="' + i + '">' + esc(p.nom) +
          '</button></td><td>' + esc(p.poste) + '</td><td class="num">' + taille(p) + '</td><td class="hide-sm">' + (esc(p.nationalite) || '—') + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="note">Clique sur un joueur pour voir sa fiche : parcours et palmarès.</p>';

    var dlg = document.createElement('dialog');
    dlg.className = 'player-dialog';
    dlg.setAttribute('aria-labelledby', 'pd-title');
    document.body.appendChild(dlg);
    function open(i) {
      var p = list[i];
      var par = (p.parcours || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
      var pal = (p.palmares || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
      dlg.innerHTML = '<div class="pd-head"><span class="pd-num">' + esc(p.numero) + '</span><div><span class="kicker">' + esc(p.poste) + '</span>' +
        '<h2 id="pd-title">' + esc(p.nom) + '</h2></div><button type="button" class="pd-close" aria-label="Fermer la fiche">×</button></div>' +
        '<div class="pd-facts"><div><small>Taille</small><b>' + taille(p) + '</b></div><div><small>Nationalité</small><b>' + (esc(p.nationalite) || '—') + '</b></div>' +
        (p.naissance ? '<div class="pd-wide"><small>Naissance</small><b>' + esc(p.naissance) + '</b></div>' : '') + '</div>' +
        '<h3>Parcours</h3>' + (par ? '<ul class="pd-list">' + par + '</ul>' : '<p class="empty">Parcours à compléter.</p>') +
        '<h3>Palmarès</h3>' + (pal ? '<ul class="pd-list pd-gold">' + pal + '</ul>' : '<p class="empty">Pas encore de titre majeur.</p>');
      dlg.querySelector('.pd-close').addEventListener('click', function () { dlg.close(); });
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    }
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });
    el.querySelectorAll('.player-link').forEach(function (b) {
      b.addEventListener('click', function () { open(+b.getAttribute('data-i')); });
    });
  }
  function departs(el) {
    var list = D.departs || [];
    if (!list.length) { el.innerHTML = '<p class="empty">Aucun départ en cours de saison.</p>'; return; }
    el.innerHTML = '<ul class="list-plain">' + list.map(function (x) {
      return '<li><b>' + shortDate(x.date) + '</b><span><strong>' + esc(x.nom) + '</strong> · ' + esc(x.texte) +
        (x.lien ? ' <a href="' + BASE + esc(x.lien) + '">Lire</a>' : '') + '</span></li>';
    }).join('') + '</ul>';
  }

  function rosterEspoirs(el) {
    var list = (D.effectifEspoirs || []).slice().sort(function (a, b) { return b.points - a.points; });
    if (!list.length) { el.innerHTML = '<p class="empty">Effectif à venir.</p>'; return; }
    function n(x) { return (+x).toFixed(1).replace('.', ','); }
    el.innerHTML = '<div class="table-wrap"><table class="data"><thead><tr><th scope="col">Joueur</th><th scope="col" class="num">Taille</th>' +
      '<th scope="col" class="num">MJ</th><th scope="col" class="num">Pts</th><th scope="col" class="num">Reb</th><th scope="col" class="num">Pd</th></tr></thead><tbody>' +
      list.map(function (p) {
        var t = p.taille ? (p.taille / 100).toFixed(2).replace('.', ',') + ' m' : '—';
        return '<tr><td class="team">' + esc(p.nom) + '</td><td class="num">' + t + '</td><td class="num">' + esc(p.mj) + '</td><td class="num"><b>' +
          n(p.points) + '</b></td><td class="num">' + n(p.rebonds) + '</td><td class="num">' + n(p.passes) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  // ---------- compte à rebours du prochain match ----------
  function countdown(el) {
    var src = el.getAttribute('data-source') || 'matchs';
    var next = (D[src] || []).slice().sort(byDate).filter(function (m) { return !played(m); })[0];
    if (!next) { el.hidden = true; return; }
    var d = dt(next.date);
    function tick() {
      var now = new Date();
      var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      var days = Math.round((d - today) / 86400000);
      var label;
      if (next.heure && days === 0) {
        var h = next.heure.match(/(\d{1,2})h(\d{2})?/);
        if (h) {
          var kick = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +h[1], +(h[2] || 0));
          var diff = kick - now;
          if (diff > 0) {
            var hh = Math.floor(diff / 3600000), mm = Math.floor(diff % 3600000 / 60000), ss = Math.floor(diff % 60000 / 1000);
            label = '<b>' + hh + '</b>h <b>' + (mm < 10 ? '0' : '') + mm + '</b>min <b>' + (ss < 10 ? '0' : '') + ss + '</b>s';
          } else { label = '<b>En cours</b>'; }
        }
      }
      if (!label) label = days <= 0 ? '<b>Aujourd’hui</b>' : days === 1 ? '<b>Demain</b>' : 'Dans <b>' + days + '</b> jours';
      el.innerHTML = '<span class="cd-k">Prochain match · ' + esc(next.competition) + '</span>' +
        '<span class="cd-m">' + esc(matchup(next)) + '</span>' +
        '<span class="cd-t">' + label + '</span>' +
        '<span class="cd-i">' + dayDate(next.date) + (next.heure ? ' · ' + esc(next.heure) : '') + ' · ' + esc(next.salle) + '</span>';
    }
    tick();
    setInterval(tick, 1000);
  }

  // ---------- articles ----------
  var ARTS = (D.articles || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });
  function lead(el) {
    var a = ARTS[0]; if (!a) return;
    el.innerHTML = '<span class="kicker">À la une · ' + esc(a.rubrique) + '</span><h2><a href="' + BASE + esc(a.fichier) + '">' + esc(a.titre) +
      '</a></h2><p>' + esc(a.resume) + '</p><span class="byline">' + longDate(a.date) + '</span>';
  }
  function stories(el) {
    var n = +el.getAttribute('data-limit') || 8;
    el.innerHTML = ARTS.slice(1, n + 1).map(function (a) {
      return '<article class="story"><span class="kicker">' + esc(a.rubrique) + '</span><h3><a href="' + BASE + esc(a.fichier) + '">' + esc(a.titre) +
        '</a></h3><p>' + esc(a.resume) + '</p><span class="byline">' + longDate(a.date) + '</span></article>';
    }).join('');
  }
  function newslist(el) {
    var cat = el.getAttribute('data-rubrique');
    var list = cat ? ARTS.filter(function (a) { return a.rubrique === cat; }) : ARTS;
    var lim = +el.getAttribute('data-limit') || 0;
    if (lim) list = list.slice(0, lim);
    if (!list.length) { el.innerHTML = '<p class="empty">Pas encore d’article dans cette rubrique.</p>'; return; }
    el.innerHTML = list.map(function (a) {
      return '<article class="newsrow" data-cat="' + esc(a.rubrique) + '" data-text="' + esc((a.titre + ' ' + a.resume).toLowerCase()) + '"><time>' +
        longDate(a.date) + '</time><div><span class="kicker">' + esc(a.rubrique) + '</span><h3><a href="' + BASE + esc(a.fichier) + '">' + esc(a.titre) +
        '</a></h3><p>' + esc(a.resume) + '</p></div></article>';
    }).join('');
  }

  // ---------- petits textes ----------
  var FILL = {
    recordBetclic: function () { return record('Betclic ÉLITE'); },
    recordEuroLeague: function () { return record('EuroLeague'); },
    recordEspoirs: function () { return record('Espoirs Élite', D.matchsEspoirs || []); },
    dateEspoirs: function () { return D.effectifEspoirsDate; },
    rangBetclic: function () { return rank(D.classementBetclic) + 'ᵉ'; },
    rangEuroLeague: function () { return rank(D.classementEuroLeague) + 'ᵉ'; },
    nbJoueurs: function () { return (D.effectif || []).length; },
    nbJoues: function () { return PLAYED.length; },
    nbRestants: function () { return UPCOMING.length; },
    nbArticles: function () { return ARTS.length; },
    entraineur: function () { return D.entraineur; },
    dateBetclic: function () { return D.classementBetclicDate; },
    dateEuroLeague: function () { return D.classementEuroLeagueDate; },
    miseAJour: function () { return longDate(D.miseAJour); }
  };

  function run(sel, fn) { document.querySelectorAll(sel).forEach(fn); }
  run('[data-scorebar]', scorebar);
  run('[data-games]', games);
  run('[data-fixtures]', fixtures);
  run('[data-standing]', standing);
  run('[data-roster]', roster);
  run('[data-roster-espoirs]', rosterEspoirs);
  run('[data-countdown]', countdown);
  run('[data-departs]', departs);
  run('[data-lead]', lead);
  run('[data-stories]', stories);
  run('[data-newslist]', newslist);
  run('[data-fill]', function (el) { var f = FILL[el.getAttribute('data-fill')]; if (f) el.textContent = f(); });

  // ---------- apparition au défilement ----------
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.lead, .section, .aside-block, .story, .newsrow, .hub a, .page-head, .countdown');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (t, i) { t.classList.add('reveal'); t.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms'; io.observe(t); });
  }

  // ---------- MODE NOËL ----------
  var SLEIGH = '<svg viewBox="0 0 360 90" xmlns="http://www.w3.org/2000/svg">' +
    // rennes
    '<g fill="#7a4a2a"><path d="M8 52c6-8 22-10 34-6l8-10 4 2-6 11c4 2 6 6 5 10l-6 1-2 10h-4l1-10-14 1-4 9h-4l2-10c-8-1-13-4-14-8z"/>' +
    '<path d="M70 50c6-8 22-10 34-6l8-10 4 2-6 11c4 2 6 6 5 10l-6 1-2 10h-4l1-10-14 1-4 9h-4l2-10c-8-1-13-4-14-8z"/></g>' +
    '<g stroke="#5a3418" stroke-width="2" fill="none" stroke-linecap="round"><path d="M50 36l-2-8M50 36l6-6M48 28l-4-3M112 34l-2-8M112 34l6-6M110 26l-4-3"/></g>' +
    '<circle cx="57" cy="43" r="2.6" fill="#e3242b"/><circle cx="119" cy="41" r="2.6" fill="#e3242b"/>' +
    // harnais
    '<path d="M54 50 Q120 62 180 58 M116 48 Q150 58 180 56" stroke="#E8C468" stroke-width="1.5" fill="none"/>' +
    // traîneau
    '<path d="M176 46h92c8 0 14-6 14-14v-4h8v8c0 14-10 24-24 24h-80c-6 0-10-6-10-14z" fill="#B5121B"/>' +
    '<path d="M170 70h112c10 0 16-4 20-12" stroke="#E8C468" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M196 60v10M260 60v10" stroke="#E8C468" stroke-width="3"/>' +
    // sac de cadeaux
    '<path d="M248 14c-14 0-18 16-14 32h30c4-16 0-32-16-32z" fill="#6b4a2b"/>' +
    '<rect x="240" y="6" width="12" height="10" fill="#2fb34a"/><rect x="254" y="2" width="10" height="12" fill="#4aa3ff"/>' +
    // Père Noël
    '<path d="M206 46c0-14 6-22 16-22s16 8 16 22z" fill="#C8102E"/>' +
    '<circle cx="222" cy="20" r="7" fill="#f3c6a5"/>' +
    '<path d="M215 22c2 8 12 8 14 0 2 6-2 12-7 12s-9-6-7-12z" fill="#fff"/>' +
    '<path d="M214 16c2-10 14-12 18-2-2 2-6 3-9 2-3-1-6-1-9 0z" fill="#C8102E"/><circle cx="234" cy="12" r="3" fill="#fff"/>' +
    '<rect x="213" y="15" width="19" height="4" rx="2" fill="#fff"/>' +
    '</svg>';

  if (D.modeNoel) {
    document.documentElement.classList.add('noel');
    var mast = document.querySelector('.masthead');
    if (mast) {
      var lights = document.createElement('div');
      lights.className = 'lights';
      lights.setAttribute('aria-hidden', 'true');
      var bulbs = '';
      for (var i = 0; i < 40; i++) bulbs += '<i></i>';
      lights.innerHTML = bulbs;
      mast.appendChild(lights);
    }
    if (!reduce) {
      var c = document.createElement('canvas');
      c.className = 'snow';
      c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
      var ctx = c.getContext('2d'), W = 0, H = 0, flakes = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
      function size() {
        W = window.innerWidth; H = window.innerHeight;
        c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      size();
      window.addEventListener('resize', size);
      var N = W < 700 ? 70 : 150;
      for (var k = 0; k < N; k++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, s: .3 + Math.random() * .9, d: Math.random() * 6.28 });
      var running = true;
      document.addEventListener('visibilitychange', function () { running = !document.hidden; if (running) requestAnimationFrame(frame); });
      function frame() {
        if (!running) return;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = 'rgba(176,196,216,0.75)';
        ctx.beginPath();
        flakes.forEach(function (f) {
          f.d += 0.01; f.y += f.s; f.x += Math.sin(f.d) * 0.4;
          if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
          ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, 6.283);
        });
        ctx.fill();
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    // message de fêtes (accueil)
    run('[data-greeting]', function (g) {
      var txt = 'L’équipe d’ASVEL NEWS vous souhaite de joyeuses fêtes';
      g.innerHTML = '<p class="greet-k">Joyeux Noël · Bonne année 2027</p><p class="greet-t">' +
        txt.split('').map(function (ch, i) { return ch === ' ' ? ' ' : '<span style="animation-delay:' + (i * 40) + 'ms">' + ch + '</span>'; }).join('') + '</p>';
      g.hidden = false;
    });

    // Père Noël en traîneau
    if (!reduce) {
      var sl = document.createElement('div');
      sl.className = 'sleigh';
      sl.setAttribute('aria-hidden', 'true');
      sl.innerHTML = SLEIGH;
      document.body.appendChild(sl);
    }
  }
})();
