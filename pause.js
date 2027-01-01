/* =====================================================================
   ASVEL NEWS — INTERRUPTEUR « SITE EN PAUSE »

   Pour METTRE le site en pause   : var PAUSE = true;
   Pour ROUVRIR le site           : var PAUSE = false;

   Puis envoyer seulement ce fichier (pause.js) sur GitHub.
   ===================================================================== */
var PAUSE = false;

var PAUSE_TITRE = "SITE EN PAUSE";
var PAUSE_TEXTE = "ASVEL NEWS fait une petite pause. On revient très vite avec toute l'actu de l'ASVEL.";
/* ===================================================================== */

(function () {
  if (!PAUSE) return;
  var me = document.currentScript && document.currentScript.src ? document.currentScript.src : '';
  var ROOT = me ? me.replace(/pause\.js(\?.*)?$/, '') : '/';
  var doc = document.documentElement;
  doc.className += ' site-pause';
  try { document.title = 'Site en pause — ASVEL NEWS'; } catch (e) {}

  var css = '' +
  'html.site-pause,html.site-pause body{background:#070707!important;overflow:hidden!important;height:100%!important}' +
  'html.site-pause body>*:not(#pause-screen){display:none!important}' +
  '#pause-screen{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;flex-direction:column;' +
    'background:#070707;color:#fff;font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif;overflow:hidden;text-align:center;padding:24px}' +
  '#pause-screen *{box-sizing:border-box}' +
  /* fond : lumière rouge qui respire + grain + lignes de terrain */
  '#pause-screen canvas.ps-cv{position:absolute;inset:0;width:100%;height:100%;display:block}' +
  '#pause-screen .ps-mq{position:absolute;left:0;right:0;white-space:nowrap;font-family:Anton,Impact,"Arial Narrow",sans-serif;font-size:clamp(70px,13vw,190px);line-height:1;text-transform:uppercase;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.07);pointer-events:none;user-select:none}' +
  '#pause-screen .ps-mq div{display:inline-block;padding-right:.4em;animation:psMq 38s linear infinite}' +
  '#pause-screen .ps-mq.m1{top:4%}#pause-screen .ps-mq.m2{bottom:3%}#pause-screen .ps-mq.m2 div{animation-direction:reverse;animation-duration:46s;-webkit-text-stroke-color:rgba(181,18,27,.22)}' +
  '#pause-screen .ps-mq b{color:rgba(232,196,104,.08);-webkit-text-stroke:0;font-weight:400}' +
  '@keyframes psMq{from{transform:translateX(0)}to{transform:translateX(-100%)}}' +
  '#pause-screen .ps-ball.loop{animation:psDribble 1.15s cubic-bezier(.45,0,.55,1) infinite}' +
  '#pause-screen .ps-shadow.loop{animation:psShadowLoop 1.15s cubic-bezier(.45,0,.55,1) infinite}' +
  '#pause-screen .ps-ball.loop svg{animation:psRoll 4.6s linear infinite}' +
  '@keyframes psDribble{0%,100%{transform:translateY(-58px)}45%{transform:translateY(0) scale(1,1)}50%{transform:translateY(0) scale(1.09,.9)}55%{transform:translateY(-4px) scale(.98,1.02)}}' +
  '@keyframes psShadowLoop{0%,100%{transform:scale(.62);opacity:.35}50%{transform:scale(1.05);opacity:.85}}' +
  '@keyframes psRoll{from{transform:rotate(0)}to{transform:rotate(360deg)}}' +
  '#pause-screen .ps-content{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center}' +
  '#pause-screen .ps-content::before{content:"";position:absolute;left:50%;top:50%;width:150%;height:130%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(7,7,7,.72),rgba(7,7,7,0));z-index:-1;pointer-events:none}' +
  '#pause-screen .ps-logo,#pause-screen .ps-foot{z-index:3}' +
  '#pause-screen .ps-glow{position:absolute;left:50%;top:50%;width:130vmax;height:130vmax;transform:translate(-50%,-50%);' +
    'background:radial-gradient(circle,rgba(181,18,27,.42) 0%,rgba(181,18,27,.12) 32%,rgba(7,7,7,0) 60%);animation:psBreath 5s ease-in-out infinite}' +
  '#pause-screen .ps-court{position:absolute;left:50%;top:50%;width:min(1100px,150vw);transform:translate(-50%,-50%);opacity:.12}' +
  '#pause-screen .ps-court *{fill:none;stroke:#fff;stroke-width:3;stroke-dasharray:3400;stroke-dashoffset:3400;animation:psDraw 3.2s cubic-bezier(.6,0,.2,1) forwards}' +
  '#pause-screen .ps-court .d2{animation-delay:.35s}#pause-screen .ps-court .d3{animation-delay:.7s}#pause-screen .ps-court .d4{animation-delay:1.05s}' +
  '#pause-screen .ps-grain{position:absolute;inset:-50%;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%272%27/%3E%3C/filter%3E%3Crect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27/%3E%3C/svg%3E");animation:psGrain .9s steps(4) infinite}' +
  '#pause-screen .ps-sweep{position:absolute;top:0;bottom:0;width:38vw;left:-40vw;background:linear-gradient(90deg,transparent,rgba(255,255,255,.06),transparent);transform:skewX(-18deg);animation:psSweep 6s ease-in-out 1.6s infinite}' +
  '#pause-screen .ps-bar{position:absolute;left:0;top:0;bottom:0;width:10px;background:#B5121B;transform-origin:top;animation:psGrow 1s cubic-bezier(.7,0,.2,1) forwards;transform:scaleY(0)}' +
  /* logo */
  '#pause-screen .ps-logo{position:absolute;top:34px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;opacity:0;animation:psFade .8s ease .2s forwards}' +
  '#pause-screen .ps-logo b{font-family:Anton,Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:32px;letter-spacing:.01em;line-height:1}' +
  '#pause-screen .ps-logo i{font-weight:800;font-style:italic;font-size:22px;background:#B5121B;padding:1px 10px;letter-spacing:.12em}' +
  /* ballon qui rebondit puis s'arrête */
  '#pause-screen .ps-stage{position:relative;width:140px;height:150px;margin-bottom:6px}' +
  '#pause-screen .ps-ball{position:absolute;left:50%;bottom:22px;width:86px;height:86px;margin-left:-43px;border-radius:50%;' +
    'background:radial-gradient(circle at 34% 30%,#ffb26b 0%,#f0802a 32%,#c95810 70%,#8f3b07 100%);box-shadow:inset -8px -10px 18px rgba(0,0,0,.35),0 0 40px rgba(240,128,42,.25);' +
    'animation:psBounce 2.6s cubic-bezier(.3,0,.7,1) forwards}' +
  '#pause-screen .ps-ball svg{position:absolute;inset:0;width:100%;height:100%;animation:psSpin 2.6s ease-out forwards}' +
  '#pause-screen .ps-shadow{position:absolute;left:50%;bottom:10px;width:90px;height:14px;margin-left:-45px;border-radius:50%;background:rgba(0,0,0,.7);filter:blur(4px);animation:psShadow 2.6s cubic-bezier(.3,0,.7,1) forwards}' +
  /* icône pause sur le ballon */
  '#pause-screen .ps-pz.off{display:none}' +
  '#pause-screen .ps-pz{position:absolute;left:50%;bottom:22px;width:86px;height:86px;margin-left:-43px;display:flex;align-items:center;justify-content:center;gap:12px;opacity:0;animation:psFade .5s ease 2.5s forwards}' +
  '#pause-screen .ps-pz span{width:13px;height:38px;background:#fff;border-radius:3px;box-shadow:0 2px 8px rgba(0,0,0,.4);animation:psPulse 1.6s ease-in-out 3s infinite}' +
  '#pause-screen .ps-pz span+span{animation-delay:3.2s}' +
  /* titre lettre par lettre */
  '#pause-screen h1{position:relative;margin:0;font-family:Anton,Impact,"Arial Narrow",sans-serif;font-weight:400;font-size:clamp(54px,11vw,150px);line-height:.95;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap}' +
  '#pause-screen h1 span{display:inline-block;opacity:0;transform:translateY(40px) scale(.9);filter:blur(6px);animation:psLetter .7s cubic-bezier(.2,.8,.2,1) forwards}' +
  '#pause-screen h1 .gold{color:#E8C468}' +
  '#pause-screen .ps-line{width:0;height:4px;background:#B5121B;margin:22px auto 20px;animation:psLine .9s cubic-bezier(.7,0,.2,1) 2.2s forwards}' +
  '#pause-screen p{position:relative;max-width:640px;margin:0 auto;font-weight:700;font-size:clamp(19px,2.4vw,26px);line-height:1.3;color:#cfcfcf;opacity:0;animation:psUp .8s ease 2.5s forwards}' +
  '#pause-screen .ps-soc{position:relative;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:28px;opacity:0;animation:psUp .8s ease 2.8s forwards}' +
  '#pause-screen .ps-soc a{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:1.5px solid rgba(255,255,255,.75);color:#fff;text-decoration:none;font-weight:800;font-size:17px;letter-spacing:.08em;text-transform:uppercase;transition:background .2s,color .2s,border-color .2s}' +
  '#pause-screen .ps-soc a:hover{background:#B5121B;border-color:#B5121B}' +
  '#pause-screen .ps-soc svg{width:18px;height:18px;fill:currentColor}' +
  '#pause-screen .ps-foot{position:absolute;bottom:26px;left:0;right:0;font-weight:700;font-size:15px;letter-spacing:.22em;text-transform:uppercase;color:#777;opacity:0;animation:psFade 1s ease 3.2s forwards}' +
  '#pause-screen .ps-dots span{display:inline-block;animation:psDot 1.4s infinite}#pause-screen .ps-dots span:nth-child(2){animation-delay:.2s}#pause-screen .ps-dots span:nth-child(3){animation-delay:.4s}' +
  '@keyframes psBreath{0%,100%{opacity:.75;transform:translate(-50%,-50%) scale(1)}50%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}}' +
  '@keyframes psDraw{to{stroke-dashoffset:0}}' +
  '@keyframes psGrain{0%{transform:translate(0,0)}25%{transform:translate(-5%,3%)}50%{transform:translate(4%,-4%)}75%{transform:translate(-3%,-2%)}100%{transform:translate(2%,4%)}}' +
  '@keyframes psSweep{0%{left:-40vw}60%,100%{left:120vw}}' +
  '@keyframes psGrow{to{transform:scaleY(1)}}' +
  '@keyframes psFade{to{opacity:1}}' +
  '@keyframes psUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
  '@keyframes psLine{to{width:min(260px,50vw)}}' +
  '@keyframes psLetter{to{opacity:1;transform:none;filter:none}}' +
  '@keyframes psBounce{0%{transform:translateY(-260px)}18%{transform:translateY(0) scale(1.08,.9)}22%{transform:translateY(-6px) scale(.97,1.03)}38%{transform:translateY(-110px)}54%{transform:translateY(0) scale(1.05,.94)}66%{transform:translateY(-40px)}78%{transform:translateY(0) scale(1.02,.98)}86%{transform:translateY(-12px)}94%,100%{transform:translateY(0)}}' +
  '@keyframes psShadow{0%{transform:scale(.3);opacity:.2}18%{transform:scale(1.05);opacity:.8}38%{transform:scale(.6);opacity:.4}54%{transform:scale(1);opacity:.8}66%{transform:scale(.8);opacity:.6}78%,100%{transform:scale(1);opacity:.8}}' +
  '@keyframes psSpin{from{transform:rotate(-200deg)}to{transform:rotate(0)}}' +
  '@keyframes psPulse{0%,100%{opacity:1}50%{opacity:.45}}' +
  '@keyframes psDot{0%,60%,100%{opacity:.2}30%{opacity:1}}' +
  '@media (prefers-reduced-motion:reduce){#pause-screen .ps-mq div{animation-duration:120s}}';

  var st = document.createElement('style');
  st.id = 'pause-style';
  st.appendChild(document.createTextNode(css));
  (document.head || doc).appendChild(st);

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var words = PAUSE_TITRE.split(' ');
  var k = 0, title = words.map(function (w, wi) {
    return w.split('').map(function (ch) {
      var d = (0.9 + (k++) * 0.07).toFixed(2);
      return '<span class="' + (wi === words.length - 1 ? 'gold' : '') + '" style="animation-delay:' + d + 's">' + esc(ch) + '</span>';
    }).join('');
  }).join('<span style="width:.28em"></span>');

  var ig = '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1zM12 2c-2.7 0-3.1 0-4.1.1C4.2 2.2 2.2 4.2 2.1 7.9 2 8.9 2 9.3 2 12s0 3.1.1 4.1c.1 3.7 2.1 5.7 5.8 5.8 1 .1 1.4.1 4.1.1s3.1 0 4.1-.1c3.7-.1 5.7-2.1 5.8-5.8.1-1 .1-1.4.1-4.1s0-3.1-.1-4.1c-.1-3.7-2.1-5.7-5.8-5.8C15.1 2 14.7 2 12 2z"/></svg>';
  var xx = '<svg viewBox="0 0 24 24"><path d="M18.9 2H22l-6.8 7.8L23 22h-6.1l-4.8-6.3L6.6 22H3.5l7.3-8.3L1 2h6.2l4.3 5.7L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z"/></svg>';

  var MQ = 'Site en pause <b>/</b> ASVEL NEWS <b>/</b> À très vite <b>/</b> ';
  var MQ2 = 'ASVEL NEWS <b>/</b> Villeurbanne <b>/</b> Site en pause <b>/</b> ';
  var html = '' +
    '<canvas class="ps-cv"></canvas>' +
    '<div class="ps-glow"></div>' +
    '<div class="ps-mq m1"><div>' + MQ + '</div><div>' + MQ + '</div></div>' +
    '<div class="ps-mq m2"><div>' + MQ2 + '</div><div>' + MQ2 + '</div></div>' +
    '<div class="ps-grain"></div><div class="ps-sweep"></div><div class="ps-bar"></div>' +
    '<div class="ps-logo"><b>ASVEL</b><i>NEWS</i></div>' +
    '<div class="ps-content">' +
    '<div class="ps-stage" aria-hidden="true"><div class="ps-shadow"></div>' +
      '<div class="ps-ball"><svg viewBox="0 0 86 86"><g fill="none" stroke="#3b1803" stroke-width="2.6" stroke-linecap="round">' +
        '<path d="M43 1v84M1 43h84"/><path d="M14 13c12 12 12 48 0 60"/><path d="M72 13c-12 12-12 48 0 60"/></g></svg></div>' +
      '<div class="ps-pz"><span></span><span></span></div>' +
    '</div>' +
    '<h1 aria-label="' + esc(PAUSE_TITRE) + '">' + title + '</h1>' +
    '<div class="ps-line"></div>' +
    '<p>' + esc(PAUSE_TEXTE) + '</p>' +
    '<div class="ps-soc">' +
      '<a href="https://www.instagram.com/asvel_news/" target="_blank" rel="noopener">' + ig + 'Instagram</a>' +
      '<a href="https://x.com/asvel_actu" target="_blank" rel="noopener">' + xx + 'X</a>' +
    '</div>' +
    '</div>' +
    '<div class="ps-foot">À très vite<span class="ps-dots"><span>.</span><span>.</span><span>.</span></span></div>';


  function start(el) {
    // ballon : rebonds d'entrée puis dribble continu
    setTimeout(function () {
      var b = el.querySelector('.ps-ball'), sh = el.querySelector('.ps-shadow'), pz = el.querySelector('.ps-pz');
      if (b) b.classList.add('loop'); if (sh) sh.classList.add('loop'); if (pz) pz.classList.add('off');
    }, 3600);
    var cv = el.querySelector('canvas.ps-cv'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    var slow = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.3 : 1;
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
    size(); window.addEventListener('resize', size);
    var R = Math.random, TAU = 6.2832, RED = '181,18,27', GOLD = '232,196,104', ORANGE = '240,128,42';

    /* --- 1. Projecteurs + étincelles + parquet --- */
    var E = []; for (var i = 0; i < 140; i++) E.push({ x: R(), y: R(), z: .3 + R() * .9, w: R() * TAU, g: R() < .35, a: .3 + R() * .6 });
    function beam(x, ang, col, len, wid, al) {
      ctx.save(); ctx.translate(x, -40); ctx.rotate(ang);
      var g = ctx.createLinearGradient(0, 0, 0, len);
      g.addColorStop(0, 'rgba(' + col + ',' + (.32 * al) + ')'); g.addColorStop(.6, 'rgba(' + col + ',' + (.07 * al) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.lineTo(wid, len); ctx.lineTo(-wid, len); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    function floor(t, al) {
      var hz = H * .64, sp = (t * .35) % 1;
      for (var r = 0; r < 14; r++) { var k = (r + sp) / 14, y = hz + (H - hz) * k * k; ctx.strokeStyle = 'rgba(255,255,255,' + (.07 * al * Math.min(1, k * 2.2)) + ')'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (var c = -12; c <= 12; c++) { var g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, c === 0 ? 'rgba(' + RED + ',' + (.4 * al) + ')' : 'rgba(255,255,255,' + (.06 * al) + ')'); ctx.strokeStyle = g; ctx.beginPath(); ctx.moveTo(W / 2 + c * 18, hz); ctx.lineTo(W / 2 + c * W * .16, H); ctx.stroke(); }
    }
    function sceneSpots(t, al) {
      ctx.lineWidth = 1; floor(t, al);
      ctx.globalCompositeOperation = 'lighter';
      var L = Math.max(W, H) * 1.3;
      beam(W * .18, Math.sin(t * .55) * .55 - .15, '255,255,255', L, L * .16, al);
      beam(W * .5, Math.sin(t * .42 + 2) * .5, RED, L, L * .2, al);
      beam(W * .82, Math.sin(t * .5 + 4) * .55 + .15, GOLD, L, L * .15, al);
      for (var j = 0; j < E.length; j++) {
        var p = E[j], y = ((p.y - t * .03 * p.z * 1.6) % 1 + 1) % 1, x = p.x + Math.sin(p.w + t * .8) * .01;
        var px = x * W, py = y * H, rr = (1 + p.z * 2.2) * 4, fl = p.a * al * (.6 + .4 * Math.sin(t * 3 + j));
        var g = ctx.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, 'rgba(' + (p.g ? '255,214,120' : '255,60,60') + ',' + fl + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, rr, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    /* --- 2. Hyperespace : traînées de lumière depuis le centre --- */
    var S = []; for (i = 0; i < 220; i++) S.push({ a: R() * TAU, d: R(), v: .25 + R() * .9, c: R() < .45 ? RED : (R() < .5 ? GOLD : '255,255,255') });
    function sceneWarp(t, al) {
      var cx = W / 2, cy = H * .44, M = Math.hypot(W, H) * .6;
      ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      for (var j = 0; j < S.length; j++) {
        var s = S[j], d = (s.d + t * s.v * .22) % 1, d2 = Math.max(0, d - .06 - d * .12);
        var e1 = d * d, e2 = d2 * d2, ca = Math.cos(s.a + t * .05), sa = Math.sin(s.a + t * .05);
        ctx.strokeStyle = 'rgba(' + s.c + ',' + (al * Math.min(1, d * 2.5) * .6) + ')'; ctx.lineWidth = .6 + d * 3.2;
        ctx.beginPath(); ctx.moveTo(cx + ca * e2 * M, cy + sa * e2 * M); ctx.lineTo(cx + ca * e1 * M, cy + sa * e1 * M); ctx.stroke();
      }
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, M * .35); g.addColorStop(0, 'rgba(' + RED + ',' + (.35 * al) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    }

    /* --- 3. Tirs : ballons en cloche avec traînée --- */
    function ball(x, y, r, rot, al) {
      ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(rot);
      var g = ctx.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#ffb26b'); g.addColorStop(.5, '#e8761f'); g.addColorStop(1, '#8f3b07');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(40,15,3,.85)'; ctx.lineWidth = Math.max(1, r * .07);
      ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
      ctx.beginPath(); ctx.arc(-r * 1.25, 0, r * .95, -.85, .85); ctx.stroke(); ctx.beginPath(); ctx.arc(r * 1.25, 0, r * .95, Math.PI - .85, Math.PI + .85); ctx.stroke();
      ctx.restore();
    }
    var SH = []; for (i = 0; i < 7; i++) SH.push({ o: i / 7, dir: i % 2 ? 1 : -1, h: .45 + R() * .35, r: .025 + R() * .03, dur: 2.6 + R() * 1.4 });
    function sceneShots(t, al) {
      floor(t * .4, al * .7);
      var m = Math.min(W, H);
      for (var j = 0; j < SH.length; j++) {
        var s = SH[j], k = ((t / s.dur) + s.o) % 1, rr = s.r * m * 1.4;
        for (var q = 10; q >= 0; q--) {
          var kk = k - q * .012; if (kk < 0) continue;
          var x = s.dir > 0 ? (-.1 + 1.2 * kk) * W : (1.1 - 1.2 * kk) * W, y = H * (.85 - s.h * 4 * kk * (1 - kk));
          if (q === 0) ball(x, y, rr, t * 4 * s.dir, al * .95);
          else { ctx.fillStyle = 'rgba(' + ORANGE + ',' + (al * .06 * (11 - q) / 11) + ')'; ctx.beginPath(); ctx.arc(x, y, rr * (1 - q * .05), 0, TAU); ctx.fill(); }
        }
      }
    }

    /* --- 4. Terrain néon qui se trace en boucle --- */
    function sceneNeon(t, al) {
      var w = Math.min(W * .92, H * 1.5), h = w * .53, x0 = (W - w) / 2, y0 = H * .48 - h / 2, k = (t % 6) / 6;
      var path = new Path2D();
      path.rect(x0, y0, w, h); path.moveTo(x0 + w / 2, y0); path.lineTo(x0 + w / 2, y0 + h);
      path.moveTo(x0 + w / 2 + h * .17, y0 + h / 2); path.arc(x0 + w / 2, y0 + h / 2, h * .17, 0, TAU);
      path.moveTo(x0, y0 + h * .09); path.lineTo(x0 + w * .15, y0 + h * .09); path.arc(x0 + w * .15, y0 + h / 2, h * .41, -Math.PI / 2, Math.PI / 2); path.lineTo(x0, y0 + h * .91);
      path.moveTo(x0 + w, y0 + h * .09); path.lineTo(x0 + w * .85, y0 + h * .09); path.arc(x0 + w * .85, y0 + h / 2, h * .41, -Math.PI / 2, Math.PI / 2, true); path.lineTo(x0 + w, y0 + h * .91);
      path.rect(x0, y0 + h * .34, w * .19, h * .32); path.rect(x0 + w * .81, y0 + h * .34, w * .19, h * .32);
      var per = 6 * w;
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.setLineDash([per * Math.min(1, k * 1.4), per]);
      ctx.shadowColor = 'rgba(' + RED + ',' + al + ')'; ctx.shadowBlur = 24; ctx.strokeStyle = 'rgba(255,90,90,' + (.55 * al) + ')'; ctx.lineWidth = 3; ctx.stroke(path);
      ctx.shadowColor = 'rgba(' + GOLD + ',' + al + ')'; ctx.shadowBlur = 10; ctx.strokeStyle = 'rgba(255,235,190,' + (.35 * al) + ')'; ctx.lineWidth = 1.2; ctx.stroke(path);
      ctx.restore();
      var sx = x0 + w * ((t * .18) % 1), g = ctx.createLinearGradient(sx - 120, 0, sx + 120, 0);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,' + (.07 * al) + ')'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(sx - 120, y0, 240, h);
    }

    /* --- 5. Écran LED : vague de points façon tableau d'affichage --- */
    function sceneLed(t, al) {
      var st = Math.max(16, Math.round(Math.min(W, H) / 34));
      ctx.globalCompositeOperation = 'lighter';
      for (var y = st / 2; y < H; y += st) for (var x = st / 2; x < W; x += st) {
        var u = x / W, v = y / H;
        var w1 = Math.sin(u * 9 + t * 1.8) + Math.sin(v * 7 - t * 1.3) + Math.sin((u + v) * 6 + t);
        var n = (w1 + 3) / 6; if (n < .36) continue;
        var e = (n - .36) / .64, col = e > .75 ? GOLD : RED;
        ctx.fillStyle = 'rgba(' + col + ',' + (al * e * .8) + ')';
        ctx.beginPath(); ctx.arc(x, y, st * .16 + e * st * .2, 0, TAU); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    var SC = [sceneSpots, sceneWarp, sceneShots, sceneNeon, sceneLed], DUR = 9, FADE = 1.6;
    var t0 = performance.now(), off = Math.floor(R() * SC.length);
    function frame(now) {
      var t = Math.max(0, now - t0) / 1000 * slow;
      ctx.clearRect(0, 0, W, H);
      var cyc = t / DUR, i = Math.floor(cyc), f = (cyc - i) * DUR, a = SC[((i + off) % SC.length + SC.length) % SC.length], b = SC[((i + 1 + off) % SC.length + SC.length) % SC.length];
      var fade = Math.max(0, (f - (DUR - FADE)) / FADE);
      a(t, 1 - fade); if (fade > 0) b(t, fade);
      if (document.getElementById('pause-screen')) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function mount() {
    if (document.getElementById('pause-screen') || !document.body) return;
    var el = document.createElement('div');
    el.id = 'pause-screen';
    el.setAttribute('role', 'alert');
    el.innerHTML = html;
    document.body.appendChild(el);
    start(el);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  // sécurité : si le site essaie de remettre quelque chose par-dessus
  setTimeout(mount, 1500);
})();
