/* Aplicação do site. Os textos e números ficam em dados/. O progresso fica só no navegador (localStorage). */
(function(){
"use strict";
var CH="cti-v1", HORA=3600000, PASSOS=[1,7,15,30], CAIXAS=[1,3,7,15,30];
var CE=["C","E"], AE=["A","B","C","D","E"];
var $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";";});};
var semTags=function(s){return s.replace(/<[^>]+>/g," ");};
var norm=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");};
var TP={}; TOPICOS.forEach(function(t){TP[t.id]=t;});
var PV={}; PROVAS.forEach(function(p){PV[p.id]=p;});
var DS={}; DISCURSIVAS.forEach(function(d){DS[d.id]=d;});

/* ---------- datas ---------- */
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function dt(s){var p=s.split("-");return new Date(+p[0],p[1]-1,+p[2]);}
function hoje(){return iso(new Date());}
function mais(n,base){var d=dt(base||hoje());d.setDate(d.getDate()+n);return iso(d);}
function faltam(s){return Math.round((dt(s)-dt(hoje()))/(24*HORA));}
function br(s){return s?s.slice(8,10)+"/"+s.slice(5,7)+(s.slice(0,4)!==hoje().slice(0,4)?"/"+s.slice(0,4):""):"";}
function relogio(s){s=Math.max(0,Math.round(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60);return (h?h+":"+("0"+m).slice(-2):m)+":"+("0"+s%60).slice(-2);}
function pl(n,a,b){return n+" "+(n===1?a:b);}
function num(n){return String(Math.round(n*10)/10).replace(".",",");}

/* ---------- estado ---------- */
var VAZIO={est:{},fc:{},q:{},pv:{},hist:[],disc:{},cr:{},ct:{},horas:15,pomo:{}};
function limpo(o){var r=JSON.parse(JSON.stringify(VAZIO));Object.keys(r).forEach(function(k){if(o&&o[k]!=null&&typeof o[k]===typeof r[k]&&Array.isArray(o[k])===Array.isArray(r[k]))r[k]=o[k];});return r;}
var S; try{S=limpo(JSON.parse(localStorage.getItem(CH)||"{}"));}catch(e){S=limpo({});}
function salva(){try{localStorage.setItem(CH,JSON.stringify(S));}catch(e){avisa("O navegador não deixou salvar o progresso.");}}
function avisa(t){var a=$("#aviso");a.textContent=t;a.hidden=false;clearTimeout(avisa.t);avisa.t=setTimeout(function(){a.hidden=true;},3200);}

function estuda(id,sim){if(sim)S.est[id]={d:hoje(),n:0,p:mais(PASSOS[0])};else delete S.est[id];salva();}
function revisa(id){var e=S.est[id];e.n=Math.min(e.n+1,PASSOS.length-1);e.p=mais(PASSOS[e.n]);salva();}
function vencidos(){return Object.keys(S.est).filter(function(i){return TP[i]&&S.est[i].p<=hoje();}).sort(function(a,b){return S.est[a].p<S.est[b].p?-1:1;});}
function cartoes(){var o=[];TOPICOS.forEach(function(t){if(S.est[t.id])t.f.forEach(function(f,i){var k=t.id+"#"+i,c=S.fc[k];if(!c||c.d<=hoje())o.push({k:k,t:t,f:f});});});return o;}
function chavesErro(){return Object.keys(S.q).filter(function(k){var a=k.split("#");return S.q[k].err&&TP[a[0]]&&TP[a[0]].q[+a[1]];});}
function fez(p){return S.hist.some(function(h){return h.p===p;});}

/* ---------- peças ---------- */
function topo(k,t,p){return '<header class="topo"><p class="k">'+k+'</p><h1>'+t+'</h1>'+(p?'<p>'+p+'</p>':"")+'</header>';}
function link(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>';}
function barra(a,b){return '<div class="barra"><i style="width:'+(b?100*a/b:0)+'%"></i></div>';}
function selo(c){return c==="BC"?"BACEN e COFEN":c==="B"?"BACEN":"COFEN";}
function doAlvo(t,a){return !a||t.c.indexOf(a)>=0;}
function lista(ids,extra){return '<ul class="lista">'+ids.map(function(i){return '<li><a href="#/t/'+i+'">'+TP[i].t+'</a><span class="lin">'+(extra?extra(i):"")+'</span></li>';}).join("")+'</ul>';}
function chips(nome,ops,val){return '<div class="chips" role="group" aria-label="'+nome+'">'+ops.map(function(o){return '<button class="chip" data-chip="'+o[0]+'" aria-pressed="'+(o[0]===val)+'">'+o[1]+'</button>';}).join("")+'</div>';}
function item(i){if(i.indexOf("prova:")===0){var p=PV[i.slice(6)];return {t:"Prova: "+p.nome,h:"#/prova/"+p.id};}
  if(i.indexOf("disc:")===0){var d=DS[i.slice(5)];return {t:"Discursiva: "+d.t,h:"#/disc/"+d.id};}
  return {t:TP[i].t,h:"#/t/"+i,top:true};}

/* ---------- cronograma ---------- */
var BL=[["comum","Serve aos dois"],["bacen","Só BACEN"],["cofen","Só COFEN"]];
function itensSem(w){var s=w<PLANO.semanas.length?PLANO.semanas[w]:null;return s?s.comum.concat(s.bacen,s.cofen):PLANO.depois.itens;}
var PRIM={};(function(){for(var w=0;w<=PLANO.semanas.length;w++)itensSem(w).forEach(function(i){if(PRIM[i]==null)PRIM[i]=w;});})();
function feito(w,i){if(S.cr[w+"|"+i])return true;if(PRIM[i]!==w)return false;
  if(i.indexOf("prova:")===0)return fez(i.slice(6));if(i.indexOf("disc:")===0)return !!(S.disc[i.slice(5)]||{}).ok;return !!S.est[i];}
function semAtual(){var h=hoje(),n=PLANO.semanas.length;for(var w=0;w<n;w++)if(h<=PLANO.semanas[w].fim)return w;return n;}
function alterna(w,i,sim){if(PRIM[i]===w&&TP[i])estuda(i,sim);else{if(sim)S.cr[w+"|"+i]=1;else{delete S.cr[w+"|"+i];if(!sim&&i.indexOf("disc:")===0&&S.disc[i.slice(5)])S.disc[i.slice(5)].ok=false;}salva();}}
function caixa(w,i){var x=item(i),f=feito(w,i),trava=f&&!S.cr[w+"|"+i]&&i.indexOf("prova:")===0;
  return '<label class="ck'+(f?" ok":"")+'"><input type="checkbox" data-w="'+w+'" data-i="'+i+'"'+(f?" checked":"")+(trava?" disabled":"")+' aria-label="'+esc(x.t)+'"><span><a href="'+x.h+'">'+x.t+'</a></span></label>';}

/* ---------- lateral ---------- */
var pomo={fim:0,resta:25*60,pausa:false,id:0};
function lado(){
  var n=TOPICOS.length,f=TOPICOS.filter(function(t){return S.est[t.id];}).length,pc=Math.round(100*f/n),c=2*Math.PI*20;
  var rev=vencidos().length+cartoes().length,er=chavesErro().length,r=location.hash||"#/";
  var A=function(h,t,b){var on=r===h||(h==="#/materias"&&/^#\/t\//.test(r))||(h==="#/caderno"&&/^#\/caderno/.test(r))||(h==="#/provas"&&/^#\/prova\//.test(r))||(h==="#/discursivas"&&/^#\/disc\//.test(r));
    return '<a href="'+h+'"'+(on?' aria-current="page"':"")+'>'+t+(b?'<span class="n">'+b+'</span>':"")+'</a>';};
  $("#lado").innerHTML='<a class="marca" href="#/"><svg class="anel" viewBox="0 0 50 50" role="img" aria-label="'+pc+'% dos tópicos estudados"><circle cx="25" cy="25" r="20" fill="none" stroke="#44475a" stroke-width="5"/><circle cx="25" cy="25" r="20" fill="none" stroke="#bd93f9" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+c*pc/100+' '+c+'" transform="rotate(-90 25 25)"'+(pc?"":' opacity="0"')+'/><text x="25" y="29" text-anchor="middle">'+pc+'%</text></svg><span><b>Concursos TI</b><span>'+f+' de '+n+' tópicos</span></span></a>'+
  '<button class="btbusca" data-a="busca">Buscar <kbd>Ctrl K</kbd></button><nav aria-label="Principal">'+A("#/","Início")+'<p class="k">Concursos</p>'+A("#/bacen","BACEN")+A("#/cofen","COFEN")+
  '<p class="k">Estudar</p>'+A("#/cronograma","Cronograma")+A("#/raiox","O que mais cai")+A("#/materias","Matérias")+A("#/metodo","Método")+
  '<p class="k">Treinar</p>'+A("#/caderno","Caderno de questões",errosCT().length)+A("#/provas","Provas anteriores")+A("#/questoes","Questões inéditas",er)+A("#/revisoes","Revisões",rev)+A("#/discursivas","Discursivas")+'</nav>'+
  '<div class="pomo"><p class="k" id="pm-k"></p><div class="lin entre"><output id="pm-t"></output><span class="lin"><button class="btn mini" data-a="pomo" id="pm-b"></button><button class="btn mini lim" data-a="pomo0">Zerar</button></span></div></div>';
  pintaPomo();
}
function pintaPomo(){var r=pomo.fim?(pomo.fim-Date.now())/1000:pomo.resta;if(!$("#pm-t"))return;
  $("#pm-t").textContent=relogio(r);$("#pm-b").textContent=pomo.fim?"Pausar":"Iniciar";$("#pm-k").textContent=(pomo.pausa?"Pausa":"Foco")+", "+pl(S.pomo[hoje()]||0,"bloco","blocos")+" hoje";}
setInterval(function(){if(!pomo.fim)return;if(Date.now()>=pomo.fim){if(!pomo.pausa){S.pomo[hoje()]=(S.pomo[hoje()]||0)+1;salva();}pomo.pausa=!pomo.pausa;pomo.fim=0;pomo.resta=(pomo.pausa?5:25)*60;avisa(pomo.pausa?"Bloco de 25 minutos concluído. Faça uma pausa de 5.":"Pausa encerrada.");}pintaPomo();},500);

/* ---------- páginas ---------- */
var R={}, solta=null; // solta: limpeza ao sair da página
function main(h){$("#conteudo").innerHTML=h;}

R[""]=function(){
  var w=semAtual(),s=PLANO.semanas[w],pend=itensSem(w).filter(function(i){return !feito(w,i);}),v=vencidos(),c=cartoes(),er=chavesErro();
  var ord=[];if(s){var fila=[s.comum,s.bacen,s.cofen].map(function(l){return l.filter(function(i){return !feito(w,i);});});while(fila.some(function(l){return l.length;}))fila.forEach(function(l){if(l.length)ord.push(l.shift());});}else ord=pend;
  var B=CONCURSOS.bacen,C=CONCURSOS.cofen,dC=faltam(C.prova),dI=faltam(C.inscricaoAte);
  main(topo("Início","Seu estudo de hoje")+
  '<div class="g g2"><a class="cx alvo" style="--c:var(--cyan)" href="#/cofen"><p class="k">COFEN, '+br(C.prova)+'</p><p class="dias">'+(dC>=0?dC:"0")+'</p><p>'+(dC>1?"dias para a prova":dC===1?"dia para a prova":dC===0?"A prova é hoje":"A prova já passou")+'</p>'+
  '<p class="m p">'+(dI>=0?"Inscrição até "+br(C.inscricaoAte)+", "+(dI===0?"último dia":"faltam "+pl(dI,"dia","dias")):"Inscrição encerrada em "+br(C.inscricaoAte))+'</p></a>'+
  '<a class="cx alvo" style="--c:var(--purple)" href="#/bacen"><p class="k">BACEN, objetivo principal</p>'+(B.prova?'<p class="dias">'+Math.max(0,faltam(B.prova))+'</p><p>dias para a prova</p>':'<h2 style="margin:12px 0">'+(B.editalPublicado?"Edital publicado":"Edital ainda não publicado")+'</h2>')+'<p>'+B.situacao+'</p><p class="m p">Verificado em '+br(B.verificadoEm)+'</p></a></div>'+
  '<h2>Próximos passos</h2><div class="g g2"><section class="cx"><p class="k">'+(s?"Semana de "+br(s.ini)+" a "+br(s.fim)+": "+s.nome:"Depois do COFEN")+'</p>'+
  (ord.length?ord.slice(0,4).map(function(i){return caixa(w,i);}).join(""):"<p>Tudo desta semana está feito.</p>")+(ord.length>4?'<p class="m p">E mais '+(ord.length-4)+' nesta semana.</p>':"")+'<p><a href="#/cronograma">Ver o cronograma</a></p></section>'+
  '<section class="cx"><p class="k">Revisões</p>'+(v.length||c.length?'<p>'+pl(v.length,"tópico","tópicos")+' e '+pl(c.length,"cartão","cartões")+' para revisar hoje.</p><p><a class="btn pri" href="#/revisoes">Revisar agora</a></p>':'<p>Nada para revisar hoje. Um tópico marcado como estudado volta em 1, 7, 15 e 30 dias.</p>')+
  '<p class="k" style="margin-top:22px">Caderno de erros</p><p>'+(er.length?'<a href="#/questoes">'+pl(er.length,"questão","questões")+' para refazer</a>':"Vazio.")+'</p></section></div>'+
  '<h2>Progresso por matéria</h2><div class="g g3">'+materias().map(cartaoMat).join("")+'</div>'+
  '<h2>Cópia do progresso</h2><p class="m" style="max-width:66ch">O progresso fica guardado só neste navegador. Exporte uma cópia de vez em quando, e sempre antes de limpar os dados do navegador ou trocar de computador.</p><div class="lin"><button class="btn" data-a="exporta">Exportar</button><button class="btn lim" data-a="importa">Importar</button><input type="file" id="arq" accept="application/json,.json" hidden></div>');
};
function materias(a){return Object.keys(MATERIAS).filter(function(m){return !MATERIAS[m].fora&&TOPICOS.some(function(t){return t.m===m&&doAlvo(t,a);});});}
function cartaoMat(m){var l=TOPICOS.filter(function(t){return t.m===m;}),f=l.filter(function(t){return S.est[t.id];}).length;
  return '<a class="cx" href="#/materias/'+m+'"><h3>'+MATERIAS[m].n+'</h3><p class="m p" style="margin:6px 0 14px">'+f+' de '+l.length+' tópicos</p>'+barra(f,l.length)+'</a>';}

function concurso(id){var c=CONCURSOS[id],a=id==="bacen"?"B":"C",tot=0;Object.keys(c.pesos).forEach(function(k){tot+=c.pesos[k];});
  var ks=Object.keys(c.pesos).sort(function(x,y){return c.pesos[y]-c.pesos[x];}),mx=c.pesos[ks[0]];
  var l=TOPICOS.filter(function(t){return doAlvo(t,a);}),f=l.filter(function(t){return S.est[t.id];}).length;
  main(topo(c.papel,c.completo,c.cargo+". Banca: "+c.banca)+'<div class="nota"><b>Situação em '+br(c.verificadoEm)+'.</b> '+c.situacao+' '+c.aviso+'</div>'+
  '<h2>Como é a prova</h2><div class="rol"><table>'+c.formato.concat([["Taxa",c.taxa]]).map(function(x){return '<tr><th scope="row" style="width:190px">'+x[0]+'</th><td>'+x[1]+'</td></tr>';}).join("")+'</table></div>'+
  '<h2>Peso de cada matéria</h2><p class="m p">Itens em '+tot+'. Fonte: '+c.pesoFonte+'.</p><div class="cx">'+ks.map(function(k){return '<a class="hb" href="#/materias/'+k+'"><span>'+MATERIAS[k].n+'</span><div><i style="width:'+100*c.pesos[k]/mx+'%"></i></div><b>'+c.pesos[k]+'</b></a>';}).join("")+'</div>'+
  '<h2>Vale chutar?</h2><p style="max-width:66ch">'+(id==="cofen"?"Cada erro tira 1 ponto. Marcar só compensa quando a sua chance de acerto passa de 50%. No chute puro, o ganho esperado é zero: deixe em branco.":"Na regra de 2024, o erro tirava 0,5. Marcar compensava com mais de 33% de chance de acerto, então até o chute puro tinha ganho esperado de 0,25 por item. Se a FGV usar múltipla escolha sem desconto, responda tudo. Confira a regra no edital novo.")+'</p>'+
  '<h2>Seu progresso</h2><div class="cx"><p>'+f+' de '+l.length+' tópicos estudados.</p>'+barra(f,l.length)+'<p style="margin-top:18px" class="lin"><a class="btn pri" href="#/materias/todas/'+a+'">Ver tópicos</a><a class="btn lim" href="#/provas">Provas anteriores</a></p></div>'+
  '<h2>Links</h2><ul>'+c.links.map(function(x){return '<li>'+link(x[1],x[0])+'</li>';}).join("")+'</ul>');}
R.bacen=function(){concurso("bacen");};R.cofen=function(){concurso("cofen");};

/* --- o que mais cai --- */
var DEZ=PROVAS.filter(function(p){return p.ano>=2014&&p.ano<=2024;}).map(function(p){return p.id;});
var CONJ=[["bacen24","BACEN 2024",["bacen24"]],["quadrix","Conselhos, Quadrix (4 provas)",["cremese25","cfbio25","crosp25","crfpr26"]],["fgv","FGV em 2026 (2 provas)",["dataprev26","tcepe26"]],["anos","2014 a 2024 ("+DEZ.length+" provas)",DEZ]];
var GR=[["Português","#338ced",["por"]],["Infraestrutura","#e76624",["inf"]],["Dados e IA","#00a888",["bd","dad"]],["Economia","#d28e05",["eco"]],["Inglês","#d28e05",["ing"]],["Direito e legislação","#e24d8b",["adm","con","leg"]],["Lógica","#0aac23",["log"]],["Engenharia de software","#9887ef",["eng"]],["Segurança","#eb6263",["seg"]],["Outras","#8088a5",["ges","ati","out"]]];
var GT=[["Infraestrutura","#e76624",["inf"]],["Ciência de dados e IA","#00a888",["dad"]],["Banco de dados","#d28e05",["bd"]],["Gestão de TI","#e24d8b",["ges"]],["Engenharia de software","#9887ef",["eng"]],["Segurança","#eb6263",["seg"]]];
var TI=["inf","dad","bd","ges","eng","seg"], rx={c:"bacen24",v:"tudo"};
function conta(ids){var m={},t={},n=0;ids.forEach(function(i){var p=PV[i];p.gab.forEach(function(_,k){n++;var d=p.disc[k+1];m[d]=(m[d]||0)+1;var x=p.top[k+1];if(x)t[x]=(t[x]||0)+1;});});return {m:m,t:t,n:n};}
function pizza(f,tot){var cx=210,cy=170,r=118,a=-Math.PI/2,o="",P=function(g,z){return (cx+z*Math.cos(g)).toFixed(1)+" "+(cy+z*Math.sin(g)).toFixed(1);};
  f.forEach(function(s){var b=a+2*Math.PI*s.n/tot,md=(a+b)/2,pc=100*s.n/tot;
    o+='<path fill="'+s.c+'" data-d="'+s.g+': '+pl(s.n,"questão","questões")+' ('+num(pc)+'%)" d="M'+cx+" "+cy+"L"+P(a,r)+"A"+r+" "+r+" 0 "+(b-a>Math.PI?1:0)+" 1 "+P(b,r)+'Z"/>';
    if(pc>=4.5){var q=P(md,r+17).split(" "),c=Math.cos(md),an=c>.2?"start":c<-.2?"end":"middle",y=+q[1]+(Math.sin(md)>.6?10:Math.sin(md)<-.6?-8:3);
      o+='<text x="'+q[0]+'" y="'+y+'" text-anchor="'+an+'">'+Math.round(pc)+'%</text>'+(function(){var w=s.g.split(" "),l=s.g.length>14?[w[0],w.slice(1).join(" ")]:[s.g];return l.map(function(z,i){return '<text class="s" x="'+q[0]+'" y="'+(y+14+i*13)+'" text-anchor="'+an+'">'+z+'</text>';}).join("");})();}
    a=b;});
  return '<svg viewBox="-20 0 460 350" role="img" aria-label="Gráfico de pizza. '+f.map(function(s){return s.g+" "+Math.round(100*s.n/tot)+"%";}).join(", ")+'">'+o+'</svg>';}
R.raiox=function(){
  var cj=CONJ.concat(PROVAS.filter(function(p){return p.id!=="bacen24";}).map(function(p){return [p.id,p.nome,[p.id]];}));
  var c=cj.filter(function(x){return x[0]===rx.c;})[0],k=conta(c[2]),so=rx.v==="ti";
  var f=(so?GT:GR).map(function(g){return {g:g[0],c:g[1],n:g[2].reduce(function(s,m){return s+(k.m[m]||0);},0)};}).filter(function(s){return s.n;});
  var tot=f.reduce(function(s,x){return s+x.n;},0),leg=f.slice().sort(function(a,b){return (a.g==="Outras")-(b.g==="Outras")||b.n-a.n;});
  var tops=Object.keys(k.t).filter(function(i){return !so||TI.indexOf(TP[i].m)>=0;}).sort(function(a,b){return k.t[b]-k.t[a];}),mx=k.t[tops[0]],sem=k.n-Object.keys(k.t).reduce(function(s,i){return s+k.t[i];},0);
  main(topo("O que mais cai","O que mais cai na prova","Contagem feita item por item nas provas reais. Escolha o conjunto de provas e o recorte.")+
  '<div id="rx-c">'+chips("Provas",CONJ.map(function(x){return [x[0],x[1]];}),rx.c)+'<label class="f" style="margin-top:14px;max-width:420px">Ou uma prova só<select id="rx-p"><option value="">Escolha</option>'+cj.slice(CONJ.length).map(function(x){return '<option value="'+x[0]+'"'+(x[0]===rx.c?" selected":"")+'>'+x[1]+'</option>';}).join("")+'</select></label></div><div id="rx-v" style="margin:12px 0 22px">'+chips("Recorte",[["tudo","Prova inteira"],["ti","Só TI"]],rx.v)+'</div>'+
  '<section class="pizza"><div>'+pizza(f,tot)+'</div><div><p class="k">'+c[1]+', '+tot+' questões</p><ul class="leg">'+leg.map(function(s){return '<li><i style="background:'+s.c+'"></i><span>'+s.g+'</span><span>'+s.n+'</span><span class="m">'+num(100*s.n/tot)+'%</span></li>';}).join("")+'</ul></div></section>'+(rx.c==="anos"?'<p class="m p" style="margin-top:14px">SEDF 2017 e Ministério da Economia 2020 entram só com a parte específica. Para comparar anos, use o recorte Só TI.</p>':"")+
  '<h2>Assuntos mais cobrados</h2><p class="m p">Número de questões por assunto. Clique para estudar.</p><div class="cx">'+tops.slice(0,15).map(function(i){return '<a class="hb" href="#/t/'+i+'" data-d="'+TP[i].t+': '+pl(k.t[i],"questão","questões")+'"><span>'+TP[i].t+'</span><div><i style="width:'+100*k.t[i]/mx+'%"></i></div><b>'+k.t[i]+'</b></a>';}).join("")+'</div>'+
  (tops.length>15?'<details class="fc"><summary>Ver os outros '+(tops.length-15)+' assuntos em tabela</summary><table><tr><th>Assunto</th><th class="num">Questões</th></tr>'+tops.slice(15).map(function(i){return '<tr><td><a href="#/t/'+i+'">'+TP[i].t+'</a></td><td class="num">'+k.t[i]+'</td></tr>';}).join("")+'</table></details>':"")+
  '<h2>De onde vêm os números</h2><ul>'+c[2].map(function(i){var p=PV[i];return '<li>'+p.nome+', '+p.banca+': '+link(p.pdf,"caderno de prova")+' e '+link(p.fonte,"gabarito")+'</li>';}).join("")+'</ul><p class="m" style="max-width:70ch">A separação por matéria segue os blocos da prova. A separação por assunto foi feita por leitura automática do caderno e é aproximada. '+(rx.c==="bacen24"?"Os totais por matéria do BACEN batem com o edital de 2024. ":"")+(sem?pl(sem,"questão ficou","questões ficaram")+" sem assunto, por tratar de tema fora dos dois concursos ou sem tópico próprio aqui. ":"")+'Questões anuladas entram na conta, porque o assunto foi cobrado.</p>');
  $("#rx-c").onclick=function(e){var b=e.target.closest("[data-chip]");if(b){rx.c=b.dataset.chip;refaz();}};
  $("#rx-p").onchange=function(){if(this.value){rx.c=this.value;refaz();}};
  $("#rx-v").onclick=function(e){var b=e.target.closest("[data-chip]");if(b){rx.v=b.dataset.chip;refaz();}};
};
function refaz(){var y=scrollY,f=document.activeElement&&document.activeElement.dataset.chip;rota(true);scrollTo(0,y);if(f){var b=$('[data-chip="'+f+'"]');if(b)b.focus({preventScroll:true});}}

/* --- matérias e tópico --- */
R.materias=function(m,a){
  m=MATERIAS[m]?m:"";a=a==="B"||a==="C"?a:"";var ms=m?[m]:materias(a),cont=conta(PROVAS.map(function(p){return p.id;})).t;
  main(topo("Matérias",m?MATERIAS[m].n:"Matérias",m?MATERIAS[m].s:"Cada tópico tem resumo, pegadinhas, cartões e questões inéditas. A prioridade 1 é o que mais rende.")+
  '<div class="chips" role="group" aria-label="Concurso">'+[["","Todos"],["B","BACEN"],["C","COFEN"]].map(function(x){return '<a class="chip" style="text-decoration:none'+(x[0]===a?";background:var(--ink);color:#21222c":"")+'" href="#/materias/'+(m||"todas")+(x[0]?"/"+x[0]:"")+'">'+x[1]+'</a>';}).join("")+(m?'<a class="chip" style="text-decoration:none" href="#/materias">Todas as matérias</a>':"")+'</div>'+
  ms.map(function(x){var l=TOPICOS.filter(function(t){return t.m===x&&doAlvo(t,a);}).sort(function(p,q){return p.p-q.p;});
    return '<section><h2>'+MATERIAS[x].n+'</h2>'+(l.length?'<ul class="lista">'+l.map(function(t){return '<li><a href="#/t/'+t.id+'">'+t.t+'</a><span class="lin">'+(cont[t.id]?'<span class="m p">caiu '+pl(cont[t.id],"vez","vezes")+'</span>':"")+'<span class="tag">prioridade '+t.p+'</span><span class="tag">'+selo(t.c)+'</span>'+(S.est[t.id]?'<span class="tag ok">estudado</span>':"")+'</span></li>';}).join("")+'</ul>':'<p class="m">Esta matéria não entra no concurso escolhido.</p>')+'</section>';}).join(""));
};
function faixas(v){var o=[],i=0;while(i<v.length){var j=i;while(v[j+1]===v[j]+1)j++;o.push(i===j?v[i]:v[i]+" a "+v[j]);i=j+1;}return o.join(", ");}
R.t=function(id){
  var t=TP[id];if(!t)return R[""]();
  var qp=itensDe({t:id,de:2013,ate:2024}),e=S.est[id],on=PROVAS.filter(function(p){return p.ano>2024;}).map(function(p){var v=[];p.gab.forEach(function(_,k){if(p.top[k+1]===id)v.push(k+1);});return v.length?'<li><a href="#/prova/'+p.id+'">'+p.nome+'</a><span class="m p">'+(v.length>1?"itens ":"item ")+faixas(v)+'</span></li>':"";}).join("");
  var mt=TOPICOS.filter(function(x){return x.m===t.m;}),j=mt.indexOf(t);
  main('<header class="topo"><p class="k"><a href="#/materias/'+t.m+'">'+MATERIAS[t.m].n+'</a>, '+selo(t.c)+', prioridade '+t.p+'</p><h1>'+t.t+'</h1></header><ol class="etapas"><li><a href="#e1" data-ir="e1">Revise o conteúdo</a></li><li><a href="#e2" data-ir="e2">Teste a memória nos cartões</a></li><li><a href="#e3" data-ir="e3">Resolva as inéditas</a></li><li><a href="#e4" data-ir="e4">Faça '+(qp.length?pl(qp.length,"questão","questões")+" de prova":"as questões de prova")+'</a></li></ol><p class="direto" id="e1">'+t.d+'</p><article class="lei">'+t.h+'</article>'+
  '<section class="peg"><p class="k">Pegadinhas</p><ul>'+t.pg.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></section>'+
  '<h2 id="e2">Cartões</h2>'+t.f.map(function(f){return '<details class="fc"><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>';}).join("")+
  '<h2 id="e3">Questões inéditas</h2><p class="m p">Escritas para este site, no estilo das bancas. Não são de prova.</p><div id="qs"></div><h2 id="e4">Questões de prova, 2013 a 2024</h2>'+(qp.length?'<p class="m p">Abra o caderno, leia a questão e marque aqui. A correção sai na hora.</p><div id="qp"></div>':'<p class="m">Este assunto não apareceu nas provas de 2013 a 2024 desta coleção.</p>')+
  (on?'<h3 style="margin:26px 0 6px">Guardadas para o simulado</h3><p class="m p">Também caiu nestas provas de 2025 e 2026. Faça estas inteiras, com tempo.</p><ul class="lista" style="max-width:76ch">'+on+'</ul>':"")+
  '<div class="cx" style="margin-top:28px"><div class="lin entre"><div>'+(e?'<p style="margin:0">Estudado em '+br(e.d)+'. Próxima revisão em '+br(e.p)+'.</p>':'<p style="margin:0">Terminou? Marque para entrar nas revisões de 1, 7, 15 e 30 dias.</p>')+'</div><span class="lin">'+(e&&e.p<=hoje()?'<button class="btn pri" data-a="revi" data-i="'+id+'">Revisei hoje</button>':"")+'<button class="btn '+(e?"lim":"pri")+'" data-a="est" data-i="'+id+'">'+(e?"Desmarcar":"Marcar como estudado")+'</button></span></div></div>'+
  '<nav class="lin entre" style="margin-top:24px" aria-label="Tópicos da matéria">'+(mt[j-1]?'<a href="#/t/'+mt[j-1].id+'">Anterior: '+mt[j-1].t+'</a>':"<span></span>")+(mt[j+1]?'<a href="#/t/'+mt[j+1].id+'">Próximo: '+mt[j+1].t+'</a>':"")+'</nav>');
  $$(".lei table").forEach(function(x){var d=document.createElement("div");d.className="rol";x.parentNode.insertBefore(d,x);d.appendChild(x);});
  if(qp.length)pintaItens($("#qp"),qp,false);
  t.q.forEach(function(q,n){$("#qs").appendChild(questao(id+"#"+n,n+1,true));});
};

/* --- questões --- */
function mistura(v){v=v.slice();for(var i=v.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=v[i];v[i]=v[j];v[j]=x;}return v;}
function pegaQ(k){var a=k.split("#");return TP[a[0]].q[+a[1]];}
function registra(k,ok){var r=S.q[k]||{a:0,e:0};if(ok){r.a++;r.err=false;}else{r.e++;r.err=true;}r.u=hoje();S.q[k]=r;salva();}
/* treina=true corrige na hora; senão chama ao(resp) e espera a correção no fim */
function questao(k,n,treina,ao){
  var q=pegaQ(k),t=TP[k.split("#")[0]],ce=typeof q[1]==="boolean",el=document.createElement("section"),ord=ce?null:mistura([0,1,2,3,4].slice(0,q[1].length));
  el.className="q";
  el.innerHTML='<p class="k">Questão '+n+(treina&&location.hash.indexOf("#/t/")===0?"":", "+MATERIAS[t.m].n)+'</p><p>'+q[0]+'</p><div class="alts'+(ce?" ce":"")+'">'+(ce?'<button class="alt" data-r="1">Certo</button><button class="alt" data-r="0">Errado</button>':ord.map(function(o,i){return '<button class="alt" data-r="'+o+'"><b>'+AE[i]+'</b><span>'+q[1][o]+'</span></button>';}).join(""))+'</div>';
  var bs=$$(".alt",el),cert=ce?(q[1]?"1":"0"):String(q[2]);
  el.corrige=function(r){var ok=r===cert;bs.forEach(function(b){b.disabled=true;if(b.dataset.r===cert)b.classList.add("certa");else if(b.dataset.r===r)b.classList.add("errada");});
    var d=document.createElement("div");d.className="exp";d.setAttribute("role","status");d.innerHTML='<b>'+(r==null?"Em branco.":ok?"Você acertou.":"Você errou.")+' Gabarito: '+(ce?(q[1]?"certo":"errado"):AE[ord.indexOf(+cert)])+'.</b> '+q[3-(ce?1:0)]+(location.hash==="#/t/"+t.id?"":' <a href="#/t/'+t.id+'">Estudar '+t.t+'</a>');el.appendChild(d);
    if(r!=null)registra(k,ok);return r==null?null:ok;};
  bs.forEach(function(b){b.onclick=function(){if(treina){var ok=el.corrige(b.dataset.r);if(ao)ao(ok);lado();}else{var on=b.getAttribute("aria-pressed")==="true";bs.forEach(function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed",String(!on));ao(on?null:b.dataset.r);}};});
  return el;
}
var qf={a:"",m:"",o:"todas",n:10,v:"treino"};
R.questoes=function(){
  var er=chavesErro().length,op=function(v,l){return l.map(function(x){return '<option value="'+x[0]+'"'+(String(x[0])===String(v)?" selected":"")+'>'+x[1]+'</option>';}).join("");};
  var tot=0,ac=0,te=0;TOPICOS.forEach(function(t){t.q.forEach(function(_,i){tot++;var r=S.q[t.id+"#"+i];if(r){ac+=r.a;te+=r.a+r.e;}});});
  main(topo("Treinar","Questões inéditas",tot+" questões escritas para este site, no estilo da Quadrix, do Cebraspe e da FGV. As questões reais estão no <a href=\"#/caderno\">Caderno de questões</a>.")+
  '<form class="cx" id="qf"><div class="g g3"><label class="f">Concurso<select name="a">'+op(qf.a,[["","BACEN e COFEN"],["B","BACEN"],["C","COFEN"]])+'</select></label><label class="f">Matéria<select name="m">'+op(qf.m,[["","Todas"]].concat(materias().map(function(m){return [m,MATERIAS[m].n];})))+'</select></label><label class="f">Quais<select name="o">'+op(qf.o,[["todas","Todas"],["novas","Ainda não respondidas"],["erros","Caderno de erros ("+er+")"],["est","De tópicos já estudados"]])+'</select></label><label class="f">Quantidade<select name="n">'+op(qf.n,[[10,10],[20,20],[40,40],[60,60]])+'</select></label><label class="f">Modo<select name="v">'+op(qf.v,[["treino","Treino, corrige na hora"],["simu","Simulado, 2 minutos por questão"]])+'</select></label></div><p style="margin-top:20px"><button class="btn pri">Começar</button></p></form>'+
  '<p class="m p" style="margin-top:16px">'+(te?"Até agora: "+ac+" acertos em "+pl(te,"resposta","respostas")+", "+Math.round(100*ac/te)+"%. ":"")+'Uma questão errada vai para o caderno de erros e sai quando você acerta. No simulado, o erro de certo ou errado desconta 1 ponto no COFEN e 0,5 no BACEN.</p><div id="qs"></div>');
  $("#qf").onsubmit=function(e){e.preventDefault();var f=e.target;["a","m","o","n","v"].forEach(function(k){qf[k]=f[k].value;});
    var l=[];TOPICOS.forEach(function(t){if(!doAlvo(t,qf.a)||(qf.m&&t.m!==qf.m)||(qf.o==="est"&&!S.est[t.id]))return;t.q.forEach(function(_,i){var k=t.id+"#"+i,r=S.q[k];if(qf.o==="novas"&&r)return;if(qf.o==="erros"&&!(r&&r.err))return;l.push(k);});});
    l=mistura(l).slice(0,+qf.n);if(!l.length)return avisa("Nenhuma questão com esses filtros.");
    if(qf.v==="treino")treino(l);else simulado(l);};
};
function treino(l){var ac=0,re=0;main(topo("Treino",pl(l.length,"questão","questões"))+'<div class="fixa lin entre"><span id="pl">0 de '+l.length+'</span><a class="btn mini lim" href="#/questoes" data-a="volta">Encerrar</a></div><div id="qs"></div>');
  l.forEach(function(k,i){$("#qs").appendChild(questao(k,i+1,true,function(ok){re++;if(ok)ac++;$("#pl").textContent=re+" de "+l.length+" respondidas, "+pl(ac,"acerto","acertos");}));});scrollTo(0,0);}
function simulado(l){var resp={},fim=Date.now()+l.length*120000,pen=qf.a==="B"?0.5:1,els=[],pronto=false;
  main(topo("Simulado",pl(l.length,"questão","questões"))+'<div class="fixa lin entre"><span class="tempo" id="tm"></span><button class="btn mini pri" id="fecha">Entregar</button></div><div id="res"></div><div id="qs"></div>');
  l.forEach(function(k,i){var el=questao(k,i+1,false,function(r){resp[k]=r;});els.push([k,el]);$("#qs").appendChild(el);});scrollTo(0,0);
  function fecha(){if(pronto)return;pronto=true;clearInterval(id);var a=0,e=0,b=0,n=0;els.forEach(function(x){var ok=x[1].corrige(resp[x[0]]==null?null:resp[x[0]]);if(ok==null)b++;else if(ok){a++;n++;}else{e++;if(typeof pegaQ(x[0])[1]==="boolean")n-=pen;}});
    $("#fecha").disabled=true;$("#res").innerHTML='<div class="cx" style="margin-bottom:20px"><p class="k">Nota líquida</p><p class="placar">'+num(n)+' <span class="m" style="font-size:1.2rem">de '+l.length+'</span></p><p>'+pl(a,"acerto","acertos")+', '+pl(e,"erro","erros")+' e '+b+' em branco. A correção está em cada questão.</p><p><button class="btn" data-a="volta">Nova rodada</button></p></div>';scrollTo(0,0);lado();}
  var tic=function(){var r=(fim-Date.now())/1000;if(r<=0){fecha();avisa("O tempo acabou.");}else $("#tm").textContent=relogio(r);},id=setInterval(tic,500);tic();$("#fecha").onclick=fecha;solta=function(){clearInterval(id);};}

/* --- caderno de questões reais --- */
var VELHA="Prova antiga: a Lei 8.429 mudou em 2021, a Lei 8.666 foi substituída pela 14.133, o COBIT 5 pelo COBIT 2019 e o ITIL v3 pelo ITIL 4. Compare com a versão atual.";
var BANCAS=["Cebraspe","FGV","Quadrix"],cd={de:2014,ate:2024,b:"",m:"",o:"todas"},LOTE=60;
function itensDe(f){var o=[];PROVAS.slice().sort(function(x,y){return y.ano-x.ano;}).forEach(function(p){if(p.ano<f.de||p.ano>f.ate||(f.b&&p.banca!==f.b))return;
  p.gab.forEach(function(g,i){var n=i+1,t=p.top[n],c=S.ct[p.id+"#"+n];if(!t||(f.t&&t!==f.t)||(f.m&&TP[t].m!==f.m)||(f.o==="novas"&&c)||(f.o==="erros"&&!(c&&!c.ok)))return;o.push({p:p,n:n,t:t,g:g});});});return o;}
function errosCT(){return Object.keys(S.ct).filter(function(k){var a=k.split("#");return !S.ct[k].ok&&PV[a[0]]&&PV[a[0]].top[a[1]];});}
/* limpo=true esconde a resposta anterior, para refazer */
function pintaItens(el,l,limpo,mostraT){
  var max=LOTE;
  function linha(x){var c=limpo?null:S.ct[x.p.id+"#"+x.n];
    return '<div class="ql'+(c?" fim":"")+'" data-k="'+x.p.id+"#"+x.n+'"><span class="qn">'+(x.p.tipo==="CE"?"Item ":"Questão ")+x.n+'</span>'+(mostraT?'<a class="qt p" href="#/t/'+x.t+'">'+TP[x.t].t+'</a>':"")+'<span class="it" role="group" aria-label="'+(x.p.tipo==="CE"?"Item ":"Questão ")+x.n+', '+x.p.nome+'">'+botoes(x,c)+'</span><span class="qr p" role="status">'+(c?fala(x,c):"")+'</span></div>';}
  function botoes(x,c){return (x.p.tipo==="CE"?CE:AE).map(function(y){var on=c&&c.r===y;return '<button data-y="'+y+'" aria-label="'+y+'" aria-pressed="'+!!on+'"'+(c?' disabled class="'+(y===x.g||x.g==="X"&&on?"gab":"nao")+'"':"")+'>'+y+'</button>';}).join("");}
  function fala(x,c){return x.g==="X"?"Anulada pela banca.":c.ok?"Certo.":"Errado. Gabarito: "+x.g+".";}
  function tudo(){var h="",p=null;l.slice(0,max).forEach(function(x){if(x.p!==p){if(p)h+="</div></section>";p=x.p;h+='<section class="qg"><div class="lin entre"><h3>'+p.nome+'</h3><a class="btn mini lim" target="_blank" rel="noopener" href="'+p.pdf+'">Abrir o caderno (PDF)</a></div><p class="m p">'+p.banca+", "+p.ano+(p.status==="definitivo"?"":", gabarito "+p.status)+(p.velha?". Confira se a norma ou a versão mudou desde então":"")+'.</p><div>';}h+=linha(x);});
    if(p)h+="</div></section>";el.innerHTML=h+(l.length>max?'<p><button class="btn" data-mais>Mostrar mais '+Math.min(LOTE,l.length-max)+' de '+(l.length-max)+'</button></p>':"")+(!limpo&&l.some(function(x){return S.ct[x.p.id+"#"+x.n];})?'<p><button class="btn mini lim" data-zera>Limpar as respostas desta lista</button></p>':"");}
  tudo();
  el.onclick=function(e){var b=e.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-mais")){max+=LOTE;tudo();return;}
    if(b.hasAttribute("data-zera")){dois(b,"Confirmar: apagar estas respostas",function(){l.forEach(function(x){delete S.ct[x.p.id+"#"+x.n];});salva();tudo();lado();});return;}
    var y=b.dataset.y;if(!y)return;var q=b.closest(".ql"),k=q.dataset.k,x=l.filter(function(z){return z.p.id+"#"+z.n===k;})[0],c={r:y,ok:x.g==="X"||y===x.g,u:hoje()};
    S.ct[k]=c;salva();q.classList.add("fim");$(".it",q).innerHTML=botoes(x,c);$(".qr",q).textContent=fala(x,c);lado();};
}
R.caderno=function(t){
  t=TP[t]?t:"";var f={de:cd.de,ate:cd.ate,b:cd.b,m:t?"":cd.m,t:t,o:cd.o},l=itensDe(f),er=errosCT().length;
  var op=function(v,x){return x.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(v)?" selected":"")+'>'+o[1]+'</option>';}).join("");},anos=[];for(var y=2013;y<=2026;y++)anos.push([y,y]);
  var lista=t||cd.m||cd.o==="erros";
  main(topo("Treinar",t?TP[t].t:"Caderno de questões",(t?"Questões reais deste assunto.":"Questões reais de "+PROVAS.length+" provas de TI, separadas por assunto. Revise o tópico e depois resolva o que as bancas já cobraram dele.")+" O enunciado abre no PDF do caderno, e a correção sai aqui, pelo gabarito da banca.")+
  '<form class="cx" id="cd"><div class="g g3"><label class="f">De<select name="de">'+op(cd.de,anos)+'</select></label><label class="f">Até<select name="ate">'+op(cd.ate,anos)+'</select></label><label class="f">Banca<select name="b">'+op(cd.b,[["","Todas"]].concat(BANCAS.map(function(b){return [b,b];})))+'</select></label>'+(t?"":'<label class="f">Matéria<select name="m">'+op(cd.m,[["","Todas, por assunto"]].concat(materias().map(function(m){return [m,MATERIAS[m].n];})))+'</select></label>')+'<label class="f">Quais<select name="o">'+op(cd.o,[["todas","Todas"],["novas","Ainda não respondidas"],["erros","Que errei ("+er+")"]])+'</select></label></div></form>'+
  (t?'<p class="lin" style="margin-top:18px"><a class="btn pri" href="#/t/'+t+'">Revisar o tópico antes</a><a class="btn lim" href="#/caderno">Todos os assuntos</a></p>':"")+
  '<p class="m p" style="margin:18px 0">'+pl(l.length,"questão","questões")+' com esses filtros.'+(cd.ate<2025?" As provas de 2025 e 2026 ficam fora do filtro inicial, para você fazer inteiras como simulado.":"")+'</p><div id="qp"></div>');
  if(lista)pintaItens($("#qp"),l,cd.o==="erros",!t);
  else{var c={},d={};l.forEach(function(x){c[x.t]=(c[x.t]||0)+1;if(S.ct[x.p.id+"#"+x.n])d[x.t]=(d[x.t]||0)+1;});
    $("#qp").innerHTML=materias().map(function(m){var ts=TOPICOS.filter(function(z){return z.m===m&&c[z.id];}).sort(function(a,b){return c[b.id]-c[a.id];});return ts.length?'<h2>'+MATERIAS[m].n+'</h2><ul class="lista">'+ts.map(function(z){return '<li><a href="#/caderno/'+z.id+'">'+z.t+'</a><span class="lin">'+(S.est[z.id]?'<span class="tag ok">revisado</span>':"")+'<span class="m p">'+(d[z.id]||0)+' de '+c[z.id]+' feitas</span></span></li>';}).join("")+'</ul>':"";}).join("");}
  $("#cd").onchange=function(e){var k=e.target.name,v=e.target.value;cd[k]=k==="de"||k==="ate"?+v:v;if(cd.de>cd.ate){if(k==="de")cd.ate=cd.de;else cd.de=cd.ate;}refaz();var s=$('#cd [name="'+k+'"]');if(s)s.focus({preventScroll:true});};
};
function antes(p,ok){var c={};p.gab.forEach(function(_,i){var t=p.top[i+1];if(t)c[t]=(c[t]||0)+1;});var ts=Object.keys(c).sort(function(a,b){return c[b]-c[a];}),f=ts.filter(function(t){return S.est[t];}).length;if(ok||!ts.length)return "";
  return '<details class="cx" style="margin-bottom:20px"><summary>Revise antes: você já estudou '+f+' de '+ts.length+' assuntos desta prova</summary><div style="margin-top:12px">'+lista(ts.slice(0,12),function(t){return '<span class="m p">'+pl(c[t],"questão","questões")+'</span>'+(S.est[t]?'<span class="tag ok">estudado</span>':"");})+'</div></details>';}

/* --- provas --- */
R.provas=function(){
  main(topo("Treinar","Provas anteriores","Provas reais, com caderno na banca ou no Qconcursos e correção aqui, de 2013 a 2026. Para estudar por assunto, use o <a href=\"#/caderno\">caderno de questões</a>. Abra o PDF, marque a folha de respostas e veja a nota com a regra da prova.")+
  [["bacen","BACEN"],["quadrix","Quadrix, a banca do COFEN"],["fgv","FGV, a banca contratada pelo BACEN"],["cebraspe","Cebraspe, a banca do BACEN em 2013 e 2024"]].map(function(g){return '<h2>'+g[1]+'</h2><div class="g g2">'+PROVAS.filter(function(p){return p.grupo===g[0];}).sort(function(x,y){return y.ano-x.ano;}).map(function(p){
    var h=S.hist.filter(function(x){return x.p===p.id;}),u=h[h.length-1],a=S.pv[p.id];
    return '<a class="cx" href="#/prova/'+p.id+'"><h3>'+p.nome+'</h3><p style="margin-top:8px">'+p.serve+'</p><p class="lin"><span class="tag">'+p.n+' questões</span><span class="tag">'+(p.tipo==="CE"?"certo ou errado":"5 alternativas")+'</span><span class="tag '+(p.status==="definitivo"?"ok":"at")+'">gabarito '+p.status+'</span>'+(u?'<span class="tag ok">última nota '+num(u.n)+'</span>':a&&Object.keys(a.r).length?'<span class="tag at">em andamento</span>':"")+'</p></a>';}).join("")+'</div>';}).join("")+
  (S.hist.length?'<h2>Histórico</h2><div class="rol"><table><tr><th>Data</th><th>Prova</th><th class="num">Acertos</th><th class="num">Erros</th><th class="num">Em branco</th><th class="num">Nota</th><th class="num">Tempo</th></tr>'+S.hist.slice().reverse().map(function(h){return '<tr><td>'+esc(br(h.d))+'</td><td>'+(PV[h.p]?PV[h.p].nome:esc(h.p))+'</td><td class="num">'+esc(h.a)+'</td><td class="num">'+esc(h.e)+'</td><td class="num">'+esc(h.b)+'</td><td class="num">'+num(+h.n)+'</td><td class="num">'+relogio(+h.s)+'</td></tr>';}).join("")+'</table></div>':""));
};
function corrigeProva(p,r){
  var z=function(){return {a:0,e:0,b:0,n:0,t:0};},T=z(),B=p.blocos.map(z),M={},X={};
  p.gab.forEach(function(g,i){var n=i+1,x=r[n],bi=0;p.blocos.forEach(function(b,k){if(n>=b[1]&&n<=b[2])bi=k;});
    var d=p.disc[n],m=M[d]=M[d]||z(),tp=p.top[n],alv=[T,B[bi],m],c=g==="X"||x===g;
    alv.forEach(function(o){o.t++;if(c){o.a++;o.n++;}else if(x){o.e++;o.n+=p.erro;}else o.b++;});
    if(!c&&tp){X[tp]=(X[tp]||0)+1;}});
  return {T:T,B:B,M:M,X:X};}
R.prova=function(id){
  var p=PV[id];if(!p)return R.provas();
  var a=S.pv[id];if(!a||typeof a.r!=="object")a=S.pv[id]={r:{},s:0,ok:false};
  var L=p.tipo==="CE"?CE:AE,ini=0,tempo=function(){return a.s+(ini?(Date.now()-ini)/1000:0);};
  var h='<header class="topo"><p class="k"><a href="#/provas">Provas anteriores</a>, '+p.banca+'</p><h1>'+p.nome+'</h1><p>'+p.serve+'</p></header><p class="lin"><a class="btn pri" target="_blank" rel="noopener" href="'+p.pdf+'">Abrir o caderno (PDF)</a><a class="btn lim" target="_blank" rel="noopener" href="'+p.fonte+'">Gabarito da banca</a></p>'+
  '<div class="nota">'+(p.status==="preliminar"?"<b>Gabarito preliminar.</b> Alguma resposta pode ter mudado depois dos recursos. ":"")+p.nota.replace(/https:\S+/,function(u){return link(u,"ver página");})+' '+(p.tipo==="CE"?"Acerto vale 1, erro desconta "+num(-p.erro)+" e branco vale 0.":"Aqui o erro não desconta.")+(p.velha?" "+VELHA:"")+'</div>'+antes(p,a.ok)+' <div id="res"></div>'+
  '<div class="fixa lin entre"><span class="lin"><span class="tempo" id="tm"></span><span class="m p" id="qt"></span></span><span class="lin">'+(a.ok?'<button class="btn mini" id="zera">Refazer</button>':'<button class="btn mini" id="anda">Iniciar tempo</button><button class="btn mini pri" id="corr">Corrigir</button>')+'</span></div>'+
  p.blocos.map(function(b){var o='<h3 style="margin:22px 0 10px">'+b[0]+'</h3><div class="folha">';for(var n=b[1];n<=b[2];n++){var g=p.gab[n-1];o+='<div class="it" data-n="'+n+'" role="group" aria-label="Questão '+n+'"><span>'+n+'</span>'+L.map(function(x){return '<button data-x="'+x+'" aria-label="'+x+'" aria-pressed="'+(a.r[n]===x)+'"'+(a.ok?' disabled class="'+(x===g||g==="X"&&a.r[n]===x?"gab":"nao")+'"':"")+'>'+x+'</button>';}).join("")+(a.ok&&g==="X"?"<em>anulada</em>":"")+'</div>';}return o+'</div>';}).join("");
  main(h);
  var pinta=function(){$("#tm").textContent=relogio(tempo())+" de "+relogio(p.horas*3600);$("#qt").textContent=Object.keys(a.r).length+" de "+p.n+" marcadas";};pinta();
  var iv=setInterval(function(){if(ini)pinta();},1000);
  var guarda=function(){a.s=tempo();if(ini)ini=Date.now();salva();};
  var para=function(){a.s=tempo();ini=0;salva();},sai=function(){clearInterval(iv);if(ini)para();removeEventListener("pagehide",guarda);};solta=sai;addEventListener("pagehide",guarda);
  if(a.ok){resultado(p,a);$("#zera").onclick=function(){dois(this,"Apagar as marcações e refazer?",function(){S.pv[id]={r:{},s:0,ok:false};salva();rota(true);scrollTo(0,0);});};return;}
  $("#conteudo").onclick=function(e){var b=e.target.closest("[data-x]");if(!b)return;var it=b.parentNode,n=it.dataset.n,on=a.r[n]===b.dataset.x;$$("button",it).forEach(function(x){x.setAttribute("aria-pressed","false");});if(on)delete a.r[n];else{a.r[n]=b.dataset.x;b.setAttribute("aria-pressed","true");}guarda();pinta();};
  $("#anda").onclick=function(){if(ini){para();this.textContent="Continuar";}else{ini=Date.now();this.textContent="Pausar";}pinta();};
  $("#corr").onclick=function(){var f=p.n-Object.keys(a.r).length,go=function(){para();a.ok=true;var c=corrigeProva(p,a.r).T;Object.keys(a.r).forEach(function(n){var g=p.gab[n-1];S.ct[id+"#"+n]={r:a.r[n],ok:g==="X"||a.r[n]===g,u:hoje()};});S.hist.push({p:id,d:hoje(),a:c.a,e:c.e,b:c.b,n:c.n,s:Math.round(a.s)});salva();rota(true);scrollTo(0,0);};
    if(Object.keys(a.r).length===0)return avisa("Marque pelo menos uma resposta antes de corrigir.");if(f)dois(this,"Corrigir com "+f+" em branco?",go);else go();};
};
function dois(b,t,f){if(b.dataset.cf){f();return;}var o=b.textContent;b.dataset.cf=1;b.textContent=t;setTimeout(function(){if(b.isConnected){b.textContent=o;delete b.dataset.cf;}},4000);}
function resultado(p,a){var c=corrigeProva(p,a.r),min=p.min,ok=min==null?null:c.T.n>=min&&p.blocos.every(function(b,i){return b[3]==null||c.B[i].n>=b[3];});
  var ms=Object.keys(c.M).sort(function(x,y){return c.M[x].a/c.M[x].t-c.M[y].a/c.M[y].t;}),xs=Object.keys(c.X).sort(function(x,y){return c.X[y]-c.X[x];});
  $("#res").innerHTML='<section class="cx" style="margin-bottom:22px"><p class="k">Resultado</p><p class="placar">'+num(c.T.n)+' <span class="m" style="font-size:1.2rem">de '+c.T.t+'</span></p><p>'+pl(c.T.a,"acerto","acertos")+', '+pl(c.T.e,"erro","erros")+' e '+c.T.b+' em branco.'+(ok==null?"":ok?" Você passou dos mínimos.":" Você ficou abaixo de algum mínimo.")+'</p>'+
  '<div class="rol"><table><tr><th>Bloco</th><th class="num">Acertos</th><th class="num">Erros</th><th class="num">Nota</th>'+(min==null?"":'<th class="num">Mínimo</th>')+'</tr>'+p.blocos.map(function(b,i){var x=c.B[i];return '<tr><td>'+b[0]+'</td><td class="num">'+x.a+' de '+x.t+'</td><td class="num">'+x.e+'</td><td class="num">'+num(x.n)+'</td>'+(min==null?"":'<td class="num">'+b[3]+(x.n>=b[3]?", passou":", abaixo")+'</td>')+'</tr>';}).join("")+(min==null?"":'<tr><td><b>Total</b></td><td class="num">'+c.T.a+' de '+c.T.t+'</td><td class="num">'+c.T.e+'</td><td class="num">'+num(c.T.n)+'</td><td class="num">'+min+(c.T.n>=min?", passou":", abaixo")+'</td></tr>')+'</table></div>'+
  '<h3 style="margin:22px 0 10px">Por matéria, da mais fraca à mais forte</h3>'+ms.map(function(m){var x=c.M[m];return '<div class="hb" title="'+x.a+' de '+x.t+'"><span>'+MATERIAS[m].n+'</span><div><i style="width:'+100*x.a/x.t+'%"></i></div><b>'+Math.round(100*x.a/x.t)+'%</b></div>';}).join("")+
  (xs.length?'<h3 style="margin:26px 0 6px">Estude primeiro</h3><p class="m p">Assuntos em que você mais errou ou deixou em branco.</p>'+lista(xs.slice(0,8),function(i){return '<span class="m p">'+pl(c.X[i],"questão","questões")+'</span>';}):"")+'</section>';}

/* --- revisões --- */
R.revisoes=function(){
  var v=vencidos(),c=cartoes(),fut=Object.keys(S.est).filter(function(i){return TP[i]&&S.est[i].p>hoje();}).sort(function(a,b){return S.est[a].p<S.est[b].p?-1:1;});
  main(topo("Treinar","Revisões","O tópico estudado volta em 1, 7, 15 e 30 dias. O cartão que você acerta volta cada vez mais tarde. O que você erra recomeça.")+
  '<h2 style="margin-top:0">Cartões de hoje</h2><div id="fc"></div><h2>Tópicos de hoje</h2>'+(v.length?'<p class="m p">Tente lembrar o conteúdo antes de abrir. Depois confira o resumo e refaça as questões.</p>'+lista(v,function(i){return '<span class="m p">desde '+br(S.est[i].p)+'</span><a class="p" href="#/caderno/'+i+'" style="color:var(--cyan)">Questões de prova</a><button class="btn mini" data-a="revi" data-i="'+i+'">Revisei</button>';}):'<p class="m">'+(fut.length?"Nenhum tópico para hoje.":"Nenhum tópico estudado ainda. Comece pelas <a href=\"#/materias\">matérias</a>.")+'</p>')+
  (fut.length?'<h2>Próximas</h2>'+lista(fut.slice(0,12),function(i){return '<span class="m p">'+br(S.est[i].p)+'</span>';}):""));
  c=mistura(c);var tot=c.length,feitos=0;
  (function prox(){var b=$("#fc");if(!b)return;if(!c.length){b.innerHTML='<p class="m">'+(feitos?"Cartões de hoje concluídos: "+feitos+".":"Nenhum cartão para hoje. Os cartões de um tópico entram aqui quando você marca o tópico como estudado.")+'</p>';if(feitos)lado();return;}
    var x=c[0];b.innerHTML='<p class="m p">'+pl(c.length,"cartão restante","cartões restantes")+', '+x.t.t+'</p><button class="carta"><span>'+x.f[0]+'</span><small>Clique para ver a resposta</small></button><div class="lin" style="margin-top:14px;min-height:44px"></div>';
    $(".carta",b).onclick=function(){if($(".r",b))return;$("small",b).outerHTML='<span class="r">'+x.f[1]+'</span>';$(".lin",b).innerHTML='<button class="btn" data-g="0">Errei</button><button class="btn pri" data-g="1">Acertei</button>';$$("[data-g]",b).forEach(function(k){k.onclick=function(){var s=S.fc[x.k]||{b:-1};c.shift();
      if(k.dataset.g==="1"){s.b=Math.min(s.b+1,CAIXAS.length-1);s.d=mais(CAIXAS[s.b]);feitos++;}else{s.b=-1;s.d=hoje();c.push(x);}S.fc[x.k]=s;salva();prox();$(".carta")&&$(".carta").focus();};});$('[data-g="1"]',b).focus();};})();
};

/* --- discursivas --- */
R.discursivas=function(){main(topo("Treinar","Discursivas","As duas provas têm discursiva. Temas reais trazem os quesitos cobrados e o link da fonte. Os inéditos foram criados para este site.")+
  ["cofen","bacen"].map(function(c){return '<h2>'+(c==="cofen"?"Para o COFEN: 20 a 30 linhas, mínimo de 5 em 10":"Para o BACEN: atualidades e caso de TI")+'</h2><div class="g g2">'+DISCURSIVAS.filter(function(d){return d.c===c;}).map(function(d){var s=S.disc[d.id];return '<a class="cx" href="#/disc/'+d.id+'"><h3>'+d.t+'</h3><p class="m p" style="margin:8px 0 12px">'+d.o+'</p><p class="lin"><span class="tag '+(d.real?"at":"")+'">'+(d.real?"tema real":"inédito")+'</span>'+(s&&s.ok?'<span class="tag ok">concluída</span>':s&&s.x?'<span class="tag">rascunho salvo</span>':"")+'</p></a>';}).join("")+'</div>';}).join("")+
  '<h2>Como treinar</h2><ol style="max-width:66ch"><li>Leia os quesitos e gaste 5 minutos em um roteiro, com um parágrafo para cada quesito.</li><li>Escreva sem consultar nada, com o tempo correndo.</li><li>Confira quesito por quesito. Quesito não respondido perde ponto mesmo com texto bom.</li><li>Passe a limpo à mão pelo menos uma vez por semana, para medir o tamanho da sua letra.</li></ol>');};
R.disc=function(id){
  var d=DS[id];if(!d)return R.discursivas();var s=S.disc[id];if(!s||typeof s!=="object")s={x:"",k:{},s:0,ok:false};s.k=s.k||{};var ini=0,tempo=function(){return (s.s||0)+(ini?(Date.now()-ini)/1000:0);};
  main('<header class="topo"><p class="k"><a href="#/discursivas">Discursivas</a>, '+d.o+'</p><h1>'+d.t+'</h1><p>'+d.r+'</p></header>'+(d.real?'<p class="m p">Resumo do tema. O enunciado completo está na fonte: '+d.l.map(function(x){return link(x[1],x[0]);}).join(", ")+'.</p>':"")+
  '<div class="fixa lin entre"><span class="lin"><span class="tempo" id="tm"></span><span class="m p" id="qt"></span></span><button class="btn mini" id="anda">Iniciar tempo</button></div><label class="k" for="tx">Seu texto</label><textarea id="tx" spellcheck="false"></textarea><p class="m p" style="margin-top:8px">O número de linhas é estimado com 75 caracteres por linha manuscrita. O texto é salvo sozinho.</p>'+
  '<h2>Confira os quesitos</h2>'+d.k.map(function(k,i){return '<label class="ck"><input type="checkbox" data-k="'+i+'"'+(s.k[i]?" checked":"")+'><span>'+k+'</span></label>';}).join("")+(d.top.length?'<h2>Estude antes</h2>'+lista(d.top):"")+'<p style="margin-top:24px"><button class="btn '+(s.ok?"lim":"pri")+'" id="ok">'+(s.ok?"Reabrir":"Marcar como concluída")+'</button></p>');
  var tx=$("#tx");tx.value=s.x||"";
  var grava=function(){s.x=tx.value;s.s=tempo();if(ini)ini=Date.now();S.disc[id]=s;salva();};
  var pinta=function(){var n=tx.value.trim()?tx.value.trim().split(/\n+/).reduce(function(a,l){return a+Math.ceil(Math.max(1,l.length)/75);},0):0,w=(tx.value.match(/\S+/g)||[]).length;$("#tm").textContent=relogio(tempo());$("#qt").textContent="cerca de "+pl(n,"linha","linhas")+", "+pl(w,"palavra","palavras");};pinta();
  var iv=setInterval(function(){if(ini)pinta();},1000);tx.oninput=function(){pinta();clearTimeout(tx.t);tx.t=setTimeout(grava,400);};
  $("#anda").onclick=function(){if(ini){grava();ini=0;this.textContent="Continuar";}else{ini=Date.now();this.textContent="Pausar";tx.focus();}};
  $$("[data-k]").forEach(function(c){c.onchange=function(){s.k[c.dataset.k]=c.checked;grava();};});
  $("#ok").onclick=function(){s.ok=!s.ok;grava();rota(true);};
  solta=function(){clearInterval(iv);clearTimeout(tx.t);if(tx.value!==(s.x||"")||ini)grava();};
};

/* --- cronograma --- */
R.cronograma=function(){
  var h=+S.horas||15,dv=PLANO.divisao,sm=dv.comum+dv.bacen+dv.cofen,at=semAtual();
  var bloco=function(w){return PLANO.semanas[w];};
  main(topo("Estudar","Cronograma","Da semana do diagnóstico até a prova do COFEN, com o BACEN em paralelo. Metade do tempo de cada bloco é para questões.")+
  '<div class="cx"><div class="lin entre"><label class="f">Horas por semana<input type="number" id="hr" min="3" max="70" value="'+h+'" style="width:110px"></label><p style="margin:0;max-width:52ch" id="dv">'+"Por semana: "+num(h*dv.comum/sm)+" h no que serve aos dois, "+num(h*dv.bacen/sm)+" h só de BACEN e "+num(h*dv.cofen/sm)+' h só de COFEN.</p></div>'+(h<12?'<p class="m p" style="margin-top:12px">Com menos de 12 horas, a semana não cabe inteira. Faça primeiro os tópicos de prioridade 1.</p>':"")+'</div>'+
  PLANO.semanas.map(function(s,w){return '<section class="sem'+(w===at?" agora":"")+'"><div><p class="k">'+br(s.ini)+' a '+br(s.fim)+'</p><h3>'+s.nome+'</h3>'+(w===at?'<p class="p" style="margin-top:8px">Semana atual</p>':"")+'</div><div>'+BL.map(function(b){return s[b[0]].length?'<p class="k" style="margin:4px 0">'+b[1]+'</p>'+s[b[0]].map(function(i){return caixa(w,i);}).join("")+'<div style="height:10px"></div>':"";}).join("")+(s.nota?'<p class="m p">'+s.nota+'</p>':"")+'</div></section>';}).join("")+
  '<section class="sem'+(at===PLANO.semanas.length?" agora":"")+'"><div><p class="k">A partir de 01/03</p><h3>Só BACEN</h3></div><div>'+PLANO.depois.itens.map(function(i){return caixa(PLANO.semanas.length,i);}).join("")+'<p class="m p">'+PLANO.depois.nota+'</p></div></section>');
  $("#hr").onchange=function(){S.horas=Math.min(70,Math.max(3,+this.value||15));salva();rota(true);};
};

/* --- método --- */
R.metodo=function(){
  main(topo("Estudar","Método","Como os cursos preparatórios organizam o estudo e como este site aplica cada ideia. O conteúdo não foi copiado deles.")+
  METODO.map(function(m){return '<section class="sem"><h3>'+m[0]+'</h3><div><p>'+m[1]+' '+link(m[3],"Fonte")+'</p><p><b style="color:var(--ink)">Aqui:</b> '+m[2]+'</p></div></section>';}).join("")+
  '<h2>Uma sessão de 1h30</h2><ol style="max-width:66ch"><li>10 minutos: cartões e tópicos vencidos, em Revisões.</li><li>30 minutos: leia um tópico e escreva, sem olhar, o que lembra.</li><li>40 minutos: questões inéditas do tópico e, em seguida, as questões de prova do mesmo assunto.</li><li>10 minutos: anote o motivo de cada erro e marque o tópico como estudado.</li></ol>'+
  '<h2>Calculadora de chute</h2><div class="cx"><div class="lin" style="gap:20px"><label class="f">Itens em dúvida<input type="number" id="c-n" min="1" max="120" value="20" style="width:110px"></label><label class="f">Chance de acerto, em %<input type="number" id="c-p" min="0" max="100" value="60" style="width:130px"></label></div><p id="c-r" style="margin-top:18px" role="status"></p></div>'+
  '<h2>O que é escolha nossa</h2><p style="max-width:66ch">Os intervalos de 1, 7, 15 e 30 dias e as caixas de cartões não vieram desses cursos. São uma forma comum de revisão espaçada, escolhida para caber até 28/02. O cronograma supõe 15 horas por semana até você informar as suas.</p>');
  var f=function(){var n=Math.min(120,Math.max(1,+$("#c-n").value||1)),p=Math.min(100,Math.max(0,+$("#c-p").value||0))/100,c=n*(2*p-1),b=n*(1.5*p-.5),x=function(v){return (v>0?"ganho de ":v<0?"perda de ":"ganho de ")+num(Math.abs(v))+" pontos";};$("#c-r").innerHTML="Em média, marcar os "+n+" itens dá "+x(c)+" no COFEN e "+x(b)+" na regra do BACEN 2024.";};
  $("#c-n").oninput=$("#c-p").oninput=f;f();
};

/* ---------- busca ---------- */
var IDX=null,sel=0,volta=null;
function indice(){return IDX||(IDX=[["Caderno de questões de prova","#/caderno","Página"],["Cronograma","#/cronograma","Página"],["O que mais cai","#/raiox","Página"],["Método","#/metodo","Página"],["Revisões","#/revisoes","Página"],["Questões inéditas","#/questoes","Página"],["BACEN","#/bacen","Concurso"],["COFEN","#/cofen","Concurso"]]
  .concat(TOPICOS.map(function(t){return [t.t,"#/t/"+t.id,MATERIAS[t.m].n,semTags(t.d+" "+t.h+" "+t.pg.join(" ")+" "+t.f.join(" "))];}),PROVAS.map(function(p){return [p.nome,"#/prova/"+p.id,"Prova, "+p.banca];}),DISCURSIVAS.map(function(d){return [d.t,"#/disc/"+d.id,"Discursiva"];}))
  .map(function(x){return {t:x[0],h:x[1],s:x[2],a:norm(x[0]),b:norm(x[3]||"")};}));}
function abreBusca(){volta=document.activeElement;$("#busca").hidden=false;$("#busca-q").value="";acha();$("#busca-q").focus();}
function fechaBusca(){$("#busca").hidden=true;if(volta&&volta.isConnected)volta.focus();}
function acha(){var q=norm($("#busca-q").value.trim()),p=q.split(/\s+/),l=!q?indice().slice(0,7):indice().map(function(x){var n=0;for(var i=0;i<p.length;i++){if(x.a.indexOf(p[i])>=0)n+=10;else if(x.b.indexOf(p[i])>=0)n+=1;else return null;}return [n,x];}).filter(Boolean).sort(function(a,b){return b[0]-a[0];}).slice(0,12).map(function(x){return x[1];});
  sel=0;$("#busca-r").innerHTML=l.length?l.map(function(x,i){return '<a href="'+x.h+'"'+(i?"":' class="on"')+'>'+x.t+'<small>'+x.s+'</small></a>';}).join(""):'<p class="m" style="padding:12px">Nada encontrado.</p>';}
$("#busca-q").oninput=acha;
$("#busca").onclick=function(e){if(e.target.id==="busca"||e.target.closest("a"))fechaBusca();};
addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#busca").hidden?abreBusca():fechaBusca();return;}
  if($("#busca").hidden)return;var l=$$("#busca-r a");
  if(e.key==="Escape")fechaBusca();else if(e.key==="Tab"){e.preventDefault();}
  else if((e.key==="ArrowDown"||e.key==="ArrowUp")&&l.length){e.preventDefault();l[sel].className="";sel=(sel+(e.key==="ArrowDown"?1:-1)+l.length)%l.length;l[sel].className="on";l[sel].scrollIntoView({block:"nearest"});}
  else if(e.key==="Enter"&&l[sel]){location.hash=l[sel].getAttribute("href");fechaBusca();}});

/* ---------- eventos gerais ---------- */
document.addEventListener("click",function(e){var ir=e.target.closest("[data-ir]");if(ir){e.preventDefault();$("#"+ir.dataset.ir).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});return;}var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a,i=b.dataset.i;
  if(a==="busca")abreBusca();
  else if(a==="pomo"){if(pomo.fim){pomo.resta=(pomo.fim-Date.now())/1000;pomo.fim=0;}else pomo.fim=Date.now()+pomo.resta*1000;pintaPomo();}
  else if(a==="pomo0"){pomo={fim:0,resta:1500,pausa:false};pintaPomo();}
  else if(a==="est"){var s=!S.est[i];estuda(i,s);avisa(s?"Marcado. A primeira revisão é amanhã.":"Desmarcado.");refaz();}
  else if(a==="revi"){revisa(i);avisa("Próxima revisão em "+br(S.est[i].p)+".");refaz();}
  else if(a==="volta"){e.preventDefault();location.hash="#/questoes";rota();}
  else if(a==="exporta"){var u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="progresso-concursos-"+hoje()+".json";l.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);}
  else if(a==="importa")$("#arq").click();});
