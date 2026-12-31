/* ---------- Adresse propre : jamais de « index » ni de « .html » dans la barre d'adresse ---------- */
(function () {
  try {
    if (location.protocol === 'file:' || !window.history || !history.replaceState) return;
    var p = location.pathname, q = p.replace(/\/index\.html$/, '/').replace(/\/index$/, '/').replace(/\.html$/, '');
    if (q !== p) history.replaceState(history.state, '', q + location.search + location.hash);
  } catch (e) {}
})();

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

  var LOGO_ASVEL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJ8AAAEECAQAAACcxC5fAAAUYElEQVR4Xu2dCZhV5XnHf3dmBEExuDUGm7i0j0mexsaqjeISlLCZVgSsEgUUEFwDihYDat2XJGLcFygwYpAkqFCTImAiqBFtrdrGoInJ05hUzaJiUFxwnJnT5/8dBu7ce+fec+59z7nfGefPIyrM3f73ff/f/3vfb8kFZAg5oC+PcjABL3Iyz9NIO3X8CA0ZIg8aCLieg2kH/oYfM5o296f1Q5CdX00BwYQgCFoDoc39fmvQKyBorNenyA55DQHB54INQVvQ7ogLgnb3X6uCzzoCc/WgMFdH4YgDqd4neIQDae+UrG008gansIocOZfUqaKeuhEHUr0bOZC2gnfcSCu78yOucYNIY5ynNEE9Qj72a0r1pmxVvUKEKrg6GBDgfjLFX1lI3kba+DseYweXoKUQ0EYTv+U01rifSE2R/E9eKdonuJd+0AV5+vMm2tibh5jpQi+9JE4z1Kt4rZwzJYu7TNx8hEm8ONgtPStTzUdK8zEib1ok8kIrI0+4PjjcqWAKVsZv7WugnUNZQy8aukzcQrTSxAdMY4GbjyRsZXzWPqlefxbSp8shoxSaaKcP81nALrTTZGJPuoTP9Om93cXni7xeJcgjtjOZh/kCrTRGjttqkKqSxXk1ObgLgiD4qMjnRYMetyE42b1mYnPiOB8ozZ/VDPeI4P28GW58hKWFG4LeyRHo59Ahyd+Vp9m3YIYbF/rGG3iK01lPLgkz7aP2aW7RQDP7xla9Quh52hjIGk6KNfxEho/06SPP4lgn+7WjkRZ25xw3gJSe8tUA/5JXM9xBPExjDK9XDnJ+GzmMl5Jwgb5Fn1RvD5rpZZRsofrN4CVX0DKHX/RJ9QLmsk/NqtcB1QDnck8y5NW3zVIMJe4ljDRSPVwteh3nuphOpIjlk/aJvBGsdJFnIfIi7E2+zC+TUL0Q/iSvxttP0+y0yoa8dnJM55dJJa5P9En1mpjHHu5DW0CJeyvfd4XUxOBL9ClxL2KEoeo18SQzXUwnCD+0T+T9I8vdLMEi9hTBb/L3/C451fNH+xQhe9JMk6HXy3EOv0tS9XyhT9HWxEJ2M/N6Ur1vc5+L6YRR/+RtopVrme0+tAX0PD/lK7Qn5fXyUW/6FCH/xH1mXk+q9xYHJa96PiSvVG8fbjP0erLKp6ehevWnL/R6zXzS1OvdxLI0VC9Ewp2oslDszWGQoeo18TjfSNqs+KF9Ur2TuddU9f7Iofzfx4E+1UA+zzr6O92rHWpNNjKKB9NL3PrNeeX1duQedjYiD0fe1WmTR52Mi7zeXZxhqHqNrOKrydX1ukI9fJ9UbyLNbjWKBeT1/sCXeC1N1QuRPn0i7yDWllnsGA9SvQaOZ3m6qlcf36deRi/uoh+BSW0lVL05LE+2rudL8ir25jHVVPXWMjydGW4x0k1eDRmncrcZeUrb1ziC36aveulrn7zeF1jHjmZ1PVVVRrKqHqqXtvZJ9fqxiJ3MFkuoNHVFPclLb+RVGb6dJXzNLHFF3oOMTt/r5cNiwhQFKg+cY0iexttX+Lrbw5FIAzwa0hk6NN4ewBMxVyl3DXm9do5ldf1ULz3t0xLvnbiHHUxV75r6k5eG9oWqdz9jTFVvOcfXV/XSij6p3oWMMWuAS/VeZnq9VS8d3yfVG8hamowa4Boo2jiGR+qtemlEn9J2ZxbR28goa8lZA9f6Ql7S2qfY+wEnmpWm5PWWMrbe52dsQ5K+T2ubLjYkT6r3a6a7+UsdvV4+kvN9irwhrDRb9iOvl2Mwj/mheiFs6r3F0Hg7gPk0mdb1ZvCYq9p4g2SiL/R6KzjGzOupsF/3GW6pKEkCStyLOcbM6+mkgv+t/wy3GElEn8g7jJ/E2sRcDlI9eb01PqleUtoXLvFeQh+zlSsacc/3kTx73yfVC1jJMDPV2+b1El/sGB/Wvi9c4j3MTPUUeb/gjGS2k9YOW+0TecNYYej1Aj7gKJ7xT/Xs57xSvc+wyGyJt3q4DUz3lzzLXUVa7NiXxexhusT7bhb6GnmCnfYpcS/jSFPV+znn16uDGw1W2qep1Ej+zY2TFhtbVBTYzCCe8Zs+m+hroJV9mWc2ZISqN8upXgKbmO1gEX1Svd6s4VBTr/cDTnKC4ElpqjQsok8RcoUhefJ6L3C2i0GvybOYdShCTmCp2RJvqd57DOQFv1XPxvfJ632Ou1xVz2bIUDfjQl7wXfVC1KZ9omwn1nKAmeqprncv4/3pZpRHbdon1bvBkDwdGPc803xogEdDLdEn1TuJJWZ9NFmUTRya5NEN1qg++qR6X+T2Gg/pyoc2yExL9ugGa1RLn4aJPixgZ7OJn+Yri/huNoaMDlRLn1pBt3KQaXlgPdPcaizPvV4+qqNPqnc6p5mNt5qibWI8m3wti3aFaoYORd5BPEpfM6+necZYlvpcmrKatEn1+tPMjqaLHW9haX02ttSG+NGnxF3IJLPE1ZDxLIP4wJ+VK9ERV/tE3hQmGRZFc2zgVN5L86B+O8SLPqneIaw1XK+nSdo4lmRP9eKXDKR6u9BMHzPVE3l3ZJe8eCUDFeTnG9oVqd5zHM27WVS9uNGna23O5jQz1VOJawMn8U42VS9ewSrcxLyO7Yy8Hi5xJ3G3X+v14iLayBue4r2E3qaq952skxdV+xR7yxll6vWe4mhaszXDLUaU6BN5MxllqHoNvMkEPszukNGByr5P5B3CT13726qb0ZTNGW786FNRdDeWsJ2Z6qkgf3MWywOlUD76wiXey4xVbx2Dac1+4grltU+Je6UheSpMvcEEWrLs9fJRLvrCU7xXGB5O2EaO41iR1RluHO2T6u3FfLcT0mLI0Ha+Jr7JiizW9eJWm6V6sILhZl5PBfnHGUFL1r1ePrrSvlD1hpt5PZH3OpOyWRTtGqW1LzzF+0eGy37UAj+hPsd0JYlS0ReeZzvXbNlPeG/GDd2PvFJzXvvtfCJvlZv0ZaqHGwXF0RdubLHbzhce03Vmd5jhFqNQ+6xP8Q43MY9J/1TRdNA5+qR6f8XtxqqnI1kTvXSkfsiPPtnjRtZwhKnXW8MQn04fsEX+Znx1M64yJu9VTnFvOEPLfuJgW/RJ9Uax3GmVxSRNhOXcQdS9Im0llUpGhc2dMlFR5p11RJ9U76+Zb6h66qTN5EFw9RVbRCc6YYTRp3jrwwrD4/dF3kcsZbPbHl2cuvnxnXOzm59xS4TlaXpcwAz2p8Vdj9I5TyyypjNUYnuVy7oUoK23Jy+MfP98MngqIMJd9uFt988k8xa6xD90dUGyklerB8YbrpnahqhbqjQveTtGnr1Dq5k7qAQ1F2az2tUqi7KoyY23B3CH4RLvbYh6+5AMU5SeXwca3ZbrqM9eKwIOZygrSxV5NWT0dad4J3D5bzeBBqoLnIYXocH1vQ4xW+JdPeJEX7rQ5p/BDHPDSAEamMKUUn+ROnw21qEJayx+jw2s590IhiF5+EyfiBvMkOIwa+AJHnC7KeoNn+nTzmJKxZ8U5w4+9CD+7C2vJaR/X2FwYfw10MjT3J+Frcd1hrLjvMIwU/TluJ6PSg/MPdgKLVcZUah/8n05fsb9Xuifz9CcQ/vcO/m/MPrgW7TUOf78HjoEjb9Hc1i+/om+sN7xw574qwgZ5xn5xd/Q6yv+rqPFg/HXbyj+Rrn42zJHCv+l+HuOpT3jb0WIuAu3xV/HTFPxd3Pd9c9/yP8dwxEE4fy3gz7F37P8e4/+VYTumQtvqSlYXRpwTU/8VYT832iOCuNvW5lIWf0cq3virwLCew7PDTs4+VU2NYy+7dLYfw9WT0j/RrC/bEw+fZp/PMGqnviriIDtmVWofaH/u9HR2INyUPyN5VDaO5fIpX+PsNLNhHtQDho4phF0pi+89PXa0k25HuRB84/RjCls0GjgeIqHe+YfFRHQm77F/S3F35yetmUFKMwuZnExffqLtaxOXf/iDFdxfjYJaFXEcr7V2bh0QMbwJhd/afq/OH3eNN9XMcKL9qbIOJe6q0jxt4afMGTLKqbkoXE+zg1EWuES1RuE+6PsoK+ulUm8pUUbpa96ytHC1Qyhl92rVvBRuDOxokA5sQONqa1wKYR25s3quK+r6x2VOcbzqZS2E+TYjpdZFlkujmMfWisqoHoT7ezApfQ1u6+r4KK9ypvxs45LudwRaQGR9ysG8ccOY1d+P6+Q1iinC4ujItq1Ag20MI7Fhqu1A1oZzLptrrjcNXdRxTl9RHlnjbSwHzdtWaJugbBRtC7/4J7umrwqvjXxuFt6Z7OMUs+zmAmdF0naaIJ/UE3kOg4x3I/cyHrOKZzMds/o0x6ViTQ78iy0W6r8Nkfx/MeBPtmV/XiSXUxH3InuEqsCc9/9klefaEeWsqvZYnep3lwWuUX0Behu9IWbub/DF01V77/d0qASxqq7aZ9UbzILzE5h0A6/P3MkL34c6FOEHMhj9K14PlI0BG6GW+ZA7u6UvBpjd2ShKz7YfC7tKPpmuQO5u0/ySvXaTI+mVePsvxhUrmxi8y35AJE31fBoWpH3J04pf3BPd4k+qd4BPEY/I68XHmFxAsvKH1fWPaJPqtePhexk5vVUHricZZWOsOge0Se7soDJpuWBhxhZ+aK97kCfplJncqeh12vgZQbyp9JeLx929FU/NVf3Qv9U1z9T5A1krdmB3OHBD8OiXSVfrlwaD9V9eEGPrPbRWky3Mwvp7aTeAqHqrSk/ZHTALvr60L+GwmQD77Axcqto67t3dmUx40xV70HGuC80wldqE31KoGn8i3Pp1UDn13+PKbFXNoi86Y48GwehyHuF0934HYE8HQNhAaVNU+RObTGkff1jvxF9aV9mjvuwFomrePuQcbweLXEFG/oEnZpRbV9B0Re9zxZC8bET89jOTPXCBrjOR4/SijKmT82Zao9v0uOUfpESxkGPaONf+WzVX1khRN73mRPvAgwbzbBAdOrC2GtjNieakSfV+zVnxV3XbUdfvI9fG5ReR3GF2ZCh9/4Rk93YH0tE7OirFeGJa1Gg8sAAms2McrinbyZPxL9e1I6+WN9aDQgV9jb2Nos9qd5ibo5PnlVVNk1I9S5itGkr6MUtDfDYAmQXfelA5A3nUrMhQ47zHcZWe19XtuiT6u3JXFPVyzGD9dUkbmgAsoPwaNo72MtU9eazMI5R7ows0Se7cj4jTVXvGWZUrup1jezQpyUSw7jKTPVU4NrARN6NNdvJaPRpyNiDeWZ3s6o8kOMsXqhW9UJkI/rCOfE8U9Vr5Ebuq9QKqgS7ikuSUOxdybFmiSuj/DizYtcXi5CF6NOQMZRLzMZblQfeYqrFfV3+06fIG8C8LUWq2iHVa2cav6pN9bKhfVK97VjA3mYNcJV0r2dJraoXwnftk125khGmqvcol1RvlLNkm0Xescw2Vb1XmGB3xaPP2ifV+wx3Gqqerh+YxKu1zDOyEn1Svd40s6eh6jVwBY9YDBkd8Ff7lLjXubtUbd6jvN7D2gFuWdj1NXlF3vH8s9mQEe4An+jaqbGLolkrGYQX7dmq3mZO5g92quev71PDqDeL2N1M9bQO4Rv8RxXN+ArwMXmlTtdwpFldT0b5AW4ptSuoVvhHn1RvHDPMVE/k/YIpcTu40eAbfVK9/bithgUfnaGq3mamsjHqmql48Is+qd723E1/U9X7utsBHnnZTxz4RZ86aVcz0FT1vssCqxluMXyiT6fHfI0LTFXvfzjTqZ6h18uHP/TpSLf9udNta4m21qU8RNhGTuH9ZFTPN9+3me25h/6mB9acx8+TUj3f6Gvhcg4wK01phjuv9A5wS9hMx2uFjgo51mw/WngX+tOcZz1FK4Yf9Enrdq31O9gKNcDfZDIfJKl6viWvXSVEg8/0Whvg0eDPyFvtsvJC6OyWW/heskNGB/yhzwYaMp5kdnJGuTO6F30qiv6esbxvKAVl4cfQYYNwL+TZvJpW7GVliVA0KHHn8GB65HUn+kTej7nMthVUCd1F+6R6rzGezWmpnm++rxbIM7Ywxe2FTGt/iUP3iD7F3rWsSsfr5aM70KcZ7g+5Ks0ho/vYZkXebzjVlUQTKop2jaxHnwhrYSIb01a97qF9aoBfEm8HuCWyHX3hxQ/X1yfysj7ySvVe4owajtCpGdmNPqne+4znjWTWD0RDdunTDvCLeKZ+iZvl5NUMdwE30zuZ1QNRkc3ok+o9z7musV5XZJE+qd4mJvNe7DOvzJFF+qR65/JsfVUvq7ZZS8Vvpzn98kApZC36dEbb08yufS+kDbJFnxY7vsFkNtWyA9wS2aJPV9+el04DPBqyRJ+83k0sqUddrytkhz55vTVuB3iq5fjyyAp9WrfyOlP50BfVy5JxUQO8nbP5jQ9eLx/ZiD7V9a7jAZ9ULzvRpyHjIS73LfKyUXEJG+BT7XaAW8L35FX3rJXT+L2Psef/URDhYcCr451nmx78jj6Rd5/bAZ7Ilqra4TN9YQM8PAw49QZ4NPhLnwj7kAlsSH59fPXwlz41wGfxpB91vazNeWWUl7kd4J6qXgg/1zaHd4CfVdNFKKnAx+QNDwPWxQ9eVVdKwUf6wnMv1AD3OnFtJ21W1kKJey93+TnLKIRd9Gk7s87oqQ0i71m/vV4yBSs1rXs5i9tWdT1YeyHfZiKbfPZ6+bC7KasfQxnNID7tnl7zhPAGmDhQ7I3n3iyoXgg7+kIM4GBGM5Q93f9J+qOfTKAG+FzOzA55lvQp1sJdZdraPIShHMOAGCQq8v6To2ipxxLvamEdfWHChoZjNwYxlkH8xdZ07joSNeT8mcN4yX+vl4z2dXrWPBI/xdGM4Qg+WZZExd4YlmcpcZPQvq5I3JMjOZHDt0RioSaKvDnM9LUo2jWsk7cY+Zr4lwzkRIZsuRGwg0SR9yjDneGp1TemjOTpCyHV6yBnL0YwlMHsvGVgaeRVDuOVbKleiLTo2/JqeaPzXgxnJF9id1oZxYqsqV496NsWiR0W5285jo3cmsXIE/4fScdD31RTVfoAAAAASUVORK5CYII=';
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
  function noiseSrc(t, dur) { var s = AC.createBufferSource(); s.buffer = nbuf; s.start(t, Math.random()); if (dur < 1.9) s.stop(t + dur); return s; }
  function sndLaunch(x, W, dur, whistle, heavy) {
    if (!soundOn || !AC) return; var t = AC.currentTime, o = out(x, W);
    // départ : "pouf" du mortier
    var thump = AC.createOscillator(), tg = AC.createGain(); thump.frequency.setValueAtTime(heavy ? 120 : 165, t); thump.frequency.exponentialRampToValueAtTime(heavy ? 34 : 48, t + 0.18);
    tg.gain.setValueAtTime(heavy ? 1.0 : 0.6, t); tg.gain.exponentialRampToValueAtTime(0.001, t + 0.22); thump.connect(tg); tg.connect(o); thump.start(t); thump.stop(t + 0.25);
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

  function sndSalute(x, W, k) { // le gros BOUM
    if (!soundOn || !AC) return; k = k || 1; var t = AC.currentTime + 0.05, o = out(x, W);
    var c = noiseSrc(t, 0.12), hp = AC.createBiquadFilter(), cg = AC.createGain(); hp.type = 'highpass'; hp.frequency.value = 900;
    cg.gain.setValueAtTime(2.2 * k, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.12); c.connect(hp); hp.connect(cg); cg.connect(o);
    var n = noiseSrc(t, 5), lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(7000, t); lp.frequency.exponentialRampToValueAtTime(90, t + 3.5);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(2.6 * k, t + 0.008); g.gain.exponentialRampToValueAtTime(0.001, t + 1.5 + 3 * k); n.connect(lp); lp.connect(g); g.connect(o);
    [60, 42].forEach(function (f, i) { var b = AC.createOscillator(), bg = AC.createGain(); b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(20, t + 2.2);
      bg.gain.setValueAtTime((i ? 1.4 : 2) * k, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 2.4); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 2.5); });
  }
  function sndSizzle(x, W, dur) { // scintillement prolongé des formes
    if (!soundOn || !AC) return; var o = out(x, W), t0 = AC.currentTime + 0.3;
    for (var i = 0; i < dur * 38; i++) { var tt = t0 + Math.random() * dur, s = noiseSrc(tt, 0.03), f = AC.createBiquadFilter(), sg = AC.createGain();
      f.type = 'bandpass'; f.frequency.value = rnd(3000, 8000); f.Q.value = 2; sg.gain.setValueAtTime(rnd(0.05, 0.22), tt); sg.gain.exponentialRampToValueAtTime(0.001, tt + 0.025); s.connect(f); f.connect(sg); sg.connect(o); }
  }
  function sndCandle(x, W) { // "pof" d'une chandelle romaine + grésillement
    if (!soundOn || !AC) return; var t = AC.currentTime, o = out(x, W);
    var n = noiseSrc(t, 0.15), bp = AC.createBiquadFilter(), g = AC.createGain(); bp.type = 'bandpass'; bp.frequency.value = rnd(380, 650); bp.Q.value = 1.2;
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12); n.connect(bp); bp.connect(g); g.connect(o);
    var b = AC.createOscillator(), bg = AC.createGain(); b.frequency.setValueAtTime(rnd(140, 190), t); b.frequency.exponentialRampToValueAtTime(60, t + 0.1);
    bg.gain.setValueAtTime(0.5, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.12); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 0.14);
    var f = noiseSrc(t, 0.9), hp = AC.createBiquadFilter(), fg = AC.createGain(); hp.type = 'highpass'; hp.frequency.value = 4200;
    fg.gain.setValueAtTime(0.06, t); fg.gain.exponentialRampToValueAtTime(0.001, t + 0.9); f.connect(hp); hp.connect(fg); fg.connect(o);
  }
  function sndCake(x, W) { // départ sec d'un tube de batterie (mortier)
    if (!soundOn || !AC) return; var t = AC.currentTime, o = out(x, W);
    var b = AC.createOscillator(), bg = AC.createGain(); b.frequency.setValueAtTime(rnd(200, 250), t); b.frequency.exponentialRampToValueAtTime(65, t + 0.09);
    bg.gain.setValueAtTime(0.55, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.11); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 0.12);
    var n = noiseSrc(t, 0.08), bp = AC.createBiquadFilter(), g = AC.createGain(); bp.type = 'bandpass'; bp.frequency.value = rnd(800, 1100); bp.Q.value = 1;
    g.gain.setValueAtTime(0.45, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07); n.connect(bp); bp.connect(g); g.connect(o);
  }
  function sndReport(x, W, k, delay) { // détonation sèche (petits calibres, salves)
    if (!soundOn || !AC) return; var t = AC.currentTime + (delay || 0), o = out(x, W);
    var c = noiseSrc(t, 0.06), hp = AC.createBiquadFilter(), cg = AC.createGain(); hp.type = 'highpass'; hp.frequency.value = 1500;
    cg.gain.setValueAtTime(1.1 * k, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.05); c.connect(hp); hp.connect(cg); cg.connect(o);
    var n = noiseSrc(t, 0.7), lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(rnd(5000, 7000), t); lp.frequency.exponentialRampToValueAtTime(350, t + 0.35);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1.0 * k, t + 0.004); g.gain.exponentialRampToValueAtTime(0.001, t + 0.55); n.connect(lp); lp.connect(g); g.connect(o);
    var b = AC.createOscillator(), bg = AC.createGain(); b.frequency.setValueAtTime(rnd(120, 150), t); b.frequency.exponentialRampToValueAtTime(45, t + 0.25);
    bg.gain.setValueAtTime(0.6 * k, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.3); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 0.32);
  }
  function sndMine(x, W) { // "vrooomp" d'une mine au sol
    if (!soundOn || !AC) return; var t = AC.currentTime, o = out(x, W);
    var n = noiseSrc(t, 1.2), lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(2200, t); lp.frequency.exponentialRampToValueAtTime(200, t + 0.7);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1.2, t + 0.025); g.gain.exponentialRampToValueAtTime(0.001, t + 1.0); n.connect(lp); lp.connect(g); g.connect(o);
    var b = AC.createOscillator(), bg = AC.createGain(); b.frequency.setValueAtTime(75, t); b.frequency.exponentialRampToValueAtTime(30, t + 0.5);
    bg.gain.setValueAtTime(1, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.6); b.connect(bg); bg.connect(o); b.start(t); b.stop(t + 0.62);
  }
  function sndCrackle(x, W, n, t0, spread, loud) { // crépitement "œufs de dragon"
    if (!soundOn || !AC) return; var o = out(x, W);
    for (var i = 0; i < n; i++) { var tt = AC.currentTime + t0 + Math.random() * spread, s = noiseSrc(tt, 0.025), f = AC.createBiquadFilter(), sg = AC.createGain();
      f.type = 'bandpass'; f.frequency.value = rnd(1400, 5200); f.Q.value = 0.8; sg.gain.setValueAtTime(rnd(0.3, 0.85) * loud, tt); sg.gain.exponentialRampToValueAtTime(0.001, tt + 0.022); s.connect(f); f.connect(sg); sg.connect(o); }
  }
  function sndHum(x, W, dur, delay) { // tourbillons qui sifflent
    if (!soundOn || !AC) return; var t = AC.currentTime + delay, o = out(x, W);
    var w = AC.createOscillator(), g = AC.createGain(), lfo = AC.createOscillator(), lg = AC.createGain(); w.type = 'triangle';
    w.frequency.setValueAtTime(rnd(480, 620), t); w.frequency.linearRampToValueAtTime(rnd(820, 1000), t + dur);
    lfo.frequency.value = rnd(18, 28); lg.gain.value = 70; lfo.connect(lg); lg.connect(w.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    w.connect(g); g.connect(o); w.start(t); lfo.start(t); w.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  }

  function sndHiss(x, W, dur, lvl) { // fontaines, chute du Niagara
    if (!soundOn || !AC) return; var t = AC.currentTime, o = out(x, W);
    var n = noiseSrc(t, Math.min(1.9, dur)), bp = AC.createBiquadFilter(), g = AC.createGain(); bp.type = 'bandpass'; bp.frequency.value = 3200; bp.Q.value = 0.6;
    n.loop = true; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(lvl, t + 0.3); g.gain.setValueAtTime(lvl, t + dur - 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.stop(t + dur + 0.05); n.connect(bp); bp.connect(g); g.connect(o);
    sndCrackle(x, W, Math.round(dur * 10), 0.2, dur, 0.35);
  }

  /* ===================== MUSIQUE ET PUBLIC (synthétisés) ===================== */
  var mBus = null;
  function bus() {
    if (mBus || !AC) return mBus; mBus = AC.createGain(); mBus.gain.value = 0.55; mBus.connect(master);
    var mw = AC.createGain(); mw.gain.value = 0.25; mBus.connect(mw); mw.connect(wet); return mBus;
  }
  function env(g, t, a, v, d) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function mOsc(type, f, t, dur, dest) { var o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(dest); o.start(t); o.stop(t + dur + 0.05); return o; }
  var Mx = {
    pad: function (fs, t, dur, vol, cut) { var b = bus(); if (!b) return;
      var lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.value = cut || 1300; lp.Q.value = 0.4; lp.connect(g); g.connect(b);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.6, dur * 0.3)); g.gain.setValueAtTime(vol, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.9);
      fs.forEach(function (f) { [-8, 8].forEach(function (c) { var o = mOsc('sawtooth', f, t, dur + 1, lp); o.detune.value = c; }); }); },
    bell: function (f, t, vol) { var b = bus(); if (!b) return; var g = AC.createGain(); g.connect(b); env(g, t, 0.005, vol, 1.5); mOsc('sine', f, t, 1.6, g); var g2 = AC.createGain(); g2.connect(b); env(g2, t, 0.005, vol * 0.3, 0.8); mOsc('sine', f * 2.01, t, 0.9, g2); },
    arp: function (f, t, vol) { var b = bus(); if (!b) return; var lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.connect(g); g.connect(b); env(g, t, 0.005, vol, 0.22); mOsc('square', f, t, 0.3, lp); },
    bass: function (f, t, dur, vol) { var b = bus(); if (!b) return; var lp = AC.createBiquadFilter(), g = AC.createGain(); lp.type = 'lowpass'; lp.frequency.value = 380; lp.connect(g); g.connect(b); env(g, t, 0.015, vol, dur); mOsc('sawtooth', f, t, dur + 0.1, lp); },
    kick: function (t, vol) { var b = bus(); if (!b) return; var g = AC.createGain(); g.connect(b); env(g, t, 0.002, vol, 0.34); var o = mOsc('sine', 160, t, 0.4, g); o.frequency.exponentialRampToValueAtTime(42, t + 0.14); },
    tom: function (t, vol) { var b = bus(); if (!b) return; var g = AC.createGain(); g.connect(b); env(g, t, 0.002, vol, 0.3); var o = mOsc('sine', 115, t, 0.35, g); o.frequency.exponentialRampToValueAtTime(68, t + 0.25); },
    noise: function (t, dur, type, f, q, vol) { var b = bus(); if (!b) return; var n = noiseSrc(t, dur + 0.05), fl = AC.createBiquadFilter(), g = AC.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; n.connect(fl); fl.connect(g); g.connect(b); env(g, t, 0.002, vol, dur); },
    snare: function (t, vol) { Mx.noise(t, 0.17, 'highpass', 1500, 0.7, vol); var b = bus(); if (!b) return; var g = AC.createGain(); g.connect(b); env(g, t, 0.002, vol * 0.6, 0.08); mOsc('triangle', 190, t, 0.1, g); },
    clap: function (t, vol) { for (var i = 0; i < 3; i++) Mx.noise(t + i * 0.011, 0.11, 'bandpass', 1250, 1.2, vol); },
    hat: function (t, vol) { Mx.noise(t, 0.035, 'highpass', 8000, 0.7, vol); },
    crash: function (t, vol) { Mx.noise(t, 1.9, 'highpass', 4500, 0.5, vol); },
    riser: function (t, dur, vol) { var b = bus(); if (!b) return; var n = noiseSrc(t, Math.min(dur, 1.85)), fl = AC.createBiquadFilter(), g = AC.createGain(); if (dur >= 1.9) { n.loop = true; n.stop(t + dur); }
      fl.type = 'bandpass'; fl.Q.value = 1.4; fl.frequency.setValueAtTime(450, t); fl.frequency.exponentialRampToValueAtTime(7000, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.05); n.connect(fl); fl.connect(g); g.connect(b); }
  };
  // progression la-mineur épique : Am - F - C - G
  var CH = [[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]], ROOT = [55, 43.65, 65.41, 49];
  function Music(sectionAt) {
    var step = 0.15, next = null, crashAt = {};
    this.update = function (T) {
      if (!soundOn || !AC) return;
      if (next === null) next = Math.max(0, Math.ceil(T / step));
      while (next * step < T + 0.25) {
        var t = next * step, at = AC.currentTime + Math.max(0, t - T), s = next, sb = s % 16, bar = Math.floor(s / 16), ch = CH[bar % 4], rt = ROOT[bar % 4], sec = sectionAt(t);
        if (sec === 'a1') {
          if (sb === 0) Mx.pad(ch, at, 2.4, 0.04);
          if ((sb === 0 || sb === 6 || sb === 10) && Math.random() < 0.75) Mx.bell(ch[Math.floor(Math.random() * 3)] * 2, at, 0.05);
        } else if (sec === 'a2') {
          if (sb === 0) Mx.pad(ch, at, 2.4, 0.045);
          if (sb === 0 || sb === 8) { Mx.bass(rt * 2, at, 0.6, 0.15); Mx.kick(at, 0.42); }
          if (t > 52 && sb % 2 === 0) Mx.arp(ch[(sb / 2) % 3] * 2, at, 0.03);
          if (t > 62 && sb % 4 === 2) Mx.hat(at, 0.05);
        } else if (sec === 'a3' || sec === 'final') {
          var big = sec === 'final';
          if (!crashAt[sec]) { crashAt[sec] = 1; Mx.crash(at, 0.22); Mx.kick(at, 0.6); }
          if (sb === 0) Mx.pad(ch, at, 2.4, big ? 0.055 : 0.05, 1700);
          if (sb % 2 === 0) Mx.bass(rt * 2, at, 0.25, 0.15);
          if (sb % 4 === 0) Mx.kick(at, big ? 0.55 : 0.5);
          if (sb === 4 || sb === 12) { Mx.snare(at, 0.2); if (big) Mx.clap(at, 0.16); }
          Mx.hat(at, sb % 2 ? 0.025 : 0.04);
          Mx.arp(ch[s % 3] * (sb < 8 ? 2 : 4), at, 0.026);
          if (big && sb === 0 && bar % 4 === 0) Mx.crash(at, 0.16);
        } else if (sec === 'roll') {
          var u = Math.min(1, (t - 104.5) / 2.5); Mx.tom(at, 0.12 + u * 0.4); if (u > 0.5) Mx.tom(at + 0.075, 0.1 + u * 0.35);
        } else if (sec === 'logo') {
          if (sb === 0 && bar % 2 === 0) Mx.pad(ch, at, 4.8, 0.07, 1100);
          if (sb % 4 === 0) Mx.bell(ch[(s / 4) % 3] * 4, at, 0.035);
          if (sb === 0) Mx.kick(at, 0.45);
        }
        next++;
      }
    };
    this.hit = function (chord, vol, dur) { if (!soundOn || !AC) return; var at = AC.currentTime + 0.02; Mx.crash(at, 0.28); Mx.kick(at, 0.7); Mx.pad(chord, at, dur, vol, 1500); Mx.bass(chord[0] / 2, at, dur * 0.6, 0.18); };
    this.riser = function (dur, vol) { if (!soundOn || !AC) return; Mx.riser(AC.currentTime + 0.02, dur, vol); };
  }

  var lastOoh = 0;
  function crowdVoices(n, t, f0, f1, form, level, dur) {
    var b = master, o = out(rnd(0, 1), 1);
    for (var i = 0; i < n; i++) {
      var v = AC.createOscillator(), f = rnd(f0, f1), g = AC.createGain(), bp1 = AC.createBiquadFilter(), bp2 = AC.createBiquadFilter(), st = t + rnd(0, 0.25);
      v.type = 'sawtooth'; v.frequency.setValueAtTime(f, st); v.frequency.linearRampToValueAtTime(f * rnd(1.08, 1.2), st + 0.4); v.frequency.linearRampToValueAtTime(f * rnd(0.85, 0.95), st + dur);
      bp1.type = 'bandpass'; bp1.frequency.value = form[0]; bp1.Q.value = 5; bp2.type = 'bandpass'; bp2.frequency.value = form[1]; bp2.Q.value = 7;
      v.connect(bp1); v.connect(bp2); bp1.connect(g); bp2.connect(g); g.connect(o);
      g.gain.setValueAtTime(0.0001, st); g.gain.linearRampToValueAtTime(level, st + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
      v.start(st); v.stop(st + dur + 0.05);
    }
  }
  function crowdOoh() { // « ooooh ! »
    if (!soundOn || !AC) return; var now = AC.currentTime; if (now - lastOoh < 2.5) return; lastOoh = now;
    crowdVoices(12, now + 0.15, 110, 260, [330, 820], 0.035, 1.9);
  }
  function crowdCheer(level, dur) { // acclamations
    if (!soundOn || !AC) return; var t = AC.currentTime + 0.1;
    crowdVoices(14, t, 170, 380, [720, 1200], 0.03 * level, dur);
    var n = noiseSrc(t, Math.min(dur, 1.85)), bp = AC.createBiquadFilter(), g = AC.createGain(), o = out(0.5, 1); if (dur >= 1.9) { n.loop = true; n.stop(t + dur); }
    bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.6; n.connect(bp); bp.connect(g); g.connect(o);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.16 * level, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  function applause(dur, level) { // applaudissements
    if (!soundOn || !AC) return; var t0 = AC.currentTime + 0.2, n = Math.round(dur * 110);
    for (var i = 0; i < n; i++) { var tt = t0 + dur * Math.pow(Math.random(), 1.5), s = noiseSrc(tt, 0.015), f = AC.createBiquadFilter(), g = AC.createGain(), p = AC.createStereoPanner ? AC.createStereoPanner() : null;
      f.type = 'bandpass'; f.frequency.value = rnd(900, 2600); f.Q.value = 1.4; g.gain.setValueAtTime(rnd(0.05, 0.16) * level, tt); g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.014);
      s.connect(f); f.connect(g); if (p) { p.pan.value = rnd(-0.9, 0.9); g.connect(p); p.connect(master); } else g.connect(master); }
  }
  function sndTick(last) { // compte à rebours
    if (!soundOn || !AC) return; var t = AC.currentTime + 0.01; Mx.tom(t, last ? 0.7 : 0.45); Mx.noise(t, 0.05, 'highpass', 3000, 0.7, 0.12);
  }

  /* ===================== MOTEUR DE FEUX ===================== */
  function Show(canvas, night) {
    var ctx = canvas.getContext('2d'), W = 0, H = 0, GY = 0, mob = false, dpr = Math.min(window.devicePixelRatio || 1, night ? (window.innerWidth < 700 ? 1.5 : 2) : 1.5);
    var light = { v: 0, r: 255, g: 220, b: 180 }; this.light = light; this.canvas = canvas;
    this.dpr = function () { return dpr; }; this.GY = function () { return GY; };
    function addLight(c, a) { if (!night) return; var n = parseInt(c.slice(1), 16), w = a / (light.v + a + 1e-6); light.r = Math.round(light.r + ((n >> 16) - light.r) * w); light.g = Math.round(light.g + ((n >> 8 & 255) - light.g) * w); light.b = Math.round(light.b + ((n & 255) - light.b) * w); light.v = Math.min(1, light.v + a); }
    this.addLight = addLight;
    var rockets = [], parts = [], smoke = [], flashes = [], glows = [], tasks = [], emitters = [], clock = 0, self = this, last = 0, alive = true, screenFlash = 0;
    function size() { W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight; mob = W < 700; GY = night ? Math.round(H * (mob ? 0.83 : 0.79)) : H; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (night) { ctx.fillStyle = '#04050b'; ctx.fillRect(0, 0, W, H); } }
    size(); window.addEventListener('resize', size);
    var BRIGHT = [['#ffd56b', '#fff4cf'], ['#ff3b4e', '#ffd0d6'], ['#3cff8f', '#d6ffe7'], ['#4fa3ff', '#dceeff'], ['#c46bff', '#f2ddff'], ['#ff8a2a', '#ffe0c2'], ['#ffffff', '#ffd56b'], ['#ff4fb8', '#ffe1f3'], ['#2BC26B', '#ffffff']];
    var DEEP = [['#D4A017', '#B5121B'], ['#B5121B', '#D4A017'], ['#1F9D55', '#D4A017'], ['#2563EB', '#E0A800'], ['#9333EA', '#E11D48'], ['#E11D48', '#F59E0B']];
    var PAL = night ? BRIGHT : DEEP, CAP = night ? 6500 : 1500, fps = 60;
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    function SC() { return Math.min(1.25, Math.max(0.62, H / 860)) * (W < 700 ? 0.8 : 1); }
    function hexA(c, a) { var n = parseInt(c.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
    this.W = function () { return W; };
    this.H = function () { return H; };
    this.after = function (d, fn) { tasks.push({ t: clock + d, fn: fn }); };
    function add(p) { if (p.form || parts.length < CAP) parts.push(p); }

    /* --- bombes (mortiers) --- */
    this.launch = function (x, o) {
      o = o || {};
      if (x == null) {
        if (!night) { var g = (W - 1180) / 2; x = g > 120 ? (Math.random() < 0.5 ? rnd(30, g - 30) : rnd(W - g + 30, W - 30)) : rnd(W * 0.1, W * 0.9); }
        else x = rnd(W * 0.08, W * 0.92);
      }
      var sz = o.size || (o.big ? 'big' : 'normal'), small = sz === 'small';
      var ty = o.ty != null ? o.ty : small ? rnd(H * 0.3, H * 0.56) : sz === 'mega' ? rnd(H * 0.1, H * 0.22) : night ? rnd(H * 0.12, H * 0.42) : rnd(H * 0.15, H * 0.45);
      var dur = o.dur || (small ? rnd(0.55, 0.8) : rnd(1.0, 1.6) * (night ? 1 : 0.85));
      var tx = o.tx != null ? o.tx : x + (o.ang ? Math.tan(o.ang) * (GY - ty) : rnd(-50, 50));
      rockets.push({ x: x, y: GY + 5, sx: x, sy: GY + 5, tx: tx, ty: ty, t: 0, dur: dur, o: { type: o.type, size: sz, pal: o.pal }, wob: rnd(0, 6.28), small: small, cb: o.cb });
      if (night) glows.push({ x: x, life: 0, a: small ? 0.3 : 0.55, c: '#ffb36b' });
      if (small) sndCake(x, W); else sndLaunch(x, W, dur, o.whistle != null ? o.whistle : Math.random() < 0.3, sz === 'big' || sz === 'mega');
    };

    /* --- comètes : chandelles romaines, mines --- */
    function comet(x, y, vx, vy, c, max, tc, sz) { add({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, life: 0, max: max, c: c, drag: 0.995, g: 0.09, sz: sz || 3, tr: true, comet: true, tc: tc || '#ffd9a0' }); }
    function vFor(h) { return Math.sqrt(2 * 0.09 * h) * 1.12; }
    this.candle = function (fx, ang, n, gap, pals) {
      var x = W * fx;
      for (var i = 0; i < n; i++) (function (i) { self.after(i * gap, function () {
        var h = H * rnd(0.42, 0.66), v = vFor(h), a = -Math.PI / 2 + ang + rnd(-0.04, 0.04), pal = pals ? pals[i % pals.length] : pick(PAL);
        comet(x, GY - 2, Math.cos(a) * v, Math.sin(a) * v, pal[0], v / 0.09 / 60 * 0.92, pal[1], 3.2 * SC());
        flashes.push({ x: x, y: GY - 8, r: 80, life: 0.12, c: pal[0] }); glows.push({ x: x, life: 0, a: 0.5, c: pal[0] });
        sndCandle(x, W);
      }); })(i);
    };
    this.mine = function (fx, pal) {
      var x = W * fx; pal = pal || pick(PAL);
      for (var i = 0; i < 36; i++) { var h = H * rnd(0.14, 0.5), v = vFor(h), a = -Math.PI / 2 + rnd(-0.42, 0.42); comet(x, GY - 2, Math.cos(a) * v, Math.sin(a) * v, Math.random() < 0.7 ? pal[0] : pal[1], v / 0.09 / 60 * rnd(0.55, 0.95), pal[1], 2.4 * SC()); }
      flashes.push({ x: x, y: GY - 20, r: 230, life: 0, c: pal[0] }); addLight(pal[0], 0.35); glows.push({ x: x, life: 0, a: 0.95, c: pal[0] });
      for (var s = 0; s < 4; s++) smoke.push({ x: x + rnd(-40, 40), y: GY - rnd(10, 60), r: rnd(40, 70), life: 0, max: rnd(3, 5) });
      sndMine(x, W); sndCrackle(x, W, 24, 0.55, 1.1, 0.55);
    };
    /* --- batteries (compacts) : rafales de petits mortiers --- */
    this.cake = function (fx, n, gap, mode, types, pal) {
      var x = W * fx;
      for (var i = 0; i < n; i++) (function (i) { self.after(i * gap, function () {
        var ang = mode === 'fan' ? -0.42 + 0.84 * (i / Math.max(1, n - 1)) : mode === 'zip' ? (i % 2 ? 0.28 : -0.28) : mode === 'vee' ? (i % 2 ? 1 : -1) * 0.12 * (1 + (i % 4)) : rnd(-0.05, 0.05);
        if (types === 'comet') { var p2 = pal || pick(PAL), v = vFor(H * rnd(0.32, 0.5)), a = -Math.PI / 2 + ang; comet(x, GY - 2, Math.cos(a) * v, Math.sin(a) * v, p2[0], v / 0.09 / 60 * 0.9, p2[1], 2.6 * SC()); sndCake(x, W); glows.push({ x: x, life: 0, a: 0.35, c: p2[0] }); }
        else self.launch(x + rnd(-5, 5), { size: 'small', ang: ang, type: pick(types), pal: pal });
      }); })(i);
    };
    /* --- marrons d'air (salves blanches qui claquent) --- */
    this.titanium = function (fx, fy) {
      var x = W * fx, y = H * fy; screenFlash = Math.max(screenFlash, 0.08); addLight('#ffffff', 0.3);
      flashes.push({ x: x, y: y, r: 320 * SC(), life: -0.03, c: '#ffffff' });
      for (var i = 0; i < 60; i++) { var a = rnd(0, 6.283), v = rnd(4, 10) * SC(); add({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rnd(0.25, 0.55), c: '#ffffff', drag: 0.9, g: 0.03, sz: 2, tr: true, glitter: true }); }
      sndReport(x, W, 1.6, 0.03);
    };

    this.salute = function (k) {
      k = k || 1; var x = W / 2, y = H * 0.42; screenFlash = Math.max(screenFlash, k); addLight('#ffffff', k); if (self.onBig) self.onBig(2);
      flashes.push({ x: x, y: y, r: Math.max(W, H) * 0.8 * k, life: -0.05, c: '#fff' });
      for (var i = 0; i < 420 * k; i++) { var a = rnd(0, 6.283), v = rnd(3, 13) * Math.sqrt(k); add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rnd(0.5, 1.3), c: Math.random() < 0.5 ? '#ffffff' : '#fff2b0', drag: 0.93, g: 0.04, sz: 2.6, tr: true, glitter: true, px: x, py: y }); }
      for (var j = 0; j < 10 * k; j++) smoke.push({ x: x + rnd(-120, 120), y: y + rnd(-80, 80), r: rnd(60, 120), life: 0, max: rnd(4, 6) });
      sndSalute(x, W, k);
    };

    /* --- fontaines au sol et chute du Niagara --- */
    this.fountain = function (fx, dur, pal) { var x = W * fx; emitters.push({ kind: 'fountain', x: x, life: 0, dur: dur, pal: pal || ['#ffcf5a', '#fff2c0'] }); sndHiss(x, W, dur, 0.12); };
    this.niagara = function (dur) { emitters.push({ kind: 'niagara', life: 0, dur: dur }); sndHiss(W / 2, W, dur, 0.18); };

    /* --- formes tirées par des fusées (logo, texte, doigt) --- */
    function mask(draw) { var oc = document.createElement('canvas'); oc.width = Math.floor(W); oc.height = Math.floor(H); draw(oc.getContext('2d'), oc.width, oc.height); return oc; }
    function sample(oc, step, colorAt) {
      var w = oc.width, h = oc.height, data = oc.getContext('2d').getImageData(0, 0, w, h).data, pts = [];
      var A = function (x, y) { return (x < 0 || y < 0 || x >= w || y >= h) ? 0 : data[(y * w + x) * 4 + 3]; };
      for (var yy = 0; yy < h; yy += step) for (var xx = 0; xx < w; xx += step) if (A(xx, yy) > 128) {
        var edge = A(xx - step, yy) < 128 || A(xx + step, yy) < 128 || A(xx, yy - step) < 128 || A(xx, yy + step) < 128;
        pts.push({ x: xx, y: yy, c: colorAt(xx, edge) });
      }
      return pts;
    }
    function kmeans(pts, k) {
      var srt = pts.slice().sort(function (a, b) { return a.x - b.x; }), C = [];
      for (var i = 0; i < k; i++) { var q = srt[Math.floor((i + 0.5) / k * srt.length)]; C.push({ x: q.x, y: q.y }); }
      for (var it = 0; it < 8; it++) {
        var S = C.map(function () { return { x: 0, y: 0, n: 0 }; });
        pts.forEach(function (p) { var bi = 0, bd = 1e12; for (var j = 0; j < k; j++) { var d = (p.x - C[j].x) * (p.x - C[j].x) + (p.y - C[j].y) * (p.y - C[j].y); if (d < bd) { bd = d; bi = j; } } p.g = bi; S[bi].x += p.x; S[bi].y += p.y; S[bi].n++; });
        C = C.map(function (c, j) { return S[j].n ? { x: S[j].x / S[j].n, y: S[j].y / S[j].n } : c; });
      }
      return k;
    }
    // chaque groupe de points = une fusée qui monte et dessine sa partie en explosant
    function shapeRockets(pts, k, holdBase, gap, step, pal) {
      var groups = []; for (var i = 0; i < k; i++) groups.push([]);
      pts.forEach(function (p) { groups[p.g].push(p); });
      groups = groups.filter(function (g) { return g.length; });
      groups.sort(function (a, b) { return a.reduce(function (s, p) { return s + p.x; }, 0) / a.length - b.reduce(function (s, p) { return s + p.x; }, 0) / b.length; });
      var nG = groups.length, sz = Math.max(1.3, step * 0.42);
      groups.forEach(function (g, gi) {
        var cx = 0, cy = 0; g.forEach(function (p) { cx += p.x; cy += p.y; }); cx /= g.length; cy /= g.length;
        var hold = holdBase + (nG - 1 - gi) * gap;
        self.after(gi * gap, function () {
          self.launch(cx + rnd(-30, 30), { tx: cx, ty: cy, dur: 1.15, whistle: gi % 3 === 0, size: 'big', cb: function (bx, by) {
            g.forEach(function (p) { var a = rnd(0, 6.283), r0 = rnd(0, 8); add({ form: true, sx: bx + Math.cos(a) * r0, sy: by + Math.sin(a) * r0, x: bx, y: by, px: bx, py: by, tx: p.x + rnd(-1, 1), ty: p.y + rnd(-1, 1), ft: 0, delay: rnd(0, 0.12), hold: hold + rnd(0, 0.5),
              c: p.c, sz: sz, life: 0, max: 2, drag: 0.97, g: 0.02, vx: 0, vy: 0, tr: true, glitter: true, gold: false }); });
            for (var j = 0; j < 40; j++) { var a2 = rnd(0, 6.283), v = rnd(2, 6); add({ x: bx, y: by, px: bx, py: by, vx: Math.cos(a2) * v, vy: Math.sin(a2) * v, life: 0, max: rnd(0.4, 0.9), c: pal || '#ffffff', drag: 0.93, g: 0.04, sz: 1.8, tr: true, glitter: true }); }
            flashes.push({ x: bx, y: by, r: 220 * SC(), life: 0, c: '#ffffff' }); addLight('#eafff2', 0.5);
            for (var s2 = 0; s2 < 3; s2++) smoke.push({ x: bx + rnd(-40, 40), y: by + rnd(-30, 30), r: rnd(30, 60), life: 0, max: rnd(3, 5) });
            sndBurst(bx, W, 0.85, true, rnd(0.08, 0.2));
          } });
        });
      });
      self.after((nG - 1) * gap + 1.4, function () { sndSizzle(W / 2, W, holdBase); if (self.onShape) self.onShape(); });
    }
    this.rocketText = function (str, holdBase, gap, colorFn) {
      var fs = 0, x0 = 0, bounds = [];
      var oc = mask(function (o, w, h) {
        fs = Math.min(h * 0.26, (w * 0.9) / (str.length * 0.6)); o.font = '400 ' + fs + 'px Anton, Impact, "Arial Narrow", sans-serif'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#fff'; o.fillText(str, w / 2, h * 0.42);
        x0 = w / 2 - o.measureText(str).width / 2; for (var i = 1; i <= str.length; i++) bounds.push(x0 + o.measureText(str.slice(0, i)).width);
      });
      var step = Math.max(3, Math.round(fs / 21));
      var pts = sample(oc, step, colorFn || function (xx) { return xx < bounds[4] ? (Math.random() < 0.85 ? '#2BC26B' : '#b9ffd6') : xx < bounds[5] ? '#ffd56b' : (Math.random() < 0.85 ? '#ffffff' : '#c9ffe0'); });
      pts.forEach(function (p) { var gi = 0; while (gi < bounds.length - 1 && p.x > bounds[gi]) gi++; p.g = gi; });
      shapeRockets(pts, str.length, holdBase, gap, step, '#ffffff');
    };
    this.rocketLogo = function (img, holdBase, gap) {
      if (!img || !img.complete || !img.naturalWidth) return;
      var lh = 0;
      var oc = mask(function (o, w, h) { lh = Math.min(h * 0.56, w * 0.8 * img.naturalHeight / img.naturalWidth); var lw = lh * img.naturalWidth / img.naturalHeight; o.drawImage(img, w / 2 - lw / 2, h * 0.42 - lh / 2, lw, lh); });
      var step = Math.max(3, Math.round(lh / 60));
      var pts = sample(oc, step, function (xx, edge) { return edge ? (Math.random() < 0.8 ? '#ffffff' : '#d8ffe8') : (Math.random() < 0.85 ? '#2BC26B' : '#7dffb0'); });
      shapeRockets(pts, kmeans(pts, 5), holdBase, gap, step, '#2BC26B');
    };
    this.rocketFinger = function (holdBase, gap) { // le doigt d'honneur
      var u = 0, step = 4;
      var oc = mask(function (o, w, h) {
        u = Math.min(h * 0.5, w * 0.7) / 10; step = Math.max(3, Math.round(u / 6.5)); var cx = w / 2, cy = h * 0.42;
        function rr(x0, y0, x1, y1, r) { o.beginPath(); o.moveTo(cx + (x0 + r) * u, cy + y0 * u); o.arcTo(cx + x1 * u, cy + y0 * u, cx + x1 * u, cy + y1 * u, r * u); o.arcTo(cx + x1 * u, cy + y1 * u, cx + x0 * u, cy + y1 * u, r * u); o.arcTo(cx + x0 * u, cy + y1 * u, cx + x0 * u, cy + y0 * u, r * u); o.arcTo(cx + x0 * u, cy + y0 * u, cx + x1 * u, cy + y0 * u, r * u); o.closePath(); o.fill(); }
        o.fillStyle = '#fff';
        rr(-2.4, 0, 2.6, 3.8, 1.1);       // paume
        rr(-0.75, -5, 0.75, 0.6, 0.75);   // le majeur levé
        rr(-2.45, -1.0, -0.9, 0.9, 0.75); // index replié
        rr(0.9, -0.8, 2.35, 1.0, 0.72);   // annulaire replié
        rr(2.1, -0.3, 3.2, 1.3, 0.55);    // auriculaire replié
        rr(-3.4, 1.2, -0.6, 2.5, 0.62);   // pouce
        rr(-1.8, 3.4, 2.0, 5, 0.3);       // poignet
        o.globalCompositeOperation = 'destination-out'; o.lineWidth = step * 1.3; o.lineCap = 'round';
        [[-0.85, -0.6, -0.85, 1.0], [0.85, -0.4, 0.85, 1.1], [2.15, 0.1, 2.15, 1.3], [-2.2, 1.15, -0.8, 1.15]].forEach(function (l) { o.beginPath(); o.moveTo(cx + l[0] * u, cy + l[1] * u); o.lineTo(cx + l[2] * u, cy + l[3] * u); o.stroke(); });
      });
      var pts = sample(oc, step, function (xx, edge) { return edge ? '#ffffff' : (Math.random() < 0.8 ? '#ffb347' : '#ffe2a8'); });
      shapeRockets(pts, kmeans(pts, 4), holdBase, gap, step, '#ffd56b');
    };

    /* --- explosions : toutes les formes --- */
    function burst(x, y, o) {
      o = o || {}; var sz = o.size || 'normal', small = sz === 'small';
      var types = ['chrysanthemum', 'peony', 'ring', 'willow', 'glitter', 'palm', 'crossette', 'doublering', 'brocade', 'pistil', 'star', 'kamuro', 'strobe', 'horsetail', 'crackle', 'hummer', 'dahlia', 'spider', 'fish', 'saturn', 'diadem', 'leaves', 'timerain', 'ghost', 'heart', 'smiley', 'butterfly', 'bouquet'];
      var type = o.type || pick(small ? ['peony', 'strobe', 'crackle', 'glitter', 'pistil', 'ring'] : types), pal = o.pal || pick(PAL);
      var k = small ? 0.45 : sz === 'big' ? 1.35 : sz === 'mega' ? 1.75 : 1;
      var sc = (night ? 1 : 0.6) * k * SC(), n = Math.floor((night ? 170 : 90) * (mob ? 0.7 : 1) * (small ? 0.5 : sz === 'mega' ? 1.9 : sz === 'big' ? 1.5 : 1)), sp = 6.2 * sc;
      var mk = function (a, v, q) {
        q = q || {}; add({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: q.max || rnd(1.3, 2.1), c: q.c || (Math.random() < 0.85 ? pal[0] : pal[1]),
          drag: q.drag || 0.958, g: q.g || 0.055, sz: q.sz || (night ? 2.2 : 2) * (small ? 0.85 : 1), tr: q.tr !== false, glitter: !!q.glitter, split: !!q.split, gold: !!q.gold, strobe: !!q.strobe, ph: rnd(0, 1), pop: !!q.pop, spin: q.spin || 0, fish: !!q.fish, leaf: !!q.leaf, c2: q.c2, px: x, py: y });
      };
      var shape = function (fnp, cnt, q) { var rot = rnd(-0.25, 0.25); for (var ii = 0; ii < cnt; ii++) { var pt = fnp(ii / cnt), px = pt[0] * Math.cos(rot) - pt[1] * Math.sin(rot), py = pt[0] * Math.sin(rot) + pt[1] * Math.cos(rot); mk(Math.atan2(py, px), sp * Math.hypot(px, py), q || { max: rnd(1.5, 1.9), drag: 0.955, g: 0.035 }); }
      };
      var i, a;
      if (type === 'ring' || type === 'doublering') {
        var tilt = rnd(0.35, 1), rot = rnd(0, 6.28);
        for (i = 0; i < n * 0.7; i++) { a = i / (n * 0.7) * 6.283; var cx = Math.cos(a), cy = Math.sin(a) * tilt, ang = Math.atan2(cx * Math.sin(rot) + cy * Math.cos(rot), cx * Math.cos(rot) - cy * Math.sin(rot)); mk(ang, sp * Math.hypot(cx, cy)); }
        if (type === 'doublering') for (i = 0; i < n * 0.5; i++) mk(i / (n * 0.5) * 6.283, sp * 0.5, { c: pal[1] });
      } else if (type === 'willow' || type === 'brocade') {
        for (i = 0; i < n; i++) mk(rnd(0, 6.283), sp * rnd(0.3, 1) * 0.9, { max: rnd(2.8, 3.8), drag: 0.972, g: 0.03, c: type === 'brocade' ? '#ffcf5a' : '#ffb84d', gold: true, glitter: type === 'brocade', sz: 1.8 });
      } else if (type === 'kamuro') {
        for (i = 0; i < n * 1.2; i++) mk(rnd(0, 6.283), sp * rnd(0.55, 1) * 0.85, { max: rnd(3.6, 4.8), drag: 0.968, g: 0.026, c: Math.random() < 0.8 ? '#ffd27a' : '#fff1c4', gold: true, glitter: true, sz: 2.1 });
      } else if (type === 'horsetail') {
        for (i = 0; i < n * 0.9; i++) { a = -Math.PI / 2 + rnd(-1.15, 1.15); mk(a, sp * rnd(0.35, 0.95), { max: rnd(2.4, 3.3), drag: 0.975, g: 0.07, c: '#ffc05a', gold: true, sz: 1.9 }); }
      } else if (type === 'palm') {
        for (var m = 0; m < 9; m++) { var aa = m / 9 * 6.283 + rnd(-0.1, 0.1); for (var q = 0; q < 14; q++) mk(aa + rnd(-0.05, 0.05), sp * rnd(0.75, 1.05), { max: rnd(1.8, 2.4), g: 0.045 }); }
      } else if (type === 'crossette') {
        for (i = 0; i < 26; i++) mk(rnd(0, 6.283), sp * rnd(0.6, 0.9), { split: true, max: 0.9 });
      } else if (type === 'dahlia') { // peu d'étoiles, grosses, qui vont loin
        for (i = 0; i < n * 0.4; i++) mk(rnd(0, 6.283), sp * rnd(0.9, 1.08), { sz: 3.4 * (night ? 1 : 0.8), max: rnd(2, 2.6), drag: 0.962 });
      } else if (type === 'spider') { // rayons droits et plats, très rapides
        for (i = 0; i < n * 0.55; i++) mk(rnd(0, 6.283), sp * rnd(1.4, 1.7), { c: Math.random() < 0.6 ? '#ffd27a' : '#ffffff', drag: 0.925, g: 0.028, max: rnd(1.6, 2.1), gold: true, sz: 1.6 });
      } else if (type === 'fish') { // des « poissons » qui frétillent
        for (i = 0; i < n * 0.35; i++) mk(rnd(0, 6.283), sp * rnd(0.45, 0.95), { c: Math.random() < 0.7 ? '#f4f7ff' : pal[0], fish: true, drag: 0.972, g: 0.02, max: rnd(1.4, 2), sz: 1.9 });
        sndCrackle(x, W, 22, 0.35, 1.2, 0.35);
      } else if (type === 'saturn') { // planète + anneau
        for (i = 0; i < n * 0.5; i++) mk(rnd(0, 6.283), sp * 0.5 * Math.cbrt(Math.random()), { c: pal[0] });
        var tlt = rnd(0.22, 0.4), rt = rnd(-0.5, 0.5);
        for (i = 0; i < n * 0.6; i++) { a = i / (n * 0.6) * 6.283; var ex = Math.cos(a), ey = Math.sin(a) * tlt; mk(Math.atan2(ex * Math.sin(rt) + ey * Math.cos(rt), ex * Math.cos(rt) - ey * Math.sin(rt)), sp * 1.05 * Math.hypot(ex, ey), { c: pal[1] }); }
      } else if (type === 'diadem') { // cœur d'étoiles immobiles
        for (i = 0; i < n * 0.75; i++) mk(rnd(0, 6.283), sp * rnd(0.85, 1));
        for (i = 0; i < 28; i++) mk(rnd(0, 6.283), sp * rnd(0, 0.06), { c: '#ffffff', glitter: true, g: 0.004, drag: 0.9, max: rnd(2, 2.6), sz: 2.4 });
      } else if (type === 'leaves') { // feuilles qui tombent en virevoltant
        for (i = 0; i < n * 0.3; i++) mk(rnd(0, 6.283), sp * rnd(0.3, 0.65), { c: Math.random() < 0.6 ? '#ffcf5a' : '#ff9a3a', leaf: true, glitter: true, g: 0.012, drag: 0.955, max: rnd(3.5, 4.6), sz: 2.2, gold: true });
      } else if (type === 'timerain') { // grosses étoiles lentes qui crépitent en tombant
        for (i = 0; i < n * 0.5; i++) mk(rnd(0, 6.283), sp * rnd(0.4, 0.85), { c: '#ffe8a8', glitter: true, gold: true, g: 0.03, drag: 0.965, max: rnd(3, 3.8), sz: 2 });
        sndCrackle(x, W, 50, 0.8, 2.6, 0.45);
      } else if (type === 'ghost') { // les étoiles changent de couleur
        var p2 = pick(PAL); for (i = 0; i < n; i++) mk(rnd(0, 6.283), sp * Math.cbrt(Math.random()), { c2: p2[0] });
      } else if (type === 'heart') {
        shape(function (t) { t *= 6.283; var hx = 16 * Math.pow(Math.sin(t), 3), hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); return [hx / 17, hy / 17]; }, n * 0.7, { c: Math.random() < 0.5 ? '#ff3b6b' : '#ff6fb5', max: rnd(1.5, 1.9), drag: 0.955, g: 0.035 });
      } else if (type === 'smiley') {
        var c0 = pal[0]; shape(function (t) { return [Math.cos(t * 6.283), Math.sin(t * 6.283)]; }, n * 0.5, { c: c0, max: 1.8, drag: 0.955, g: 0.035 });
        shape(function (t) { return [-0.35 + (t < 0.5 ? 0 : 0.7) + Math.cos(t * 12.566) * 0.08, -0.3 + Math.sin(t * 12.566) * 0.08]; }, 24, { c: c0, max: 1.8, drag: 0.955, g: 0.035 });
        shape(function (t) { var aa2 = 0.6 + t * 1.94; return [Math.cos(aa2) * 0.55, Math.sin(aa2) * 0.55]; }, n * 0.2, { c: c0, max: 1.8, drag: 0.955, g: 0.035 });
      } else if (type === 'butterfly') { // farfalle
        shape(function (t) { t *= 6.283 * 2; var rb = Math.exp(Math.sin(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin((2 * t - Math.PI) / 24), 5); return [Math.sin(t) * rb / 4.2, -Math.cos(t) * rb / 4.2]; }, n * 1.1, { c: Math.random() < 0.8 ? pal[0] : pal[1], max: rnd(1.6, 2), drag: 0.955, g: 0.03 });
      } else if (type === 'bouquet') { // bombe à plusieurs éclats
        for (i = 0; i < 6; i++) (function (i) { var aa3 = i / 6 * 6.283 + rnd(-0.3, 0.3), dd = rnd(70, 130) * sc; self.after(rnd(0.35, 0.8), function () { burst(x + Math.cos(aa3) * dd, y + Math.sin(aa3) * dd, { size: 'small', type: pick(['peony', 'strobe', 'crackle', 'glitter', 'ring']) }); }); })(i);
        for (i = 0; i < 30; i++) mk(rnd(0, 6.283), sp * rnd(0.6, 0.9), { c: '#ffd27a', max: 0.5, sz: 1.6 });
      } else if (type === 'star') { // étoile à 5 branches
        var r2 = rnd(0, 6.283);
        for (i = 0; i < n; i++) { var seg = i / n * 10, i0 = Math.floor(seg), f = seg - i0, ra = i0 % 2 ? 0.42 : 1, rb = (i0 + 1) % 2 ? 0.42 : 1, a0 = i0 / 10 * 6.283 + r2, a1 = (i0 + 1) / 10 * 6.283 + r2;
          var px = Math.cos(a0) * ra * (1 - f) + Math.cos(a1) * rb * f, py = Math.sin(a0) * ra * (1 - f) + Math.sin(a1) * rb * f; mk(Math.atan2(py, px), sp * Math.hypot(px, py), { max: rnd(1.5, 2) }); }
      } else if (type === 'pistil') { // cœur d'une autre couleur
        for (i = 0; i < n * 0.65; i++) mk(rnd(0, 6.283), sp * rnd(0.85, 1));
        for (i = 0; i < n * 0.35; i++) mk(rnd(0, 6.283), sp * rnd(0.3, 0.45), { c: pal === PAL[0] ? '#ffffff' : '#ffd56b', glitter: true });
      } else if (type === 'strobe') { // étoiles qui clignotent
        for (i = 0; i < n * 0.8; i++) mk(rnd(0, 6.283), sp * Math.cbrt(Math.random()), { c: '#ffffff', strobe: true, max: rnd(1.8, 2.6), sz: 2.2 * (small ? 0.8 : 1) });
      } else if (type === 'crackle') { // œufs de dragon : chaque étoile éclate
        for (i = 0; i < n * 0.45; i++) mk(rnd(0, 6.283), sp * rnd(0.5, 0.85), { c: '#ffd98a', gold: true, pop: true, max: rnd(0.6, 1.3) });
        sndCrackle(x, W, small ? 16 : 40, 0.65, 0.9, small ? 0.6 : 0.9);
      } else if (type === 'hummer') { // tourbillons qui tournent en sifflant
        for (i = 0; i < 12; i++) mk(rnd(0, 6.283), sp * rnd(0.35, 0.75), { spin: rnd(0.1, 0.18) * (Math.random() < 0.5 ? -1 : 1), max: rnd(1.8, 2.4), sz: 2.6, drag: 0.975, g: 0.03 });
        sndHum(x, W, 2, 0.15);
      } else {
        for (i = 0; i < n; i++) mk(rnd(0, 6.283), sp * Math.cbrt(Math.random()), { glitter: type === 'glitter' });
      }
      addLight(pal[0], small ? 0.08 : sz === 'mega' ? 0.7 : sz === 'big' ? 0.45 : 0.3); if (sz === 'mega' && self.onBig) self.onBig(1);
      flashes.push({ x: x, y: y, r: (sz === 'mega' ? 360 : sz === 'big' ? 260 : small ? 110 : 170) * SC() * (night ? 1 : 0.6), life: 0, c: pal[0] });
      if (night) for (var s = 0; s < (small ? 2 : 6); s++) smoke.push({ x: x + rnd(-40, 40) * sc, y: y + rnd(-30, 30) * sc, r: rnd(30, 60) * sc, life: 0, max: rnd(3, 5) });
      var dist = night ? rnd(0.08, 0.3) : 0.05; // le son arrive après la lumière
      if (small) sndReport(x, W, 0.5, dist * 0.6);
      else sndBurst(x, W, Math.min(1.25, k * 0.75) * (night ? 1 : 0.7), type === 'glitter' || type === 'brocade' || type === 'crossette' || type === 'kamuro', dist);
    }
    this.burst = burst;

    function frame(tn) {
      if (!alive) return;
      var raw = (tn - (last || tn)) / 1000, dt = Math.min(0.05, raw); last = tn; var st = dt * 60;
      if (night && raw > 0) { fps = fps * 0.95 + (1 / raw) * 0.05; CAP = (fps < 35 ? 2600 : fps < 48 ? 4200 : 6500) * (mob ? 0.6 : 1); }
      if (self.onTick) self.onTick(dt);
      clock += dt;
      for (var tk = tasks.length - 1; tk >= 0; tk--) if (tasks[tk].t <= clock) { var fn = tasks[tk].fn; tasks.splice(tk, 1); fn(); }
      if (night) { ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(4,5,11,0.22)'; ctx.fillRect(0, 0, W, H);
        light.v *= Math.exp(-dt * 2.6);
        if (light.v > 0.02) { var lc = light.r + ',' + light.g + ',' + light.b, sk = ctx.createLinearGradient(0, 0, 0, GY); sk.addColorStop(0, 'rgba(' + lc + ',' + (0.012 * light.v) + ')'); sk.addColorStop(1, 'rgba(' + lc + ',' + (0.045 * light.v) + ')'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = sk; ctx.fillRect(0, 0, W, GY); ctx.globalCompositeOperation = 'source-over'; } }
      else ctx.clearRect(0, 0, W, H);
      // fumée
      if (smoke.length > 110) smoke.splice(0, smoke.length - 110);
      for (var s = smoke.length - 1; s >= 0; s--) { var m = smoke[s]; m.life += dt; if (m.life > m.max) { smoke.splice(s, 1); continue; } m.r += 9 * dt; m.y -= 4 * dt;
        var a = 0.035 * (1 - m.life / m.max); var gr = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r); gr.addColorStop(0, 'rgba(150,150,170,' + a + ')'); gr.addColorStop(1, 'rgba(150,150,170,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283); ctx.fill(); }
      if (screenFlash > 0) { ctx.fillStyle = 'rgba(255,255,255,' + Math.min(1, screenFlash) * 0.85 + ')'; ctx.fillRect(0, 0, W, H); screenFlash -= dt * 2.2; }
      ctx.globalCompositeOperation = night ? 'lighter' : 'source-over';
      // lueur au sol au moment des tirs
      for (var gl = glows.length - 1; gl >= 0; gl--) { var G = glows[gl]; G.life += dt; var ga = G.a * (1 - G.life / 0.7); if (ga <= 0) { glows.splice(gl, 1); continue; }
        var g3 = ctx.createRadialGradient(G.x, GY, 0, G.x, GY, 190); g3.addColorStop(0, hexA(G.c, ga * 0.26)); g3.addColorStop(1, hexA(G.c, 0)); ctx.fillStyle = g3; ctx.beginPath(); ctx.arc(G.x, GY, 190, 0, 6.283); ctx.fill(); }
      // éclairs de l'explosion
      for (var f = flashes.length - 1; f >= 0; f--) { var fl = flashes[f]; fl.life += dt; var al = Math.max(0, (night ? (flashes.length > 6 ? 0.2 : 0.36) : 0.25) - fl.life * 2.2); if (al <= 0) { flashes.splice(f, 1); continue; }
        var g2 = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.r); g2.addColorStop(0, night ? 'rgba(255,245,220,' + al + ')' : 'rgba(232,170,40,' + al + ')'); g2.addColorStop(1, 'rgba(255,245,220,0)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(fl.x, fl.y, fl.r, 0, 6.283); ctx.fill(); }
      // fontaines et Niagara
      for (var em = emitters.length - 1; em >= 0; em--) { var E = emitters[em]; E.life += dt; if (E.life > E.dur) { emitters.splice(em, 1); continue; }
        if (E.kind === 'fountain') { glows.push({ x: E.x, life: 0.55, a: 0.4, c: E.pal[0] });
          for (var fi = 0; fi < 90 * dt * 2; fi++) { var fv = vFor(H * rnd(0.12, 0.3)), fa = -Math.PI / 2 + rnd(-0.16, 0.16); add({ x: E.x, y: GY - 2, px: E.x, py: GY - 2, vx: Math.cos(fa) * fv, vy: Math.sin(fa) * fv, life: 0, max: fv / 0.09 / 60 * rnd(0.9, 1.6), c: Math.random() < 0.7 ? E.pal[0] : E.pal[1], drag: 0.99, g: 0.09, sz: 1.5, tr: true, glitter: true }); } }
        else for (var ni = 0; ni < 320 * dt; ni++) { var nx2 = rnd(W * 0.04, W * 0.96), ny2 = H * 0.15 + rnd(-2, 2); add({ x: nx2, y: ny2, px: nx2, py: ny2, vx: rnd(-0.15, 0.15), vy: rnd(0.3, 1.2), life: 0, max: rnd(1.6, 2.8), c: Math.random() < 0.65 ? '#fff4d6' : '#ffc45a', drag: 0.985, g: 0.055, sz: 1.5, tr: true, glitter: true, gold: true }); }
      }
      // bombes qui montent + étincelles
      for (var i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i]; r.t += dt; var u = Math.min(1, r.t / r.dur), e = 1 - Math.pow(1 - u, 2.2);
        var nx = r.sx + (r.tx - r.sx) * e + (r.cb ? 0 : Math.sin(r.t * 14 + r.wob) * 1.2), ny = r.sy + (r.ty - r.sy) * e;
        for (var k = 0; k < (r.small ? 1 : 3); k++) add({ x: nx, y: ny, vx: rnd(-0.6, 0.6), vy: rnd(0.4, 1.6), life: 0, max: rnd(0.3, 0.7), c: night ? '#ffcf7a' : '#D4A017', drag: 0.94, g: 0.04, sz: 1.4, tr: false, glitter: false, px: nx, py: ny });
        ctx.globalAlpha = 1; ctx.fillStyle = night ? '#fff7e0' : '#B5121B'; ctx.beginPath(); ctx.arc(nx, ny, night ? (r.small ? 1.8 : 2.4) : 2, 0, 6.283); ctx.fill();
        r.x = nx; r.y = ny;
        if (u >= 1) { if (r.cb) r.cb(r.x, r.y); else burst(r.x, r.y, r.o); rockets.splice(i, 1); }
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
          if (p.pop) { add({ x: p.x, y: p.y, vx: 0, vy: 0, life: 0, max: 0.09, c: '#ffffff', drag: 1, g: 0, sz: 3.2, tr: false, px: p.x, py: p.y });
            for (var z2 = 0; z2 < 3; z2++) { var a3 = rnd(0, 6.283); add({ x: p.x, y: p.y, vx: Math.cos(a3) * 1.8, vy: Math.sin(a3) * 1.8, life: 0, max: rnd(0.2, 0.4), c: '#fff3c8', drag: 0.9, g: 0.04, sz: 1.3, tr: true, px: p.x, py: p.y }); } }
          parts.splice(j, 1); continue; }
        if (p.fish) { var wa = Math.sin(p.life * 22 + p.ph * 6) * 0.2 * st, cw = Math.cos(wa), sw = Math.sin(wa), vx3 = p.vx * cw - p.vy * sw; p.vy = p.vx * sw + p.vy * cw; p.vx = vx3; }
        if (p.leaf) p.vx += Math.sin(p.life * 5 + p.ph * 6) * 0.1 * st;
        if (p.spin) { var cs = Math.cos(p.spin * st), sn = Math.sin(p.spin * st), vx2 = p.vx * cs - p.vy * sn; p.vy = p.vx * sn + p.vy * cs; p.vx = vx2; }
        var drg = Math.pow(p.drag, st); p.vx *= drg; p.vy = p.vy * drg + p.g * st; p.px = p.x; p.py = p.y; p.x += p.vx * st; p.y += p.vy * st;
        if ((p.comet || p.spin) && Math.random() < 0.9) add({ x: p.x, y: p.y, vx: rnd(-0.35, 0.35), vy: rnd(-0.1, 0.5), life: 0, max: rnd(0.25, 0.6), c: p.tc || '#ffd9a0', drag: 0.92, g: 0.03, sz: 1.2, tr: false, px: p.x, py: p.y });
        var lf = 1 - p.life / p.max, alp = Math.pow(lf, p.gold ? 0.7 : p.comet ? 0.5 : 1.2);
        if (p.glitter && p.life > 0.35) alp *= Math.random() < 0.45 ? 1.2 : 0.1;
        if (p.strobe && p.life > 0.3) alp = (Math.floor((p.life + p.ph) * 15) % 2) ? 1 : 0.04;
        ctx.globalAlpha = Math.min(1, alp);
        if (p.tr) { ctx.strokeStyle = p.c2 && p.life > p.max * 0.45 ? p.c2 : p.c; ctx.lineWidth = p.sz * (0.5 + lf * 0.7); ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke(); }
        ctx.fillStyle = p.gold && night && lf < 0.6 ? '#ff9a3a' : (p.c2 && p.life > p.max * 0.45 ? p.c2 : p.c); ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * (0.45 + lf * 0.55), 0, 6.283); ctx.fill();
        if (p.comet) { ctx.globalAlpha = Math.min(1, alp) * 0.22; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * 2.6, 0, 6.283); ctx.fill(); ctx.globalAlpha = Math.min(1, alp); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz * 0.45, 0, 6.283); ctx.fill(); }
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    this.stop = function () { alive = false; window.removeEventListener('resize', size); };
    this.busy = function () { return rockets.length + parts.length; };
  }

  /* ===================== DÉCOR : ville, fleuve, reflets, public ===================== */
  function Scene(canvas, sh) {
    var ctx = canvas.getContext('2d'), W = 0, H = 0, GY = 0, dpr = 1, alive = true, t = 0, last = 0, blds = [], crowd = [], mob = false;
    function size() {
      W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight; mob = W < 700;
      dpr = sh.dpr(); canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); GY = sh.GY();
      blds = []; var x = -10, hmax = mob ? 95 : 150;
      while (x < W + 10) { var w = rnd(mob ? 26 : 40, mob ? 60 : 110), h = rnd(hmax * 0.25, hmax) * (Math.random() < 0.12 ? 1.35 : 1), wins = [];
        for (var wy = GY - h + 8; wy < GY - 8; wy += mob ? 11 : 15) for (var wx = x + 6; wx < x + w - 8; wx += mob ? 9 : 13) if (Math.random() < 0.38) wins.push({ x: wx, y: wy, c: Math.random() < 0.75 ? '255,205,120' : '190,220,255', a: rnd(0.35, 0.8), f: Math.random() < 0.05 });
        blds.push({ x: x, w: w, h: h, wins: wins, ant: Math.random() < 0.15 }); x += w + rnd(0, 6); }
      crowd = []; var cx = -5, base = H;
      while (cx < W + 10) { var r = rnd(mob ? 4.5 : 6, mob ? 6.5 : 9); crowd.push({ x: cx, r: r, y: base - rnd(mob ? 14 : 20, mob ? 22 : 32), arm: Math.random() < 0.12, phone: Math.random() < 0.5, side: Math.random() < 0.5 ? -1 : 1, bob: rnd(0, 6.28) }); cx += r * rnd(1.5, 2.2); }
    }
    size(); window.addEventListener('resize', function () { if (alive) size(); });
    function lit(base, L, k) { return 'rgb(' + Math.round(base[0] + L.r * L.v * k) + ',' + Math.round(base[1] + L.g * L.v * k) + ',' + Math.round(base[2] + L.b * L.v * k) + ')'; }
    function frame(tn) {
      if (!alive) return;
      var dt = Math.min(0.05, (tn - (last || tn)) / 1000); last = tn; t += dt;
      var L = sh.light, src = sh.canvas, wh = H - GY;
      ctx.clearRect(0, 0, W, H);
      // le fleuve
      var gw = ctx.createLinearGradient(0, GY, 0, H); gw.addColorStop(0, lit([6, 9, 20], L, 0.1)); gw.addColorStop(1, '#0a1022');
      ctx.fillStyle = gw; ctx.fillRect(0, GY, W, wh);
      // reflet des feux qui ondule
      ctx.globalCompositeOperation = 'lighter';
      var stp = mob ? 4 : 3;
      for (var y = 0; y < wh; y += stp) {
        var sy = GY - y - stp; if (sy < 0) break;
        var off = Math.sin(t * 1.8 + y * 0.13) * (1.5 + y * 0.05) + Math.sin(t * 3.1 + y * 0.31) * 1.2;
        ctx.globalAlpha = 0.5 * Math.pow(1 - y / wh, 0.8);
        ctx.drawImage(src, 0, sy * dpr, W * dpr, stp * dpr, off, GY + y, W, stp);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      // reflet sombre des immeubles
      ctx.fillStyle = 'rgba(2,3,8,0.72)';
      blds.forEach(function (b) { var rh = b.h * 0.55; for (var y2 = 0; y2 < rh; y2 += 4) { var o2 = Math.sin(t * 1.8 + y2 * 0.13) * (1 + y2 * 0.04); ctx.fillRect(b.x + o2, GY + y2, b.w, 4); } });
      // reflets des fenêtres dans l'eau
      blds.forEach(function (b) { b.wins.forEach(function (w) { if (Math.random() < 0.5) return; var ry = GY + (GY - w.y) * 0.55, o3 = Math.sin(t * 2 + ry * 0.2) * 2; ctx.fillStyle = 'rgba(' + w.c + ',' + (w.a * 0.18) + ')'; ctx.fillRect(w.x + o3, ry, 5, 2); }); });
      // scintillement de surface
      if (L.v > 0.05) { ctx.globalCompositeOperation = 'lighter'; for (var k = 0; k < 40 * L.v; k++) { ctx.fillStyle = 'rgba(' + L.r + ',' + L.g + ',' + L.b + ',' + (0.25 * L.v) + ')'; ctx.fillRect(rnd(0, W), GY + rnd(2, wh - 30), rnd(6, 24), 1); } ctx.globalCompositeOperation = 'source-over'; }
      // les immeubles, éclairés par les explosions
      var face = lit([8, 9, 17], L, 0.22);
      blds.forEach(function (b) {
        ctx.fillStyle = face; ctx.fillRect(b.x, GY - b.h, b.w, b.h);
        if (b.ant) { ctx.fillRect(b.x + b.w / 2 - 1, GY - b.h - 22, 2, 22); ctx.fillStyle = (Math.floor(t * 1.5) % 2) ? '#ff2a2a' : '#5a0c0c'; ctx.fillRect(b.x + b.w / 2 - 2, GY - b.h - 25, 4, 4); }
        if (L.v > 0.03) { ctx.fillStyle = 'rgba(' + L.r + ',' + L.g + ',' + L.b + ',' + (0.35 * L.v) + ')'; ctx.fillRect(b.x, GY - b.h, b.w, 2); }
        b.wins.forEach(function (w) { if (w.f && Math.random() < 0.02) w.a = w.a > 0.2 ? 0.05 : rnd(0.4, 0.8);
          ctx.fillStyle = 'rgba(' + w.c + ',' + w.a + ')'; ctx.fillRect(w.x, w.y, mob ? 4 : 6, mob ? 5 : 7);
          if (L.v > 0.1) { ctx.fillStyle = 'rgba(' + L.r + ',' + L.g + ',' + L.b + ',' + (0.3 * L.v) + ')'; ctx.fillRect(w.x, w.y, mob ? 4 : 6, mob ? 5 : 7); } });
      });
      // le quai et le public
      ctx.fillStyle = '#000'; ctx.fillRect(0, H - (mob ? 12 : 16), W, mob ? 12 : 16);
      crowd.forEach(function (c) {
        var by = c.y + Math.sin(t * 2 + c.bob) * (L.v > 0.4 ? 1.5 : 0.4);
        ctx.fillStyle = '#000';
        ctx.beginPath(); ctx.ellipse(c.x, by + c.r * 2.6, c.r * 1.9, c.r * 1.6, 0, 0, 6.283); ctx.fill();
        ctx.beginPath(); ctx.arc(c.x, by, c.r, 0, 6.283); ctx.fill();
        if (c.arm) {
          var hx = c.x + c.side * c.r * 1.6, hy = by - c.r * 2.6 + Math.sin(t * 3 + c.bob) * 2;
          ctx.strokeStyle = '#000'; ctx.lineWidth = c.r * 0.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(c.x + c.side * c.r, by + c.r * 1.4); ctx.lineTo(hx, hy); ctx.stroke();
          if (c.phone) { ctx.fillStyle = '#000'; ctx.fillRect(hx - c.r * 0.45, hy - c.r * 1.3, c.r * 0.9, c.r * 1.5); ctx.fillStyle = 'rgba(200,225,255,0.85)'; ctx.fillRect(hx - c.r * 0.35, hy - c.r * 1.2, c.r * 0.7, c.r * 1.25); }
        }
        ctx.strokeStyle = L.v > 0.08 ? 'rgba(' + L.r + ',' + L.g + ',' + L.b + ',' + (0.25 + 0.5 * L.v) + ')' : 'rgba(120,140,200,0.22)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(c.x, by, c.r, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    this.stop = function () { alive = false; };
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
    if (ms > 0 && ms <= 10500 && !finaleDone && !reduce) { finaleDone = true; openShow(true, -ms / 1000); }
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
  function openShow(finale, t0) {
    if (showing) return; showing = true; paused = true;
    if (!soundOn) { soundOn = true; store.set('ny-son', '1'); paint(); }
    audio();
    var ov = document.createElement('div'); ov.className = 'ny-show';
    ov.innerHTML = '<canvas aria-hidden="true"></canvas><canvas class="ny-scene" aria-hidden="true"></canvas><div class="ny-count" aria-live="polite"></div><button type="button" class="ny-close">Fermer ✕</button>';
    document.body.appendChild(ov); document.documentElement.classList.add('ny-lock');
    requestAnimationFrame(function () { ov.classList.add('on'); });
    var sh = new Show(ov.querySelector('canvas'), true), closed = false, scene = new Scene(ov.querySelector('.ny-scene'), sh), cnt = ov.querySelector('.ny-count'), lastN = null, goShown = false;
    sh.onBig = function (k) { if (k === 2) crowdCheer(1.2, 3); else crowdOoh(); };
    sh.onShape = function () { crowdCheer(1, 3.5); applause(4, 1); };
    var logoImg = new Image(); logoImg.src = LOGO_ASVEL;
    var tm = /#ny-test-?(\d+)?/.exec(location.hash), T = tm ? +(tm[1] || 96) : (t0 != null ? t0 : -10.5);
    /* ---------- LE PROGRAMME (2 minutes, 3 actes) ---------- */
    var EV = [];
    function at(t, fn) { EV.push([t, fn]); }
    function stream(a, b, g0, g1, fn) { for (var t = a; t < b; t += rnd(g0, g1)) at(t, fn); }
    function S(fx, type, size, pal) { return function () { sh.launch(fx == null ? null : sh.W() * fx, { type: type, size: size || 'normal', pal: pal }); }; }
    function C(fx, ang, n, gap, pals) { return function () { sh.candle(fx, ang, n, gap, pals); }; }
    function K(fx, n, gap, mode, types, pal) { return function () { sh.cake(fx, n, gap, mode, types, pal); }; }
    function M(fx, pal) { return function () { sh.mine(fx, pal); }; }
    var GW = [['#2BC26B', '#ffffff'], ['#ffffff', '#2BC26B']], GOLD = ['#ffcf5a', '#fff2c0'], SMALLS = ['peony', 'strobe', 'crackle', 'glitter', 'pistil'];

    function F(fx, dur, pal) { return function () { sh.fountain(fx, dur, pal); }; }
    function TI(n, t0, gap) { for (var i = 0; i < n; i++) at(t0 + i * gap, function () { sh.titanium(rnd(0.12, 0.88), rnd(0.12, 0.42)); }); }
    var ALL = ['chrysanthemum', 'peony', 'dahlia', 'spider', 'fish', 'saturn', 'diadem', 'ghost', 'palm', 'crossette', 'brocade', 'kamuro', 'strobe', 'crackle', 'pistil', 'willow', 'bouquet', 'timerain', 'horsetail'];
    function RND(size) { return function () { sh.launch(null, { size: typeof size === 'function' ? size() : size, type: ALL[Math.floor(Math.random() * ALL.length)] }); }; }

    // ACTE 1 — l'ouverture : calme, des coups isolés, on laisse respirer le ciel
    at(3.0, S(0.5, 'peony', 'big'));
    at(6.5, S(0.3, 'willow'));
    at(9.5, S(0.7, 'dahlia'));
    at(12.5, C(0.5, 0, 6, 0.8, GW));
    at(17.5, S(0.5, 'saturn', 'big'));
    at(20.5, S(0.25, 'chrysanthemum')); at(21.2, S(0.75, 'ghost'));
    at(24.5, F(0.35, 5, GOLD)); at(24.7, F(0.65, 5, GOLD)); at(25.5, S(0.5, 'kamuro', 'big'));
    at(30.0, C(0.2, 0.08, 6, 0.65, GW)); at(30.3, C(0.8, -0.08, 6, 0.65, GW));
    at(33.5, S(0.5, 'heart', 'big'));
    at(36.5, S(0.35, 'diadem')); at(37.3, S(0.68, 'star'));
    at(39.5, S(0.5, 'leaves', 'big'));

    // ACTE 2 — la montée : fontaines, chandelles, batteries, mines, formes
    at(43.0, function () { [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (fx) { sh.fountain(fx, 6, GOLD); }); });
    at(44.0, M(0.5)); at(45.0, K(0.5, 12, 0.3, 'fan', ['peony', 'pistil']));
    at(49.0, S(0.3, 'spider')); at(49.6, S(0.7, 'spider'));
    at(51.5, C(0.15, 0.22, 8, 0.45)); at(51.65, C(0.38, 0.08, 8, 0.45)); at(51.8, C(0.62, -0.08, 8, 0.45)); at(51.95, C(0.85, -0.22, 8, 0.45));
    at(55.0, S(0.5, 'fish', 'big')); at(56.0, S(0.25, 'smiley', 'big')); at(57.2, S(0.75, 'butterfly', 'big'));
    at(59.5, K(0.25, 16, 0.22, 'zip', ['crackle', 'strobe'])); at(60.2, K(0.75, 16, 0.22, 'zip', ['crackle', 'strobe']));
    at(63.0, S(0.5, 'bouquet', 'big')); at(63.6, S(0.2, 'hummer')); at(64.0, S(0.8, 'hummer'));
    at(66.5, function () { sh.rocketFinger(3.2, 0.25); });   // le doigt d'honneur, tiré par 4 fusées
    at(72.0, M(0.3)); at(72.4, M(0.7)); at(73.0, S(0.5, 'timerain', 'big'));
    at(75.0, function () { sh.niagara(7); });
    at(75.5, C(0.2, 0.35, 10, 0.35)); at(75.5, C(0.8, -0.35, 10, 0.35));
    stream(76, 82, 0.6, 1.0, RND('normal'));
    at(79.0, K(0.5, 22, 0.17, 'fan', ['strobe', 'glitter', 'pistil']));
    at(83.0, function () { sh.titanium(0.3, 0.3); }); at(83.4, function () { sh.titanium(0.5, 0.22); }); at(83.8, function () { sh.titanium(0.7, 0.3); });
    at(84.5, S(0.5, 'kamuro', 'mega')); at(85.0, S(0.22, 'willow', 'big')); at(85.3, S(0.78, 'willow', 'big'));
    // (respiration avant le 3e acte : on laisse retomber le saule doré)

    // ACTE 3 — ça pète
    [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (fx, i) { at(90 + i * 0.12, M(fx, GW[i % 2])); });
    stream(90.5, 101, 2.4, 3.2, function () { sh.cake(rnd(0.08, 0.92), 14, 0.14, ['fan', 'zip', 'vee', 'straight'][Math.floor(Math.random() * 4)], SMALLS); });
    stream(91, 102, 1.6, 2.4, function () { sh.cake(rnd(0.1, 0.9), 10, 0.12, 'fan', 'comet'); });
    stream(90.5, 97, 0.3, 0.55, RND(function () { return Math.random() < 0.3 ? 'big' : 'normal'; }));
    stream(97, 103, 0.12, 0.22, RND(function () { return Math.random() < 0.35 ? 'mega' : 'big'; }));
    at(93.0, function () { [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (fx, i) { sh.candle(fx, (i - 2) * -0.14, 10, 0.3, GW); }); });
    at(98.0, function () { sh.candle(0.15, 0.4, 12, 0.25); sh.candle(0.85, -0.4, 12, 0.25); sh.candle(0.5, 0, 12, 0.25, GW); });
    TI(12, 103.2, 0.17);
    // un court silence… puis le GROS BOUM

    // LE LOGO ET ASVEL_NEWS, TIRÉS PAR DES FUSÉES
    var BOOM = 107;
    at(BOOM, function () { sh.salute(1); });
    at(BOOM + 1.0, function () { sh.rocketLogo(logoImg, 4.6, 0.3); });          // 5 fusées dessinent le logo
    at(BOOM + 3.6, function () { sh.burst(sh.W() * 0.1, sh.H() * 0.25, { type: 'ring', size: 'big', pal: GW[0] }); });
    at(BOOM + 3.9, function () { sh.burst(sh.W() * 0.9, sh.H() * 0.25, { type: 'ring', size: 'big', pal: GW[1] }); });
    at(BOOM + 9.0, function () { sh.rocketText('ASVEL_NEWS', 4.4, 0.24); });    // 1 fusée par lettre
    at(BOOM + 12.2, function () { sh.burst(sh.W() * 0.08, sh.H() * 0.2, { type: 'doublering', size: 'big', pal: GW[0] }); });
    at(BOOM + 12.45, function () { sh.burst(sh.W() * 0.92, sh.H() * 0.2, { type: 'doublering', size: 'big', pal: GW[1] }); });

    // LE GRAND BOUQUET FINAL : 1 minute, toutes les formes y passent
    var BQ = BOOM + 17.5;
    var FORMES = ['heart', 'peony', 'spider', 'saturn', 'fish', 'smiley', 'chrysanthemum', 'butterfly', 'dahlia', 'star', 'ring', 'diadem', 'ghost', 'palm', 'doublering', 'crossette', 'heart', 'leaves', 'bouquet', 'pistil', 'kamuro', 'strobe', 'crackle', 'hummer', 'horsetail', 'timerain', 'brocade', 'willow', 'saturn', 'butterfly', 'smiley', 'star', 'glitter'];
    FORMES.forEach(function (ty, i) { at(BQ + 1 + i * 1.35, function () { sh.launch(sh.W() * (0.15 + 0.7 * ((i * 0.618) % 1)), { type: ty, size: 'big' }); }); });
    [0.08, 0.24, 0.4, 0.6, 0.76, 0.92].forEach(function (fx, i) { at(BQ + i * 0.1, M(fx, GW[i % 2])); });
    at(BQ, function () { sh.niagara(10); });
    at(BQ + 0.3, function () { [0.2, 0.5, 0.8].forEach(function (fx) { sh.fountain(fx, 10, GW[0]); }); });
    at(BQ + 30, function () { sh.niagara(10); [0.1, 0.35, 0.65, 0.9].forEach(function (fx) { sh.fountain(fx, 10, GOLD); }); });
    [3, 15, 27, 39, 48].forEach(function (t, k) { at(BQ + t, function () { [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (fx, i) { sh.candle(fx, (i - 2) * (k % 2 ? -0.16 : 0.16), 12, 0.24, k % 2 ? null : GW); }); }); });
    [10, 22, 34, 44].forEach(function (t, k) { at(BQ + t, function () { [0.15, 0.5, 0.85].forEach(function (fx, i) { sh.mine(fx, GW[(i + k) % 2]); }); }); });
    stream(BQ + 0.4, BQ + 54, 1.8, 2.6, function () { sh.cake(rnd(0.06, 0.94), 16, 0.12, ['fan', 'zip', 'vee'][Math.floor(Math.random() * 3)], SMALLS); });
    stream(BQ + 0.4, BQ + 54, 1.3, 2.0, function () { sh.cake(rnd(0.08, 0.92), 10, 0.1, 'fan', 'comet', GW[Math.floor(Math.random() * 2)]); });
    stream(BQ + 0.5, BQ + 20, 0.45, 0.75, RND('normal'));
    stream(BQ + 20, BQ + 40, 0.25, 0.45, RND(function () { return Math.random() < 0.35 ? 'big' : 'normal'; }));
    stream(BQ + 40, BQ + 53, 0.09, 0.17, RND(function () { return Math.random() < 0.45 ? 'mega' : 'big'; }));
    var GWF = function (xx, edge) { return edge ? '#ffffff' : (Math.random() < 0.85 ? '#2BC26B' : '#9dffc4'); }, GOLDF = function (xx, edge) { return edge ? '#ffffff' : (Math.random() < 0.85 ? '#ffd56b' : '#fff2c0'); };
    at(BQ + 13.5, function () { sh.rocketText('ALLEZ L’ASVEL', 3.6, 0.16, GWF); });   // messages tirés en fusées
    at(BQ + 30.5, function () { sh.rocketText('MILLS', 3.2, 0.24, GOLDF); });
    at(BQ + 40.5, function () { sh.rocketText('CROWDER', 3.2, 0.2, GWF); });
    TI(20, BQ + 53, 0.15);
    // 2027 EN FUSÉES, puis c'est fini
    at(BQ + 56.5, function () { sh.salute(1); });
    at(BQ + 57.3, function () { sh.rocketText('2027', 5, 0.32, function (xx, edge) { return edge ? '#ffffff' : (Math.random() < 0.85 ? '#ffd56b' : '#fff2c0'); }); });
    at(BQ + 60.6, function () { sh.burst(sh.W() * 0.1, sh.H() * 0.25, { type: 'doublering', size: 'big', pal: GOLD }); });
    at(BQ + 60.85, function () { sh.burst(sh.W() * 0.9, sh.H() * 0.25, { type: 'doublering', size: 'big', pal: GOLD }); });
    var LEN = BQ + 68.5;
    function sectionAt(t) { return t < 0 ? 'none' : t < 40 ? 'a1' : t < 86 ? 'a2' : t < 103 ? 'a3' : t < 104.5 ? 'pause' : t < 107 ? 'roll' : t < BQ ? 'logo' : t < BQ + 56.4 ? 'final' : 'end'; }
    var music = new Music(sectionAt);
    at(99, function () { music.riser(4, 0.12); });
    at(BOOM, function () { music.hit(CH[0], 0.08, 5); });
    at(BQ + 52.5, function () { music.riser(4, 0.14); });
    at(BQ + 56.5, function () { music.hit(CH[0], 0.09, 4); });
    at(BQ + 60.3, function () { music.hit(CH[2], 0.08, 7); });
    at(BQ + 63.5, function () { applause(6, 1.3); crowdCheer(1.3, 5); });

    EV.sort(function (a, b) { return a[0] - b[0]; });
    while (EV.length && EV[0][0] < T) EV.shift();
    sh.onTick = function (dt) {
      if (closed) return; T += dt;
      if (T < 0) { var nC = Math.ceil(-T); if (nC !== lastN && nC <= 10) { lastN = nC; cnt.innerHTML = '<b>' + nC + '</b>'; cnt.className = 'ny-count on'; void cnt.offsetWidth; cnt.className = 'ny-count on pop'; sndTick(nC <= 3); } }
      else if (!goShown && lastN !== null) { goShown = true; cnt.innerHTML = '<b class="go">' + (finale ? 'BONNE ANNÉE 2027 !' : 'C’EST PARTI !') + '</b>'; cnt.className = 'ny-count on'; void cnt.offsetWidth; cnt.className = 'ny-count on pop'; crowdCheer(1.3, 3.5); applause(3, 0.8); setTimeout(function () { cnt.className = 'ny-count'; }, 2200); }
      music.update(T);
      while (EV.length && EV[0][0] <= T) EV.shift()[1]();
      if (T >= LEN && !closed) close();
    };
    function close() {
      if (closed) return; closed = true; ov.classList.remove('on');
      setTimeout(function () { sh.stop(); scene.stop(); if (ov.parentNode) ov.parentNode.removeChild(ov); document.documentElement.classList.remove('ny-lock'); showing = false; paused = false; }, 900);
    }
    ov.querySelector('.ny-close').addEventListener('click', close);
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
  }
})();

/* ---------- Articles : partage, à lire aussi, suivre ASVEL NEWS ---------- */
(function () {
  'use strict';
  var art = document.querySelector('main article.article');
  if (!art || art.getAttribute('data-extras') === 'off') return;
  var D = window.ASVEL || {}, BASE = document.documentElement.getAttribute('data-base') || '';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : location.href.split('#')[0];
  var h1 = art.querySelector('h1'), title = h1 ? h1.textContent.trim() : document.title;
  var file = 'articles/' + location.pathname.split('/').pop().replace(/\.html$/, '') + '.html';
  var M = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  var longDate = function (d) { var q = String(d).split('-'); return q.length === 3 ? (+q[2]) + ' ' + M[+q[1] - 1] + ' ' + q[0] : M[+q[1] - 1] + ' ' + q[0]; };
  var ICON = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.1l-4.8-6.3L6.6 22H3.5l7.3-8.3L1 2h6.2l4.3 5.7L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z"/></svg>',
    ln: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3 1.4 1.4 1.3-1.3a2 2 0 1 1 2.9 2.9l-3 3a2 2 0 0 1-2.9 0l-1.4 1.4zm2.8-2.8a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3-1.4-1.4-1.3 1.3a2 2 0 1 1-2.9-2.9l3-3a2 2 0 0 1 2.9 0l1.4-1.4z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1zM12 2c-2.7 0-3.1 0-4.1.1C4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2z"/></svg>',
    tk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.6 2h-3.3v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.2a6.2 6.2 0 1 0 5.3 6.2V8.6a7.8 7.8 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7z"/></svg>'
  };
  function shareBar(where) {
    var t = encodeURIComponent(title), u = encodeURIComponent(url);
    var bar = document.createElement('div'); bar.className = 'xt-share'; bar.setAttribute('data-where', where);
    bar.innerHTML = '<span class="xt-lab">Partager</span>' +
      '<a class="xt-btn" target="_blank" rel="noopener" href="https://x.com/intent/post?text=' + t + '&url=' + u + '&via=asvel_news" aria-label="Partager sur X">' + ICON.x + '</a>' +
      '<a class="xt-btn" target="_blank" rel="noopener" href="https://wa.me/?text=' + t + '%20' + u + '" aria-label="Partager sur WhatsApp">' + ICON.wa + '</a>' +
      '<a class="xt-btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + u + '" aria-label="Partager sur Facebook">' + ICON.fb + '</a>' +
      '<button class="xt-btn xt-copy" type="button" aria-label="Copier le lien">' + ICON.ln + '<span>Copier le lien</span></button>';
    var cp = bar.querySelector('.xt-copy');
    cp.addEventListener('click', function () {
      if (navigator.share && matchMedia('(max-width: 700px)').matches) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
      var done = function () { cp.querySelector('span').textContent = 'Lien copié !'; setTimeout(function () { cp.querySelector('span').textContent = 'Copier le lien'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () {}); else { window.prompt('Copiez le lien :', url); }
    });
    return bar;
  }
  var meta = art.querySelector('.cover') || art.querySelector('.meta');
  if (meta) meta.parentNode.insertBefore(shareBar('haut'), meta.nextSibling);

  var end = document.createDocumentFragment();
  end.appendChild(shareBar('bas'));
  var follow = document.createElement('aside'); follow.className = 'xt-follow';
  follow.innerHTML = '<div><b>Ne ratez plus rien de l’ASVEL</b><p>Résultats, stats, mercato et Espoirs : suivez <strong>@asvel_news</strong> au quotidien.</p></div>' +
    '<div class="xt-soc"><a target="_blank" rel="noopener" href="https://www.instagram.com/asvel_news/">' + ICON.ig + 'Instagram</a>' +
    '<a target="_blank" rel="noopener" href="https://x.com/asvel_news">' + ICON.x + 'X</a>' +
    '<a target="_blank" rel="noopener" href="https://www.tiktok.com/@asvel_news">' + ICON.tk + 'TikTok</a></div>';
  end.appendChild(follow);

  var arts = (D.articles || []).filter(function (a) { return a.fichier !== file; });
  var me = (D.articles || []).filter(function (a) { return a.fichier === file; })[0];
  var stop = /^(asvel|ldlc|apres|avec|pour|dans|leur|cette|contre|face|sous|plus|tout|toute|saison|officiel|officielle|villeurbanne|villeurbannais)$/;
  var words = function (s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3 && !stop.test(w); }); };
  var mine = words((me ? me.titre + ' ' + me.resume : title));
  var scored = arts.map(function (a, i) {
    var w = words(a.titre + ' ' + a.resume), s = 0;
    mine.forEach(function (x) { if (w.indexOf(x) > -1) s += 2; });
    if (me && a.rubrique === me.rubrique) s += 1;
    return { a: a, s: s, d: a.date };
  }).sort(function (x, y) { return y.s - x.s || (x.d < y.d ? 1 : -1); });
  var pick = scored.slice(0, 2).map(function (x) { return x.a; });
  var recent = arts.slice().sort(function (x, y) { return x.date < y.date ? 1 : -1; });
  for (var i = 0; pick.length < 4 && i < recent.length; i++) if (pick.indexOf(recent[i]) < 0) pick.push(recent[i]);
  if (pick.length) {
    var rel = document.createElement('section'); rel.className = 'xt-related';
    rel.innerHTML = '<h2>À lire aussi</h2><div class="xt-grid">' + pick.map(function (a) {
      return '<a class="xt-card" href="' + BASE + esc(location.protocol === 'file:' ? a.fichier : a.fichier.replace(/\.html$/, '')) + '"><span class="kicker">' + esc(a.rubrique) + '</span><b>' + esc(a.titre) + '</b><small>' + longDate(a.date) + '</small></a>';
    }).join('') + '</div><p class="xt-all"><a href="' + BASE + (location.protocol === 'file:' ? 'actualites.html' : 'actualites') + '">Toutes les actualités →</a></p>';
    end.appendChild(rel);
  }
  var old = art.querySelector('.share'); if (old && old.querySelector('[data-share]')) old.style.display = 'none';
  art.appendChild(end);
})();

/* ---------- En local (fichier ouvert sur le PC) : remettre .html aux liens propres ---------- */
(function () {
  if (location.protocol !== 'file:') return;
  var fix = function () {
    [].forEach.call(document.querySelectorAll('a[href]'), function (el) {
      var h = el.getAttribute('href');
      if (!h || /^(https?:|mailto:|tel:|#|data:|\/\/)/.test(h)) return;
      var m = h.match(/^([^#?]*)(.*)$/), p = m[1];
      if (p === '' || /\/$/.test(p)) p += 'index.html'; else if (!/\.[a-z0-9]+$/i.test(p)) p += '.html';
      el.setAttribute('href', p + m[2]);
    });
  };
  fix(); setTimeout(fix, 600);
})();
