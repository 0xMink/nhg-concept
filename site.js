(function(){
  // cache busting: GitHub Pages lets browsers keep a page for ten minutes and assets far longer.
  // Ask for the current build id uncached; if this page is older, reload once so the fresh HTML (with new asset hashes) is fetched.
  var mine=document.documentElement.getAttribute('data-build'); if(!mine||location.protocol==='file:') return;
  fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(v){
    if(!v.build||v.build===mine) return;
    var k='nhg-reloaded-'+v.build; try{ if(sessionStorage.getItem(k)) return; sessionStorage.setItem(k,'1'); }catch(e){}
    location.reload();
  }).catch(function(){});
})();

(function(){
  var root=document.documentElement;
  // ?name=full previews the full legal name as the header wordmark; ?name=lockup returns
  try{ var wq=location.search.match(/[?&]name=(full|lockup)/); if(wq) sessionStorage.setItem('nhg-name',wq[1]); if(sessionStorage.getItem('nhg-name')==='full') document.documentElement.classList.add('fullname'); }catch(e){}
  // ?palette=gold previews the navy-and-gold colours side by side with the current ones; remembered for the tab
  try{ var pq=location.search.match(/[?&]palette=(gold|current)/); if(pq) sessionStorage.setItem('nhg-palette',pq[1]); if(sessionStorage.getItem('nhg-palette')==='gold') document.documentElement.classList.add('gold'); }catch(e){}
  // The refined look (look_v2.py) is the default; ?look=current shows the earlier approved look, ?look=v2 returns. Remembered for the tab.
  try{ var lq=location.search.match(/[?&]look=(v2|current)/); if(lq) sessionStorage.setItem('nhg-look',lq[1]); if(sessionStorage.getItem('nhg-look')==='current') document.documentElement.classList.remove('v2'); else document.documentElement.classList.add('v2'); }catch(e){}
    // Know Your Rights search (homepage). Loads kyr-search.json on first use; nothing typed is stored or sent anywhere.
  (function(){
    var box=document.querySelector('.kyrsearch'); if(!box) return;
    var q=box.querySelector('.kyrq'), res=box.querySelector('.kyrres'), none=box.querySelector('.kyrnone'), st=box.querySelector('.kyrstatus');
    var es=document.documentElement.lang==='es', data=null, loading=false;
    function norm(s){ return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9$ ]+/g,' '); }
    function load(cb){ if(data){cb();return;} if(loading) return; loading=true;
      fetch('kyr-search.json').then(function(r){return r.json();}).then(function(d){
        data=d.map(function(g){ return {g:g, t:norm(g.t), all:norm([g.t,g.d,g.q.join(' '),g.k,g.p].join(' '))}; }); cb(); }).catch(function(){ loading=false; }); }
    var STOP=' a an the i im me my mine we our you your he she it they them was were is are am be been being have has had do does did didnt dont doesnt not no to of at in on by for from with and or but if what who how when why can could should would will that this there here as about after before because so get got just still yo mi mis me nos el la los las un una unos unas de del al en con por para que y o pero se le les lo su sus es son fue era estaba estoy esta este esto ser hay muy mas ya cuando como donde porque si tengo tiene puedo puede '.split(' ').reduce(function(o,w){if(w)o[w]=1;return o;},{});
    var PHR=[[/\b(not|never|didnt|did not|dont|doesnt|wont|wouldnt|hasnt|havent|no)( been| get| be)? (paid|pay|paying)\b/g,' unpaid '],[/\bno (me )?(pagaron|pagan|paga|pago|pagado|pagada|pagados|pagadas)\b/g,' nopagado '],[/\b(pagaron|pagadas|pagados)\b/g,' nopagado '],[/\b(time and a half|ot)\b/g,' overtime '],[/\b(let go|laid off|lost my job)\b/g,' fired '],[/\bhoras extra\b/g,' horas extras ']];
    var SYN={unpaid:['unpaid','not paid','wage theft'],nopagado:['no pagad','no me pagaron','robo de salario'],
      fell:['fall','fell','slip','trip'],fall:['fall','fell','slip','trip'],falling:['fall'],fallen:['fall'],slipped:['slip'],tripped:['trip'],
      hurt:['hurt','injur','accident'],injured:['injur','hurt','accident'],injury:['injur','hurt'],injuries:['injur','hurt'],
      boss:['boss','employer','supervisor','manager'],manager:['manager','supervisor','boss','employer'],supervisor:['supervisor','boss','employer'],employer:['employer','boss','company'],company:['company','employer'],
      pay:['pay','paid','wage','salar'],paid:['paid','pay','wage'],paycheck:['paycheck','pay','wage'],wages:['wage'],salary:['salar','wage'],money:['money','wage','pay'],
      work:['work','job'],job:['job','work'],workplace:['work','job'],worker:['work'],fire:['fired','terminat'],fired:['fired','terminat','let go'],terminated:['terminat','fired'],
      car:['car','auto','vehicle'],auto:['auto','car'],hit:['hit','struck'],harassed:['harass'],harassing:['harass'],
      cai:['caid','cai','caer','resbal','tropez'],caida:['caid','caer'],caer:['caid','caer'],resbale:['resbal'],tropece:['tropez','tropiez'],
      trabajo:['trabaj','obra','empleo'],trabajando:['trabaj','obra'],jefe:['jefe','empleador','supervisor'],patron:['jefe','empleador'],
      lesionado:['lesion','accidente'],lastimado:['lesion','lastim','accidente'],herido:['lesion','herid','accidente'],
      despidieron:['despid','despido'],despedido:['despid','despido'],botaron:['despid','despido'],acosa:['acoso'],acosado:['acoso'],acosada:['acoso'],
      carro:['carro','auto','coche'],crash:['accident','collision','crash'],crashed:['accident','collision'],wreck:['accident','collision'],choque:['accidente','colision','choque'],choco:['accidente','colision'],chocaron:['accidente','colision'],lastime:['lesion','lastim','accidente'],lastimo:['lesion','lastim','accidente'],lesione:['lesion','accidente'],nino:['nino','nina','ninez','infantil','menor'],nina:['nino','nina','ninez','infantil','menor'],kid:['child','kid','minor'],child:['child','kid','minor'],coche:['carro','auto','coche'],pagan:['pag'],paga:['pag'],pago:['pag']};
    function alts(w){ if(SYN[w]) return SYN[w]; var a=[w];
      var m=w.match(/^(.{4,}?)(ing|ed|es|s|aron|ados|adas|ado|ada|iendo|ando)$/); if(m) a.push(m[1]); return a; }
    function run(){
      var t=' '+norm(q.value)+' '; PHR.forEach(function(p){ t=t.replace(p[0],p[1]); });
      var words=t.split(' ').filter(function(w){return w.length>1 && !STOP[w];});
      words=words.filter(function(w,i){return words.indexOf(w)===i;});
      if(!words.length){ res.hidden=true; none.hidden=true; st.textContent=''; return; }
      load(function(){
        var best=0, phrase=words.join(' ');
        var scored=data.map(function(x){ var n=0,s=0; words.forEach(function(w){ var A=alts(w), inT=false, inA=false;
            for(var j=0;j<A.length;j++){ if(x.t.indexOf(A[j])>=0) inT=true; if(x.all.indexOf(A[j])>=0) inA=true; }
            if(inA){ n++; s+= inT?3:1; } });
          if(phrase.length>3 && x.all.indexOf(phrase)>=0) s+=4; if(n>best) best=n; return {x:x,n:n,s:s}; });
        var need=best, ok=best>0 && best>=Math.ceil(words.length/2);
        var hits=ok ? scored.filter(function(h){return h.n>=need;}).sort(function(a,b){return (b.n-a.n)||(b.s-a.s);}).slice(0,8) : [];
        res.innerHTML='';
        hits.forEach(function(h){ var a=document.createElement('a'); a.href=h.x.g.u;
          var n=document.createElement('span'); n.className='n'; n.textContent=h.x.g.t;
          var p=document.createElement('span'); p.className='pr'; p.textContent=h.x.g.p; n.appendChild(p); a.appendChild(n); res.appendChild(a); });
        res.hidden=!hits.length; none.hidden=!!hits.length;
        st.textContent = hits.length ? (es ? hits.length+(hits.length===1?' guía encontrada':' guías encontradas') : hits.length+(hits.length===1?' guide found':' guides found')) : (es ? 'Ninguna guía encontrada' : 'No guides found');
      });
    }
    var tm; q.addEventListener('input', function(){ clearTimeout(tm); tm=setTimeout(run,120); });
    q.addEventListener('focus', function(){ load(function(){}); }, {once:true});
  })();
  // ?notes=1 shows every review note and slot; ?notes=0 returns to the clean view. Remembered for the tab.
  try{ var nq=location.search.match(/[?&]notes=([01])/); if(nq) sessionStorage.setItem('nhg-notes',nq[1]); if(sessionStorage.getItem('nhg-notes')==='1') root.classList.remove('viewing'); }catch(e){}
  if(document.querySelector('header.top.solid')) root.classList.add('solid-hdr');
  function pin(){ var on=window.innerWidth>=900 && window.scrollY>96 && (root.classList.contains('past-hero')||root.classList.contains('no-hero')); root.classList.toggle('pinned',on); }
  window.addEventListener('scroll',pin,{passive:true}); window.addEventListener('resize',pin); new MutationObserver(pin).observe(root,{attributes:true,attributeFilter:['class']});
  var NAV={"en": [["Personal Injury", "injury.html"], ["Employment Law", "employment.html"], ["Sexual & Physical Abuse", "abuse.html"], ["Know Your Rights", "know-your-rights.html"], ["Case Results", "results.html"], ["About the Firm", "about.html"], ["Our Team", "attorneys.html"], ["Contact", "contact.html"]], "es": [["Lesiones personales", "lesiones-personales.html"], ["Derecho laboral", "empleo.html"], ["Abuso sexual y físico", "abuso.html"], ["Conozca sus derechos", "conozca-sus-derechos.html"], ["Resultados de casos", "resultados.html"], ["Sobre la firma", "sobre-la-firma.html"], ["Nuestro equipo", "nuestro-equipo.html"], ["Contacto", "contacto.html"]]};
  var ACT={en:["Call 516-228-5100","Text 516-362-2613"],es:["Llame al 516-228-5100","Texto al 516-362-2613"]};
  function show(l){
    ['page','desk','mob'].forEach(function(k){
      var en=document.getElementById(k+'-en'), es=document.getElementById(k+'-es');
      if(en&&es){ if(k==='page'){ en.style.display=l==='en'?'':'none'; es.style.display=l==='es'?'':'none'; } }
    });
  }
  function setLang(l){
    root.setAttribute('data-lang',l); root.setAttribute('lang',l);
    setTimeout(function(){ var c=document.querySelector('#page-'+l+' .hero .cta'); if(c){ var r=c.getBoundingClientRect(); root.classList.toggle('past-hero', r.bottom<0); } },50);
    try{localStorage.setItem('nhg-lang',l)}catch(e){}
    show(l);
    document.querySelectorAll('.pill').forEach(function(p){
      var sp=p.querySelectorAll(':scope > button, :scope > span'); if(sp.length!==2) return;
      var a=sp[0].textContent.trim(), b=sp[1].textContent.trim();
      if((a==='EN'||a==='ES')&&(b==='EN'||b==='ES')){ sp.forEach(function(s){ var on=s.textContent.trim().toLowerCase()===l; s.classList.toggle('on', on); if(s.tagName==='BUTTON') s.setAttribute('aria-pressed', on?'true':'false'); }); }
    });
    var L={en:{menu:'Menu',close:'Close',lang:'Language',skip:'Skip to content',tab:'Contact us','reach-eyebrow':'Free case review','reach-title':'Reach Us the Way You Prefer','reach-lead':'Call, text, email or send a message. Someone from this office replies, in English or Spanish.','reach-call':'Call','reach-text':'Text','reach-email':'Email','reach-email-sub':'Write to the office','reach-msg':'Send a message','reach-msg-sub':'We reply during business hours'},
           es:{menu:'Menú',close:'Cerrar',lang:'Idioma',skip:'Ir al contenido',tab:'Contáctenos','reach-eyebrow':'Revisión gratis de su caso','reach-title':'Comuníquese como prefiera','reach-lead':'Llame, envíenos un mensaje de texto, un correo o un mensaje. Alguien de esta oficina le responde, en español o en inglés.','reach-call':'Llamar','reach-text':'Mensaje de texto','reach-email':'Correo electrónico','reach-email-sub':'Escríbale a la oficina','reach-msg':'Enviar un mensaje','reach-msg-sub':'Respondemos en horario de oficina'}}[l];
    document.querySelectorAll('[data-l]').forEach(function(e){ if(L[e.getAttribute('data-l')]) e.textContent=L[e.getAttribute('data-l')]; });
    var rc=document.querySelector('#reach .close'); if(rc) rc.setAttribute('aria-label',L.close);
    var rm=document.querySelector('#reach .reach-msg'); if(rm){ var local=document.querySelector('#page-'+l+' #intake'+(l==='es'?'-es':'')); rm.href=local?('#intake'+(l==='es'?'-es':'')):((l==='es'?'contacto.html':'contact.html')+'#intake'+(l==='es'?'-es':'')); }
    document.querySelectorAll('.menu-btn').forEach(function(b){ b.setAttribute('aria-label',L.menu); });
    var cl=document.querySelector('#sheet .close'); if(cl) cl.setAttribute('aria-label',L.close);
    var sh=document.getElementById('sheet'); if(sh) sh.setAttribute('aria-label',L.menu);
    document.querySelectorAll('.pill[role=group]').forEach(function(p){ p.setAttribute('aria-label',L.lang); });
    document.querySelectorAll('.skip').forEach(function(a){ a.textContent=L.skip; });
    var nav=document.querySelector('#sheet nav'); if(nav){ nav.innerHTML=''; NAV[l].forEach(function(t){ var a=document.createElement('a'); a.href=t[1]; a.textContent=t[0]; nav.appendChild(a); }); }
    var acts=document.querySelector('#sheet .acts'); if(acts){ acts.innerHTML=''; var c=document.createElement('a'); c.className='btn primary'; c.href='tel:+15162285100'; c.textContent=ACT[l][0]; var t=document.createElement('a'); t.className='btn outline'; t.href='sms:+15163622613'; t.textContent=ACT[l][1]; acts.appendChild(c); acts.appendChild(t); }
  }
  var lastTrigger=null;
  function pages(){ return document.querySelectorAll('#page-en, #page-es, .tag'); }
  function openDlg(id,btn){ var sh=document.getElementById(id); sh.classList.add('open'); root.classList.add('dlg-open'); lastTrigger=btn; if(btn) btn.setAttribute('aria-expanded','true'); pages().forEach(function(p){ p.setAttribute('inert',''); }); var c=sh.querySelector('.close'); if(c) c.focus(); }
  function closeDlg(id){ var sh=document.getElementById(id); sh.classList.remove('open'); root.classList.remove('dlg-open'); pages().forEach(function(p){ p.removeAttribute('inert'); }); if(lastTrigger){ lastTrigger.setAttribute('aria-expanded','false'); lastTrigger.focus(); } }
  function openSheet(btn){ openDlg('sheet',btn); } function closeSheet(){ closeDlg('sheet'); }
  function openDialog(){ return document.querySelector('#sheet.open, .dlg.open'); }
  document.addEventListener('keydown',function(e){ var sh=openDialog(); if(e.key!=='Tab'||!sh) return; var f=sh.querySelectorAll('button, a[href]'); if(!f.length) return; var first=f[0], last=f[f.length-1]; if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); } else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); } });
  document.addEventListener('keydown',function(e){ var sh=openDialog(); if(e.key==='Escape' && sh) closeDlg(sh.id); });
  document.addEventListener('click',function(e){ var t=e.target.closest('.open-reach'); if(t){ e.preventDefault(); openDlg('reach',t); return; } var c=e.target.closest('#reach .close'); if(c){ closeDlg('reach'); return; } if(e.target.id==='reach'){ closeDlg('reach'); return; } var a=e.target.closest('#reach a[href^="#"]'); if(a){ closeDlg('reach'); } });
  // results: show the first 10 rows, the rest behind "Show all"
  document.querySelectorAll('[id^=allrows]').forEach(function(a){ if(!document.querySelector('[id^=showall]')) return; var n=a.hasAttribute('data-show')?+a.getAttribute('data-show'):10; a.querySelectorAll('.row').forEach(function(r,i){ if(i>=n) r.classList.add('hid'); }); });
  document.addEventListener('click',function(e){
    var pk=e.target.closest('.chips.pick button'); if(pk){ e.preventDefault(); var grp=pk.parentElement, single=grp.classList.contains('one');
      if(single){ grp.querySelectorAll('button').forEach(function(b){ var on=b===pk; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); }); }
      else { var on=!pk.classList.contains('on'); pk.classList.toggle('on',on); pk.setAttribute('aria-pressed',on?'true':'false'); }
      return; }
    var fp=e.target.closest('.formpill button'); if(fp){ e.preventDefault(); fp.parentElement.querySelectorAll('button').forEach(function(b){ var on=b===fp; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); b.style.background=on?'var(--ink)':'transparent'; b.style.color=on?'var(--paper)':'var(--ink)'; }); return; }
    var s=e.target.closest('.pill button, .pill span');
    if(s){ var t=s.textContent.trim(); if(t==='EN'||t==='ES'){ e.preventDefault(); var nl=t.toLowerCase(), de=document.documentElement, pl=de.getAttribute('data-page-lang'), al=de.getAttribute('data-alt'); if(pl&&al){ if(nl!==pl){ try{localStorage.setItem('nhg-lang',nl)}catch(_){} location.href=al; } } else setLang(nl); } return; }
    if(e.target.closest('.menu-btn')){ e.preventDefault(); openSheet(e.target.closest('.menu-btn')); return; }
    if(e.target.closest('#sheet .close')){ e.preventDefault(); closeSheet(); return; }
    if(e.target.closest('[id^=showall]')){ e.preventDefault(); var w=e.target.closest('[lang]')||document; w.querySelectorAll('[id^=allrows] .row').forEach(function(r){r.classList.remove('hid')}); e.target.closest('[id^=showall]').style.display='none'; return; }
    var send=e.target.closest('.send'); if(send){ e.preventDefault(); var box=send.parentElement.parentElement.querySelector('.sent'); if(box){ box.hidden=false; box.focus && box.focus(); } return; }
    var fp=e.target.closest('.formpill button'); if(fp){ e.preventDefault(); fp.parentElement.querySelectorAll('button').forEach(function(b){ var on=b===fp; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on?'true':'false'); b.style.background=on?'var(--ink)':'transparent'; b.style.color=on?'var(--paper)':'var(--ink)'; }); return; }
    var chip=e.target.closest('.chip[data-filter]');
    if(chip){ e.preventDefault(); var f=chip.getAttribute('data-filter'); var wrap=chip.closest('[lang]')||document;
      wrap.querySelectorAll('.chip[data-filter]').forEach(function(c){ var on=c===chip; c.classList.toggle('on',on); c.setAttribute('aria-pressed',on?'true':'false'); });
      wrap.querySelectorAll('.row.hid').forEach(function(r){r.classList.remove('hid')}); var sa=wrap.querySelector('[id^=showall]'); if(sa) sa.style.display='none';
      wrap.querySelectorAll('[data-practice]').forEach(function(r){ r.style.display=(f==='all'||r.getAttribute('data-practice')===f)?'':'none'; });
      return; }
  });
  var stored=null; try{stored=localStorage.getItem('nhg-lang')}catch(e){}
  var q=new URLSearchParams(location.search).get('lang');
  var PL=root.getAttribute('data-page-lang'), ALT=root.getAttribute('data-alt');
  if(PL){ if(!q && stored==='es' && PL==='en' && ALT){ location.replace(ALT); } setLang(PL); try{ if(stored) localStorage.setItem('nhg-lang',stored); else localStorage.removeItem('nhg-lang'); }catch(e){} }
  else setLang(q==='es'||q==='en'?q:(stored||'en'));
  if(!stored && !q && PL!=='es' && /^es/i.test(navigator.language||'')){
    var bar=document.getElementById('esbar'); if(bar){ bar.style.display='flex';
      document.getElementById('esyes').onclick=function(ev){ev.preventDefault(); try{localStorage.setItem('nhg-lang','es')}catch(e){} if(ALT){ location.href=ALT; return; } setLang('es'); bar.style.display='none';};
      document.getElementById('esno').onclick=function(){ bar.style.display='none'; try{localStorage.setItem('nhg-lang','en')}catch(e){} }; }
  }
  // mobile sticky bar: hidden while the hero's own buttons are on screen.
  // The first time they scroll away, the two buttons travel down into the bar (once per page; plain slide under reduced motion).
  (function(){
    var flown=false, reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function fly(){
      var lang=root.getAttribute('data-lang')||'en';
      var page=document.getElementById('page-'+lang)||document; var hero=page.querySelector('.hero .cta'); var bar=page.querySelector('.sticky');
      if(!hero||!bar||window.innerWidth>899) return false;
      var from=[hero.querySelector('.btn.act'),hero.querySelector('.btn.ghost')], to=[bar.querySelector('.btn.act'),bar.querySelector('.btn.ghost')];
      if(from.some(function(b){return !b})||to.some(function(b){return !b})) return false;
      bar.style.transition='none'; root.classList.add('past-hero'); bar.style.visibility='hidden';
      var toR=to.map(function(b){return b.getBoundingClientRect()}); var fromR=from.map(function(b){return b.getBoundingClientRect()});
      var clones=from.map(function(b,i){ var c=b.cloneNode(true); c.className+=' fly'; c.setAttribute('aria-hidden','true'); c.style.left=fromR[i].left+'px'; c.style.top=fromR[i].top+'px'; c.style.width=fromR[i].width+'px'; c.style.height=fromR[i].height+'px'; document.body.appendChild(c); return c; });
      clones.forEach(function(c){ c.getBoundingClientRect(); });
      requestAnimationFrame(function(){ clones.forEach(function(c,i){ c.style.left=toR[i].left+'px'; c.style.top=toR[i].top+'px'; c.style.width=toR[i].width+'px'; c.style.height=toR[i].height+'px'; c.style.fontSize=getComputedStyle(to[i]).fontSize; c.style.opacity='.92'; }); });
      setTimeout(function(){ bar.style.visibility=''; bar.style.transition=''; clones.forEach(function(c){ c.remove(); }); }, 620);
      return true;
    }
    var ctas=document.querySelectorAll('.hero .cta'); if(!ctas.length){ root.classList.add('no-hero'); return; }
    if(!('IntersectionObserver' in window)){ root.classList.add('past-hero'); return; }
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){
      if(e.target.offsetParent===null) return; // the hidden language's hero
      var gone=!e.isIntersecting && e.boundingClientRect.top<0;
      if(gone && !flown && !reduce){ flown=true; if(fly()) return; }
      root.classList.toggle('past-hero', gone);
    }); },{threshold:0}); ctas.forEach(function(c){ io.observe(c); });
  })();
  var fit=function(){ var z=Math.min(1,window.innerWidth/1440); document.querySelectorAll('.desk').forEach(function(d){d.style.zoom=z}); };
  fit(); window.addEventListener('resize',fit);
})();

