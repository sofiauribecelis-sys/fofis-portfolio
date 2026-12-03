  /* Página de las 3 categorías: columnas altas con carrusel vertical automático (loop) de los proyectos */
  var CATFIRST={Arquitectura:'macarena'};
  var CATSHOW=['Arquitectura'];  /* categorías visibles en la portada (Video y Edición se agregan aquí cuando tengan proyectos) */
  var catRaf=0;
  function showCats(){
    clearTimers(); state.view='cats'; $('hdr').classList.add('ctr'); view.classList.add('mid');
    if(catRaf){ cancelAnimationFrame(catRaf); catRaf=0; }
    view.innerHTML = '<div class="cats">'+CATSHOW.map(function(c){
      var ps = P.filter(function(p){return p.cat===c;});
      if(CATFIRST[c]) ps.sort(function(a,b){ return (b.id===CATFIRST[c]) - (a.id===CATFIRST[c]); });
      function im(p,dup){ return '<img class="pj" data-id="'+p.id+'" src="'+IMG[p.cover]+'" alt="'+(dup?'':esc(g(p,'title')))+'" '+(dup?'aria-hidden="true" ':'tabindex="0" role="button" ')+'title="'+esc(g(p,'title'))+'" style="aspect-ratio:'+(AR[p.cover]||1)+'">'; }
      var imgs = ps.map(function(p){ return im(p,false); }).join('') + (ps.length>1 ? ps.map(function(p){ return im(p,true); }).join('') : '');
      var track = imgs ? '<div class="vt">'+imgs+'</div>' : '<span class="soon">'+t('soon')+'</span>';
      return '<div class="cw"><div class="sq'+(ps.length?'':' empty')+'">'+track+'</div></div>';
    }).join('')+'</div>';
    var sq=view.querySelector('.sq'), vt=sq && sq.querySelector('.vt');
    if(vt && vt.children.length>2){
      var n=vt.children.length/2, off=0, v=0, target=AUTO, last=0, my=null;
      var AUTO=40, MAXV=460;
      sq.addEventListener('mousemove',function(e){ var r=sq.getBoundingClientRect(); my=(e.clientY-r.top)/r.height; });
      sq.addEventListener('mouseleave',function(){ my=null; });
      function loop(ts){
        if(!vt.isConnected){ catRaf=0; return; }
        var dt=last?Math.min(.05,(ts-last)/1000):0; last=ts;
        var tv=AUTO;
        if(my!==null){ var d=(my-.5)*2; if(Math.abs(d)>.18) tv=(d>0?1:-1)*Math.pow((Math.abs(d)-.18)/.82,1.4)*MAXV; else tv=0; }
        v+=(tv-v)*Math.min(1,dt*5);
        var H=vt.children[n].offsetTop;  /* alto exacto de un ciclo (primera copia) */
        off=(off+v*dt)%H; if(off<0) off+=H;
        vt.style.transform='translate3d(0,'+(-off)+'px,0)';
        catRaf=requestAnimationFrame(loop);
      }
      catRaf=requestAnimationFrame(loop);
    }
    top();
  }