document.addEventListener("change",function(e){var c=e.target;
  if(c.dataset.w!=null){alterna(+c.dataset.w,c.dataset.i,c.checked);refaz();}
  else if(c.id==="arq"&&c.files[0]){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o!=="object"||!o.est||!Array.isArray(o.hist))throw 0;S=limpo(o);salva();rota();avisa("Progresso importado.");}catch(x){avisa("Este arquivo não é uma cópia do progresso.");}};r.readAsText(c.files[0]);}});
document.addEventListener("pointermove",function(e){var a=e.target.closest&&e.target.closest("[data-d]"),d=$("#dica");if(!a){d.hidden=true;return;}d.textContent=a.dataset.d;d.hidden=false;d.style.left=Math.min(e.clientX+14,innerWidth-d.offsetWidth-10)+"px";d.style.top=Math.min(e.clientY+16,innerHeight-d.offsetHeight-10)+"px";});
function menu(s){$("#lado").classList.toggle("on",s);$("#abre").setAttribute("aria-expanded",s);$("#abre").textContent=s?"Fechar":"Menu";}
$("#abre").onclick=function(){menu(!$("#lado").classList.contains("on"));};
$("#lado").addEventListener("click",function(e){if(e.target.closest("a,[data-a=busca]"))menu(false);});

function rota(fica){
  if(solta){var f=solta;solta=null;f();}
  $("#conteudo").onclick=null;$("#dica").hidden=true;
  var p=(location.hash||"#/").slice(2).split("/").map(function(x){try{return decodeURIComponent(x);}catch(e){return "";}});
  (R.hasOwnProperty(p[0])?R[p[0]]:R[""])(p[1],p[2]);lado();
  var h=$("#conteudo h1");document.title=(h?h.textContent+" | ":"")+"Concursos TI";
  if(!fica){scrollTo(0,0);$("#conteudo").focus({preventScroll:true});}
}
addEventListener("hashchange",function(){rota();});
rota();
})();
