/* ASVEL NEWS — scripts du site (thème, menu, compte à rebours, onglets, partage) */
(function(){
  var d=document, root=d.documentElement;

  /* Thème clair / sombre */
  function setTheme(t,save){root.setAttribute('data-theme',t);if(save){try{localStorage.setItem('theme',t)}catch(e){}}
    var m=d.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'#050506':'#0b0b0c');
    var b=d.querySelector('.theme-btn');if(b)b.setAttribute('aria-label',t==='dark'?'Passer en mode clair':'Passer en mode sombre');}
  var tb=d.querySelector('.theme-btn');
  if(tb){setTheme(root.getAttribute('data-theme')||'light');tb.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark',true)});}

  /* Menu mobile */
  var mb=d.querySelector('.menu-btn'),nav=d.getElementById('nav');
  if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus();}});}

  /* Comptes à rebours */
  var cds=d.querySelectorAll('[data-countdown]');
  function pad(n){return (n<10?'0':'')+n}
  function tick(){var now=Date.now();cds.forEach(function(el){var t=Date.parse(el.getAttribute('data-countdown'));var s=Math.max(0,Math.floor((t-now)/1000));
    var dd=Math.floor(s/86400),hh=Math.floor(s%86400/3600),mm=Math.floor(s%3600/60),ss=s%60;
    if(el.classList.contains('cd')){var b=el.querySelectorAll('b');if(b.length===4){b[0].textContent=dd;b[1].textContent=pad(hh);b[2].textContent=pad(mm);b[3].textContent=pad(ss);}}
    else{el.textContent=s<=0?'C’est parti':(dd>0?dd+' j '+pad(hh)+' h':pad(hh)+' h '+pad(mm)+' min');}});}
  if(cds.length){tick();setInterval(tick,1000);}

  /* Onglets */
  d.querySelectorAll('[role="tablist"]').forEach(function(tl){var tabs=tl.querySelectorAll('[role="tab"]');
    function sel(tab){tabs.forEach(function(t){var on=t===tab;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;var p=d.getElementById(t.getAttribute('aria-controls'));if(p)p.hidden=!on;});
      if(tab.dataset.hash&&history.replaceState)history.replaceState(null,'','#'+tab.dataset.hash);}
    tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();sel(n);}});});
    var h=location.hash.slice(1);if(h){tabs.forEach(function(t){if(t.dataset.hash===h)sel(t)});}});

  /* Filtres des matchs */
  d.querySelectorAll('[data-filter-group]').forEach(function(g){var scope=d.getElementById(g.getAttribute('data-filter-group'));
    g.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){g.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c)});
      var f=c.getAttribute('data-f');scope.querySelectorAll('[data-comp]').forEach(function(m){m.hidden=!(f==='all'||m.getAttribute('data-comp')===f)});
      scope.querySelectorAll('.month').forEach(function(h){var n=h.nextElementSibling,vis=false;if(n)n.querySelectorAll('[data-comp]').forEach(function(m){if(!m.hidden)vis=true});h.hidden=!vis;if(n)n.hidden=!vis;});});});});

  /* Partage */
  d.querySelectorAll('[data-share]').forEach(function(b){b.addEventListener('click',function(){var u=location.href.split('#')[0],t=d.title;
    if(navigator.share){navigator.share({title:t,url:u}).catch(function(){});}
    else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){b.textContent='Lien copié ✓';});}});});

  /* Barre de lecture */
  var pr=d.querySelector('.progress'),ab=d.querySelector('.abody');
  if(pr&&ab){var f=function(){var r=ab.getBoundingClientRect(),h=r.height-innerHeight*.6;pr.style.width=Math.min(100,Math.max(0,-r.top/h*100))+'%'};addEventListener('scroll',f,{passive:true});f();}

  /* Année du pied de page */
  d.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
/* Bouton retour en haut + recherche */
(function(){
  var t=document.querySelector('.totop');
  if(t){var f=function(){t.classList.toggle('on',scrollY>700)};addEventListener('scroll',f,{passive:true});f();}
  var q=document.getElementById('q'),res=document.getElementById('q-res'),cnt=document.getElementById('q-count');
  if(!q||!res)return;
  var idx=[],norm=function(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
  var escH=function(s){return String(s||'').replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  function run(){var v=norm(q.value.trim());
    if(history.replaceState)history.replaceState(null,'',v?'?q='+encodeURIComponent(q.value.trim()):location.pathname);
    if(v.length<2){res.innerHTML='';cnt.textContent='';return}
    var words=v.split(/\s+/);
    var hits=idx.map(function(e){var h=norm(e.t+' '+e.d+' '+e.k),s=0;for(var i=0;i<words.length;i++){if(h.indexOf(words[i])<0)return null;if(norm(e.t).indexOf(words[i])>=0)s+=3;else s+=1}if(e.k==='Joueur')s+=2;return {e:e,s:s}}).filter(Boolean).sort(function(a,b){return b.s-a.s}).slice(0,40);
    cnt.textContent=hits.length?hits.length+' résultat'+(hits.length>1?'s':''):'Aucun résultat pour « '+q.value.trim()+' ».';
    res.innerHTML=hits.map(function(h){var e=h.e;return '<a class="ai" href="'+e.u+'">'+(e.i?'<img src="'+e.i+'" alt="" loading="lazy" width="1200" height="630">':'<span class="tag red" style="justify-self:start">'+escH(e.k)+'</span>')+'<div><span class="kicker">'+escH(e.k)+(e.w?' · '+escH(e.w):'')+'</span><h3>'+escH(e.t)+'</h3><p>'+escH(e.d)+'</p></div></a>'}).join('');}
  fetch('/recherche.json').then(function(r){return r.json()}).then(function(j){idx=j;var p=new URLSearchParams(location.search).get('q');if(p){q.value=p}run()});
  q.addEventListener('input',run);
})();
