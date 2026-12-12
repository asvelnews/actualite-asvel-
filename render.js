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
  function played(m) { return m.asvel !== null && m.asvel !== undefined && m.adverse !== null && m.adverse !== undefined; }
  function win(m) { return played(m) && m.asvel > m.adverse; }
  function matchup(m) { return m.domicile ? 'ASVEL – ' + m.adversaire : m.adversaire + ' – ASVEL'; }
  function score(m) { return m.domicile ? m.asvel + '-' + m.adverse : m.adverse + '-' + m.asvel; }
  function isCup(c) { return c !== 'Betclic ÉLITE' && c !== 'EuroLeague'; }
  function byDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }

  var ALL = (D.matchs || []).slice().sort(byDate);
  var PLAYED = ALL.filter(played);
  var UPCOMING = ALL.filter(function (m) { return !played(m); });

  function record(comp) {
    var w = 0, l = 0;
    PLAYED.forEach(function (m) { if (m.competition === comp) { if (win(m)) w++; else l++; } });
    return w + '-' + l;
  }
  function rank(list) {
    for (var i = 0; i < list.length; i++) if (/ASVEL/.test(list[i].equipe)) return i + 1;
    return '–';
  }

  // ---------- bandeau des scores ----------
  function scorebar(el) {
    var h = '<span class="scorebar-label">Scores ASVEL</span>';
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
    el.innerHTML = h;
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
    el.innerHTML = '<div class="table-wrap"><table class="data"><thead><tr><th scope="col" class="num">N°</th><th scope="col">Joueur</th><th scope="col">Poste</th>' +
      '<th scope="col" class="num">Taille</th><th scope="col" class="hide-sm">Nationalité</th></tr></thead><tbody>' +
      list.map(function (p) {
        var t = p.taille ? (p.taille / 100).toFixed(2).replace('.', ',') + ' m' : '—';
        return '<tr><td class="num"><b>' + esc(p.numero) + '</b></td><td class="team">' + esc(p.nom) + '</td><td>' + esc(p.poste) +
          '</td><td class="num">' + t + '</td><td class="hide-sm">' + (esc(p.nationalite) || '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  function departs(el) {
    var list = D.departs || [];
    if (!list.length) { el.innerHTML = '<p class="empty">Aucun départ en cours de saison.</p>'; return; }
    el.innerHTML = '<ul class="list-plain">' + list.map(function (x) {
      return '<li><b>' + shortDate(x.date) + '</b><span><strong>' + esc(x.nom) + '</strong> · ' + esc(x.texte) +
        (x.lien ? ' <a href="' + BASE + esc(x.lien) + '">Lire</a>' : '') + '</span></li>';
    }).join('') + '</ul>';
  }

  // ---------- articles ----------
  var ARTS = D.articles || [];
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
  run('[data-departs]', departs);
  run('[data-lead]', lead);
  run('[data-stories]', stories);
  run('[data-newslist]', newslist);
  run('[data-fill]', function (el) { var f = FILL[el.getAttribute('data-fill')]; if (f) el.textContent = f(); });
})();
