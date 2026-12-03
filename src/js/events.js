  document.addEventListener('click',function(e){ var b=e.target.closest && e.target.closest('[data-lang]'); if(b) setLang(b.getAttribute('data-lang')); });
  applyStatic();
  $('enter').addEventListener('click',function(){ enter(true); });
  $('logo').addEventListener('click',showCats);
  $('open').addEventListener('click',openMenu);
  $('close').addEventListener('click',closeMenu);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !menu.hidden) closeMenu(); });
  menuList.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    if(b.getAttribute('data-go')==='about'){ closeMenu(); showAbout(); return; }
    if(b.getAttribute('data-go')==='contact'){ closeMenu(); showContact(); return; }
    state.cat=b.getAttribute('data-cat'); closeMenu(); showGrid();
  });
  /* Transición: la imagen del carrusel crece hasta ocupar la pantalla y se abre el proyecto */
var zooming=false;
function zoomOpen(img){
  var id=img.getAttribute('data-id');
  if(zooming) return;
  if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches){ showProject(id); return; }
  zooming=true;
  var r=img.getBoundingClientRect(), o=document.createElement('div');
  o.style.cssText='position:fixed;z-index:9999;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:url('+img.src+') center/cover no-repeat;transition:left .55s cubic-bezier(.65,0,.25,1),top .55s cubic-bezier(.65,0,.25,1),width .55s cubic-bezier(.65,0,.25,1),height .55s cubic-bezier(.65,0,.25,1),opacity .45s ease;pointer-events:none;';
  document.body.appendChild(o);
  o.getBoundingClientRect();
  o.style.left='0px'; o.style.top='0px'; o.style.width='100vw'; o.style.height='100vh';
  setTimeout(function(){
    showProject(id);
    o.style.opacity='0';
    setTimeout(function(){ o.remove(); zooming=false; },480);
  },580);
}
view.addEventListener('click',function(e){
    var sk=e.target.closest('.skbtn');
    if(sk){ var box=sk.parentNode, open=!box.classList.contains('open'); box.classList.toggle('open',open); sk.setAttribute('aria-expanded',open?'true':'false');
      if(open){ setTimeout(function(){ var pn=$('skp'); if(pn && pn.scrollIntoView) pn.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'}); },480); }
      return; }
        var sl=e.target.closest('.sl'); if(sl){ stepSlide(+sl.getAttribute('data-sl'),+sl.getAttribute('data-g')); return; }
    var stg=e.target.closest('.stage'); if(stg){ stepSlide(1,+stg.getAttribute('data-g')); return; }
    var pj=e.target.closest('.pj'); if(pj){ zoomOpen(pj); return; }
    var s=e.target.closest('.cat'); if(s){ state.cat=s.getAttribute('data-cat'); showGrid(); return; }
    var c=e.target.closest('.card'); if(c){ showProject(c.getAttribute('data-id')); return; }
    var bk=e.target.closest('[data-back]'); if(bk){ if(bk.getAttribute('data-back')==='grid') showGrid(); else showCats(); }
  });
  view.addEventListener('keydown',function(e){ var pj=e.target.closest && e.target.closest('.pj'); if(pj && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); zoomOpen(pj); return; } var c=e.target.closest && e.target.closest('.card'); if(c && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); showProject(c.getAttribute('data-id')); return; } var q=e.target.closest && e.target.closest('.cat'); if(q && (e.key==='Enter'||e.key===' ')){ e.preventDefault(); state.cat=q.getAttribute('data-cat'); showGrid(); } });
  document.addEventListener('keydown',function(e){ if(e.key==='ArrowRight') stepSlide(1); else if(e.key==='ArrowLeft') stepSlide(-1); });
  var tx=null, tg=0;
  view.addEventListener('touchstart',function(e){ var sg=e.target.closest('.stage'); tx=sg?e.touches[0].clientX:null; tg=sg?+sg.getAttribute('data-g'):0; },{passive:true});
  view.addEventListener('touchend',function(e){ if(tx===null) return; var dx=e.changedTouches[0].clientX-tx; tx=null; if(Math.abs(dx)>40){ e.preventDefault(); stepSlide(dx<0?1:-1,tg); } });
  if(location.hash==='#trabajo') enter(false);
