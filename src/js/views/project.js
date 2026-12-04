  var POS={mm19:'50% 25%'};
  function fit(k,p){ if(p&&p.fit){ var r=AR[k]/1.7778; return (r>=0.86&&r<=1.16)?'':'object-fit:contain;background:'+p.fitbg+';'; } return AR[k]<1.2?'object-fit:contain;background:#111;':''; }
  function slideHTML(p,gi){
    var G=p.gals[gi], n=G.ids.length, idx=state.sis[gi], k=G.ids[idx];
    var ar='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 L17 12 L9 20" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    var ad=G.adapt?AR[k]:0;  /* carrusel que se ajusta a la proporción de cada foto */
    return '<div class="slider"'+(ad?' style="max-width:min(100%,calc(78vh*'+ad+'));margin:0 auto"':'')+'><div class="stage" data-g="'+gi+'"'+(ad?' style="aspect-ratio:'+ad+'"':'')+'><img style="'+(ad?'':fit(k,p))+'object-position:'+(POS[k]||'50% 50%')+'" src="'+IMG[k]+'" alt="'+esc(g(p,'title'))+', '+(G.k==='plain'?t('image'):t('g_'+G.k))+' '+(idx+1)+'"></div>'
      +(n>1?'<button class="sl prev" type="button" data-g="'+gi+'" data-sl="-1" aria-label="'+t('prev')+'">'+ar+'</button><button class="sl next" type="button" data-g="'+gi+'" data-sl="1" aria-label="'+t('next')+'">'+ar+'</button>':'')
      +'<div class="meta"><div class="lft"><span class="cap">'+(G.caps?esc(capOf(G,idx)):'')+'</span>'+((gi===p.gals.length-1&&p.credit)?'<span class="crin">'+esc(cr(p.credit))+'</span>':'')+'</div><span class="cnt">'+(idx+1)+' / '+n+'</span></div></div>';
  }
  function galHTML(p){
    if(!p.gals){
      return '<div class="shots">'+p.gal.map(function(k,i){ return '<img style="--ar:'+AR[k]+'" src="'+IMG[k]+'" alt="'+esc(g(p,'title'))+', '+t('image')+' '+(i+1)+'">'; }).join('')+'</div>';
    }
    return p.gals.map(function(G,gi){
      var one=G.ids.map(function(k,i){ return '<img class="gi" data-g="'+gi+'" data-i="'+i+'" tabindex="0" role="button" style="aspect-ratio:'+(AR[k]||1.5)+'" src="'+IMG[k]+'" alt="'+esc(g(p,'title'))+', '+(G.k==='plain'?t('image'):t('g_'+G.k))+' '+(i+1)+'" title="'+(G.caps?esc(capOf(G,i)):'')+'">'; }).join('');
      var dup=G.ids.length>1 ? one.replace(/ tabindex="0" role="button"/g,' aria-hidden="true" tabindex="-1"').replace(/ alt="[^"]*"/g,' alt=""') : '';
      return '<section class="galsec strip'+(G.k==='built'?' rt':'')+'">'+(G.k==='plain'?'':'<h2 class="gt">'+esc(t('g_'+G.k))+'</h2>')+'<div class="gstrip'+(G.ids.length===1?' one':'')+'" data-g="'+gi+'"><div class="gtr" data-n="'+G.ids.length+'">'+one+dup+'</div></div>'
        +((gi===p.gals.length-1&&p.credit)?'<p class="credit">'+esc(cr(p.credit))+'</p>':'')+'</section>';
    }).join('');
  }
  /* Cintas horizontales automáticas (loop). Mouse cerca del borde izq./der. las mueve hacia ese lado; al centro se detienen. */
  var stripRaf=0;
  function startStrips(p){
    if(stripRaf){ cancelAnimationFrame(stripRaf); stripRaf=0; }
    var AUTO=45, MAXV=520, items=[];
    Array.prototype.forEach.call(document.querySelectorAll('.gstrip'),function(box){
      var tr=box.querySelector('.gtr'), n=+tr.getAttribute('data-n');
      var o={box:box,tr:tr,n:n,off:0,v:0,mx:null,run:n>1};
      box.addEventListener('mousemove',function(e){ var r=box.getBoundingClientRect(); o.mx=(e.clientX-r.left)/r.width; });
      box.addEventListener('mouseleave',function(){ o.mx=null; });
      box.addEventListener('click',function(e){ var im=e.target.closest('.gi'); if(im) openLB(p,+im.getAttribute('data-g'),+im.getAttribute('data-i')); });
      box.addEventListener('keydown',function(e){ var im=e.target.closest && e.target.closest('.gi'); if(im && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); openLB(p,+im.getAttribute('data-g'),+im.getAttribute('data-i')); } });
      items.push(o);
    });
    var last=0;
    function loop(ts){
      if(!items.length || !items[0].box.isConnected){ stripRaf=0; return; }
      var dt=last?Math.min(.05,(ts-last)/1000):0; last=ts;
      items.forEach(function(o){
        if(!o.run) return;
        var tv=AUTO;  /* el contenido va hacia la izquierda */
        if(o.mx!==null){ var d=(o.mx-.5)*2; if(Math.abs(d)>.3) tv=(d>0?1:-1)*Math.pow((Math.abs(d)-.3)/.7,1.3)*MAXV; else tv=0; }
        o.v+=(tv-o.v)*Math.min(1,dt*5);
        var W=o.tr.children[o.n].offsetLeft;
        o.off=(o.off+o.v*dt)%W; if(o.off<0) o.off+=W;
        o.tr.style.transform='translate3d('+(-o.off)+'px,0,0)';
      });
      stripRaf=requestAnimationFrame(loop);
    }
    stripRaf=requestAnimationFrame(loop);
  }
  /* Visor ampliado de una imagen de la cinta */
  var lbEl=null, lbKey=null;
  function closeLB(){ if(lbEl){ lbEl.remove(); lbEl=null; } if(lbKey){ document.removeEventListener('keydown',lbKey,true); lbKey=null; } }
  function openLB(p,gi,idx){
    closeLB();
    var G=p.gals[gi], n=G.ids.length, ar='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 L17 12 L9 20" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    lbEl=document.createElement('div'); lbEl.className='lb';
    lbEl.innerHTML='<button class="lbx" type="button" aria-label="Cerrar">&times;</button>'+(n>1?'<button class="lbn prev" type="button" aria-label="'+t('prev')+'">'+ar+'</button><button class="lbn next" type="button" aria-label="'+t('next')+'">'+ar+'</button>':'')+'<img alt=""><div class="lbc"></div>';
    document.body.appendChild(lbEl);
    function show(){ var k=G.ids[idx]; lbEl.querySelector('img').src=IMG[k]; lbEl.querySelector('.lbc').textContent=(G.caps?capOf(G,idx)+'  ·  ':'')+(idx+1)+' / '+n; }
    function step(d){ idx=(idx+d+n)%n; show(); }
    lbEl.addEventListener('click',function(e){ if(e.target.closest('.lbn')){ step(e.target.closest('.lbn').classList.contains('prev')?-1:1); } else if(!e.target.closest('.lbc') && e.target.tagName!=='IMG'){ closeLB(); } else if(e.target.tagName==='IMG'){ closeLB(); } });
    lbKey=function(e){ if(e.key==='Escape'){ closeLB(); } else if(e.key==='ArrowRight'){ e.stopPropagation(); step(1); } else if(e.key==='ArrowLeft'){ e.stopPropagation(); step(-1); } };
    document.addEventListener('keydown',lbKey,true);
    show();
  }
  function renderGal(p,gi){ var box=$('sl'+gi); if(box) box.innerHTML=slideHTML(p,gi); }
  function nearGroup(){
    var best=0,bd=1e9,c=window.innerHeight/2;
    Array.prototype.forEach.call(document.querySelectorAll('.galsec'),function(el,i){ var r=el.getBoundingClientRect(), d=Math.abs((r.top+r.bottom)/2-c); if(d<bd){bd=d;best=i;} });
    return best;
  }
  function stepSlide(d,gi){
    var p=P.filter(function(x){return x.id===state.pid;})[0]; if(!p||state.view!=='project'||!p.gals) return;
    if(!document.querySelector('.slider')) return;
    if(gi===undefined) gi=nearGroup();
    var n=p.gals[gi].ids.length; state.sis[gi]=(state.sis[gi]+d+n)%n; renderGal(p,gi);
  }

  /* Reparte la descripción en columnas del mismo tamaño con párrafos completos; si queda una columna muy pequeña, el texto se divide por frases entre las columnas. */
  function balanceDesc(){
    var d=document.querySelector('.proj.wide .desc'); if(!d) return;
    if(d.__orig===undefined) d.__orig=d.innerHTML; else d.innerHTML=d.__orig;
    d.classList.remove('cols'); d.style.removeProperty('--n');
    var w=window.innerWidth, N=w>1000?3:(w>760?2:1); if(N===1) return;
    var ps=Array.prototype.slice.call(d.children).filter(function(e){return e.tagName==='P';});
    var link=ps.filter(function(p){return p.querySelector('a');})[0];
    var paras=ps.filter(function(p){return p!==link;}).map(function(p){return p.innerHTML;});
    if(paras.length<2) return;
    var units=[]; /* frases con su párrafo */
    paras.forEach(function(h,pi){
      var parts=h.split(/(?<=[.!?…])\s+(?=[A-ZÁÉÍÓÚÑ¿¡"“<])/);
      parts.forEach(function(t,k){ units.push({p:pi,h:t,w:t.replace(/<[^>]+>/g,'').length,first:k===0}); });
    });
    function weight(a,b){ var sum=0,ps=0; for(var i=a;i<b;i++){ sum+=units[i].w; if(units[i].first||i===a) ps++; } return sum+ps*40+((b===units.length&&link)?70:0); }
    var total=weight(0,units.length), ideal=0;
    function best(NN,allowSplit){
      var n=units.length; ideal=total/NN;
      var ok=function(i){ return allowSplit || units[i].first; };
      var bestCost=1e18,bestCuts=null;
      function go(col,from,cuts,cost){
        if(cost>=bestCost) return;
        if(col===NN-1){ var wv=weight(from,n), c=cost+(wv-ideal)*(wv-ideal); if(from<n && c<bestCost){ bestCost=c; bestCuts=cuts.slice(); } return; }
        for(var e=from+1;e<=n-(NN-1-col);e++){ if(!ok(e)) continue; var wv=weight(from,e); cuts.push(e); go(col+1,e,cuts,cost+(wv-ideal)*(wv-ideal)); cuts.pop(); }
      }
      go(0,0,[],0);
      if(!bestCuts) return null;
      var bd=[0].concat(bestCuts,[n]), mx=0, mn=1e9;
      for(var c=0;c<NN;c++){ var wv=weight(bd[c],bd[c+1]); mx=Math.max(mx,wv); mn=Math.min(mn,wv); }
      return {cuts:bestCuts, spread:(mx-mn)/ideal, n:NN};
    }
    /* 1) párrafos completos con N columnas, 2) párrafos completos con una menos (el último, pequeño, se reparte),
       3) dividiendo por frases */
    var cand=[], r=null, Ns=N===3?[3,2]:[2];
    [false,true].forEach(function(sp){ Ns.forEach(function(nn){ if(!r){ var x=best(nn,sp); if(x){ cand.push(x); if(x.spread<=0.25) r=x; } } }); });
    if(!r) r=cand.sort(function(a,b){return a.spread-b.spread;})[0];
    if(!r) return;
    N=r.n;
    var bounds=[0].concat(r.cuts,[units.length]), html='';
    for(var c=0;c<N;c++){
      var col='', cur=-1, buf='';
      for(var i=bounds[c];i<bounds[c+1];i++){
        if(units[i].p!==cur){ if(buf) col+='<p>'+buf+'</p>'; buf=''; cur=units[i].p; }
        buf+=(buf?' ':'')+units[i].h;
      }
      if(buf) col+='<p>'+buf+'</p>';
      if(c===N-1 && link) col+=link.outerHTML;
      html+='<div class="dcol">'+col+'</div>';
    }
    d.innerHTML=html; d.classList.add('cols'); d.style.setProperty('--n',N);
  }
  var balT=0; window.addEventListener('resize',function(){ clearTimeout(balT); balT=setTimeout(balanceDesc,150); });
  function showProject(id){
    clearTimers(); closeLB();
    var p = P.filter(function(x){return x.id===id;})[0]; if(!p) return;
    if(state.pid!==id || state.view!=='project'){ state.sis=[0,0,0]; }
    state.view='project'; state.pid=id;
    var wide=!!p.desc; if(!state.sis) state.sis=[0,0,0];
    var roleP='<p><strong>'+t('role')+'</strong> '+esc(g(p,'role'))+'</p>';
    var toggle='';
    view.innerHTML = '<button class="back" type="button" data-back="grid">'+t('back')+'</button><article class="proj'+(wide?' wide':'')+'"><div class="head"><div class="hd">'
      +(p.tag?'<span class="tag">'+esc(g(p,'tag'))+'.</span>':'')+'<h1>'+esc(g(p,'title'))+'</h1>'
      +(g(p,'loc')?'<p class="loc">'+esc(g(p,'loc'))+'</p>':'')+(g(p,'by')?'<p class="by">'+esc(g(p,'by'))+'</p>':'')
      +(g(p,'desc')?'<div class="desc">'+g(p,'desc').map(function(x){return '<p>'+esc(x).replace(/[A-ZÀ-ÖØ-Þ]{4,}/g,'<em>$&</em>')+'</p>';}).join('')+roleP+(p.link?'<p><a href="'+p.link+'" target="_blank" rel="noopener">'+t('behance')+'</a></p>':'')+'</div>':'')+(p.lines&&p.lines.length?'<ul class="lines'+(wide?' sm':'')+'">'+gl(p).map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul>':'')
      +'</div>'+(wide?'':'<div class="copy">'
      +(g(p,'text')||[]).map(function(x){return '<p>'+esc(x)+'</p>';}).join('')
      +roleP
      +(p.link?'<p><a href="'+p.link+'" target="_blank" rel="noopener">'+t('behance')+'</a></p>':'')
      +'</div>')+'</div>'+toggle+'<div id="gal">'+galHTML(p)+'</div>'+((p.credit&&!p.gals)?'<p class="credit">'+esc(cr(p.credit))+'</p>':'')+'</article>';
    top(); balanceDesc(); startStrips(p);
  }
