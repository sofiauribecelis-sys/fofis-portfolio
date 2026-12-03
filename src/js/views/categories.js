  /* Página de las 3 categorías: columnas altas con carrusel vertical automático (loop) de los proyectos */
  var CATFIRST={Arquitectura:'macarena'};
  var CATSHOW=['Arquitectura'];  /* categorías visibles en la portada (Video y Edición se agregan aquí cuando tengan proyectos) */
  function showCats(){
    clearTimers(); state.view='cats'; $('hdr').classList.add('ctr'); view.classList.add('mid');
    view.innerHTML = '<div class="cats">'+CATSHOW.map(function(c){
      var ps = P.filter(function(p){return p.cat===c;});
      if(CATFIRST[c]) ps.sort(function(a,b){ return (b.id===CATFIRST[c]) - (a.id===CATFIRST[c]); });
      var imgs = ps.map(function(p){ return '<img src="'+IMG[p.cover]+'" alt="" style="aspect-ratio:'+(AR[p.cover]||1)+'">'; }).join('');
      var track = imgs ? '<div class="vt'+(ps.length>1?' run':'')+'" style="--n:'+ps.length+'">'+imgs+(ps.length>1?imgs:'')+'</div>' : '<span class="soon">'+t('soon')+'</span>';
      return '<div class="cat" role="button" tabindex="0" data-cat="'+esc(c)+'" aria-label="'+t('open')+' '+esc(cl(c))+'"><div class="sq'+(ps.length?'':' empty')+'">'+track+'</div></div>';
    }).join('')+'</div>';
    top();
  }