/* educational questions: the answer stays on this page; nothing is scored, saved or sent */
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.eqb button'); if(!b) return;
  [].forEach.call(b.parentNode.querySelectorAll('button'),function(x){ x.setAttribute('aria-pressed', x===b?'true':'false'); }); });
/* working notes (.slot) are hidden unless ?notes=1 (off with ?notes=0) */
(function(){ try{ var q=location.search; if(/[?&]notes=1/.test(q)) sessionStorage.setItem('nhg-notes','1'); if(/[?&]notes=0/.test(q)) sessionStorage.removeItem('nhg-notes'); if(sessionStorage.getItem('nhg-notes')==='1') document.documentElement.classList.add('notes'); }catch(e){} })();
/* review mode for the firm (?review=1, off with ?review=0): yellow = wording not from the firm's copy deck; orange = a change or proposal, tap for the note */
(function(){ var q=location.search, on;
  try{ if(/[?&]review=1/.test(q)) sessionStorage.setItem('nhg-review','1'); if(/[?&]review=0/.test(q)) sessionStorage.removeItem('nhg-review'); on=sessionStorage.getItem('nhg-review')==='1'; }catch(e){ on=/[?&]review=1/.test(q); }
  if(!on) return; document.documentElement.classList.add('review');
  function run(){ var es=document.documentElement.getAttribute('data-lang')==='es';
    [].forEach.call(document.querySelectorAll('main'),function(root){
      var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){ if(!/\S/.test(n.nodeValue)) return 2;
        var p=n.parentNode; if(p.closest('[data-c],script,style,svg,.slot,.sticky,[aria-hidden="true"],mark.nd,.rvbar')) return 2; if(!p.closest('#page-en,#page-es')) return 2; return 1; }});
      var list=[], n; while((n=w.nextNode())) list.push(n);
      list.forEach(function(t){ var m=document.createElement('mark'); m.className='nd'; t.parentNode.insertBefore(m,t); m.appendChild(t); }); });
    var bar=document.createElement('div'); bar.className='rvbar'; bar.setAttribute('role','note');
    bar.innerHTML=es? '<b>Modo de revisión.</b> Texto normal: su redacción aprobada. <span class="k1">Amarillo</span>: aún no viene de su documento de textos. <span class="k2">Naranja</span>: un cambio o una propuesta que necesita su visto bueno (tóquelo para ver la nota).<a href="?review=0">Salir</a>'
      : '<b>Review mode.</b> Plain text: your approved wording. <span class="k1">Yellow</span>: not yet from your copy deck. <span class="k2">Orange</span>: a change or proposal that needs your OK (tap it for the note).<a href="?review=0">Turn off</a>';
    document.body.appendChild(bar);
    var tip=null; document.addEventListener('click',function(e){ var x=e.target.closest&&e.target.closest('html.review [data-x]'); if(tip){tip.remove();tip=null;} if(!x) return;
      e.preventDefault(); tip=document.createElement('div'); tip.className='rvnote'; tip.textContent=x.getAttribute('data-x'); document.body.appendChild(tip);
      var r=x.getBoundingClientRect(); tip.style.left=Math.max(8,Math.min(r.left,innerWidth-370))+'px'; tip.style.top=Math.min(r.bottom+8,innerHeight-tip.offsetHeight-80)+'px'; },true); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run(); })();

