  var RENDERS={neos:1,oficina:1,blacknova:1};
  P.forEach(function(p){ if(!p.gals){ if(!p.desc){ p.desc=p.text||[]; p.text=[]; } [EN,FR].forEach(function(D){ var e=D[p.id]; if(e && e.text && !e.desc) e.desc=e.text; }); p.gals=[{k:RENDERS[p.id]?'renders':'plain',ids:p.gal}]; p.fit=true; p.fitbg=RENDERS[p.id]?'#111':'var(--card)'; } });
  function g(p,k){ if(L!=='es'){ var e=(L==='fr'?FR:EN)[p.id]; if(e && e[k]!==undefined) return e[k]; } return p[k]; }
  function gl(p){ if(L==='fr') return p.lines.map(function(l){ return l.replace(/^Modelado/,'Modélisation').replace(/^Planos/,'Plans').replace(/^Renderizado/,'Rendu').replace(/^Posproducción/,'Post-production').replace(/ e /g,' et ').replace(/ y /g,' et '); }); if(L!=='en') return p.lines; return p.lines.map(function(l){ return l.replace(/^Modelado/,'Modeling').replace(/^Planos/,'Drawings').replace(/^Renderizado/,'Rendering').replace(/^Posproducción/,'Post-production').replace(/ e /g,' and ').replace(/ y /g,' and '); }); }
  function cr(c){ if(L==='fr') return c.replace('Proyecto de Designlab by Schaller.','Projet de Designlab by Schaller.').replace('Fotografía:','Photographie :'); return L==='en' ? c.replace('Proyecto de Designlab by Schaller.','Designlab by Schaller project.').replace('Fotografía:','Photography:') : c; }
  function capOf(G,i){ if(L==='fr'){ var e=G.caps.en[i]; return FRCAP[e]||e; } return G.caps[L][i]; }

  /* Arrastrar un carrusel con el mouse (axis 'x' o 'y'); o.off es el desplazamiento del contenido y o.len() su ciclo */
  function attachDrag(box,o,axis,maxv){
    var down=null, moved=false, lastP=0, lastT=0, vel=0;
    box.addEventListener('dragstart',function(e){ e.preventDefault(); });
    box.addEventListener('pointerdown',function(e){
      if(e.pointerType==='touch' || e.button!==0) return;
      down={p:axis==='x'?e.clientX:e.clientY, off:o.off}; moved=false; lastP=down.p; lastT=e.timeStamp; vel=0; o.drag=true;
    });
    box.addEventListener('pointermove',function(e){
      if(!down) return;
      var p=axis==='x'?e.clientX:e.clientY, d=p-down.p;
      if(!moved && Math.abs(d)>5){ moved=true; try{ box.setPointerCapture(e.pointerId); }catch(x){} box.classList.add('dragging'); }
      if(!moved) return;
      var W=o.len(); var v=down.off-d; o.off=((v%W)+W)%W; o.v=0;
      var dt=(e.timeStamp-lastT)/1000; if(dt>0){ vel=.6*vel+.4*(-(p-lastP)/dt); } lastP=p; lastT=e.timeStamp;
      o.apply();
    });
    function end(e){
      if(!down) return; down=null; o.drag=false; box.classList.remove('dragging');
      try{ box.releasePointerCapture(e.pointerId); }catch(x){}
      if(moved){ o.v=Math.max(-maxv*3,Math.min(maxv*3,vel)); setTimeout(function(){ moved=false; },0); }
    }
    box.addEventListener('pointerup',end); box.addEventListener('pointercancel',end);
    /* si hubo arrastre, no abrir el proyecto/imagen */
    box.addEventListener('click',function(e){ if(moved){ e.stopPropagation(); e.preventDefault(); } },true);
    box.addEventListener('keydown',function(){},true);
  }
