/* Lógica do manual — triagem interativa, filtros, renderização das falhas.
   Depende de: data/faults.js, data/quiz.js, data/results.js, data/cats.js, data/sevl.js */
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function faultById(id){for(var i=0;i<FAULTS.length;i++){if(FAULTS[i].id===id)return FAULTS[i];}return null;}
function lst(arr){var o=[];for(var i=0;i<arr.length;i++)o.push('<li>'+esc(arr[i])+'</li>');return o.join('');}

var activeCat='all';
function faultHTML(f){
  var h=[];
  h.push('<details class="fault" id="'+f.id+'">');
  h.push('<summary><span class="sev '+f.sev+'">'+esc(SEVL[f.sev]||f.sev)+'</span>');
  h.push('<span class="title"><b>'+esc(f.titulo)+'</b><span>'+esc(f.resumo)+'</span></span>');
  if(f.freq) h.push('<span class="freq">'+esc(f.freq)+'</span>');
  h.push('<span class="chev">&#8250;</span></summary><div class="fault-body">');
  if(f.sintomas&&f.sintomas.length) h.push('<h4>Sintomas de campo</h4><ul>'+lst(f.sintomas)+'</ul>');
  h.push('<h4>Causas prováveis</h4><ul>'+lst(f.causas)+'</ul>');
  h.push('<h4>O que medir</h4><ul>'+lst(f.medir)+'</ul>');
  h.push('<h4>Procedimento</h4><ol class="steps">'+lst(f.passos)+'</ol>');
  h.push('<h4>Solução</h4><p>'+esc(f.solucao)+'</p>');
  if(f.dica) h.push('<div class="call tip"><b>Dica de bancada</b><p>'+esc(f.dica)+'</p></div>');
  h.push('</div></details>');
  return h.join('');
}
function renderFaults(){
  var out=[];
  CATS.forEach(function(c){
    if(activeCat!=='all'&&activeCat!==c[0])return;
    var list=FAULTS.filter(function(f){return f.cat===c[0];});
    if(!list.length)return;
    out.push('<div class="cityhead">'+esc(c[1])+' &nbsp;<span style="color:var(--txt-mute)">['+list.length+']</span></div>');
    out.push('<p class="citysub">'+esc(c[2])+'</p>');
    list.forEach(function(f){out.push(faultHTML(f));});
  });
  document.getElementById('faultlist').innerHTML=out.join('');
}
function setFilter(cat){
  activeCat=cat;
  var b=document.querySelectorAll('.fbtn');
  for(var i=0;i<b.length;i++) b[i].classList.toggle('on', b[i].getAttribute('data-cat')===cat);
  renderFaults();
}
function buildFilters(){
  var h=['<button class="fbtn on" data-cat="all" onclick="setFilter(\'all\')">Todas as falhas <span class="n">'+FAULTS.length+'</span></button>'];
  CATS.forEach(function(c){
    var n=FAULTS.filter(function(f){return f.cat===c[0];}).length;
    h.push('<button class="fbtn" data-cat="'+c[0]+'" onclick="setFilter(\''+c[0]+'\')">'+esc(c[1])+' <span class="n">'+n+'</span></button>');
  });
  document.getElementById('filters').innerHTML=h.join('');
}

var trail=[],current='start';
function renderQuiz(){
  var box=document.getElementById('qt'),h=[];
  if(trail.length){
    h.push('<div class="trail">');
    trail.forEach(function(t,i){h.push('<span'+(i===trail.length-1?' class="last"':'')+'>'+esc(t.answer)+'</span>');});
    h.push('</div>');
  }
  var node=QUIZ[current];
  if(node){
    h.push('<p class="qtext">'+esc(node.q)+'</p><div class="qopts">');
    node.opts.forEach(function(o){
      h.push('<button class="qopt" onclick="answer(\''+o[1]+'\',\''+o[0].replace(/'/g,"\\'")+'\')">'+esc(o[0])+'</button>');
    });
    h.push('</div>');
    if(trail.length) h.push('<button class="qback" onclick="goBack()">&#8249; Voltar</button>');
    h.push('<button class="reset" onclick="resetQuiz()">Reiniciar triagem</button>');
  } else {
    var r=RESULTS[current];
    if(r){
      h.push('<div class="result"><h4>Diagnóstico provável</h4>');
      if(r.nota) h.push('<p>'+esc(r.nota)+'</p>');
      if(r.faults&&r.faults.length){
        h.push('<p><b>Falhas correspondentes:</b></p><ul>');
        r.faults.forEach(function(fid){
          var f=faultById(fid);
          if(f) h.push('<li><a href="#'+fid+'" onclick="openFault(\''+fid+'\')">'+esc(f.titulo)+'</a> <span style="color:var(--txt-mute);font-size:12px">— '+esc(f.resumo)+'</span></li>');
        });
        h.push('</ul>');
      }
      var med=[];
      (r.faults||[]).forEach(function(fid){var f=faultById(fid);if(f)f.medir.forEach(function(m){if(med.indexOf(m)<0)med.push(m);});});
      if(med.length){
        h.push('<p><b>Medições a fazer, em ordem:</b></p><pre><code>'+esc(med.slice(0,6).join('\n'))+'</code></pre>');
      }
      if(r.extra) h.push('<p><b>Ver o diagrama:</b> <a href="#diagramas">'+esc(r.extra.toUpperCase())+'</a></p>');
      h.push('</div>');
    }
    h.push('<button class="reset" onclick="resetQuiz()">Reiniciar triagem</button>');
  }
  box.innerHTML=h.join('');
}
function answer(n,l){trail.push({node:current,answer:l});current=n;renderQuiz();}
function goBack(){if(!trail.length)return;var t=trail.pop();current=t.node;renderQuiz();}
function resetQuiz(){trail=[];current='start';renderQuiz();}
function openFault(id){setFilter('all');var e=document.getElementById(id);if(e){e.open=true;e.scrollIntoView({behavior:'smooth',block:'center'});}}

var links=Array.prototype.slice.call(document.querySelectorAll('nav.toc a'));
var secs=links.map(function(a){var h=a.getAttribute('href');return h.charAt(0)==='#'?document.querySelector(h):null;});
function onScroll(){
  var y=window.scrollY+90,cur=0;
  secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i;});
  links.forEach(function(a,i){a.classList.toggle('on',i===cur);});
}
buildFilters();renderFaults();renderQuiz();
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