/* "Could I have a case?" checklists: educational only; answers stay on this page, nothing is saved or sent */
(function(){
  function update(ck){
    var qs=[].slice.call(ck.querySelectorAll('.ck-q')), out=ck.querySelector('.ck-out');
    [].forEach.call(out.querySelectorAll('[data-msg],.ck-cta'),function(p){p.hidden=true;});
    if(qs.some(function(q){return !q.dataset.ans;})) return;
    var keys=qs.filter(function(q){return q.dataset.role==='key';}), any=qs.filter(function(q){return q.dataset.role==='any';});
    var a=function(q){return q.dataset.ans;};
    var r;
    if(keys.some(function(q){return a(q)==='no';}) || (any.length && any.every(function(q){return a(q)==='no';}))) r='no';
    else if(keys.every(function(q){return a(q)==='yes';}) && (!any.length || any.some(function(q){return a(q)==='yes';}))) r='yes';
    else r='unsure';
    out.querySelector('[data-msg="'+r+'"]').hidden=false;
    var t=qs.filter(function(q){return q.dataset.role==='time';})[0], tn=out.querySelector('[data-msg="time"]');
    if(t && tn && a(t)!=='yes') tn.hidden=false;
    out.querySelector('.ck-cta').hidden=false;
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.ck-a button');
    if(b){ var q=b.closest('.ck-q'); [].forEach.call(q.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false');}); q.dataset.ans=b.dataset.v; update(b.closest('.ck')); return; }
    var r=e.target.closest&&e.target.closest('.ck-reset');
    if(r){ var ck=r.closest('.ck'); [].forEach.call(ck.querySelectorAll('.ck-q'),function(q){delete q.dataset.ans;}); [].forEach.call(ck.querySelectorAll('.ck-a button'),function(x){x.setAttribute('aria-pressed','false');}); update(ck); }
  });
})();
/* language switch keeps keyboard focus on the matching button in the language now shown */
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.pill button'); if(!b) return; var l=b.getAttribute('lang'); setTimeout(function(){ var t=[].slice.call(document.querySelectorAll('.pill button[lang="'+l+'"]')).filter(function(x){return x.offsetParent;})[0]; if(t) t.focus(); },60); });
/* press strip: pause and resume */
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.presspause'); if(!b) return; var on=b.getAttribute('aria-pressed')!=='true'; [].forEach.call(document.querySelectorAll('.presspause'),function(x){ x.setAttribute('aria-pressed',on?'true':'false'); x.textContent=on?(x.dataset.play||'Play'):(x.dataset.pause||'Pause'); }); [].forEach.call(document.querySelectorAll('.press'),function(p){ p.classList.toggle('paused',on); }); });
/* page title and description follow the language switch */
(function(){
  var root=document.documentElement, md=document.querySelector('meta[name="description"]');
  function apply(){ var es=document.getElementById('page-es'), on=es && es.style.display!=='none';
    if(root.dataset.titleEn) document.title = on ? root.dataset.titleEs : root.dataset.titleEn;
    if(md && root.dataset.descEn) md.setAttribute('content', on ? root.dataset.descEs : root.dataset.descEn); }
  apply(); new MutationObserver(apply).observe(document.body,{subtree:true,attributes:true,attributeFilter:['style']});
})();

/* keep a keyboard-focused element clear of the fixed header and the phone contact bar (WCAG 2.4.11) */
document.addEventListener('focusin',function(e){ var a=e.target; if(!a||!a.getBoundingClientRect) return; var r=a.getBoundingClientRect(), bar=document.querySelector('.sticky'), hd=document.querySelector('html.pinned header.top');
  var bottom=innerHeight; if(bar && getComputedStyle(bar).display!=='none' && !bar.contains(a)) bottom=bar.getBoundingClientRect().top;
  var top=hd? hd.getBoundingClientRect().bottom : 0; if(hd && hd.contains(a)) top=0;
  if(r.bottom>bottom-8 && r.top<innerHeight) window.scrollBy({top:r.bottom-bottom+24,behavior:'instant'}); else if(r.top<top+8) window.scrollBy({top:r.top-top-24,behavior:'instant'}); });

/* "What may qualify": open on desktop; on phones each kind of case folds, and a card link opens its row */
(function(){ var mq=window.matchMedia('(max-width:640px)');
  function set(){ [].forEach.call(document.querySelectorAll('details.qrow,details.pqd'),function(d){ if(mq.matches){ if(location.hash!=='#'+d.id) d.removeAttribute('open'); } else d.setAttribute('open',''); }); }
  set(); if(mq.addEventListener) mq.addEventListener('change',set);
  document.addEventListener('click',function(e){ var s=e.target.closest&&e.target.closest('details.qrow>summary,details.pqd>summary'); if(s&&!mq.matches) e.preventDefault();
    var a=e.target.closest&&e.target.closest('a[href^="#q-"]'); if(a){ var t=document.getElementById(a.getAttribute('href').slice(1)); if(t) t.setAttribute('open',''); } });
})();

/* alert bar: closing it hides it on this device only */
(function(){ var k='nhg-alert-2026-05'; try{ if(localStorage.getItem(k)) document.documentElement.classList.add('noalert'); }catch(e){}
  document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.alertx'); if(!b) return; var kb=(document.activeElement===b); document.documentElement.classList.add('noalert'); try{ localStorage.setItem(k,'1'); }catch(e){} if(kb){ var t=document.querySelector('header.top .wordmark'); if(t) t.focus(); } });
})();

/* case story: the figure follows the stage on screen; it counts only when motion is allowed */
(function(){ var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.rec-tl'),function(tl){ var n=tl.querySelector('.rn'), l=tl.querySelector('.rl'), bar=tl.querySelector('.rfill'), stamps=tl.querySelectorAll('.stamp'), st=[].slice.call(tl.querySelectorAll('.stg')); if(!n||!window.IntersectionObserver) return;
    function show(i){ var s=st[i], t=s.querySelector('.sn').textContent, lab=s.querySelector('.sl').textContent; st.forEach(function(x,j){ x.classList.toggle('on', j===i); }); if(bar&&stamps[i]) bar.style.width=stamps[i].getAttribute('data-p')+'%'; [].forEach.call(stamps,function(x,j){ x.classList.toggle('on', j<=i); }); var fig=tl.querySelector('.rec-fig'); if(!reduce){ fig.classList.add('swap'); setTimeout(function(){ l.textContent=lab; fig.classList.remove('swap'); },180); } else { l.textContent=lab; }
      var m=t.match(/^([+]?\$)([\d,]+)$/); if(!m||reduce){ setTimeout(function(){ n.textContent=t; }, reduce?0:180); return; }
      var end=parseInt(m[2].replace(/,/g,''),10), t0=null; function step(ts){ if(!t0) t0=ts; var p=Math.min(1,(ts-t0)/700), v=Math.round(end*(1-Math.pow(1-p,3))); n.textContent=m[1]+v.toLocaleString('en-US'); if(p<1) requestAnimationFrame(step); } requestAnimationFrame(step); }
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) show(st.indexOf(e.target)); }); },{rootMargin:'-45% 0px -45% 0px'});
    st.forEach(function(s){ io.observe(s); }); });
})();

/* prevailing wage: which schedule applies (no figures) */
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.pwf .pwopts button'); if(!b) return; var f=b.closest('.pwf');
  [].forEach.call(b.parentNode.querySelectorAll('button'),function(x){ x.setAttribute('aria-pressed', x===b?'true':'false'); });
  var w=f.querySelector('[data-q="where"][aria-pressed="true"]'), k=f.querySelector('[data-q="kind"][aria-pressed="true"]');
  [].forEach.call(f.querySelectorAll('[data-r]'),function(r){ r.hidden=!(w&&k&&r.getAttribute('data-r')===w.getAttribute('data-v')+'-'+k.getAttribute('data-v')); }); });

(function(){var r=document.querySelectorAll('.rstream');r.forEach(function(s){var b=s.querySelector('.rs-btn');if(!b)return;b.addEventListener('click',function(){var p=s.classList.toggle('paused');b.setAttribute('aria-pressed',p?'true':'false');});});})();
