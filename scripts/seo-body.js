// Genera el bloque de texto rastreable (no visible) para buscadores a partir de los datos del sitio
var fs=require('fs'),vm=require('vm');
var src=['src/js/config.js','src/data/projects.js','src/data/meta.js','src/data/strings.js'].map(function(f){return fs.readFileSync(f,'utf8');}).join('\n');
var ctx={};vm.createContext(ctx);vm.runInContext(src+';this.T=T;this.P=P;',ctx);
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
var e=ctx.T.es;
var out='<main class="seo">\n<h1>Sofia Uribe, arquitecta en Bogotá, Colombia</h1>\n';
out+='<p>Portafolio de arquitectura de Sofia Uribe: proyectos de arquitectura, interiorismo, espacios comerciales y propuestas académicas. Estudios de Arquitectura en la Universidad de los Andes (2018 a 2024). Coordinadora de arquitectura en Designlab by Schaller.</p>\n';
out+='<h2>Proyectos</h2>\n';
ctx.P.forEach(function(p){
  var d=(p.desc&&p.desc.length?p.desc:(p.text||[])).slice(0,1).join(' ');
  out+='<article><h3>'+esc(p.title)+'</h3><p>'+esc(p.sub||'')+'</p>'+(d?'<p>'+esc(d)+'</p>':'')+'</article>\n';
});
out+='<h2>Sobre mí</h2>\n'+e.ab1+'\n'+e.ab2+'\n';
out+='<h2>Contacto</h2>\n<p>'+esc(e.clead)+'</p>\n</main>';
process.stdout.write(out);
