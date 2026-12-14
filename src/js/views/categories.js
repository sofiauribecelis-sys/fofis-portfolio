  /* Página de las 3 categorías: columnas altas con carrusel vertical automático (loop) de los proyectos */
  var CATFIRST={Arquitectura:'macarena'};
  var CATSHOW=['Arquitectura'];  /* categorías visibles en la portada (Video y Edición se agregan aquí cuando tengan proyectos) */
  var catRaf=0;
  function showCats(){
    clearTimers(); state.view='cats'; $('hdr').classList.add('ctr'); view.classList.add('mid'); document.documentElement.classList.add('nosc');
    if(catRaf){ cancelAnimationFrame(catRaf); catRaf=0; }
    function im(p,dup){
      var ti=esc(g(p,'title')), sb=esc(g(p,'sub')||'');
      return '<figure class="pjw"'+(dup?' aria-hidden="true"':'')+'><img class="pj" data-id="'+p.id+'" src="'+IMG[p.cover]+'" alt="'+(dup?'':ti)+'" '+(dup?'tabindex="-1" ':'tabindex="0" role="button" ')+'style="aspect-ratio:'+(AR[p.cover]||1)+'"><figcaption><b>'+ti+'</b>'+(sb?'<span>'+sb+'</span>':'')+'</figcaption></figure>';
    }
    function col(ps,dir){
      var imgs = ps.map(function(p){ return im(p,false); }).join('') + (ps.length>1 ? ps.map(function(p){ return im(p,true); }).join('') : '');
      return '<div class="sq" data-dir="'+dir+'"><div class="vt">'+imgs+'</div></div>';
    }
    view.innerHTML = '<div class="cats">'+CATSHOW.map(function(c){
      var ps = P.filter(function(p){return p.cat===c;});
      if(CATFIRST[c]) ps.sort(function(a,b){ return (b.id===CATFIRST[c]) - (a.id===CATFIRST[c]); });
      /* cada proyecto aparece en una sola columna (pares / impares), así nunca se repite la misma imagen al tiempo */
      var ps1=ps.filter(function(_,i){return i%2===0;}), ps2=ps.filter(function(_,i){return i%2===1;}).reverse();
      return col(ps1,-1)+col(ps2,1);
    }).join('')+'</div>';
    var AUTO=40, MAXV=240, cols=[];
    view.querySelectorAll('.sq').forEach(function(sq){
      var vt=sq.querySelector('.vt'); if(!vt || vt.children.length<4) return;
      var o={sq:sq,vt:vt,n:vt.children.length/2,dir:+sq.getAttribute('data-dir'),off:0,v:0,my:null};
      o.off=o.dir>0 ? 0 : 0;
      sq.addEventListener('mousemove',function(e){ var r=sq.getBoundingClientRect(); o.my=(e.clientY-r.top)/r.height; });
      sq.addEventListener('mouseleave',function(){ o.my=null; });
      o.len=function(){ return o.vt.children[o.n].offsetTop; }; o.apply=function(){ o.vt.style.transform='translate3d(0,'+(-o.off)+'px,0)'; };
      attachDrag(sq,o,'y',MAXV);
      cols.push(o);
    });
    var last=0;
    function loop(ts){
      if(!cols.length || !cols[0].vt.isConnected){ catRaf=0; return; }
      var dt=last?Math.min(.05,(ts-last)/1000):0; last=ts;
      cols.forEach(function(o){
        if(o.drag) return;
        /* dir=-1: el contenido sube (las imágenes bajan visualmente al revés); dir=1 lo contrario */
        var tv=-o.dir*AUTO;
        if(o.my!==null){ var d=(o.my-.5)*2; if(Math.abs(d)>.18) tv=(d>0?1:-1)*Math.pow((Math.abs(d)-.18)/.82,1.4)*MAXV; else tv=0; }
        o.v+=(tv-o.v)*Math.min(1,dt*5);
        var H=o.vt.children[o.n].offsetTop;
        o.off=(o.off+o.v*dt)%H; if(o.off<0) o.off+=H;
        o.vt.style.transform='translate3d(0,'+(-o.off)+'px,0)';
      });
      catRaf=requestAnimationFrame(loop);
    }
    catRaf=requestAnimationFrame(loop);
    top();
  }
