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
/* simulados: mesma correção das provas, mas fora de PROVAS, porque as questões não são reais */
SIMULADOS.forEach(function(x){var id="sim-"+x.id,p=PV[id]={id:id,nome:x.nome+", inédito",n:x.q.length,horas:x.horas,erro:0,tipo:"ME",gab:x.q.map(function(q){return "ABCDE"[q[3]];}),top:{},disc:{},blocos:x.blocos};x.q.forEach(function(q,i){p.top[i+1]=q[0];});x.p=p;});
var DS={}; DISCURSIVAS.forEach(function(d){DS[d.id]=d;});
/* etapas de escrita, como pseudotópicos: a chave de um exercício é "w-etapa~xN" */
var EU={}; ESCRITA.forEach(function(u,i){EU[u.id]=u;u.n=i+1;u.tp={id:"w-"+u.id,t:u.t,m:"por",w:u.a,h:"#/escrita/"+u.id};});
function hT(t){return t.h&&t.w!=null?t.h:"#/t/"+t.id;}

/* ---------- endereços ----------
   No site publicado os endereços são limpos (/topico/scrum-kanban-e-xp/). Aberto como arquivo, o navegador só aceita "#/".
   O código usa sempre a forma interna "#/t/id"; U() traduz para a que o visitante vê. */
var WEB=location.protocol!=="file:", RAIZ=WEB?new URL(document.documentElement.dataset.raiz||"./",location.href.split(/[?#]/)[0]).pathname:"";
var NOMES={t:"topico",disc:"discursiva",raiox:"o-que-mais-cai",reforco:"onde-melhorar",previstos:"concursos",banca:"raio-x-da-banca",devorar:"comer-a-prova",agora:"o-que-estudar-agora",semana:"revisao-da-semana",sim:"simulado"}, ROTA="#/";
var slug=function(x){return norm(x).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");};
var SL={t:{},m:{}};TOPICOS.forEach(function(t){SL.t[slug(t.t)]=t.id;});Object.keys(MATERIAS).forEach(function(m){SL.m[slug(MATERIAS[m].n)]=m;});
function U(h){if(!WEB)return h;var p=h.slice(2).split("/"),a=p[0];if(!a)return RAIZ;
  if((a==="t"||a==="caderno"||a==="licao")&&TP[p[1]])p[1]=slug(TP[p[1]].t);if((a==="materias"||a==="jogar")&&MATERIAS[p[1]])p[1]=slug(MATERIAS[p[1]].n);
  p[0]=NOMES[a]||a;return RAIZ+p.join("/")+"/";}
function interna(){if(!WEB||location.hash.indexOf("#/")===0)return location.hash.indexOf("#/")===0?location.hash:"#/";
  var p=location.pathname.slice(RAIZ.length).replace(/index\.html$/,"").split("/").filter(Boolean).map(function(x){try{return decodeURIComponent(x);}catch(e){return "";}}),a=p[0]||"";
  Object.keys(NOMES).forEach(function(k){if(NOMES[k]===a)p[0]=k;});
  if((p[0]==="t"||p[0]==="caderno"||p[0]==="licao")&&SL.t[p[1]])p[1]=SL.t[p[1]];if((p[0]==="materias"||p[0]==="jogar")&&SL.m[p[1]])p[1]=SL.m[p[1]];return "#/"+p.join("/");}
function L(h){return h.replace(/href="(#\/[^"]*)"/g,function(_,x){return 'href="'+U(x)+'"';});}
function ir(h){if(!WEB){if(location.hash===h)rota();else location.hash=h;return;}history.replaceState({y:scrollY},"");history.pushState({y:0},"",U(h));rota();}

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
var VAZIO={pts:0,pk:{},meta:50,hj:{},tema:"escuro",som:0,est:{},fc:{},q:{},pv:{},hist:[],dias:{},disc:{},cr:{},ct:{},dg:{},rf:{},rfok:{},lp:{},jg:{rec:{},f:{},e:{},v:{},n:0,ac:0,cb:0,w:0},horas:15,pomo:{},hd:3,ds:5,dd:{},dj:{},es:{u:{},t:{},p:{},c:[]},lt:{},ag:{},sv:{}};
function limpo(o){var r=JSON.parse(JSON.stringify(VAZIO));Object.keys(r).forEach(function(k){if(o&&o[k]!=null&&typeof o[k]===typeof r[k]&&Array.isArray(o[k])===Array.isArray(r[k]))r[k]=o[k];});return r;}
function tema(){document.documentElement.dataset.tema=S.tema;}
var S; try{S=limpo(JSON.parse(localStorage.getItem(CH)||"{}"));}catch(e){S=limpo({});}
function salva(){try{localStorage.setItem(CH,JSON.stringify(S));}catch(e){avisa("O navegador não deixou salvar o progresso.");}}
function avisa(t){var a=$("#aviso");a.textContent=t;a.hidden=false;clearTimeout(avisa.t);avisa.t=setTimeout(function(){a.hidden=true;},3200);}

function estuda(id,sim){if(sim){ganha("t:"+id,PT.topico);somaHoje("t");}if(sim)S.est[id]={d:hoje(),n:0,p:mais(PASSOS[0])};else delete S.est[id];if(sim)revi(id);salva();}
function revisa(id){ganha("r:"+id+":"+hoje(),PT.revisao);somaHoje("t");var e=S.est[id];e.n=Math.min(e.n+1,PASSOS.length-1);e.p=mais(PASSOS[e.n]);revi(id);salva();}
/* ---------- jogo: pontos, nível, sequência, missões ----------
   Ponto é registrado uma vez por chave, para marcar e desmarcar não render. */
var PT={topico:20,certa:10,errada:2,prova:5,provaE:1,cartao:3,revisao:15,simulado:100,disc:50,missao:15,reforco:30,hoje:30,bau:50,semana:100,etapa:40,tarefa:20,paragrafo:30,lote:40,semrev:60};
var NIV=["Inscrito","Candidato","Dedicado","Competitivo","Na nota de corte","Cadastro de reserva","Classificado","Aprovado","Nomeado","Empossado"];
function ganha(ch,n){if(S.pk[ch])return 0;S.pk[ch]=1;var h=hoje();S.dias[h]=(+S.dias[h]||0)+n;S.pts+=n;S.novos=(S.novos||0)+n;return n;}
function limite(n){return 60*n*(n-1);} // pontos para chegar ao nível n
function nivel(){var n=1;while(S.pts>=limite(n+1))n++;return {n:n,nome:NIV[Math.min(n,NIV.length)-1],de:limite(n),ate:limite(n+1)};}
function sequencia(){var n=0,d=S.dias[hoje()]?0:-1;while(S.dias[mais(d-n)])n++;return n;}
function somaHoje(k){var h=hoje();if(S.hj.d!==h)S.hj={d:h};S.hj[k]=(S.hj[k]||0)+1;missoes();}
function soma1(k){if(S.hj.d!==hoje())S.hj={d:hoje()};S.hj[k]=(S.hj[k]||0)+1;}
function hojeN(k){return S.hj.d===hoje()?S.hj[k]||0:0;}
/* ---------- hoje: partida do dia e três desafios que mudam a cada dia ----------
   O sorteio usa a data, então não muda ao recarregar. Cada desafio: [texto, contador de S.hj, alvo, link, pontos, ícone]. */
function sorte(txt){var h=2166136261;for(var i=0;i<txt.length;i++){h^=txt.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,1540483477);return ((h^h>>>15)>>>0)/4294967296;}
function desafio(id){var a=id.split(":"),m=a[1];switch(a[0]){
  case "combo":return ["Faça um combo de "+m+" no jogo","cb",+m,"#/jogar/partida",20,"fogo"];
  case "rel":return ["Acerte "+m+" frases em um Relâmpago","rl",+m,"#/jogar/relampago",20,"raio"];
  case "ac":return ["Acerte "+m+" desafios no jogo","ac",+m,"#/jogar",20,"jogo"];
  case "err":return ["Acerte "+m+" itens em Corrigir erros","ce",+m,"#/jogar/erros",25,"rev"];
  case "vida":return ["Vença uma partida com 3 vidas ou mais","v3",1,"#/jogar/partida",25,"vida"];
  case "fase":return ["Ganhe 3 estrelas em uma fase","e3",1,"#/jogar",25,"estrela"];
  case "mat":return ["Matéria do dia: acerte 8 em "+MATERIAS[m].n,"m:"+m,8,"#/jogar/"+m,25,m];
  case "prova":return ["Acerte "+m+" questões de prova","pa",+m,"#/caderno",30,"cad"];
  case "top":return ["Estude ou revise um tópico","t",1,"#/",25,"mat"];
  case "fc":return ["Revise 5 cartões","c",5,"#/revisoes",20,"rev"];
  case "rf":return ["Dê um passo no reforço","rf",1,"#/reforco",30,"alvo"];
  case "par":return ["Escreva o parágrafo do dia","ed",1,"#/escrita/hoje",30,"dis"];
  case "esc":return ["Acerte 8 exercícios de escrita","ea",8,"#/escrita",25,"por"];
  case "tar":return ["Faça uma tarefa de escrever","et",1,"#/escrita",30,"dis"];}}
function desafios(){var h=hoje();if(S.dd.d!==h){var g=function(k,l){return l[Math.floor(sorte(h+k)*l.length)];},ms=[],p=CONCURSOS.bacen.pesos,ne=jgE().length;
    jgM().forEach(function(m){if(p[m])ms.push(m);});
    S.dd={d:h,l:[g("j",["combo:6","rel:12","ac:15","vida","fase"].concat(ne>4?["err:4","err:4"]:[])),
      g("e",["mat:"+g("m",ms),"mat:"+g("n",ms),"prova:6","top"].concat(cartoes().length>4?["fc"]:[],noReforco().length?["rf","rf"]:[])),
      g("w",["par","par","esc","tar"])]};}
  return S.dd.l.map(function(id,i){var x=desafio(id);return {t:x[0],v:Math.min(hojeN(x[1]),x[2]),n:x[2],h:x[3],p:x[4],ic:x[5],ch:"dd:"+h+":"+i};});}
function maxHoje(k,v){if(v>hojeN(k)){if(S.hj.d!==hoje())S.hj={d:hoje()};S.hj[k]=v;missoes();}}
function missoes(){var l=desafios(),ok=0;l.forEach(function(x){if(x.v>=x.n){ok++;if(ganha(x.ch,x.p))avisa("Desafio do dia cumprido: "+x.p+" pontos.");}});
  if(ok===l.length&&S.dj[hoje()]&&ganha("bau:"+hoje(),PT.bau))avisa("Dia completo: "+PT.bau+" pontos de bônus.");}
/* dias da semana, de domingo a sábado, com a partida do dia vencida */
function diasJogo(){var h=dt(hoje()).getDay(),n=0;for(var i=0;i<=h;i++)if(S.dj[mais(i-h)])n++;return n;}
function venceuHoje(){var h=hoje();if(S.dj[h])return;S.dj[h]=1;ganha("jd:"+h,PT.hoje);if(diasJogo()>=5)ganha("js:"+mais(-dt(h).getDay()),PT.semana);missoes();}
function melhorDJ(){var m=0;Object.keys(S.dj).forEach(function(d){if(S.dj[mais(-1,d)])return;var n=0;while(S.dj[mais(n,d)])n++;m=Math.max(m,n);});return m;}
function cartaHoje(){var l=desafios(),f=!!S.dj[hoje()],ok=l.filter(function(x){return x.v>=x.n;}).length,sm=diasJogo(),tudo=f&&ok===l.length;
  return '<section class="cx hojeC"><div class="lin entre"><h3>Hoje</h3><span class="tag'+(tudo?" ok":"")+'">'+(ok+(f?1:0))+' de 4</span></div>'+
    '<a class="pdia'+(f?" ok":"")+'" href="#/jogar/hoje"><span class="icm">'+ic(f?"ok":"jogo")+'</span><span><b>Partida do dia</b><small>'+(f?"Vencida. Volte amanhã.":"10 desafios, cerca de 5 minutos. Vale "+PT.hoje+" pontos.")+'</small></span></a>'+
    l.map(function(x){var o=x.v>=x.n;return '<a class="mis'+(o?" ok":"")+'" href="'+x.h+'">'+ic(o?"ok":x.ic)+'<div><b>'+x.t+'</b><i class="mb"><i style="width:'+100*x.v/x.n+'%"></i></i></div><span>'+(o?"+"+x.p:x.v+"/"+x.n)+'</span></a>';}).join("")+
    (function(){var k=dt(hoje()).getDay(),p=planoDia(k);return '<p class="p pdh">'+(p?"Plano de hoje: "+PLANO.foco[k]+". ":"Hoje é dia livre. ")+'<a href="#/cronograma">Ver o dia</a></p>';})()+
    '<p class="m p">'+(tudo?"Dia completo. Os desafios mudam amanhã.":"Cumpra os quatro e ganhe mais "+PT.bau+" pontos.")+' Partidas do dia nesta semana: '+sm+(sm>=5?", com o bônus de "+PT.semana+" pontos.":" de 5 para o bônus de "+PT.semana+".")+'</p></section>';}
/* quem já estudava antes do jogo recebe os pontos do que fez, nos dias em que fez */
function converte(){if(S.pts||S.pk.ini)return;var p=function(ch,n,d){if(S.pk[ch])return;S.pk[ch]=1;S.pts+=n;d=d||hoje();S.dias[d]=(+S.dias[d]||0)+n;};
  Object.keys(S.est).forEach(function(k){p("t:"+k,PT.topico,S.est[k].d);});
  Object.keys(S.q).forEach(function(k){var r=S.q[k];p("q:"+k+":"+r.u,r.a?PT.certa:PT.errada,r.u);});
  Object.keys(S.ct).forEach(function(k){var r=S.ct[k];p("p:"+k,r.ok?PT.prova:PT.provaE,r.u);});
  S.hist.forEach(function(h){p("s:"+h.p+":"+h.d,PT.simulado,h.d);});
  Object.keys(S.disc).forEach(function(k){if(S.disc[k].ok)p("d:"+k,PT.disc);});S.pk.ini=1;}
function acertoCT(m){var a=0,n=0;Object.keys(S.ct).forEach(function(k){var x=k.split("#"),p=PV[x[0]],t=p&&p.top[x[1]];if(!p||(m&&(!t||TP[t].m!==m)))return;n++;if(S.ct[k].ok)a++;});return {a:a,n:n};}
/* ---------- diagnóstico e reforço ----------
   S.dg guarda as últimas respostas de cada tópico: [dia, acertou, tipo]. Tipos: p questão de prova, r prova refeita, b em branco na prova, q inédita.
   A medida olha as 10 últimas. Entra no reforço quem está abaixo de 70%, e sai quem chega a 70% com 5 respostas ou mais. */
var JAN=10, MINR=5, ALVO=.7, PESO=EDITAL27.peso, P24=conta(["bacen24"]).t;
function medida(id){var l=(S.dg[id]||[]).slice(-JAN),a=l.filter(function(x){return x[1];}).length,n=l.length;return {l:l,n:n,a:a,e:n-a,p:n?a/n:0,falta:Math.max(0,MINR-n)};}
function situ(id){var m=medida(id);return !m.n?"":m.n>=MINR?(m.p>=ALVO?"bom":"fraco"):m.e>=2&&m.p<=.5?"indicio":"cedo";}
function errosDe(id){return itensDe({t:id,de:2013,ate:2026,o:"erros"}).length;}
/* o que mais rende estudar: taxa de erro (puxada para o meio quando há poucas respostas) vezes as questões esperadas no edital de 2027 */
function risco(id){var m=medida(id);return ((PESO[id]||0)+.5)*(m.e+.8)/(m.n+2);}
function noReforco(){return Object.keys(S.rf).filter(function(i){return TP[i];}).sort(function(a,b){return risco(b)-risco(a);});}
function entra(id){if(!S.rf[id]&&TP[id])S.rf[id]={d:hoje(),de:Math.round(100*medida(id).p),l:0,t:0,q:0,er:errosDe(id)};}
function confere(id,quieto){var s=situ(id),r=S.rf[id];
  if(!r&&TP[id].c!=="C"&&(s==="fraco"||s==="indicio")){entra(id);return;}
  if(r&&s==="bom"){S.rfok[id]={d:hoje(),de:r.de,ate:Math.round(100*medida(id).p)};delete S.rf[id];if(!quieto){ganha("x:"+id+":"+r.d,PT.reforco);avisa(TP[id].t+" saiu do reforço: "+PT.reforco+" pontos a mais.");}}}
function anota(id,ok,k,quieto){if(!TP[id])return;var l=S.dg[id]=S.dg[id]||[],r=S.rf[id];l.push([hoje(),ok?1:0,k]);if(l.length>40)l.shift();if(!quieto&&ok){soma1("m:"+TP[id].m);if(k==="p")soma1("pa");}if(r&&k==="p"&&++r.q===5)somaHoje("rf");if(!quieto)confere(id);}
function revi(id){var r=S.rf[id];if(r&&!r.l){r.l=1;somaHoje("rf");}}
/* quem já respondeu questões antes do diagnóstico existir começa com o que está salvo */
function semeia(){if(S.pk.dg)return;S.pk.dg=1;var o=[];
  Object.keys(S.ct).forEach(function(k){var a=k.split("#"),p=PV[a[0]],c=S.ct[k];if(p&&p.top[a[1]]&&p.gab[a[1]-1]!=="X")o.push([p.top[a[1]],c.u||hoje(),c.ok?1:0,"p"]);});
  Object.keys(S.pv).forEach(function(i){var p=PV[i],a=S.pv[i],h=S.hist.filter(function(x){return x.p===i;}).pop();if(p&&a.ok&&h)brancos(p,a.r).forEach(function(n){o.push([p.top[n],h.d,0,"b"]);});});
  Object.keys(S.q).forEach(function(k){var i=k.split("#")[0],q=S.q[k];if(TP[i]){if(q.e)o.push([i,q.u,0,"q"]);if(q.a&&!q.err)o.push([i,q.u,1,"q"]);}});
  o.sort(function(a,b){return a[1]<b[1]?-1:a[1]>b[1]?1:0;}).forEach(function(x){(S.dg[x[0]]=S.dg[x[0]]||[]).push(x.slice(1));});
  Object.keys(S.dg).forEach(function(i){S.dg[i]=S.dg[i].slice(-40);if(TP[i])confere(i,true);});}
/* itens em branco que contam como falta de conhecimento: só quando a pessoa respondeu pelo menos metade da prova */
function brancos(p,r){if(Object.keys(r).length<p.n/2)return [];return p.gab.map(function(g,i){return g!=="X"&&!r[i+1]&&p.top[i+1]?i+1:0;}).filter(Boolean);}
/* domínio de um tópico, de 0 a 4 estrelas: estudou, lembrou os cartões, acertou inéditas, acertou questões de prova */
function dominio(id){var t=TP[id],d=[!!S.est[id],t.f.every(function(_,i){var c=S.fc[id+"#"+i];return c&&c.b>=0;}),t.q.filter(function(_,i){var r=S.q[id+"#"+i];return r&&!r.err;}).length>=Math.ceil(t.q.length*.75),false],a=0,n=0,l=itensDe({t:id,de:2013,ate:2026});
  l.forEach(function(x){var c=S.ct[x.p.id+"#"+x.n];if(c){n++;if(c.ok)a++;}});d[3]=l.length?n>=Math.min(5,l.length)&&a/n>=.7:d[2];return {d:d,n:d.filter(Boolean).length,pf:n,pa:a,pt:l.length};}
function estrelas(n){return '<span class="est" role="img" aria-label="domínio '+n+' de 4">'+[0,1,2,3].map(function(i){return '<i class="'+(i<n?"on":"")+'"></i>';}).join("")+'</span>';}
var CONQ=[
 ["Primeiro passo","Estude um tópico",function(){return [Object.keys(S.est).length,1];},"mat","#58c4f6"],
 ["Pegou ritmo","Estude 10 tópicos",function(){return [Object.keys(S.est).length,10];},"mat","#58c4f6"],
 ["Programa fechado","Estude todos os tópicos da trilha",function(){return [DOBC.filter(function(t){return S.est[t.id];}).length,DOBC.length];},"mat","#58c4f6"],
 ["Três dias","Estude 3 dias seguidos",function(){return [melhorSeq(),3];},"fogo","#ff9f43"],
 ["Semana cheia","Estude 7 dias seguidos",function(){return [melhorSeq(),7];},"fogo","#ff9f43"],
 ["Mês inteiro","Estude 30 dias seguidos",function(){return [melhorSeq(),30];},"fogo","#ff9f43"],
 ["Cem questões","Responda 100 questões de prova",function(){return [Object.keys(S.ct).length,100];},"cad","#a78bfa"],
 ["Quinhentas","Responda 500 questões de prova",function(){return [Object.keys(S.ct).length,500];},"cad","#a78bfa"],
 ["Boa mira","Chegue a 70% de acerto com 50 questões de prova",function(){var a=acertoCT();return [a.n<50?Math.min(49,a.n):a.a/a.n>=.7?50:49,50];},"alvo","#ff7096"],
 ["Diagnóstico feito","Corrija a prova do Tesouro 2024 ou a do BACEN 2024",function(){return [fez("bacen24")||fez("stntd24")?1:0,1];},"prv","#ffd43b"],
 ["Maratonista","Corrija 5 provas inteiras",function(){return [S.hist.length,5];},"prv","#ffd43b"],
 ["Caneta na mão","Conclua 3 discursivas",function(){return [Object.keys(S.disc).filter(function(k){return S.disc[k].ok;}).length,3];},"dis","#4ade80"],
 ["Domínio total","Leve 5 tópicos a 4 estrelas",function(){return [TOPICOS.filter(function(t){return S.est[t.id]&&dominio(t.id).n===4;}).length,5];},"trof","#4ade80"],
 ["Primeira vitória","Vença uma partida no jogo",function(){return [S.jg.w,1];},"jogo","#8b6cff"],
 ["Em chamas","Acerte 10 desafios seguidos no jogo",function(){return [S.jg.cb,10];},"fogo","#ff9f43"],
 ["Relâmpago","Acerte 20 frases em um Relâmpago",function(){return [S.jg.rec.r||0,20];},"raio","#ffd43b"],
 ["Derrubou a Banca","Vença um chefão",function(){return [chefes(),1];},"trof","#ff7096"],
 ["Hábito","Vença a partida do dia 7 dias seguidos",function(){return [melhorDJ(),7];},"fogo","#ff9f43"],
 ["Frase por frase","Conclua as 10 etapas de escrita",function(){return [ESCRITA.filter(function(u){return S.es.u[u.id];}).length,ESCRITA.length];},"dis","#4ade80"],
 ["Mão na massa","Escreva 20 parágrafos do dia",function(){return [Object.keys(S.es.p).length,20];},"dis","#4ade80"],
 ["Prova inteira no prato","Responda tudo o que está separado de uma prova",function(){return [PROVAS.filter(function(p){var c=comida(p);return c.f===c.n;}).length,1];},"cad","#a78bfa"],
 ["Mil questões","Responda 1.000 questões de prova",function(){return [Object.keys(S.ct).length,1000];},"cad","#a78bfa"],
 ["Olho de banca","Tenha 30 frases do detector vistas e sem erro pendente",function(){return [Object.keys(S.jg.v).filter(function(k){return k.indexOf("k-x")===0&&!S.jg.e[k];}).length,30];},"alvo","#ff7096"],
 ["Dono do tabuleiro","Vença os chefões de todas as matérias",function(){return [chefes(),jgM().length];},"trof","#ff7096"]];
function chefes(){return Object.keys(S.jg.f).filter(function(k){return /\/chefe$/.test(k)&&S.jg.f[k];}).length;}
function melhorSeq(){var m=0;Object.keys(S.dias).forEach(function(d){if(!S.dias[d]||S.dias[mais(-1,d)])return;var n=0;while(S.dias[mais(n,d)])n++;m=Math.max(m,n);});return m;}
function siri(h){var f=h==="festa",o='<g fill="none" stroke="#d9512f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M54 112L32 118 24 136M62 124L46 134 42 150M146 112L168 118 176 136M138 124L154 134 158 150"/><path d="'+(f?"M52 92C34 78 30 60 34 44M148 92C166 78 170 60 166 44":"M50 96C32 94 24 84 24 72M150 96C168 94 176 84 176 72")+'"/></g>',
  g=function(x,y,e){return '<path transform="translate('+x+' '+y+') scale('+e+' 1)" fill="#ff7a59" d="M0 8C-16 8-24-6-20-20-17-31-8-36-2-36L0-16 12-32C22-24 24 8 0 8z"/><path transform="translate('+x+' '+y+') scale('+e+' 1)" fill="#ffa085" d="M-14-14C-13-22-9-27-6-28L-7-10z"/>';};
  return '<svg class="siri '+(h||"")+'" viewBox="0 0 200 164" aria-hidden="true">'+o+(f?g(32,42,1)+g(168,42,-1):g(24,72,1)+g(176,72,-1))+'<path d="M80 72V48M120 72V48" stroke="#d9512f" stroke-width="8"/><path fill="#ff7a59" d="M40 104C40 76 68 62 100 62s60 14 60 42-30 42-60 42-60-14-60-42z"/><path fill="#e8613f" d="M42 112c6 22 32 34 58 34s52-12 58-34c-12 14-34 20-58 20s-46-6-58-20z"/><path fill="none" stroke="#ffa085" stroke-width="6" stroke-linecap="round" d="M60 82c8-7 18-10 28-11"/><circle cx="80" cy="42" r="16" fill="#fff"/><circle cx="120" cy="42" r="16" fill="#fff"/><circle cx="83" cy="44" r="7" fill="#23243a"/><circle cx="117" cy="44" r="7" fill="#23243a"/><circle cx="85" cy="41" r="2.500" fill="#fff"/><circle cx="119" cy="41" r="2.500" fill="#fff"/>'+(h==="estuda"?'<g fill="none" stroke="#23243a" stroke-width="4"><circle cx="80" cy="42" r="19"/><circle cx="120" cy="42" r="19"/><path d="M99 40q1-3 2 0"/></g>':"")+
  (h==="triste"?'<path d="M88 114q12-9 24 0" fill="none" stroke="#7a2413" stroke-width="5" stroke-linecap="round"/>':'<path d="M84 102h32c0 11-7 18-16 18s-16-7-16-18z" fill="#7a2413"/><path d="M91 114c5-4 13-4 18 0-5 6-13 6-18 0z" fill="#ff9fb0"/>')+(f?'<path d="M100 2l44 14-44 14-44-14z" fill="#33355a"/><path d="M142 17v18" stroke="#ffd43b" stroke-width="4"/><circle cx="142" cy="38" r="5" fill="#ffd43b"/>':"")+'</svg>';}
function festa(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var d=document.createElement("div"),c=["#ffd43b","#ff7a59","#a78bfa","#4ade80","#58c4f6"];d.className="festa";for(var i=0;i<46;i++)d.innerHTML+='<i style="left:'+Math.random()*100+'%;background:'+c[i%5]+';animation-delay:'+Math.random()*.5+'s;animation-duration:'+(1.6+Math.random()*1.4)+'s"></i>';document.body.appendChild(d);setTimeout(function(){d.remove();},3600);}

function vencidos(){return Object.keys(S.est).filter(function(i){return TP[i]&&S.est[i].p<=hoje();}).sort(function(a,b){return S.est[a].p<S.est[b].p?-1:1;});}
function cartoes(){var o=[];TOPICOS.forEach(function(t){if(S.est[t.id])t.f.forEach(function(f,i){var k=t.id+"#"+i,c=S.fc[k];if(!c||c.d<=hoje())o.push({k:k,t:t,f:f});});});return o;}
function chavesErro(){return Object.keys(S.q).filter(function(k){var a=k.split("#");return S.q[k].err&&TP[a[0]]&&TP[a[0]].q[+a[1]];});}
function fez(p){return S.hist.some(function(h){return h.p===p;});}

/* ---------- peças ---------- */
function tom(c){document.body.style.setProperty("--a",c);}
function cor(m){return (MATERIAS[m]||{}).cor||"#8088a5";}
function mc(m){return 'style="--c:'+cor(m)+'"';}
var IC={est:"M3 19h18M4 17c4 0 5-11 8-11s4 11 8 11M12 6v11",viz:"M4 4v16h16M8 16v-4M12 16V8M16 16v-6",dec:"M12 20v-8M12 12L6 6M12 12l6-6M6 10V6h4M14 6h4v4",jogo:"M8 7h8a5 5 0 0 1 5 5l.500 4a2.500 2.500 0 0 1-4.500 1.500L15.500 15h-7L7 17.500A2.500 2.500 0 0 1 2.500 16L3 12a5 5 0 0 1 5-5zM8.500 9.500v3M7 11h3M15 10.500h.1M17 12.500h.1",vida:"M12 20C6 15.500 3.500 12.500 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 3.500-2.500 6.500-8.500 11z",estrela:"M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.800l-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8z",som:"M5 9v6h3l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11",mudo:"M5 9v6h3l5 4V5L8 9zM17 10l4 4M21 10l-4 4",fogo:"M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 .500 1.500 1.500 2 2 2 .500-3-1-5 1-9z",raio:"M13 3L5 14h6l-1 7 8-11h-6z",trof:"M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 14v4M8 20h8",alvo:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z",desc:"M5 20V11M11 20V5M17 20v-7M3 20h18",edi:"M5 4h14v16H5zM8 8l1 1 2-2M8 13l1 1 2-2M13 8h3M13 13h3M8 17h8",sol:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19",x:"M6 6l12 12M18 6L6 18",eng:"M8 8l-4 4 4 4M16 8l4 4-4 4M13.500 6l-3 12",por:"M5 19L11 5h2l6 14M7.500 14h9",inf:"M4 5h16v5H4zM4 14h16v5H4zM7 7.500h.1M7 16.500h.1",dad:"M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM18 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM10.500 9.500L7 15M13.500 9.500L17 15",log:"M5 19h14M7 15l10-9M8 6v4M6 8h4M14 14h4",eco:"M4 18l5-6 4 3 7-9M15 6h5v5",seg:"M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4",adm:"M12 4v16M7 20h10M5 8h14M5 8l-2.500 6h5zM19 8l-2.500 6h5z",bd:"M5 6c0-3 14-3 14 0v12c0 3-14 3-14 0zM5 6c0 3 14 3 14 0M5 12c0 3 14 3 14 0",ges:"M9 4h6v5H9zM3 15h6v5H3zM15 15h6v5h-6zM12 9v3M6 15v-3h12v3",con:"M4 20h16M6 10v7M10 10v7M14 10v7M18 10v7M4 8l8-4 8 4z",ing:"M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5",ini:"M3 11l9-7 9 7M6 9.5V20h12V9.5",bc:"M4 10h16L12 4zM6 10v8M10 10v8M14 10v8M18 10v8M4 20h16",prev:"M5 6h14v14H5zM5 10h14M9 3v4M15 3v4",cro:"M5 6h6M5 12h10M5 18h14M15 6h1M19 12h1",pie:"M12 3a9 9 0 1 0 9 9h-9zM15 3.5A9 9 0 0 1 20.500 9H15z",mat:"M4 5h7v15H4zM13 5h7v15h-7zM6.500 9h2M15.500 9h2",met:"M12 3a6 6 0 0 0-3.500 10.900V16h7v-2.100A6 6 0 0 0 12 3zM9.500 20h5",cad:"M6 3h12v18H6zM9 8h6M9 12h6M9 16h3",prv:"M7 3h7l4 4v14H7zM10 12l2 2 4-4",ine:"M12 20a8 8 0 1 0-8-8M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 16.500v.1",rev:"M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",dis:"M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",menu:"M4 7h16M4 12h16M4 17h16",busca:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4",ok:"M5 12l5 5 9-10",loc:"M12 21s7-6.500 7-11.500A7 7 0 0 0 5 9.500C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';}
function topo(k,t,p){return '<header class="topo"><p class="k">'+k+'</p><h1>'+t+'</h1>'+(p?'<p>'+p+'</p>':"")+'</header>';}
function link(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>';}
function barra(a,b){return '<div class="barra"><i style="width:'+(b?100*a/b:0)+'%"></i></div>';}
/* c: "B" está no edital do BACEN de 2027, no perfil do site. "C" ficou fora. Quem decide é dados/edital27.js. */
function selo(c){return c==="C"?"extra":"BACEN";}
function noEd(i){var o=EDITAL27.onde[i];return o?o.map(function(b){return "Bloco "+(b.c||b.n)+", "+b.q+" questões";}).join(". "):"Fora do edital de 2027";}
function sitT(t){return t.c==="C"?"Fora do edital de 2027":PRI[t.p];}
function doAlvo(t,a){return !a||t.c.indexOf(a)>=0;}
function lista(ids,extra){return '<ul class="lista">'+ids.map(function(i){return '<li '+mc(TP[i].m)+'><a class="pt" href="#/t/'+i+'">'+TP[i].t+'</a><span class="lin">'+(extra?extra(i):"")+'</span></li>';}).join("")+'</ul>';}
function chips(nome,ops,val){return '<div class="chips" role="group" aria-label="'+nome+'">'+ops.map(function(o){return '<button class="chip" data-chip="'+o[0]+'" aria-pressed="'+(o[0]===val)+'">'+o[1]+'</button>';}).join("")+'</div>';}
function item(i){if(i.indexOf("prova:")===0){var p=PV[i.slice(6)];return {t:"Prova: "+p.nome,h:"#/prova/"+p.id};}
  if(i.indexOf("disc:")===0){var d=DS[i.slice(5)];return {t:"Discursiva: "+d.t,h:"#/disc/"+d.id};}
  if(i.indexOf("esc:")===0){var u=EU[i.slice(4)];return {t:"Escrita: "+u.t,h:"#/escrita/"+u.id};}
  return {t:TP[i].t,h:"#/t/"+i,top:true};}

/* ---------- cronograma ---------- */
var BL=[["ti","TI"],["base","Matérias básicas"],["treino","Provas e escrita"]];
var DOBC=TOPICOS.filter(function(t){return t.c!=="C";});
function itensSem(w){var s=w<PLANO.semanas.length?PLANO.semanas[w]:null;return s?s.ti.concat(s.base,s.treino):PLANO.depois.itens;}
var PRIM={};(function(){for(var w=0;w<=PLANO.semanas.length;w++)itensSem(w).forEach(function(i){if(PRIM[i]==null)PRIM[i]=w;});})();
function feito(w,i){if(S.cr[w+"|"+i])return true;if(PRIM[i]!==w)return false;
  if(i.indexOf("prova:")===0)return fez(i.slice(6));if(i.indexOf("disc:")===0)return !!(S.disc[i.slice(5)]||{}).ok;if(i.indexOf("esc:")===0)return !!S.es.u[i.slice(4)];return !!S.est[i];}
function semAtual(){var h=hoje(),n=PLANO.semanas.length;for(var w=0;w<n;w++)if(h<=PLANO.semanas[w].fim)return w;return n;}
function alterna(w,i,sim){if(PRIM[i]===w&&TP[i])estuda(i,sim);else{if(sim)S.cr[w+"|"+i]=1;else{delete S.cr[w+"|"+i];if(!sim&&i.indexOf("disc:")===0&&S.disc[i.slice(5)])S.disc[i.slice(5)].ok=false;}salva();}}
function caixa(w,i){var x=item(i),f=feito(w,i),trava=f&&!S.cr[w+"|"+i]&&/^(prova|esc):/.test(i);
  return '<label class="ck'+(f?" ok":"")+'"'+(TP[i]?" "+mc(TP[i].m):"")+'><input type="checkbox" data-w="'+w+'" data-i="'+i+'"'+(f?" checked":"")+(trava?" disabled":"")+' aria-label="'+esc(x.t)+'"><span><a href="'+x.h+'">'+x.t+'</a></span></label>';}

/* ---------- lateral ---------- */
var pomo={fim:0,resta:25*60,pausa:false,id:0};
function lado(){
  var n=DOBC.length,f=DOBC.filter(function(t){return S.est[t.id];}).length,pc=Math.round(100*f/n),c=2*Math.PI*20;
  var rev=vencidos().length+cartoes().length,er=chavesErro().length,r=ROTA;
  var on=function(h){return r===h||(h==="#/materias"&&/^#\/(t|licao|materias)\//.test(r))||(h==="#/caderno"&&/^#\/caderno/.test(r))||(h==="#/provas"&&/^#\/prova\//.test(r))||(h==="#/jogar"&&/^#\/jogar/.test(r))||(h==="#/banca"&&/^#\/banca/.test(r))||(h==="#/devorar"&&/^#\/devorar/.test(r))||(h==="#/escrita"&&/^#\/(escrita|disc|discursivas)/.test(r));};
  var A=function(h,i,t,b){return '<a href="'+h+'"'+(on(h)?' aria-current="page"':"")+'>'+ic(i)+'<span>'+t+'</span>'+(b?'<span class="n">'+b+'</span>':"")+'</a>';};
  $("#lado").innerHTML=L('<a class="marca" href="#/">'+siri()+'<span><b>Rumo ao BACEN</b><span>'+f+' de '+n+' tópicos</span></span></a>'+
  '<button class="btbusca" data-a="busca">'+ic("busca")+'<span>Buscar</span><kbd>Ctrl K</kbd></button><nav aria-label="Principal">'+A("#/","raio","Trilha")+A("#/agora","estrela","Estudar agora")+A("#/jogar","jogo","Jogar",S.dj[hoje()]?0:1)+A("#/escrita","dis","Escrever")+A("#/materias","mat","Matérias")+A("#/edital","edi","Edital")+A("#/revisoes","rev","Revisões",rev)+
  '<p class="gr">Praticar</p>'+A("#/caderno","cad","Questões de prova",errosCT().length)+A("#/provas","prv","Provas inteiras")+A("#/devorar","trof","Comer a prova")+A("#/questoes","ine","Questões inéditas",er)+
  '<p class="gr">Acompanhar</p>'+A("#/reforco","alvo","Onde melhorar",noReforco().length)+A("#/desempenho","desc","Desempenho")+A("#/conquistas","trof","Conquistas")+A("#/cronograma","cro","Cronograma")+A("#/raiox","pie","O que mais cai")+A("#/banca","busca","Raio-x da banca")+
  '<p class="gr">Concursos</p>'+A("#/bacen","bc","BACEN")+A("#/previstos","prev","Previstos para TI")+A("#/metodo","met","Método")+'</nav>'+
  '<div class="pomo"><p class="gr" id="pm-k"></p><div class="lin entre"><output id="pm-t"></output><span class="lin"><button class="btn mini" data-a="pomo" id="pm-b"></button><button class="btn mini lim" data-a="pomo0">Zerar</button></span></div></div>');
  $("#pe").innerHTML=L(A("#/","raio","Trilha")+A("#/materias","mat","Matérias")+A("#/jogar","jogo","Jogar")+A("#/caderno","cad","Questões")+'<button data-a="menu" aria-controls="lado">'+ic("menu")+'<span>Menu</span></button>');
  var nv=nivel(),h=S.dias[hoje()]||0,sq=sequencia();
  $("#barra").innerHTML=L('<a href="#/desempenho" class="st fogo'+(h?" on":"")+'" data-d="'+(h?"Você já estudou hoje":"Estude hoje para manter a sequência")+'">'+ic("fogo")+'<b>'+sq+'</b><span>'+(sq===1?"dia":"dias")+'</span></a><a href="#/desempenho" class="st raio">'+ic("raio")+'<b>'+S.pts+'</b><span>pontos</span></a><a href="#/conquistas" class="st niv"><b>Nível '+nv.n+'</b><span>'+nv.nome+'</span><i class="mb"><i style="width:'+100*(S.pts-nv.de)/(nv.ate-nv.de)+'%"></i></i></a><span class="st meta" data-d="Meta de hoje"><i class="mb"><i style="width:'+Math.min(100,100*h/S.meta)+'%"></i></i><span>'+Math.min(h,S.meta)+' de '+S.meta+' hoje</span></span><button class="st tema" data-a="tema" aria-label="'+(S.tema==="claro"?"Usar tema escuro":"Usar tema claro")+'">'+ic("sol")+'</button>');
  if(S.novos){var g=document.createElement("div");g.className="mais";g.textContent="+"+S.novos;$("#barra .raio").appendChild(g);S.novos=0;}
  if(nv.n>(lado.nv||nv.n)){festa();avisa("Você chegou ao nível "+nv.n+": "+nv.nome+".");}lado.nv=nv.n;
  pintaPomo();
}
function pintaPomo(){var r=pomo.fim?(pomo.fim-Date.now())/1000:pomo.resta;if(!$("#pm-t"))return;
  $("#pm-t").textContent=relogio(r);$("#pm-b").textContent=pomo.fim?"Pausar":"Iniciar";$("#pm-k").textContent=(pomo.pausa?"Pausa":"Foco")+", "+pl(S.pomo[hoje()]||0,"bloco","blocos")+" hoje";}
setInterval(function(){if(!pomo.fim)return;if(Date.now()>=pomo.fim){if(!pomo.pausa){S.pomo[hoje()]=(S.pomo[hoje()]||0)+1;salva();}pomo.pausa=!pomo.pausa;pomo.fim=0;pomo.resta=(pomo.pausa?5:25)*60;avisa(pomo.pausa?"Bloco de 25 minutos concluído. Faça uma pausa de 5.":"Pausa encerrada.");}pintaPomo();},500);

/* ---------- páginas ---------- */
var R={}, solta=null; // solta: limpeza ao sair da página
function main(h){$("#conteudo").innerHTML=L(h);}

var DSEM=["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"],MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
/* --- trilha (início) --- */
function noTrilha(w,i,k,at){var x=item(i),t=TP[i],f=feito(w,i),pv=i.indexOf("prova:")===0,d=t?dominio(i).n:0,c=t?cor(t.m):pv?"#d9a400":"#22a35a",dx=[0,38,62,38][k%4];
  return '<div class="no'+(f?" ok":"")+(at?" at":"")+(t?"":" gr2")+'" style="--c:'+c+';--dx:'+dx+'px">'+(at?'<span class="balao">Comece aqui</span>':"")+'<button data-no="'+w+'|'+i+'" aria-expanded="false" aria-label="'+esc(x.t)+(f?", feito":"")+(S.rf[i]?", no reforço":"")+'">'+(S.rf[i]?'<span class="rfb">reforço</span>':"")+ic(f&&!t?"ok":t?t.m:pv?"trof":"dis")+'</button><span class="nm">'+(t?t.t:x.t.replace(/^Prova: |^Discursiva: |^Escrita: /,""))+'</span>'+(t&&(f||d)?estrelas(d):"")+'</div>';}
/* três bolinhas por fileira: vai para a direita, desce reto na ponta e volta para a esquerda. O pontilhado é medido na tela. No celular, uma coluna. */
function ligaTrilha(){
  var tri=$(".tri"),sv=$("#cam");if(!tri||!sv)return;
  var deit=tri.clientWidth>=640,o=tri.getBoundingClientRect(),h="",N=3;tri.classList.toggle("deit",deit);
  $$(".nos",tri).forEach(function(g){
    var l=$$(".no",g);
    l.forEach(function(n,k){var r=Math.floor(k/N),c=r%2?N-1-k%N:k%N;n.style.gridArea=deit?(r+1)+"/"+(c+1):"";n.style.setProperty("--dy",c%2?"44px":"0px");});
    var B=l.map(function(n){var b=$("button",n).getBoundingClientRect(),at=n.classList.contains("at")?12:0;return {x:b.left+b.width/2-o.left,y:b.top+b.height/2-o.top+3,w:b.width/2+16+at,h:b.height/2+18+at,ok:n.classList.contains("ok"),at:at,pe:n.getBoundingClientRect().bottom-o.top};});
    B.forEach(function(b,k){if(!k)return;var a=B[k-1],d,m,s,c=a.ok&&(b.ok||b.at)?' class="f"':"",x,y;
      if(!deit){s=(b.x-a.x)*.3;d="M"+(a.x+s)+" "+(a.y+a.h-4)+"L"+(b.x-s)+" "+(b.y-b.h+4);}
      else if(k%N){s=b.x>a.x?1:-1;m=(a.x+b.x)/2;x=b.x-s*(b.w-2);d="M"+(a.x+s*a.w)+" "+a.y+"C"+m+" "+a.y+" "+m+" "+b.y+" "+(x-s*13)+" "+b.y;h+='<path class="pt'+(c?" f":"")+'" d="M'+(x-s*6)+" "+(b.y-7)+"L"+x+" "+b.y+"L"+(x-s*6)+" "+(b.y+7)+'"/>';}
      else {y=b.y-b.h+4-(b.at?40:0);d="M"+a.x+" "+(a.pe+14)+"V"+(y-13);h+='<path class="pt'+(c?" f":"")+'" d="M'+(a.x-7)+" "+(y-6)+"L"+a.x+" "+y+"L"+(a.x+7)+" "+(y-6)+'"/>';}
      h+='<path d="'+d+'"'+c+'/>';});
  });
  sv.innerHTML=h;$$("path:not(.pt)",sv).forEach(function(p){var t=p.getTotalLength();p.style.strokeDasharray="0 "+t/Math.max(1,Math.round(t/16))*.9999;});
}
R[""]=function(){
  var at=semAtual(),pr=null,ver=R.ver==null?at:R.ver,n=PLANO.semanas.length;
  var ordem=function(w){var s=PLANO.semanas[w];if(!s)return PLANO.depois.itens;var a=s.ti.slice(),b=s.base.slice(),o=[],tr=s.treino.slice();if(w===0)o.push(tr.shift());while(a.length||b.length){if(a.length)o.push(a.shift());if(a.length)o.push(a.shift());if(b.length)o.push(b.shift());}return o.concat(tr);};
  var un=function(w){var s=PLANO.semanas[w],l=ordem(w),f=l.filter(function(i){return feito(w,i);}).length;
    return '<section class="un" id="u'+w+'" style="--c:'+["#7c5cff","#0e9fd8","#e0457b","#0f9f7a","#e0701a"][w%5]+'"><header><div><p>'+(s?"Semana "+(w+1)+", "+br(s.ini)+" a "+br(s.fim):"A partir de "+br(PLANO.depois.ini))+(w===at?", agora":"")+'</p><h2>'+(s?s.nome:"Depois da prova")+'</h2>'+(s?s.nota?'<p class="av">'+s.nota+'</p>':w===at?'<p class="av">Clique em uma bolinha para começar.</p>':"":'<p class="av">'+PLANO.depois.nota+'</p>')+'</div>'+(w===at?siri(f===l.length?"festa":"estuda"):"")+'<span class="cont"><b>'+f+'/'+l.length+'</b></span></header>'+
      '<div class="nos">'+l.map(function(i,k){var e=!pr&&w>=at&&!feito(w,i);if(e)pr=i;return noTrilha(w,i,k,e);}).join("")+'</div>'+portaSv(w)+'</section>';};
  var ini=Math.min(ver,at),us="";for(var w=ini;w<=Math.min(n,Math.max(ver,at)+1);w++)us+=un(w);var fimU=Math.min(n,Math.max(ver,at)+1);
  var ag=agenda().slice(0,3);
  main('<h1 class="so">Trilha de estudos</h1>'+faixaRf()+'<div class="casa"><div class="tri"><svg id="cam" aria-hidden="true"></svg>'+(ini>0?'<p class="cen"><button class="btn lim" id="antes">Ver a semana anterior</button></p>':"")+us+(fimU<n?'<p class="cen"><button class="btn lim" id="depois">Ver mais semanas</button></p>':"")+'</div><aside class="dir">'+
  cartaAgora()+
  cartaHoje()+cartaLote()+
  '<section class="cx"><h3>Meta de pontos por dia</h3><div class="metas" role="group" aria-label="Meta diária">'+[["30","Leve"],["50","Normal"],["100","Forte"]].map(function(x){return '<button data-a="meta" data-i="'+x[0]+'" aria-pressed="'+(S.meta===+x[0])+'">'+x[1]+'<small>'+x[0]+' pontos</small></button>';}).join("")+'</div></section>'+
  '<section class="cx"><h3>Sua constância</h3>'+semana7()+'</section>'+
  '<section class="cx"><h3>Datas de concurso</h3><ul class="agenda">'+ag.map(linhaAg).join("")+'</ul><p><a href="#/previstos">Ver concursos previstos</a></p></section>'+
  '<section class="cx"><h3>Cópia do progresso</h3><p class="m p">Tudo fica só neste navegador. Exporte de vez em quando.</p><div class="lin"><button class="btn mini" data-a="exporta">Exportar</button><button class="btn mini lim" data-a="importa">Importar</button><input type="file" id="arq" accept="application/json,.json" hidden></div></section></aside></div><div id="pop" hidden></div>');
  if($("#antes"))$("#antes").onclick=function(){R.ver=ini-1;rota(true);};if($("#depois"))$("#depois").onclick=function(){R.ver=fimU;rota(true);};
  ligaTrilha();var ro=new ResizeObserver(ligaTrilha);ro.observe($(".tri"));solta=function(){ro.disconnect();};
  var pop=$("#pop"),ab=null,fecha=function(){if(ab){ab.setAttribute("aria-expanded","false");ab=null;}pop.hidden=true;};
  $("#conteudo").onclick=function(e){var b=e.target.closest("[data-no]");if(!b){if(!e.target.closest("#pop"))fecha();return;}if(ab===b)return fecha();fecha();ab=b;b.setAttribute("aria-expanded","true");
    var x=b.dataset.no.split("|"),w=+x[0],i=x[1],t=TP[i],pv=PV[i.slice(6)],q=item(i),d=t&&dominio(i);
    pop.style.setProperty("--c",b.parentNode.style.getPropertyValue("--c"));
    pop.innerHTML=L('<h3>'+(t?t.t:q.t)+'</h3><p>'+(t?t.d:pv?pv.serve:i.indexOf("esc:")===0?EU[i.slice(4)].d:"Escreva com o tempo correndo e confira os quesitos no fim.")+'</p>'+(t?'<ul class="passos">'+["Conteúdo estudado","Cartões lembrados","Questões inéditas","Questões de prova"].map(function(z,k){return '<li class="'+(d.d[k]?"ok":"")+'">'+ic("ok")+z+'</li>';}).join("")+'</ul><div class="lin"><a class="btn br" href="#/t/'+i+'">Ler o conteúdo</a><a class="btn br" href="#/licao/'+i+'">Fazer a lição</a></div>':'<div class="lin"><a class="btn br" href="'+q.h+'">'+(pv?"Abrir a prova":i.indexOf("esc:")===0?"Abrir a etapa":"Escrever agora")+', vale '+(pv?PT.simulado:i.indexOf("esc:")===0?PT.etapa:PT.disc)+' pontos</a></div>'));
    pop.hidden=false;pop.style.setProperty("--sx","0px");b.parentNode.appendChild(pop);var r=pop.getBoundingClientRect(),lim=$(".tri").getBoundingClientRect(),sx=r.left<lim.left?lim.left-r.left:r.right>lim.right?lim.right-r.right:0;pop.style.setProperty("--sx",sx+"px");if(r.bottom>innerHeight-80)scrollBy({top:r.bottom-innerHeight+100,behavior:"smooth"});$("a",pop).focus({preventScroll:true});};
  document.onkeydown=function(e){if(e.key==="Escape"&&ab){var b=ab;fecha();b.focus();}};
};
var MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function semana7(){var h=dt(hoje()).getDay(),o="";for(var i=0;i<7;i++){var d=mais(i-h);o+='<span class="'+(S.dias[d]?"on":"")+(i===h?" hj":"")+(i>h?" fut":"")+'" data-d="'+br(d)+": "+(S.dias[d]||0)+' pontos"><i>'+ic(S.dias[d]?"ok":"fogo")+'</i>'+"DSTQQSS"[i]+'</span>';}return '<div class="s7">'+o+'</div>';}

/* --- sessão: uma tela por vez, com retorno na hora --- */
/* itens: {q:chave} questão, {f:chave,t,x} cartão, {txt:html,tt} leitura. O que você erra volta no fim. */
function sessao(el,l,fim,sai){
  var fila=l.map(function(x){return {x:x,v:0};}),tot=fila.length,ok=0,prim=0,avali=l.filter(function(x){return !x.txt;}).length,p0=S.pts;document.body.classList.add("foco");
  solta=function(){document.body.classList.remove("foco");document.onkeydown=null;};
  el.innerHTML=L('<div class="ses"><div class="st0"><a class="sair" href="'+sai+'" aria-label="Sair">'+ic("x")+'</a><div class="pgs" role="progressbar" aria-label="Progresso"><i></i></div></div><div class="palco"></div><div class="pe" role="status"></div></div>');
  $(".sair",el).onclick=function(e){e.preventDefault();ir(sai);};
  var pal=$(".palco",el),pe=$(".pe",el),barraP=$(".pgs i",el);
  function bt(t,f,c){pe.innerHTML="";var b=document.createElement("button");b.className="btn gd "+(c||"pri");b.textContent=t;b.onclick=f;pe.appendChild(b);return b;}
  function volta(certo,msg,dep){pe.className="pe "+(certo?"bom":"ruim");pe.innerHTML='<div class="ret">'+siri(certo?"festa":"triste")+'<div><b>'+(certo?["Isso mesmo","Certo","Boa"][Math.floor(Math.random()*3)]:"Ainda não")+'</b><p>'+msg+'</p></div></div>';var b=document.createElement("button");b.className="btn gd "+(certo?"vd":"vm");b.textContent="Continuar";b.onclick=dep;pe.appendChild(b);b.focus({preventScroll:true});}
  function prox(){barraP.style.width=100*ok/tot+"%";$(".pgs",el).setAttribute("aria-valuenow",Math.round(100*ok/tot));pe.className="pe";pe.innerHTML="";document.onkeydown=null;
    if(!fila.length){var r=fim({c:prim,n:avali}),g=S.pts-p0;salva();festa();lado();pal.innerHTML=L('<div class="fimS">'+siri("festa")+'<h1>'+r.t+'</h1><p>'+r.p+'</p><div class="placas"><div><b>+'+g+'</b><span>pontos</span></div><div><b>'+(avali?Math.round(100*prim/avali):100)+'%</b><span>de primeira</span></div><div><b>'+sequencia()+'</b><span>'+(sequencia()===1?"dia seguido":"dias seguidos")+'</span></div></div></div>');
      var a=bt(r.b,function(){ir(r.h);});a.focus({preventScroll:true});if(r.h2){var z=document.createElement("button");z.className="btn gd lim";z.textContent=r.b2;z.onclick=function(){ir(r.h2);};pe.insertBefore(z,a);}return;}
    var o=fila.shift(),x=o.x;pal.innerHTML="";scrollTo(0,0);
    if(x.txt){pal.innerHTML='<div class="tela"><p class="rot">'+x.r+'</p><h2>'+x.tt+'</h2><div class="lei">'+x.txt+'</div></div>';bt("Continuar",function(){ok++;prox();}).focus({preventScroll:true});return;}
    if(x.f){pal.innerHTML='<div class="tela"><p class="rot">'+(o.v?"De novo":"Cartão")+', '+x.t.t+'</p><div class="cart"><p>'+x.x[0]+'</p><p class="ve" hidden>'+x.x[1]+'</p></div></div>';
      bt("Mostrar a resposta",function(){$(".ve",pal).hidden=false;pe.innerHTML="";var n=function(c){return function(){var s=S.fc[x.f]||{b:-1};if(!S.est[x.t.id]&&o.v===0&&!c)s.b=-1;if(c){s.b=o.v?0:Math.min((s.b<0?-1:s.b)+1,CAIXAS.length-1);s.d=mais(CAIXAS[s.b]);ganha("c:"+x.f+":"+hoje(),PT.cartao);somaHoje("c");ok++;if(!o.v)prim++;}else{s.b=-1;s.d=hoje();fila.push({x:x,v:o.v+1});}S.fc[x.f]=s;salva();prox();lado();};};
        [["Não lembrei","lim",0],["Lembrei","vd",1]].forEach(function(z){var b=document.createElement("button");b.className="btn gd "+z[1];b.textContent=z[0];b.onclick=n(z[2]);pe.appendChild(b);});pe.lastChild.focus({preventScroll:true});}).focus({preventScroll:true});return;}
    var q=pegaQ(x.q),t=TP[x.q.split("#")[0]],ce=typeof q[1]==="boolean",ord=ce?[1,0]:mistura(q[1].map(function(_,i){return i;})),cert=ce?(q[1]?1:0):q[2],esc1=null;
    pal.innerHTML='<div class="tela"><p class="rot">'+(o.v?"De novo":ce?"Certo ou errado":"Escolha a alternativa")+', '+t.t+'</p><h2 class="enu">'+q[0]+'</h2><div class="ops'+(ce?" ce":"")+'">'+ord.map(function(v,i){return '<button data-r="'+v+'" aria-pressed="false"><kbd>'+(ce?CE[i]:AE[i])+'</kbd><span>'+(ce?(v?"Certo":"Errado"):q[1][v])+'</span></button>';}).join("")+'</div></div>';
    var bs=$$(".ops button",pal),c=bt("Verificar",function(){if(esc1==null)return;var bom=esc1===cert;bs.forEach(function(b){b.disabled=true;if(+b.dataset.r===cert)b.classList.add("certa");else if(+b.dataset.r===esc1)b.classList.add("errada");});registra(x.q,bom,o.v);if(bom){ok++;if(!o.v)prim++;}else fila.push({x:x,v:o.v+1});barraP.style.width=100*ok/tot+"%";lado();volta(bom,q[ce?2:3],prox);});c.disabled=true;
    bs.forEach(function(b){b.onclick=function(){esc1=+b.dataset.r;bs.forEach(function(y){y.setAttribute("aria-pressed",y===b);});c.disabled=false;};});
    document.onkeydown=function(e){if(e.ctrlKey||e.metaKey||!$("#busca").hidden)return;var k=e.key.toUpperCase(),i=(ce?CE:AE).indexOf(k);if(i<0&&/^[1-5]$/.test(k))i=k-1;if(i>=0&&bs[i]&&!bs[i].disabled)bs[i].click();else if(e.key==="Enter"&&!c.disabled&&c.isConnected&&document.activeElement!==c){e.preventDefault();c.click();}};
  }
  prox();
}
R.licao=function(id){var t=TP[id];if(!t)return R[""]();tom(cor(t.m));main('<div id="ses"></div>');
  var pg=t.pg.map(function(x){return '<li>'+x+'</li>';}).join(""),l=[{txt:'<p class="direto">'+t.d+'</p>',tt:t.t,r:MATERIAS[t.m].n}].concat(t.f.map(function(f,i){return {f:id+"#"+i,t:t,x:f};}),[{txt:'<ul class="pgl">'+pg+'</ul>',tt:"Cuidado com estas pegadinhas",r:t.t}],t.q.map(function(_,i){return {q:id+"#"+i};}));
  sessao($("#ses"),l,function(r){var novo=!S.est[id];if(novo)estuda(id,true);else if(S.est[id].p<=hoje())revisa(id);return {t:r.c===r.n?"Lição perfeita":"Lição concluída",p:t.t+(novo?" entrou nas suas revisões. A primeira é amanhã.":" está em dia."),h:"#/",b:"Voltar à trilha",h2:"#/t/"+id+"/prova",b2:"Questões de prova"};},"#/t/"+id);};

/* --- jogar: partidas com vidas, combo, fases e chefão ---
   Cada exercício tem uma chave: "id#n" questão inédita, "id~pN" pares, "id~oN" ordem, "id~lN" lacuna.
   S.jg: rec recordes, f estrelas das fases ("eng/eng-req", "eng/chefe"), e erros a corrigir {d: dia de voltar, n: acertos seguidos}. */
var VIDAS=5, TEMPO=90;
var jgE=function(){var o={};Object.keys(S.jg.e||{}).forEach(function(k){if(exv(k))o[k]=1;});chavesErro().forEach(function(k){o[k]=1;});return Object.keys(o);};
function exv(k){if(k.indexOf("w-")===0){var w=k.slice(2).split("~x"),u=EU[w[0]],y=u&&u.ex[w[1]];return y?{k:k,t:u.tp,y:y[0],q:y.slice(1),x:y.slice(1)}:null;}
  if(k.indexOf("k-x")===0){var z=BANCA.det[+k.slice(3)];return z&&TP[z[3]]?{k:k,t:{id:"k-"+z[3],w:z[3],t:TP[z[3]].t,m:TP[z[3]].m,h:"#/banca"},y:"q",fx:true,r:"Onde está a pegadinha",q:[z[0],BANCA.tipos,z[1],"<b>"+BANCA.tipos[z[1]]+".</b> "+z[2]]}:null;}
  var a=k.split(/[#~]/),t=TP[a[0]],j=t&&JOGO[t.id],n;if(!t)return null;if(k.indexOf("#")>0)return t.q[+a[1]]?{k:k,t:t,y:"q",q:t.q[+a[1]]}:null;n=+a[1].slice(1);var x=((j||{})[{p:"par",o:"ord",l:"lac"}[a[1].charAt(0)]]||[])[n];return x?{k:k,t:t,y:a[1].charAt(0),x:x}:null;}
function exs(id){var j=JOGO[id]||{},o=TP[id].q.map(function(_,i){return id+"#"+i;});[["p","par"],["o","ord"],["l","lac"]].forEach(function(z){(j[z[1]]||[]).forEach(function(_,i){o.push(id+"~"+z[0]+i);});});return o;}
function fases(m){return TOPICOS.filter(function(t){return t.m===m;});}
function jgM(){return Object.keys(MATERIAS).filter(function(m){return !MATERIAS[m].fora&&fases(m).length;});}
function est3(m,i){return S.jg.f[m+"/"+i]||0;}
function abreChefe(m){return fases(m).every(function(t){return est3(m,t.id);});}
/* escolhe n exercícios variados: primeiro os que você errou, depois os menos vistos, sem dois iguais seguidos */
function sorteia(ks,n){var er={};jgE().forEach(function(k){er[k]=1;});
  var l=mistura(ks).map(function(k){var q=S.q[k]||{};return {k:k,v:(er[k]?-3:0)+(S.jg.v[k]||0)+(q.a||0)*.5};}).sort(function(a,b){return a.v-b.v;}).slice(0,n).map(function(x){return x.k;}),o=[];
  l=mistura(l);while(l.length){var u=o[o.length-1],i=l.findIndex(function(k){return !u||exv(k).y!==exv(u).y||exv(k).t!==exv(u).t;});o.push(l.splice(Math.max(0,i),1)[0]);}return o;}
/* partida livre: tópicos sorteados pelo risco, que junta taxa de erro e peso no BACEN */
function mistao(n){var er=mistura(jgE()).sort(function(a,b){return ((S.jg.e[a]||{}).d||"")<((S.jg.e[b]||{}).d||"")?-1:1;}).slice(0,3),o=er.slice(),cp=TOPICOS.map(function(t){return {i:t.id,r:risco(t.id)*(S.est[t.id]?1.3:1)};});
  while(o.length<n&&cp.length){var s=cp.reduce(function(a,x){return a+x.r;},0)*Math.random(),i=0;while(i<cp.length-1&&(s-=cp[i].r)>0)i++;var k=sorteia(exs(cp.splice(i,1)[0].i),4).filter(function(x){return o.indexOf(x)<0;})[0];if(k)o.push(k);}return mistura(o);}
/* partida do dia: o que venceu em Corrigir erros, dois exercícios de escrita e o resto pelo risco */
function doDia(){var h=hoje(),er=mistura(Object.keys(S.jg.e).filter(function(k){return S.jg.e[k].d<=h&&exv(k);})).slice(0,3),w=[];
  ESCRITA.forEach(function(u){if(w.length<24)u.ex.forEach(function(_,i){var k="w-"+u.id+"~x"+i;if(!S.es.u[u.id]&&er.indexOf(k)<0)w.push(k);});});
  if(!w.length)ESCRITA.forEach(function(u){u.ex.forEach(function(_,i){w.push("w-"+u.id+"~x"+i);});});
  var o=er.concat(sorteia(w,2).filter(function(k){return er.indexOf(k)<0;}));mistao(14).forEach(function(k){if(o.length<10&&o.indexOf(k)<0)o.push(k);});return mistura(o);}
function mult(c){return c>=10?3:c>=6?2:c>=3?1.5:1;}
function som(b){if(!S.som)return;try{var A=som.a=som.a||new (window.AudioContext||window.webkitAudioContext)();(b===2?[523,659,784,1047]:b?[660,880]:[220,165]).forEach(function(f,i){var o=A.createOscillator(),g=A.createGain(),t=A.currentTime+i*.09;o.type=b?"triangle":"sawtooth";o.frequency.value=f;g.gain.setValueAtTime(b?.12:.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(A.destination);o.start(t);o.stop(t+.18);});}catch(e){}}
/* registra uma resposta do jogo e devolve os pontos ganhos */
function jgR(x,ok,cb,rep){var k=x.k,p=0,m=mult(cb),e=S.jg.e[k];S.jg.v[k]=(S.jg.v[k]||0)+1;
  if(x.y==="q"&&!x.t.h){var a=S.pts;registra(k,ok,rep);p=S.pts-a;if(ok&&!rep&&m>1)p+=ganha("jb:"+k+":"+hoje(),Math.round(PT.certa*(m-1)));}
  else{if(!rep)anota(x.t.w||x.t.id,ok,"q");p=ok?ganha("j:"+k+":"+hoje(),Math.round(PT.certa*(rep?.5:m))):0;somaHoje("q");}
  if(!ok)S.jg.e[k]={d:mais(1),n:0};else if(e&&!rep){if(++e.n>=2)delete S.jg.e[k];else e.d=mais(3);}
  if(ok&&!rep){S.jg.ac++;soma1("ac");if(k.indexOf("w-")===0)soma1("ea");}if(ok&&jgR.erros)soma1("ce");if(cb>S.jg.cb)S.jg.cb=cb;maxHoje("cb",cb);missoes();salva();return p;}
function explica(x){if(x.y==="q")return x.q[typeof x.q[1]==="boolean"?2:3];if(x.y==="l")return x.x[0].replace(/\{([^}]+)\}/g,"<b>$1</b>")+" "+x.x[2];if(x.y==="e")return x.x[0].replace(/\[([^\]]+)\]/,"<b>"+x.x[1]+"</b>")+" "+x.x[2];
  return x.y==="p"?x.x.map(function(p){return "<b>"+p[0]+"</b>: "+p[1];}).join(". ")+".":"<b>"+x.x[0]+":</b> "+x.x[1].join("; ")+".";}
function banca(m){return '<svg class="banca" viewBox="0 0 160 150" aria-hidden="true" style="--c:'+cor(m)+'"><path d="M36 128l-10 16M124 128l10 16" stroke="#23243a" stroke-width="9" stroke-linecap="round"/><path d="M62 52V34h36v18z" fill="#8a5a34"/><circle cx="80" cy="22" r="19" fill="#a8703f"/><circle cx="73" cy="16" r="5" fill="#c68d59"/><rect x="26" y="50" width="108" height="66" rx="16" fill="var(--c)"/><rect x="18" y="108" width="124" height="22" rx="8" fill="#33355a"/><circle cx="58" cy="78" r="13" fill="#fff"/><circle cx="102" cy="78" r="13" fill="#fff"/><circle cx="61" cy="81" r="6" fill="#23243a"/><circle cx="99" cy="81" r="6" fill="#23243a"/><path d="M42 62l27 9M118 62l-27 9" stroke="#23243a" stroke-width="7" stroke-linecap="round"/><path d="M62 102q18-11 36 0" fill="none" stroke="#23243a" stroke-width="5" stroke-linecap="round"/></svg>';}

/* tela de um exercício. pronto(sim) libera o botão; acaba(ok,msg) encerra na hora (pares). Devolve {ver: função que corrige} */
function telaEx(pal,x,rep,pronto,acaba){
  var h=function(r,t,c){pal.innerHTML='<div class="tela"><p class="rot">'+(rep?"De novo: ":"")+r+', '+x.t.t+'</p>'+t+c+'</div>';},R0={};
  if(x.y==="q"){var q=x.q,ce=typeof q[1]==="boolean",ord=ce?[1,0]:x.fx?[0,1,2,3,4]:mistura(q[1].map(function(_,i){return i;})),cert=ce?(q[1]?1:0):q[2],es=null;
    h(x.r||(ce?"Certo ou errado":"Escolha a alternativa"),'<h2 class="enu">'+q[0]+'</h2>','<div class="ops'+(ce?" ce":"")+'">'+ord.map(function(v,i){return '<button data-r="'+v+'" aria-pressed="false"><kbd>'+(ce?CE[i]:AE[i])+'</kbd><span>'+(ce?(v?"Certo":"Errado"):q[1][v])+'</span></button>';}).join("")+'</div>');
    var bs=$$(".ops button",pal);bs.forEach(function(b){b.onclick=function(){es=+b.dataset.r;bs.forEach(function(y){y.setAttribute("aria-pressed",y===b);});pronto(true);};});
    R0.tecla=function(k){var i=(ce?CE:AE).indexOf(k);if(i<0&&/^[1-5]$/.test(k))i=k-1;if(bs[i]&&!bs[i].disabled)bs[i].click();};
    R0.ver=function(){bs.forEach(function(b){b.disabled=true;if(+b.dataset.r===cert)b.classList.add("certa");else if(+b.dataset.r===es)b.classList.add("errada");});return [es===cert,explica(x)];};
  }
  if(x.y==="p"){var sel=null,er=0,ft=0,bt=function(l,s){return '<div>'+mistura(l.map(function(_,i){return i;})).map(function(i){return '<button data-s="'+s+'" data-i="'+i+'" aria-pressed="false">'+x.x[i][s]+'</button>';}).join("")+'</div>';};
    h("Ligue os pares",'<h2 class="enu">Toque em um item da esquerda e no par dele à direita.</h2>','<div class="ligar">'+bt(x.x,0)+bt(x.x,1)+'</div>');
    $$(".ligar button",pal).forEach(function(b){b.onclick=function(){if(b.classList.contains("errada"))return;if(!sel||sel.dataset.s===b.dataset.s){if(sel)sel.setAttribute("aria-pressed","false");sel=sel===b?null:b;if(sel)b.setAttribute("aria-pressed","true");return;}
      var a=sel,ok=a.dataset.i===b.dataset.i;sel=null;a.setAttribute("aria-pressed","false");[a,b].forEach(function(z){z.classList.add(ok?"certa":"errada");if(ok){z.disabled=true;z.dataset.par=ft+1;}});
      if(ok){if(++ft===x.x.length)acaba(er<2,er?(er===1?"Uma troca. ":er+" trocas. ")+explica(x):"Todos de primeira.");}else{er++;setTimeout(function(){[a,b].forEach(function(z){z.classList.remove("errada");});},420);}};});
  }
  if(x.y==="o"){var ps=x.x[1],nv=[];h("Ponha em ordem",'<h2 class="enu">'+x.x[0]+'</h2>','<ol class="fila"></ol><div class="banco">'+mistura(ps.map(function(_,i){return i;})).map(function(i){return '<button data-i="'+i+'">'+ps[i]+'</button>';}).join("")+'</div>');
    var fl=$(".fila",pal),pt=function(){fl.innerHTML=ps.map(function(_,i){return nv[i]==null?'<li class="vz"></li>':'<li><button data-n="'+i+'" aria-label="Tirar '+esc(ps[nv[i]])+'">'+ps[nv[i]]+'</button></li>';}).join("");$$("button",fl).forEach(function(b){b.onclick=function(){nv.splice(+b.dataset.n,1);pt();};});$$(".banco button",pal).forEach(function(b){b.disabled=nv.indexOf(+b.dataset.i)>=0;});pronto(nv.length===ps.length);};
    $$(".banco button",pal).forEach(function(b){b.onclick=function(){nv.push(+b.dataset.i);pt();};});pt();
    R0.ver=function(){var ok=nv.every(function(v,i){return v===i;});$$("button",fl).forEach(function(b,i){b.disabled=true;b.classList.add(nv[i]===i?"certa":"errada");});return [ok,ok?"A sequência é essa mesma.":"A ordem é: "+ps.join("; ")+"."];};
  }
  if(x.y==="l"){var rs=[],fr=x.x[0].replace(/\{([^}]+)\}/g,function(_,r){rs.push(r);return '<button class="lac" data-l="'+(rs.length-1)+'" aria-label="lacuna"></button>';}),bc=mistura(rs.concat(x.x[1])),us=rs.map(function(){return null;});
    h("Complete a frase",'<h2 class="enu fr">'+fr+'</h2>','<div class="banco">'+bc.map(function(w,i){return '<button data-i="'+i+'">'+esc(w)+'</button>';}).join("")+'</div>');
    var ls=$$(".lac",pal),bb=$$(".banco button",pal),p2=function(){ls.forEach(function(b,i){b.textContent=us[i]==null?"":bc[us[i]];b.classList.toggle("on",us[i]!=null);});bb.forEach(function(b,i){b.disabled=us.indexOf(i)>=0;});pronto(us.indexOf(null)<0);};
    ls.forEach(function(b,i){b.onclick=function(){us[i]=null;p2();};});bb.forEach(function(b,i){b.onclick=function(){var v=us.indexOf(null);if(v<0){if(us.length>1)return;v=0;}us[v]=i;p2();};});p2();
    R0.tecla=function(k){if(/^[1-9]$/.test(k)&&bb[k-1]&&!bb[k-1].disabled)bb[k-1].click();};
    R0.ver=function(){var ok=us.every(function(u,i){return bc[u]===rs[i];});ls.concat(bb).forEach(function(b){b.disabled=true;});ls.forEach(function(b,i){b.classList.add(bc[us[i]]===rs[i]?"certa":"errada");});return [ok,ok?x.x[2]:explica(x)];};
  }
  if(x.y==="e"){var pd=x.x[0].split(/[\[\]]/),sep=function(t){t=t.trim();return t?t.split(/\s+/):[];},cola=(/^[.,;:?!]+/.exec(pd[2])||[""])[0],alvo=sep(pd[0]).length,ped=sep(pd[0]).concat([pd[1]+cola],sep(pd[2].slice(cola.length))),mar=null;
    h("Ache o erro",'<h2 class="enu">Toque no trecho que está errado.</h2>','<p class="acha">'+ped.map(function(w,i){return '<button data-i="'+i+'" aria-pressed="false">'+esc(w)+'</button>';}).join(" ")+'</p>');
    var pb=$$(".acha button",pal);pb.forEach(function(b){b.onclick=function(){mar=+b.dataset.i;pb.forEach(function(y){y.setAttribute("aria-pressed",y===b);});pronto(true);};});
    R0.ver=function(){pb.forEach(function(b,i){b.disabled=true;if(i===alvo)b.classList.add("certa");else if(i===mar)b.classList.add("errada");});return [mar===alvo,"Certo: "+explica(x)];};
  }
  return R0;
}
function cabeca(sai,meio){return '<div class="st0"><a class="sair" href="'+sai+'" aria-label="Sair da partida">'+ic("x")+'</a>'+meio+'<span class="cbo" hidden></span><button class="sair smb" aria-pressed="'+!!S.som+'" aria-label="Som">'+ic(S.som?"som":"mudo")+'</button></div>';}
function ligaSom(el){$(".smb",el).onclick=function(e){e.stopPropagation();S.som=S.som?0:1;this.innerHTML=ic(S.som?"som":"mudo");this.setAttribute("aria-pressed",!!S.som);salva();som(1);};}
function rever(er){var v={};er=er.filter(function(x){return v[x.k]?false:(v[x.k]=1);});return er.length?'<details class="rvr"'+(er.length<4?" open":"")+'><summary>Para rever ('+er.length+')</summary><ul>'+er.map(function(x){return '<li><p>'+(x.nota||(x.y==="q"?x.q[0]+' <b>'+(typeof x.q[1]==="boolean"?(x.q[1]?"Certo":"Errado"):x.q[1][x.q[2]])+'.</b> ':"")+explica(x))+'</p><a href="'+hT(x.t)+'">'+x.t.t+'</a></li>';}).join("")+'</ul></details>':"";}
function telaFim(pal,pe,o){pal.innerHTML=L('<div class="fimS">'+(o.fig||siri(o.bom?"festa":"triste"))+'<h1>'+o.t+'</h1>'+(o.est!=null?'<p class="e3" role="img" aria-label="'+o.est+' de 3 estrelas">'+[1,2,3].map(function(i){return '<i class="'+(i<=o.est?"on":"")+'">'+ic("estrela")+'</i>';}).join("")+'</p>':"")+'<p>'+o.p+'</p><div class="placas">'+o.pl.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join("")+'</div></div>'+rever(o.er));
  pe.className="pe";pe.innerHTML="";o.b.forEach(function(x,i){var b=document.createElement("button");b.className="btn gd "+(i===o.b.length-1?"pri":"lim");b.textContent=x[0];b.onclick=function(){ir(x[1]);};pe.appendChild(b);});pe.lastChild.focus({preventScroll:true});scrollTo(0,0);if(o.bom){festa();som(2);}else som(0);lado();}

/* c: {ks, sai, vidas, chefe: matéria, hp, fim(r) devolve a tela final} */
function rodada(el,c){
  var fila=c.ks.map(function(k){return {x:exv(k),v:0};}),tot=c.hp||fila.length,ok=0,prim=0,resp=0,cb=0,mx=0,vd=c.vidas,er=[],p0=S.pts;
  document.body.classList.add("foco");solta=function(){document.body.classList.remove("foco");document.onkeydown=null;};
  el.innerHTML=L('<div class="ses'+(c.chefe?" chf":"")+'"'+(c.chefe?' style="--c:'+cor(c.chefe)+'"':"")+'>'+cabeca(c.sai,'<div class="pgs" role="progressbar" aria-label="'+(c.chefe?"Energia do chefão":"Progresso")+'"><i></i></div><span class="vds"></span>')+(c.chefe?'<div class="arena">'+banca(c.chefe)+'<p>A Banca de '+MATERIAS[c.chefe].n+'</p></div>':"")+'<div class="palco"></div><div class="pe" role="status"></div></div>');
  $(".sair",el).onclick=function(e){e.preventDefault();ir(c.sai);};ligaSom(el);
  var pal=$(".palco",el),pe=$(".pe",el),bp=$(".pgs i",el),V=$(".vds",el),CB=$(".cbo",el);
  function placar(){bp.style.width=100*(c.chefe?tot-ok:ok)/tot+"%";$(".pgs",el).setAttribute("aria-valuenow",Math.round(100*(c.chefe?tot-ok:ok)/tot));V.innerHTML=vd==null?"":'<span role="img" aria-label="'+pl(vd,"vida","vidas")+'">'+ic("vida")+'<b>'+vd+'</b></span>';CB.hidden=cb<3;CB.innerHTML=ic("fogo")+'<b>'+cb+'</b><small>× '+num(mult(cb))+'</small>';}
  function fim(perdeu){document.onkeydown=null;somaHoje("j");S.jg.n++;var r=c.fim({perdeu:perdeu,c:prim,n:resp,er:er.length,vd:vd});salva();r.bom=!perdeu;r.er=er;r.pl=[["+"+(S.pts-p0),"pontos"],[(resp?Math.round(100*prim/resp):100)+"%","de primeira"],[mx,"maior combo"]];$(".st0",el).style.visibility="hidden";if($(".arena",el))$(".arena",el).remove();telaFim(pal,pe,r);}
  function prox(){pe.className="pe";pe.innerHTML="";document.onkeydown=null;if(vd===0)return fim(true);if(ok>=tot||!fila.length)return fim(false);
    var o=fila.shift(),x=o.x,t,b=document.createElement("button"),feito1=false;scrollTo(0,0);b.className="btn gd pri";b.textContent="Verificar";b.disabled=true;
    var acaba=function(bom,msg){if(feito1)return;feito1=true;if(!o.v)resp++;
      if(bom){cb++;mx=Math.max(mx,cb);ok++;if(!o.v)prim++;}else{cb=0;er.push(x);if(vd!=null)vd--;if(!c.chefe)fila.push({x:x,v:o.v+1});}
      var g=jgR(x,bom,cb,o.v);placar();som(bom?1:0);lado();
      if(c.chefe){var z=$(".banca",el);z.classList.remove("dano","ri");void z.getBoundingClientRect();z.classList.add(bom?"dano":"ri");}
      if(!bom){V.classList.remove("treme");void V.offsetWidth;V.classList.add("treme");}
      pe.className="pe "+(bom?"bom":"ruim");pe.innerHTML='<div class="ret">'+siri(bom?"festa":"triste")+'<div><b>'+(bom?(cb>=3?cb+" seguidas":["Isso mesmo","Certo","Boa"][Math.floor(Math.random()*3)]):"Ainda não")+(g?' <span class="gn">+'+g+'</span>':"")+'</b><p>'+msg+'</p></div></div>';
      var n=document.createElement("button");n.className="btn gd "+(bom?"vd":"vm");n.textContent=vd===0?"Ver o resultado":"Continuar";n.onclick=prox;pe.appendChild(n);n.focus({preventScroll:true});};
    t=telaEx(pal,x,o.v,function(s){b.disabled=!s;},acaba);if(t.ver){b.onclick=function(){var r=t.ver();acaba(r[0],r[1]);};pe.appendChild(b);}
    document.onkeydown=function(e){if(feito1||e.ctrlKey||e.metaKey||e.altKey||!$("#busca").hidden)return;if(e.key==="Enter"&&!b.disabled&&b.isConnected&&document.activeElement!==b){e.preventDefault();b.click();}else if(t.tecla&&e.key.length===1)t.tecla(e.key.toUpperCase());};
  }
  placar();prox();
}

/* relâmpago: certo ou errado contra o relógio. As frases vêm das inéditas e das lacunas, com a palavra certa ou uma errada. */
function frases(){var o=[];TOPICOS.forEach(function(t){t.q.forEach(function(q,i){if(typeof q[1]==="boolean"&&q[0].length<210)o.push({k:t.id+"#"+i,t:t,y:"q",q:q,f:q[0],c:q[1]});});
  ((JOGO[t.id]||{}).lac||[]).forEach(function(l,i){if((l[0].match(/\{/g)||[]).length>1)return;var c=Math.random()<.5,w=l[1][Math.floor(Math.random()*l[1].length)];o.push({k:t.id+"~l"+i,t:t,y:"l",x:l,c:c,f:l[0].replace(/\{([^}]+)\}/,function(_,r){return "<b>"+esc(c?r:w)+"</b>";})});});});return mistura(o);}
function relampago(el){
  var l=frases(),i=-1,ok=0,n=0,cb=0,mx=0,er=[],p0=S.pts,res=TEMPO,iv=0,x,trava=true,sai="#/jogar";document.body.classList.add("foco");solta=function(){clearInterval(iv);clearTimeout(relampago.t);document.body.classList.remove("foco");document.onkeydown=null;};
  el.innerHTML=L('<div class="ses rel">'+cabeca(sai,'<div class="pgs"><i></i></div><b class="rlg" role="timer"></b>')+'<div class="palco"></div><div class="pe"></div></div>');$(".sair",el).onclick=function(e){e.preventDefault();ir(sai);};ligaSom(el);
  var pal=$(".palco",el),pe=$(".pe",el),CB=$(".cbo",el);
  function hora(){$(".rlg",el).textContent=Math.max(0,res);$(".pgs i",el).style.width=100*Math.max(0,res)/TEMPO+"%";$(".ses",el).classList.toggle("fimt",res<=10);}
  function acabou(){clearInterval(iv);clearTimeout(relampago.t);document.onkeydown=null;trava=true;var rc=S.jg.rec.r||0,nv=ok>rc;if(nv)S.jg.rec.r=ok;S.jg.n++;maxHoje("rl",ok);somaHoje("j");salva();$(".st0",el).style.visibility="hidden";
    telaFim(pal,pe,{bom:nv||ok>=10,t:nv?"Novo recorde":"Tempo esgotado",p:pl(ok,"acerto","acertos")+" em "+pl(n,"frase","frases")+". "+(nv?"Seu recorde anterior era "+rc+".":"Seu recorde é "+rc+"."),pl:[["+"+(S.pts-p0),"pontos"],[ok,"acertos"],[mx,"maior combo"]],er:er,b:[["Voltar","#/jogar"],["Jogar de novo","#/jogar/relampago"]]});}
  function prox(){if(res<=0)return acabou();i++;if(i>=l.length){l=frases();i=0;}x=l[i];pal.innerHTML='<div class="tela"><p class="rot">'+x.t.t+'</p><h2 class="enu">'+x.f+'</h2></div>';trava=false;}
  function resp(v){if(trava)return;trava=true;n++;var b=v===x.c;if(b){ok++;cb++;mx=Math.max(mx,cb);}else{cb=0;res-=3;er.push(x);}
    jgR(x,b,cb,0);som(b?1:0);hora();CB.hidden=cb<3;CB.innerHTML=ic("fogo")+'<b>'+cb+'</b><small>× '+num(mult(cb))+'</small>';$(".tela",pal).classList.add(b?"acerto":"erro");relampago.t=setTimeout(prox,b?260:700);}
  pal.innerHTML='<div class="tela fimS">'+siri("estuda")+'<h1>Relâmpago</h1><p>'+TEMPO+' segundos. Leia a frase e diga se está certa ou errada. Cada erro tira 3 segundos.</p><p class="m">No teclado: C para certo, E para errado.</p></div>';hora();
  var ini=document.createElement("button");ini.className="btn gd am";ini.textContent="Começar";ini.onclick=function(){pe.innerHTML='<button class="btn gd vm" data-v="0">Errado</button><button class="btn gd vd" data-v="1">Certo</button>';$$("button",pe).forEach(function(b){b.onclick=function(){resp(b.dataset.v==="1");};});document.onkeydown=function(e){var k=e.key.toUpperCase();if(e.ctrlKey||e.metaKey||e.repeat)return;if(k==="C"||e.key==="ArrowRight")resp(true);if(k==="E"||e.key==="ArrowLeft")resp(false);};prox();iv=setInterval(function(){res--;hora();if(res<=0&&!trava)acabou();},1000);};pe.appendChild(ini);ini.focus({preventScroll:true});
}
function placaMes(){var s=0,p=0;for(var i=0;i<7;i++){s+=+S.dias[mais(-i)]||0;p+=+S.dias[mais(-7-i)]||0;}return [s,p];}
function tresE(n){return '<span class="e3 mn" role="img" aria-label="'+n+' de 3 estrelas">'+[1,2,3].map(function(i){return '<i class="'+(i<=n?"on":"")+'">'+ic("estrela")+'</i>';}).join("")+'</span>';}

R.jogar=function(a,b){
  jgR.erros=false;var el=function(){main('<div id="ses"></div>');return $("#ses");},er=jgE();
  if(a==="partida"){tom("#8b6cff");return rodada(el(),{ks:mistao(12),vidas:VIDAS,sai:"#/jogar",fim:function(r){var w=!r.perdeu;if(w){S.jg.w=(S.jg.w||0)+1;if(r.vd>=3)soma1("v3");missoes();}return {t:w?(r.er?"Partida vencida":"Partida perfeita"):"Acabaram as vidas",p:w?"O que você errou volta amanhã em Corrigir erros.":"Veja abaixo o que derrubou você e tente outra vez.",b:[["Voltar","#/jogar"],["Jogar de novo","#/jogar/partida"]]};}});}
  if(a==="hoje"){if(S.dj[hoje()])return R.jogar();tom("#e0701a");return rodada(el(),{ks:doDia(),vidas:VIDAS,sai:"#/jogar",fim:function(r){var w=!r.perdeu;if(w){S.jg.w=(S.jg.w||0)+1;venceuHoje();}return {t:w?"Partida do dia vencida":"Acabaram as vidas",p:w?"Partidas do dia nesta semana: "+diasJogo()+". Com cinco, você ganha um bônus.":"A partida do dia continua aberta. Tente de novo, com outras perguntas.",b:w?[["Ver os desafios de hoje","#/jogar"]]:[["Voltar","#/jogar"],["Tentar de novo","#/jogar/hoje"]]};}});}
  if(a==="relampago"){tom("#ffd43b");return relampago(el());}
  if(a==="erros"&&er.length){tom("#ff7096");var l=er.sort(function(x,y){return ((S.jg.e[x]||{}).d||"")<((S.jg.e[y]||{}).d||"")?-1:1;}).slice(0,10);jgR.erros=true;return rodada(el(),{ks:mistura(l),vidas:null,sai:"#/jogar",fim:function(r){var f=jgE().length;return {t:"Erros revistos",p:f?"Ainda "+(f===1?"falta 1.":"faltam "+f+".")+" Cada um sai da lista com dois acertos de primeira, em rodadas diferentes.":"Sua lista de erros está vazia.",b:[["Voltar","#/jogar"]].concat(f?[["Mais uma rodada","#/jogar/erros"]]:[["Jogar uma partida","#/jogar/partida"]])};}});}
  if(MATERIAS[a]&&fases(a).length){tom(cor(a));var fs=fases(a),ab=abreChefe(a),mn=MATERIAS[a].n;
    if(b==="chefe"&&ab){var tk=[];fs.forEach(function(t){tk=tk.concat(exs(t.id));});return rodada(el(),{ks:sorteia(tk,14),vidas:3,chefe:a,hp:12,sai:"#/jogar/"+a,fim:function(r){var w=!r.perdeu,n=w?3-r.er:0;if(w){if(!est3(a,"chefe"))ganha("jc:"+a,100);S.jg.f[a+"/chefe"]=Math.max(n,est3(a,"chefe"));}return {fig:w?null:banca(a),est:n,t:w?"Você derrubou a Banca":"A Banca venceu desta vez",p:w?mn+" está dominada. O chefão continua aqui para a revanche.":"Reveja os erros abaixo e volte. As perguntas mudam a cada luta.",b:[["Voltar às fases","#/jogar/"+a],["Lutar de novo","#/jogar/"+a+"/chefe"]]};}});}
    var t=fs[b-1];if(t){return rodada(el(),{ks:sorteia(exs(t.id),10),vidas:VIDAS,sai:"#/jogar/"+a,fim:function(r){var w=!r.perdeu,n=w?(r.er===0?3:r.er<=2?2:1):0,px=fs.findIndex(function(z){return !(z===t?n:est3(a,z.id));});if(w){if(!est3(a,t.id))ganha("jf:"+t.id,PT.missao);S.jg.f[a+"/"+t.id]=Math.max(n,est3(a,t.id));if(n===3)soma1("e3");missoes();}
      return {est:n,t:w?(n===3?"Fase perfeita":"Fase concluída"):"Acabaram as vidas",p:t.t+(w?(n<3?". Sem nenhum erro, são três estrelas.":"."):". Uma leitura rápida da aula ajuda antes de tentar de novo."),b:w?[["Voltar às fases","#/jogar/"+a]].concat(px>=0?[["Próxima fase","#/jogar/"+a+"/"+(px+1)]]:abreChefe(a)&&!est3(a,"chefe")?[["Enfrentar o chefão","#/jogar/"+a+"/chefe"]]:[["Jogar de novo","#/jogar/"+a+"/"+b]]):[["Ler a aula","#/t/"+t.id],["Tentar de novo","#/jogar/"+a+"/"+b]]};}});}
    var at=fs.findIndex(function(z){return !est3(a,z.id);}),ce=est3(a,"chefe");
    main('<header class="topo"><p class="k"><a href="#/jogar">Jogar</a></p><h1>'+mn+'</h1><p>Cada fase é um tópico, com 10 desafios e '+VIDAS+' vidas. Passe por todas para abrir o chefão.</p></header><div class="mapa" style="--c:'+cor(a)+'">'+fs.map(function(z,i){var n=est3(a,z.id);return '<a class="fase'+(n?" ok":"")+(i===at?" at":"")+'" href="#/jogar/'+a+'/'+(i+1)+'"><span class="bl">'+(i+1)+'</span><b>'+z.t+'</b>'+tresE(n)+(i===at?'<span class="tag at">'+(i?"Próxima":"Comece aqui")+'</span>':"")+'</a>';}).join("")+'</div>'+
      '<section class="cx chefao'+(ab?"":" fx")+'" style="--c:'+cor(a)+'">'+banca(a)+'<div><h2>'+(ce?"Revanche contra a Banca":"Chefão: a Banca de "+mn)+'</h2><p>'+(ab?"Doze acertos derrubam a Banca. Você tem 3 vidas, e as perguntas misturam a matéria toda.":"Fechado. Falta passar por "+pl(fs.filter(function(z){return !est3(a,z.id);}).length,"fase","fases")+".")+'</p>'+(ce?tresE(ce):"")+(ab?'<a class="btn gd am" href="#/jogar/'+a+'/chefe">Enfrentar</a>':"")+'</div></section>');return;}
  tom("#8b6cff");var pm=placaMes(),ms=jgM(),tE=0,tF=0;ms.forEach(function(m){fases(m).forEach(function(t){tF+=3;tE+=est3(m,t.id);});tF+=3;tE+=est3(m,"chefe");});
  var rf=TOPICOS.slice().sort(function(x,y){return risco(y.id)-risco(x.id);}).slice(0,3);
  main('<header class="topo jgT"><div><h1>Jogar</h1><p>Perguntas rápidas, com vidas e combo. O jogo escolhe mais o que você erra e o que pesa no BACEN, e cada resposta conta em Onde melhorar.</p></div>'+siri("festa")+'</header>'+
  '<div class="hj2">'+cartaHoje()+'</div><h2>Jogar mais</h2><div class="modos"><a class="modo pa" href="#/jogar/partida"><span class="icm">'+ic("jogo")+'</span><b>Partida</b><span>12 desafios misturados e '+VIDAS+' vidas</span><i>Jogar agora</i></a><a class="modo re" href="#/jogar/relampago"><span class="icm">'+ic("raio")+'</span><b>Relâmpago</b><span>'+TEMPO+' segundos de certo ou errado</span><i>'+(S.jg.rec.r?"Recorde: "+pl(S.jg.rec.r,"acerto","acertos"):"Marque seu recorde")+'</i></a>'+
  (er.length?'<a class="modo er" href="#/jogar/erros"><span class="icm">'+ic("rev")+'</span><b>Corrigir erros</b><span>Só o que você errou, sem perder vida</span><i>'+pl(er.length,"erro na lista","erros na lista")+'</i></a>':'<div class="modo er vz"><span class="icm">'+ic("rev")+'</span><b>Corrigir erros</b><span>O que você errar no jogo aparece aqui</span><i>Lista vazia</i></div>')+'</div>'+
  '<div class="placar"><div><b>'+pm[0]+'</b><span>pontos em 7 dias'+(pm[1]?", "+pm[1]+" nos 7 anteriores":"")+'</span></div><div><b>'+S.jg.cb+'</b><span>maior combo</span></div><div><b>'+S.jg.n+'</b><span>'+(S.jg.n===1?"partida jogada":"partidas jogadas")+'</span></div><div><b>'+tE+'</b><span>de '+tF+' estrelas</span></div></div>'+
  '<h2>Fases por matéria</h2><div class="mundos">'+ms.map(function(m){var f=fases(m),n=f.filter(function(t){return est3(m,t.id);}).length,ce=est3(m,"chefe");return '<a class="mundo'+(ce?" ok":"")+'" href="#/jogar/'+m+'" '+mc(m)+'><span class="icm">'+ic(m)+'</span><span><b>'+MATERIAS[m].n+'</b><small>'+n+' de '+pl(f.length,"fase","fases")+(ce?", chefão vencido":n===f.length?", chefão aberto":"")+'</small></span>'+barra(n+(ce?1:0),f.length+1)+'</a>';}).join("")+'</div>'+
  '<h2>Onde um jogo rende mais agora</h2><p class="m">Pela sua taxa de erro e pelo peso no edital de 2027.</p>'+lista(rf.map(function(t){return t.id;}),function(i){return '<a class="btn mini lim" href="#/jogar/'+TP[i].m+'/'+(fases(TP[i].m).indexOf(TP[i])+1)+'">Jogar esta fase</a>';})+
  '<p class="m p">As perguntas do jogo foram escritas para este site. As de prova estão em <a href="#/caderno">Questões de prova</a>.</p>');
};

/* --- edital verticalizado --- */
R.edital=function(pf){pf=pf==="sc"?"sc":"id";var E=EDITAL27,ab=E.gerais.concat(E[pf]),ids={};ab.forEach(function(b){b.l=b.l||b.tp.filter(function(i){return TP[i];});b.l.forEach(function(i){ids[i]=1;});});
  var tt=0,dn=0;Object.keys(ids).forEach(function(i){dn+=dominio(i).n;tt+=4;});
  var bl=function(b,k){var f=b.l.filter(function(i){return S.est[i];}).length;
    return '<details class="cx edt" style="--c:'+(b.cor||"#eb6263")+'"'+(k<1?" open":"")+'><summary><span class="icm">'+ic(b.m||"seg")+'</span><span class="tit"><b>'+b.n+'</b><span class="m p">'+b.q+' questões, '+f+' de '+pl(b.l.length,"tópico estudado","tópicos estudados")+'</span></span>'+barra(f,b.l.length)+'</summary>'+(b.d?'<p class="m p edd">O edital cita: '+b.d+'</p>':"")+(b.falta?'<p class="m p edd">Ainda sem aula própria aqui: '+b.falta+'.</p>':"")+(b.prep?'<p class="m p edd">'+pl(b.prep,"aula nova deste bloco está","aulas novas deste bloco estão")+' em preparação.</p>':"")+(b.l.length?'<div class="rol"><table><thead><tr><th>Assunto</th><th>Domínio</th><th class="num">Inéditas</th><th class="num">Prova</th><th class="num">Acerto</th><th>Revisão</th></tr></thead><tbody>'+
      b.l.map(function(i){var t=TP[i],d=dominio(i),q=t.q.filter(function(_,k){var r=S.q[i+"#"+k];return r&&!r.err;}).length,e=S.est[i];return '<tr><td><label class="ck"><input type="checkbox" data-t="'+i+'"'+(e?" checked":"")+' aria-label="Estudado: '+t.t+'"><span><a href="#/t/'+i+'">'+t.t+'</a></span></label></td><td>'+estrelas(d.n)+'</td><td class="num">'+q+'/'+t.q.length+'</td><td class="num">'+d.pf+'/'+d.pt+'</td><td class="num">'+(d.pf?Math.round(100*d.pa/d.pf)+"%":"-")+'</td><td>'+(e?(e.p<=hoje()?'<a href="#/revisoes">hoje</a>':br(e.p)):"-")+'</td></tr>';}).join("")+'</tbody></table></div>':"")+'</details>';};
  main(topo("","Edital verticalizado","O programa do edital de 2027, bloco por bloco, com o que falta em cada um. Conferido com o Anexo I em 28/12/2026.")+
  '<div class="chips" role="group" aria-label="Perfil"><a class="chip"'+(pf==="id"?' aria-current="true"':"")+' href="#/edital">Inteligência de Dados</a><a class="chip"'+(pf==="sc"?' aria-current="true"':"")+' href="#/edital/sc">Segurança Cibernética</a></div>'+
  (pf==="sc"?'<div class="nota"><b>Só para comparar.</b> A trilha, os pesos e o cronograma do site seguem Inteligência de Dados. Neste perfil, vários assuntos ainda não têm aula própria.</div>':"")+
  '<div class="cx geral"><b>'+Math.round(100*dn/tt)+'%</b><div><p>dos tópicos do site dominados neste perfil</p>'+barra(dn,tt)+'</div></div>'+
  '<h2>Conhecimentos gerais, 30 questões</h2><p class="m p">Iguais para os quatro perfis. É preciso acertar 15.</p>'+E.gerais.map(bl).join("")+
  '<h2>Conhecimentos específicos, 60 questões</h2><p class="m p">É preciso acertar 30. A discursiva também sai daqui.</p>'+E[pf].map(function(b,k){return bl(b,k+1);}).join("")+
  '<p class="m p">As quatro marcas de domínio são: conteúdo estudado, cartões lembrados, 75% das inéditas certas e 70% de acerto em pelo menos 5 questões de prova. Um tópico pode servir a mais de um bloco.</p><p><a href="#/materias/todas/C">Ver os assuntos que ficaram fora do edital</a></p>');
  $$("[data-t]").forEach(function(c){c.onchange=function(){estuda(c.dataset.t,c.checked);var ab=$$(".edt").map(function(d){return d.open;});refaz();$$(".edt").forEach(function(d,i){d.open=ab[i];});};});};

/* --- desempenho --- */
function calor(){var h=dt(hoje()),ini=-(h.getDay()+25*7),s="";for(var i=0;i<26*7;i++){var d=mais(ini+i);if(d>hoje())break;var v=+S.dias[d]||0;s+='<i class="q'+(v?v<S.meta/2?1:v<S.meta?2:v<S.meta*2?3:4:0)+'" data-d="'+br(d)+": "+(v?pl(v,"ponto","pontos"):"sem estudo")+'"></i>';}return '<div class="calor" role="img" aria-label="Pontos por dia nas últimas 26 semanas">'+s+'</div>';}
R.desempenho=function(){var a=acertoCT(),nv=nivel(),ds=[],mx=S.meta;for(var i=13;i>=0;i--){var d=mais(-i);ds.push([d,+S.dias[d]||0]);mx=Math.max(mx,+S.dias[d]||0);}
  var ms=porPeso(materias("B")).map(function(m){return {m:m,r:acertoCT(m)};}),fr=TOPICOS.map(function(t){var x=dominio(t.id);return {t:t.id,n:x.pf,p:x.pf?x.pa/x.pf:0};}).filter(function(x){return x.n>=3;}).sort(function(x,y){return x.p-y.p;});
  main(topo("","Seu desempenho","Pontos medem o ritmo. O que aprova é o acerto nas questões de prova.")+
  '<div class="nums"><div><b>'+(a.n?Math.round(100*a.a/a.n)+"%":"-")+'</b><span>de acerto em questões de prova</span></div><div><b>'+a.n+'</b><span>questões de prova feitas</span></div><div><b>'+sequencia()+'</b><span>dias seguidos, recorde '+melhorSeq()+'</span></div><div><b>'+S.pts+'</b><span>pontos, nível '+nv.n+'. Faltam '+(nv.ate-S.pts)+' para o próximo</span></div></div>'+
  '<h2>Últimos 14 dias</h2><div class="cx"><div class="dias14" style="--meta:'+100*S.meta/mx+'%">'+ds.map(function(x){return '<div data-d="'+br(x[0])+': '+x[1]+' pontos"><i style="height:'+(x[1]?Math.max(3,100*x[1]/mx):0)+'%" class="'+(x[1]>=S.meta?"on":"")+'"></i><span>'+x[0].slice(8)+'</span></div>';}).join("")+'<em>meta '+S.meta+'</em></div></div>'+
  '<h2>Constância</h2><div class="cx">'+calor()+'</div>'+
  '<p class="lin"><a class="btn pri" href="#/reforco">Ver onde melhorar</a></p><h2>Acerto por matéria</h2><div class="cx">'+ms.map(function(x){var p=x.r.n?Math.round(100*x.r.a/x.r.n):0;return '<a class="hb" '+mc(x.m)+' href="#/materias/'+x.m+'"><span>'+MATERIAS[x.m].n+'</span><div><i style="width:'+p+'%"></i></div><b>'+(x.r.n?p+"%":"-")+'</b></a>';}).join("")+'<p class="m p" style="margin-top:12px">Só questões de prova. Matéria sem resposta aparece com traço.</p></div>'+
  (fr.length?'<div class="g g2"><section><h2>Mais difíceis para você</h2>'+lista(fr.slice(0,6).map(function(x){return x.t;}),pct)+'</section><section><h2>Mais fáceis para você</h2>'+lista(fr.slice(-6).reverse().map(function(x){return x.t;}),pct)+'</section></div>':'<div class="cx chama">'+siri("estuda")+'<div><h3>Falta dado para apontar seus pontos fracos</h3><p class="m">Faça pelo menos 3 questões de prova de um assunto.</p><a class="btn pri" href="#/caderno">Resolver questões</a></div></div>'));
  function pct(i){var x=dominio(i);return '<b>'+Math.round(100*x.pa/x.pf)+'%</b><span class="m p">de '+x.pf+'</span>';}};
R.conquistas=function(){var nv=nivel(),l=CONQ.map(function(c){var v=c[2]();return {c:c,v:Math.min(v[0],v[1]),n:v[1]};}),g=l.filter(function(x){return x.v>=x.n;}).length;tom("#ffd43b");
  main('<header class="cx niv0">'+siri("festa")+'<div><p class="m">Nível '+nv.n+'</p><h1>'+nv.nome+'</h1>'+barra(S.pts-nv.de,nv.ate-nv.de)+'<p>'+S.pts+' pontos. Faltam '+(nv.ate-S.pts)+' para '+(NIV[nv.n]||"o nível "+(nv.n+1))+'.</p></div></header><h2>Conquistas, '+g+' de '+l.length+'</h2><div class="conqs">'+l.map(function(x){var c=x.c,ok=x.v>=x.n;return '<div class="cq'+(ok?" ok":"")+'" style="--c:'+c[4]+'"><svg viewBox="0 0 80 88" aria-hidden="true"><path class="h0" d="M40 6L74 25V63L40 84 6 63V25z"/><path class="h1" d="M40 2L74 21V59L40 80 6 59V21z"/><g transform="translate(22 23) scale(1.500)"><path class="hi" d="'+IC[c[3]]+'"/></g></svg><h3>'+c[0]+'</h3><p class="m p">'+c[1]+'</p>'+(ok?'<b class="okt">Conquistada</b>':barra(x.v,x.n)+'<span class="m p">'+x.v+' de '+x.n+'</span>')+'</div>';}).join("")+'</div>'+
  '<h2>Como você ganha pontos</h2><div class="cx"><table><tbody>'+[["Estudar um tópico",PT.topico],["Revisar um tópico no dia certo",PT.revisao],["Acertar uma questão inédita",PT.certa],["Acertar no jogo, antes do bônus de combo",PT.certa],["Acertar uma questão de prova",PT.prova],["Lembrar um cartão",PT.cartao],["Corrigir uma prova inteira",PT.simulado],["Concluir uma discursiva",PT.disc],["Tirar um assunto do reforço",PT.reforco],["Vencer a partida do dia",PT.hoje],["Completar o dia, com os três desafios",PT.bau],["Vencer 5 partidas do dia na semana",PT.semana],["Escrever o parágrafo do dia",PT.paragrafo],["Concluir uma etapa de escrita",PT.etapa]].map(function(x){return '<tr><td>'+x[0]+'</td><td class="num"><b>+'+x[1]+'</b></td></tr>';}).join("")+'</tbody></table></div>');};
function porPeso(l){var p=CONCURSOS.bacen.pesos;return l.slice().sort(function(a,b){return (p[b]||0)-(p[a]||0);});}

/* --- concursos previstos --- */
function agenda(){var o=[];PREVISTOS.perto.forEach(function(c){c.datas.forEach(function(d){if(d[0]>=hoje())o.push({d:d[0],t:d[1],c:c});});});return o.sort(function(a,b){return a.d<b.d?-1:1;});}
function linhaAg(x){var f=faltam(x.d);return '<li style="--c:'+x.c.cor+'"><span class="dia"><b>'+x.d.slice(8)+'</b>'+MES[+x.d.slice(5,7)-1].slice(0,3)+'</span><span><b>'+x.c.n+'</b><span class="m">'+x.t+'</span></span><span class="falta">'+(f===0?"hoje":f===1?"amanhã":"em "+f+" dias")+'</span></li>';}
R.previstos=function(){var P=PREVISTOS;tom("#8be9fd");
  main(topo("Concursos","Concursos de TI previstos","Em destaque, os que têm edital publicado ou previsto, prova possível em Recife e salário inicial de R$ 15 mil ou mais. Conferido em "+br(P.verificadoEm)+".")+
  '<div class="prevs">'+P.perto.map(function(c,i){var px=c.datas.filter(function(d){return d[0]>=hoje();})[0];
    return '<article class="cx prev'+(i?"":" um")+'" style="--c:'+c.cor+'"><header><span class="sigla">'+c.sig+'</span><div><h2>'+c.n+'</h2><p class="m p">'+c.alvo+'</p></div></header>'+(px?'<p class="conta"><b>'+faltam(px[0])+'</b><span>'+(faltam(px[0])===1?"dia":"dias")+' até '+br(px[0])+'<br>'+px[1]+'</span></p>':"")+
    '<p class="rec">'+ic("loc")+'<span>'+c.recifeT+'</span></p><dl><dt>Situação</dt><dd>'+c.situacao+'</dd><dt>Banca</dt><dd>'+c.banca+'</dd><dt>Vagas</dt><dd>'+c.vagas+'</dd><dt>Requisito</dt><dd>'+c.requisito+'</dd><dt>Salário</dt><dd>'+c.salario+'</dd><dt>Taxa</dt><dd>'+c.taxa+'</dd></dl><p class="lin">'+(c.rota?'<a class="btn pri" href="'+c.rota+'">Ver a prova</a>':"")+'<a class="btn lim" target="_blank" rel="noopener" href="'+c.fonte+'">Abrir a fonte</a></p></article>';}).join("")+'</div>'+
  '<h2>Agenda</h2><ul class="agenda">'+agenda().map(linhaAg).join("")+'</ul>'+
  '<h2>Podem sair em 2027, mas ainda sem autorização</h2><p class="m p">Só há pedido ou expectativa. Taxa, requisito e cidade são da última edição e podem mudar. Por isso, não mudam seu plano agora.</p><div class="g g2">'+P.semData.map(function(c){return '<article class="cx sd"><div class="lin entre"><h3>'+c.n+'</h3><span class="tag '+(c.rec===1?"ok":"")+'">'+(c.rec===1?"Recife na última":c.rec===2?"Recife provável":"Recife não confirmado")+'</span></div><p>'+c.sit+'</p><dl><dt>Salário inicial</dt><dd><b>'+c.sal+'</b></dd><dt>Prova</dt><dd>'+c.prova+'</dd><dt>Requisito</dt><dd>'+c.req+'</dd></dl><p class="p">'+c.f.map(function(u,i){return link(u,c.f.length>1?"Fonte "+(i+1):"Fonte");}).join(" &nbsp; ")+'</p></article>';}).join("")+'</div>'+
  '<details class="cx" style="margin-top:28px"><summary>Fora desta lista ('+P.fora.length+')</summary><ul class="lista" style="margin-top:10px">'+P.fora.map(function(c){return '<li><span><b>'+c[0]+'</b>. '+c[1]+'.</span>'+(c[2]?link(c[2],"Fonte"):"")+'</li>';}).join("")+'</ul></details>');};
function materias(a){return Object.keys(MATERIAS).filter(function(m){return !MATERIAS[m].fora&&TOPICOS.some(function(t){return t.m===m&&doAlvo(t,a);});});}
function cartaoMat(m){var l=DOBC.filter(function(t){return t.m===m;}),f=l.filter(function(t){return S.est[t.id];}).length,p=CONCURSOS.bacen.pesos[m];
  return '<a class="cx mat" '+mc(m)+' href="#/materias/'+m+'"><span class="peso">'+(p?'cerca de <b>'+p+'</b> '+(p===1?"questão":"questões"):"fora do edital")+'</span><h3>'+MATERIAS[m].n+'</h3><p class="m p">'+MATERIAS[m].s+'</p><span class="m p">'+f+' de '+l.length+' tópicos</span>'+barra(f,l.length)+'</a>';}
/* mapa de blocos: área proporcional ao número de itens */
function blocos(it,W,H){var tot=it.reduce(function(s,x){return s+x.v;},0),o=[],x=0,y=0,w=W,h=H,r=it.map(function(z){return {k:z.k,a:z.v*W*H/tot};}),l=[];
  var pior=function(l,d){var s=l.reduce(function(t,z){return t+z.a;},0);return Math.max.apply(0,l.map(function(z){return Math.max(d*d*z.a/(s*s),s*s/(d*d*z.a));}));};
  var poe=function(l){var s=l.reduce(function(t,z){return t+z.a;},0),dt=w>=h,g=s/(dt?h:w),q=0;l.forEach(function(z){var u=z.a/g;o.push(dt?{k:z.k,x:x,y:y+q,w:g,h:u}:{k:z.k,x:x+q,y:y,w:u,h:g});q+=u;});if(dt){x+=g;w-=g;}else{y+=g;h-=g;}};
  while(r.length){var d=Math.min(w,h);if(!l.length||pior(l.concat(r[0]),d)<=pior(l,d))l.push(r.shift());else{poe(l);l=[];}}if(l.length)poe(l);return o;}
function detalhe(tit,c,n,tot,ts,cnt,un,q){var mx=Math.max.apply(0,ts.map(function(i){return cnt[i]||0;}).concat(1));
  return '<div class="det" style="--c:'+c+'"><h3>'+tit+'</h3><p class="grande"><b>'+n+'</b> de '+tot+' '+un+', '+num(100*n/tot)+'%</p>'+(ts.length?'<p class="m p">'+q+'</p>'+ts.map(function(i){return '<a class="tb" href="#/t/'+i+'"><span>'+TP[i].t+(S.est[i]?' <em>estudado</em>':"")+'</span><b>'+(cnt[i]||0)+'</b><i style="width:'+100*(cnt[i]||0)/mx+'%"></i></a>';}).join(""):'<p class="m">Sem tópico próprio aqui.</p>')+'</div>';}
var bcSel="por";
R.bacen=function(){var c=CONCURSOS.bacen,E=EDITAL27,ks=E.gerais.concat(E.id).slice().sort(function(a,b){return b.q-a.q;}),BK={},f=DOBC.filter(function(t){return S.est[t.id];}).length,d=faltam(c.prova),cn=conta(dB("FGV")).t;ks.forEach(function(b){BK[b.k]=b;});
  main(topo(c.papel,c.completo,c.cargo+". Banca: "+c.banca)+'<div class="nota"><b>Situação em '+br(c.verificadoEm)+'.</b> '+c.situacao+' '+c.aviso+'</div>'+
  '<div class="prova24"><div><b>'+(d>0?d:0)+'</b><span>dias até a prova, em '+br(c.prova)+'</span></div><div><b>90</b><span>questões de 5 alternativas</span></div><div><b>0</b><span>de desconto por erro</span></div><div><b>2</b><span>discursivas de até 30 linhas</span></div></div><div class="cx rec2">'+ic("loc")+'<p>'+c.local+'</p></div><h2>Como é a prova</h2><div class="rol"><table>'+c.formato.concat([["Taxa",c.taxa]]).map(function(x){return '<tr><th scope="row" style="width:190px">'+x[0]+'</th><td>'+x[1]+'</td></tr>';}).join("")+'</table></div>'+
  '<h2 id="peso">Peso de cada bloco</h2><p class="m p">O tamanho do bloco é o número de questões, de um total de 90. Clique em um bloco para ver os assuntos.</p><div class="pesos"><div class="tree" id="tree"></div><div id="det"></div></div><p class="m p">Fonte: '+c.pesoFonte+'. O número por bloco é do edital. A ligação de cada bloco com as aulas é nossa.</p>'+
  '<h2>Vale chutar?</h2><p style="max-width:66ch">Sim. O edital não prevê desconto por erro, então questão em branco só perde. Quem chuta entre 5 alternativas acerta 20% em média. Se eliminar duas, passa a 33%. Reserve os últimos 10 minutos para não deixar nada vazio no cartão.</p>'+
  '<h2>Seu progresso</h2><div class="cx"><p>'+f+' de '+DOBC.length+' tópicos do edital estudados.</p>'+barra(f,DOBC.length)+'<p style="margin-top:18px" class="lin"><a class="btn pri" href="#/edital">Ver o edital por bloco</a><a class="btn lim" href="#/provas">Provas anteriores</a></p></div>'+
  '<h2>Links</h2><ul>'+c.links.map(function(x){return '<li>'+link(x[1],x[0])+'</li>';}).join("")+'</ul>');
  var tr=$("#tree"),mostra=function(k){bcSel=k;$$("[data-m]",tr).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===k);});var b=BK[k];
    $("#det").innerHTML=L(detalhe(b.n,b.cor,b.q,90,b.l.slice().sort(function(x,y){return (cn[y]||0)-(cn[x]||0);}),cn,"questões","Vezes em que cada assunto caiu nas provas da FGV deste site.")+(b.prep?'<p class="m p">'+pl(b.prep,"aula nova está","aulas novas estão")+' em preparação.</p>':""));};
  var des=function(){var W=tr.clientWidth,H=W<560?W*1.25:Math.min(660,Math.max(400,W*.66));tr.style.height=H+"px";tr.innerHTML=blocos(ks.map(function(b){return {k:b.k,v:b.q};}),W,H).map(function(b){var x=BK[b.k],pq=b.w<150||b.h<90;return '<button'+(pq?' class="pq"':"")+' data-m="'+b.k+'" style="left:'+b.x+'px;top:'+b.y+'px;width:'+b.w+'px;height:'+b.h+'px;--c:'+x.cor+'" aria-label="'+x.n+', '+x.q+' questões"><b>'+x.q+'</b><span>'+(x.c||x.n)+'</span></button>';}).join("");mostra(bcSel);};
  des();tr.onclick=function(e){var b=e.target.closest("[data-m]");if(b){mostra(b.dataset.m);if(innerWidth<900)$("#det").scrollIntoView({block:"nearest"});}};
  var lg=innerWidth,rs=function(){if(innerWidth!==lg){lg=innerWidth;des();}};addEventListener("resize",rs);solta=function(){removeEventListener("resize",rs);};};

/* --- o que mais cai --- */
var DEZ=PROVAS.filter(function(p){return p.ano>=2014&&p.ano<=2024;}).map(function(p){return p.id;});
function dB(b){return PROVAS.filter(function(p){return p.banca===b;}).map(function(p){return p.id;});}
var CONJ=[["bacen24","BACEN 2024",["bacen24"]],["quadrix","Conselhos, Quadrix (4 provas)",["cremese25","cfbio25","crosp25","crfpr26"]],["fgv","FGV ("+dB("FGV").length+" provas)",dB("FGV")],["ceb","Cebraspe ("+dB("Cebraspe").length+" provas)",dB("Cebraspe")],["anos","2014 a 2024 ("+DEZ.length+" provas)",DEZ]];
var GR=[["Português","#338ced",["por"]],["Infraestrutura","#e76624",["inf"]],["Dados e IA","#00a888",["bd","dad","est","viz","dec"]],["Economia","#d28e05",["eco"]],["Inglês","#d28e05",["ing"]],["Direito e legislação","#e24d8b",["adm","con","leg"]],["Lógica","#0aac23",["log"]],["Engenharia de software","#9887ef",["eng"]],["Segurança","#eb6263",["seg"]],["Outras","#8088a5",["ges","ati","out"]]];
var GT=[["Infraestrutura","#e76624",["inf"]],["Ciência de dados e IA","#00a888",["dad","est","viz","dec"]],["Banco de dados","#d28e05",["bd"]],["Gestão de TI","#e24d8b",["ges"]],["Engenharia de software","#9887ef",["eng"]],["Segurança","#eb6263",["seg"]]];
var TI=["inf","dad","est","viz","dec","bd","ges","eng","seg"], rx={c:"bacen24",v:"tudo",g:""};
function conta(ids){var m={},t={},n=0;ids.forEach(function(i){var p=PV[i];p.gab.forEach(function(_,k){n++;var d=p.disc[k+1];m[d]=(m[d]||0)+1;var x=p.top[k+1];if(x)t[x]=(t[x]||0)+1;});});return {m:m,t:t,n:n};}
function pizza(f,tot){var cx=210,cy=170,r=118,a=-Math.PI/2,o="",P=function(g,z){return (cx+z*Math.cos(g)).toFixed(1)+" "+(cy+z*Math.sin(g)).toFixed(1);};
  f.forEach(function(s){var b=a+2*Math.PI*s.n/tot,md=(a+b)/2,pc=100*s.n/tot;
    o+='<path tabindex="0" role="button" aria-label="'+s.g+', '+pl(s.n,"questão","questões")+'" class="'+(s.g===rx.g?"sel":"")+'" data-g="'+s.g+'" fill="'+s.c+'" data-d="'+s.g+': '+pl(s.n,"questão","questões")+' ('+num(pc)+'%)" d="M'+cx+" "+cy+"L"+P(a,r)+"A"+r+" "+r+" 0 "+(b-a>Math.PI?1:0)+" 1 "+P(b,r)+'Z"/>';
    if(pc>=4.5){var q=P(md,r+17).split(" "),c=Math.cos(md),an=c>.2?"start":c<-.2?"end":"middle",y=+q[1]+(Math.sin(md)>.6?10:Math.sin(md)<-.6?-8:3);
      o+='<text x="'+q[0]+'" y="'+y+'" text-anchor="'+an+'">'+Math.round(pc)+'%</text>'+(function(){var w=s.g.split(" "),l=s.g.length>14?[w[0],w.slice(1).join(" ")]:[s.g];return l.map(function(z,i){return '<text class="s" x="'+q[0]+'" y="'+(y+14+i*13)+'" text-anchor="'+an+'">'+z+'</text>';}).join("");})();}
    a=b;});
  return '<svg viewBox="-20 0 460 350" role="img" aria-label="Gráfico de pizza. '+f.map(function(s){return s.g+" "+Math.round(100*s.n/tot)+"%";}).join(", ")+'">'+o+'</svg>';}
R.raiox=function(){
  var cj=CONJ.concat(PROVAS.filter(function(p){return p.id!=="bacen24";}).map(function(p){return [p.id,p.nome,[p.id]];}));
  var c=cj.filter(function(x){return x[0]===rx.c;})[0],k=conta(c[2]),so=rx.v==="ti";
  var f=(so?GT:GR).map(function(g){return {g:g[0],c:g[1],m:g[2],n:g[2].reduce(function(s,m){return s+(k.m[m]||0);},0)};}).filter(function(s){return s.n;});
  var tot=f.reduce(function(s,x){return s+x.n;},0),leg=f.slice().sort(function(a,b){return (a.g==="Outras")-(b.g==="Outras")||b.n-a.n;});
  var tops=Object.keys(k.t).filter(function(i){return !so||TI.indexOf(TP[i].m)>=0;}).sort(function(a,b){return k.t[b]-k.t[a];}),mx=k.t[tops[0]],sem=k.n-Object.keys(k.t).reduce(function(s,i){return s+k.t[i];},0);
  if(!f.some(function(z){return z.g===rx.g;}))rx.g=leg[0].g;var sg=f.filter(function(z){return z.g===rx.g;})[0];tom(sg.c);
  main(topo("Raio-x","O que mais cai na prova","Contagem feita item por item nas provas reais. Escolha o conjunto de provas e o recorte.")+
  '<div id="rx-c">'+chips("Provas",CONJ.map(function(x){return [x[0],x[1]];}),rx.c)+'<label class="f" style="margin-top:14px;max-width:420px">Ou uma prova só<select id="rx-p"><option value="">Escolha</option>'+cj.slice(CONJ.length).map(function(x){return '<option value="'+x[0]+'"'+(x[0]===rx.c?" selected":"")+'>'+x[1]+'</option>';}).join("")+'</select></label></div><div id="rx-v" style="margin:12px 0 22px">'+chips("Recorte",[["tudo","Prova inteira"],["ti","Só TI"]],rx.v)+'</div>'+
  '<section class="pizza"><div>'+pizza(f,tot)+'<p class="m p" style="text-align:center">'+c[1]+', '+tot+' questões. Clique em uma fatia.</p></div><div><div class="legb">'+leg.map(function(z){return '<button data-g="'+z.g+'" aria-pressed="'+(z.g===rx.g)+'"><i style="background:'+z.c+'"></i>'+z.g+' <b>'+num(100*z.n/tot)+'%</b></button>';}).join("")+'</div>'+detalhe(sg.g,sg.c,sg.n,tot,tops.filter(function(i){return sg.m.indexOf(TP[i].m)>=0;}).slice(0,8),k.t,"questões","Questões por assunto")+'</div></section>'+(rx.c==="anos"?'<p class="m p" style="margin-top:14px">SEDF 2017 e Ministério da Economia 2020 entram só com a parte específica. Para comparar anos, use o recorte Só TI.</p>':"")+
  '<h2>Assuntos mais cobrados</h2><p class="m p">Número de questões por assunto. Clique para estudar.</p><div class="cx">'+tops.slice(0,15).map(function(i){return '<a class="hb" '+mc(TP[i].m)+' href="#/t/'+i+'" data-d="'+TP[i].t+': '+pl(k.t[i],"questão","questões")+'"><span>'+TP[i].t+'</span><div><i style="width:'+100*k.t[i]/mx+'%"></i></div><b>'+k.t[i]+'</b></a>';}).join("")+'</div>'+
  (tops.length>15?'<details class="fc"><summary>Ver os outros '+(tops.length-15)+' assuntos em tabela</summary><table><tr><th>Assunto</th><th class="num">Questões</th></tr>'+tops.slice(15).map(function(i){return '<tr><td><a href="#/t/'+i+'">'+TP[i].t+'</a></td><td class="num">'+k.t[i]+'</td></tr>';}).join("")+'</table></details>':"")+
  '<h2>De onde vêm os números</h2><ul>'+c[2].map(function(i){var p=PV[i];return '<li>'+p.nome+', '+p.banca+': '+link(p.pdf,"caderno de prova")+' e '+link(p.fonte,"gabarito")+'</li>';}).join("")+'</ul><p class="m" style="max-width:70ch">A separação por matéria segue os blocos da prova. A separação por assunto foi feita por leitura automática do caderno e é aproximada. '+(rx.c==="bacen24"?"Os totais por matéria do BACEN batem com o edital de 2024. ":"")+(sem?pl(sem,"questão ficou","questões ficaram")+" sem assunto, por tratar de tema fora do BACEN ou sem tópico próprio aqui. ":"")+'Questões anuladas entram na conta, porque o assunto foi cobrado.</p>');
  $(".pizza").onclick=function(e){var b=e.target.closest("[data-g]");if(b){rx.g=b.dataset.g;refaz();}};
  $(".pizza").onkeydown=function(e){if((e.key==="Enter"||e.key===" ")&&e.target.tagName==="path"){e.preventDefault();rx.g=e.target.dataset.g;refaz();var x=$('path[data-g="'+rx.g+'"]');if(x)x.focus();}};
  $("#rx-c").onclick=function(e){var b=e.target.closest("[data-chip]");if(b){rx.c=b.dataset.chip;refaz();}};
  $("#rx-p").onchange=function(){if(this.value){rx.c=this.value;refaz();}};
  $("#rx-v").onclick=function(e){var b=e.target.closest("[data-chip]");if(b){rx.v=b.dataset.chip;refaz();}};
};
function refaz(){var y=scrollY,f=document.activeElement&&document.activeElement.dataset.chip;rota(true);scrollTo(0,y);if(f){var b=$('[data-chip="'+f+'"]');if(b)b.focus({preventScroll:true});}}

/* --- matérias e tópico --- */
var PRI=["","Prioridade alta","Prioridade média","Prioridade baixa"];
var CNT=conta(PROVAS.map(function(p){return p.id;})).t;
R.materias=function(m,a){
  if(!MATERIAS[m]||MATERIAS[m].fora)m="";
  if(m){tom(cor(m));var l=TOPICOS.filter(function(t){return t.m===m;}).sort(function(p,q){return (p.c==="C")-(q.c==="C")||p.p-q.p;}),b=l.filter(function(t){return t.c!=="C";}),f=l.filter(function(t){return S.est[t.id];}).length,ps=CONCURSOS.bacen.pesos[m],mx=Math.max.apply(0,l.map(function(t){return CNT[t.id]||0;}).concat(1)),px=l.filter(function(t){return !S.est[t.id];})[0];px=porNivel(m,l).filter(function(t){return dominio(t.id).n<4;})[0];
    return main('<header class="topo capa" '+mc(m)+'><p class="k"><a href="#/materias">Matérias</a></p><h1>'+MATERIAS[m].n+'</h1><p>'+MATERIAS[m].s+'.</p><div class="prova24"><div><b>'+(ps||0)+'</b><span>questões esperadas na prova</span></div><div><b>'+f+'<small>/'+l.length+'</small></b><span>tópicos estudados</span></div><div><b>'+l.reduce(function(s,t){return s+(CNT[t.id]||0);},0)+'</b><span>questões de prova separadas</span></div></div>'+(px?'<p class="lin"><a class="btn pri gd" href="'+passoT(px.id)[1]+'">'+(f?"Continuar":"Começar")+': '+px.t+', '+passoT(px.id)[0]+'</a></p>':"")+'</header>'+niveis(m,l,mx));}
  a=a==="C"?a:"B";var ms=porPeso(materias(a)).filter(function(x){return a!=="C"||TOPICOS.some(function(t){return t.m===x&&t.c==="C";});});
  main(topo("Estudar","Mapa das matérias",a==="C"?"Estes tópicos não estão no edital de 2027, no perfil Inteligência de Dados. Servem para outros concursos de TI.":"Da matéria que mais pesa no edital de 2027 para a que menos pesa. Clique em um assunto para estudar ou na matéria para ver tudo dela.")+
  '<div class="lin entre"><div class="chips" role="group" aria-label="Programa">'+[["B","No edital",""],["C","Fora do edital","/todas/C"]].map(function(x){return '<a class="chip"'+(x[0]===a?' aria-current="true"':"")+' href="#/materias'+x[2]+'">'+x[1]+'</a>';}).join("")+'</div><p class="m p legm"><span class="c1">prioridade alta</span><span class="c2">média ou baixa</span><span class="c3">estudado</span></p></div>'+
  '<div class="trilha">'+ms.map(function(x){var l=TOPICOS.filter(function(t){return t.m===x&&(a==="C"?t.c==="C":t.c!=="C");}).sort(function(p,q){return p.p-q.p;}),f=l.filter(function(t){return S.est[t.id];}).length;
    return '<section '+mc(x)+'><a class="marco" href="#/materias/'+x+'"><h2>'+MATERIAS[x].n+'</h2><span>'+(a==="B"?"cerca de "+pl(CONCURSOS.bacen.pesos[x]||0,"questão","questões"):pl(l.length,"tópico","tópicos"))+'</span>'+barra(f,l.length)+'</a><div class="folhas">'+l.map(function(t){return '<a class="fl p'+t.p+(S.est[t.id]?" ok":"")+'" href="#/t/'+t.id+'"><b>'+t.t+'</b><span>'+(S.est[t.id]?"estudado":CNT[t.id]?"caiu "+pl(CNT[t.id],"vez","vezes"):t.c==="C"?"fora do edital":"no edital")+'</span></a>';}).join("")+'</div></section>';}).join("")+'</div>');
};
function faixas(v){var o=[],i=0;while(i<v.length){var j=i;while(v[j+1]===v[j]+1)j++;o.push(i===j?v[i]:v[i]+" a "+v[j]);i=j+1;}return o.join(", ");}
var ABAS=[["","Conteúdo"],["cartoes","Cartões"],["questoes","Questões inéditas"],["prova","Questões de prova"]];
function textoAula(id){var a=(window.AULA||{})[id];return a?" "+[a.porque,a.ex.t,a.ex.p.join(" "),a.ex.r,a.conf.join(" "),a.casos,(a.reais||[]).map(function(x){return x[2];}).join(" ")].join(" "):"";}
R.t=function(id,aba){
  var t=TP[id];if(!t)return R.materias();if(!ABAS.some(function(x){return x[0]===aba;}))aba="";tom(cor(t.m));
  var qp=itensDe({t:id,de:2013,ate:2024}),e=S.est[id],on=PROVAS.filter(function(p){return p.ano>2024;}).map(function(p){var v=[];p.gab.forEach(function(_,k){if(p.top[k+1]===id)v.push(k+1);});return v.length?'<li><a href="#/prova/'+p.id+'">'+p.nome+'</a><span class="m p">'+(v.length>1?"itens ":"item ")+faixas(v)+'</span></li>':"";}).join("");
  var mt=TOPICOS.filter(function(x){return x.m===t.m;}),j=mt.indexOf(t),fd=(window.FUNDO||{})[id]||"",it=(window.INTRO||{})[id],min=Math.max(2,Math.round(semTags(t.h+fd+(it?it.h:"")+textoAula(id)).split(/\s+/).length/170));
  var ns=["",t.f.length,t.q.length,qp.length],C="";
  var au=(window.AULA||{})[id],ptes=[];
  if(!aba){
    if(it)ptes.push(["Entenda","A ideia em linguagem simples",it.h+(au?au.fig.join("")+'<h4>Por que é assim</h4>'+au.porque:"")+'<h4>Palavras que vão aparecer</h4><dl>'+it.v.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>';}).join("")+'</dl>']);
    ptes.push(["O essencial","O que precisa estar na memória",t.h]);
    if(fd)ptes.push(["Por dentro","Detalhes, tabelas e casos resolvidos",fd]);
    if(au)ptes.push(["Exemplo resolvido","Tente antes de abrir cada passo",'<div class="enun">'+au.ex.t+'</div><ol class="pasX">'+au.ex.p.map(function(x){return '<li hidden>'+x+'</li>';}).join("")+'</ol><p class="respX" hidden><b>Resposta.</b> '+au.ex.r+'</p><p class="lin btX"><button class="btn pri" data-a="px">Mostrar o passo 1 de '+au.ex.p.length+'</button><button class="btn lim" data-a="pxt">Mostrar tudo</button></p>']);
    ptes.push(["O que a banca confunde","Diferenças, casos difíceis e pegadinhas",(au?'<div class="pares">'+au.conf.map(function(x){return '<div><p><b>'+x[0]+'</b><span>ou</span><b>'+x[1]+'</b></p><p>'+x[2]+'</p></div>';}).join("")+'</div><h4>Casos difíceis</h4>'+au.casos:"")+'<section class="peg"><h4>Pegadinhas</h4><ul>'+t.pg.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></section>'+(au&&au.reais&&au.reais.length?'<h4>Nas provas reais</h4><p class="m p">Descrição e resolução escritas para este site. O enunciado está no caderno da prova.</p><ul class="reais">'+au.reais.map(function(x){var pr=PROVAS.filter(function(q){return q.id===x[0];})[0],ex=pr?null:EXTERNAS[x[0]];return '<li>'+(ex?'<a href="'+ex[1]+'" target="_blank" rel="noopener">'+ex[0]+'</a>':'<a href="#/prova/'+x[0]+'">'+pr.nome+'</a>')+', '+(/^\d+$/.test(x[1])?"questão ":"questões ")+x[1]+'. '+x[2]+(ex?' <a href="'+ex[2]+'" target="_blank" rel="noopener">Gabarito definitivo</a>':"")+'</li>';}).join("")+'</ul>':"")]);
    if(it)ptes.push(["Revisão em 1 minuto","Para a véspera da prova",'<ul>'+it.r.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>'+(au?'<h4>Estude junto</h4><p class="lin">'+au.lig.map(function(x){return '<a class="btn mini lim" href="#/t/'+x+'">'+TP[x].t+'</a>';}).join("")+'</p><h4>Atualização</h4>'+(au.fon?'<p>Conferido em '+(au.em||"23/12/2026")+' nestas fontes:</p><ul>'+au.fon.map(function(x){return '<li>'+(x[1]?'<a href="'+x[1]+'" target="_blank" rel="noopener">'+x[0]+'</a>':x[0])+(x[2]?". "+x[2]:"")+'</li>';}).join("")+'</ul>':'<p>Assunto estável: não depende de lei nem de versão de norma.</p>'):"")]);
    var li=S.lp[id]||[],ab=0;while(li[ab]&&ab<ptes.length-1)ab++;if(li.length&&li.filter(Boolean).length>=ptes.length)ab=0;
    C='<div class="leitura"><article class="lei"><p class="direto">'+t.d+'</p>'+ptes.map(function(x,i){return '<details class="pte" id="p'+i+'"'+(i===ab?" open":"")+'><summary><span class="nu'+(li[i]?" ok":"")+'">'+(li[i]?ic("ok"):i+1)+'</span><span><b>'+x[0]+'</b><small>'+x[1]+'</small></span></summary><div class="cpo">'+x[2]+'<p class="seg"><button class="btn pri" data-a="lp" data-i="'+id+'" data-n="'+i+'">'+(ptes[i+1]?"Li. Próxima: "+ptes[i+1][0].toLowerCase():"Terminei a leitura")+'</button></p></div></details>';}).join("")+'</article><nav class="toc" aria-label="Neste tópico"></nav></div>'+passo("cartoes","Agora teste a memória","Responda os cartões sem voltar ao texto.");
  }
  if(aba==="cartoes")C='<p class="m">Responda em voz alta e clique para conferir. Depois de marcar o tópico como estudado, eles voltam sozinhos em Revisões.</p><div class="vira g g3">'+t.f.map(function(f){return '<button aria-expanded="false"><span class="fr">'+f[0]+'</span><span class="ve" hidden>'+f[1]+'</span><small>Ver a resposta</small></button>';}).join("")+'</div>'+passo("questoes","Pronto para as questões?","São inéditas, no estilo das bancas, com explicação.");
  if(aba==="questoes")C='<p class="m">Escritas para este site, no estilo das bancas. Não são de prova.</p><div id="qs"></div>'+passo("prova","Agora, o que já caiu",qp.length?pl(qp.length,"questão real","questões reais")+" deste assunto.":"Veja onde este assunto apareceu.");
  if(aba==="prova")C=(qp.length?'<p class="m">De 2013 a 2024. Abra o caderno, leia a questão e marque aqui. A correção sai na hora.</p><div id="qp"></div>':'<p class="m">Este assunto não apareceu nas provas de 2013 a 2024 desta coleção.</p>')+(on?'<h3 style="margin:26px 0 6px">Guardadas para o simulado</h3><p class="m p">Também caiu nestas provas de 2025 e 2026. Faça estas inteiras, com tempo.</p><ul class="lista">'+on+'</ul>':"");
  function passo(a,tt,d){return '<a class="cx passo" href="#/t/'+id+'/'+a+'"><span><b>'+tt+'</b><span class="m">'+d+'</span></span><span class="btn pri">Continuar</span></a>';}
  main('<header class="topo capa"><p class="k"><a href="#/materias">Matérias</a> <span>/</span> <a href="#/materias/'+t.m+'">'+MATERIAS[t.m].n+'</a></p><h1>'+t.t+'</h1><p class="mini"><span>'+sitT(t)+'</span><span>'+min+' min de leitura</span>'+(CNT[id]?'<span>caiu '+pl(CNT[id],"vez","vezes")+' nas provas daqui</span>':"")+(e?'<span class="okt">Estudado, próxima revisão em '+br(e.p)+'</span>':"")+'</p></header>'+(S.rf[id]?'<div class="frf"><span class="icm">'+ic("alvo")+'</span><p><b>Este assunto está no seu reforço.</b> '+frase(id)+'</p><span class="lin">'+(S.rf[id].l?"":'<button class="btn mini pri" data-a="rfl" data-i="'+id+'">Já reli</button>')+'<a class="btn mini lim" href="#/reforco">Ver o plano</a></span></div>':"")+
  '<div class="abas"><nav aria-label="Etapas do tópico">'+ABAS.map(function(x,i){return '<a href="#/t/'+id+(x[0]?"/"+x[0]:"")+'"'+(x[0]===aba?' aria-current="page"':"")+'>'+x[1]+(ns[i]?' <span>'+ns[i]+'</span>':"")+'</a>';}).join("")+'</nav><span class="lin"><a class="btn mini am" href="#/licao/'+id+'">Fazer a lição</a><a class="btn mini lim" href="#/jogar/'+t.m+'/'+(mt.indexOf(t)+1)+'">Jogar esta fase</a>'+(e&&e.p<=hoje()?'<button class="btn mini pri" data-a="revi" data-i="'+id+'">Revisei hoje</button>':"")+'<button class="btn mini '+(e?"lim":"pri")+'" data-a="est" data-i="'+id+'">'+(e?"Desmarcar":"Marcar como estudado")+'</button></span></div>'+C+
  '<nav class="vizinhos" aria-label="Tópicos da matéria">'+(mt[j-1]?'<a href="#/t/'+mt[j-1].id+'"><small>Anterior</small>'+mt[j-1].t+'</a>':"<span></span>")+(mt[j+1]?'<a href="#/t/'+mt[j+1].id+'"><small>Próximo</small>'+mt[j+1].t+'</a>':"<span></span>")+'</nav>');
  $$(".lei table").forEach(function(x){var d=document.createElement("div");d.className="rol";x.parentNode.insertBefore(d,x);d.appendChild(x);});
  if($("#qp"))pintaItens($("#qp"),qp,false);
  if($("#qs"))t.q.forEach(function(q,n){$("#qs").appendChild(questao(id+"#"+n,n+1,true));});
  $$(".vira button").forEach(function(b){b.onclick=function(){var v=$(".ve",b),a=v.hidden;v.hidden=!a;$("small",b).textContent=a?"Esconder":"Ver a resposta";b.setAttribute("aria-expanded",a);};});
  if(!aba){var ds=$$(".pte"),toc=$(".toc");
    toc.innerHTML='<p>Partes desta aula</p>'+ptes.map(function(x,i){return '<a href="#p'+i+'" data-ir="p'+i+'">'+x[0]+'</a>'+$$("h4",ds[i]).map(function(h,k){h.id="s"+i+"-"+k;return '<a class="sub" data-de="'+i+'" href="#'+h.id+'" data-ir="'+h.id+'">'+h.textContent+'</a>';}).join("");}).join("");
    var as=$$("a",toc),mk=function(){var k=0;as.forEach(function(a,i){var e=document.getElementById(a.dataset.ir);if(e.offsetParent&&e.getBoundingClientRect().top<170)k=i;if(a.dataset.de)a.hidden=!ds[+a.dataset.de].open;});as.forEach(function(a,i){a.classList.toggle("on",i===k);});toc.style.setProperty("--lido",ds.filter(function(_,i){return (S.lp[id]||[])[i];}).length/ds.length);};
    ds.forEach(function(d){d.ontoggle=mk;});mk();addEventListener("scroll",mk,{passive:true});solta=function(){removeEventListener("scroll",mk);};}
};

/* --- questões --- */
function mistura(v){v=v.slice();for(var i=v.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=v[i];v[i]=v[j];v[j]=x;}return v;}
function pegaQ(k){var a=k.split("#");return TP[a[0]].q[+a[1]];}
function registra(k,ok,rep){if(!rep)anota(k.split("#")[0],ok,"q");var r=S.q[k]||{a:0,e:0};if(ok){r.a++;r.err=false;}else{r.e++;r.err=true;}r.u=hoje();S.q[k]=r;ganha("q:"+k+":"+hoje(),ok?PT.certa:PT.errada);somaHoje("q");salva();}
/* treina=true corrige na hora; senão chama ao(resp) e espera a correção no fim */
function questao(k,n,treina,ao){
  var q=pegaQ(k),t=TP[k.split("#")[0]],ce=typeof q[1]==="boolean",el=document.createElement("section"),ord=ce?null:mistura([0,1,2,3,4].slice(0,q[1].length));
  el.className="q";
  el.innerHTML='<p class="k">Questão '+n+(treina&&/^#\/(t|licao)\//.test(ROTA)?"":", "+MATERIAS[t.m].n)+'</p><p>'+q[0]+'</p><div class="alts'+(ce?" ce":"")+'">'+(ce?'<button class="alt" data-r="1">Certo</button><button class="alt" data-r="0">Errado</button>':ord.map(function(o,i){return '<button class="alt" data-r="'+o+'"><b>'+AE[i]+'</b><span>'+q[1][o]+'</span></button>';}).join(""))+'</div>';
  var bs=$$(".alt",el),cert=ce?(q[1]?"1":"0"):String(q[2]);
  el.corrige=function(r){var ok=r===cert;bs.forEach(function(b){b.disabled=true;if(b.dataset.r===cert)b.classList.add("certa");else if(b.dataset.r===r)b.classList.add("errada");});
    var d=document.createElement("div");d.className="exp";d.setAttribute("role","status");d.innerHTML=L('<b>'+(r==null?"Em branco.":ok?"Você acertou.":"Você errou.")+' Gabarito: '+(ce?(q[1]?"certo":"errado"):AE[ord.indexOf(+cert)])+'.</b> '+q[3-(ce?1:0)]+(ROTA.indexOf(t.id)>0?"":' <a href="#/t/'+t.id+'">Estudar '+t.t+'</a>'));el.appendChild(d);
    if(r!=null)registra(k,ok);return r==null?null:ok;};
  bs.forEach(function(b){b.onclick=function(){if(treina){var ok=el.corrige(b.dataset.r);if(ao)ao(ok);lado();}else{var on=b.getAttribute("aria-pressed")==="true";bs.forEach(function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed",String(!on));ao(on?null:b.dataset.r);}};});
  return el;
}
var qf={a:"B",m:"",o:"todas",n:10,v:"treino"};
R.questoes=function(){
  var er=chavesErro().length,op=function(v,l){return l.map(function(x){return '<option value="'+x[0]+'"'+(String(x[0])===String(v)?" selected":"")+'>'+x[1]+'</option>';}).join("");};
  var tot=0,ac=0,te=0;TOPICOS.forEach(function(t){t.q.forEach(function(_,i){tot++;var r=S.q[t.id+"#"+i];if(r){ac+=r.a;te+=r.a+r.e;}});});
  main(topo("Treinar","Questões inéditas",tot+" questões escritas para este site, no estilo da Quadrix, do Cebraspe e da FGV. As questões reais estão no <a href=\"#/caderno\">Caderno de questões</a>.")+
  '<form class="cx" id="qf"><div class="g g3"><label class="f">Programa<select name="a">'+op(qf.a,[["B","BACEN e FGV"],["","Tudo, com os extras"]])+'</select></label><label class="f">Matéria<select name="m">'+op(qf.m,[["","Todas"]].concat(materias().map(function(m){return [m,MATERIAS[m].n];})))+'</select></label><label class="f">Quais<select name="o">'+op(qf.o,[["todas","Todas"],["novas","Ainda não respondidas"],["erros","Caderno de erros ("+er+")"],["est","De tópicos já estudados"]])+'</select></label><label class="f">Quantidade<select name="n">'+op(qf.n,[[10,10],[20,20],[40,40],[60,60]])+'</select></label><label class="f">Modo<select name="v">'+op(qf.v,[["treino","Treino, corrige na hora"],["simu","Simulado, 2 minutos por questão"]])+'</select></label></div><p style="margin-top:20px"><button class="btn pri">Começar</button></p></form>'+
  '<p class="m p" style="margin-top:16px">'+(te?"Até agora: "+ac+" acertos em "+pl(te,"resposta","respostas")+", "+Math.round(100*ac/te)+"%. ":"")+'Uma questão errada vai para o caderno de erros e sai quando você acerta. No simulado, o erro de certo ou errado desconta 0,5, como no BACEN de 2024.</p><div id="qs"></div>');
  $("#qf").onsubmit=function(e){e.preventDefault();var f=e.target;["a","m","o","n","v"].forEach(function(k){qf[k]=f[k].value;});
    var l=[];TOPICOS.forEach(function(t){if(!doAlvo(t,qf.a)||(qf.m&&t.m!==qf.m)||(qf.o==="est"&&!S.est[t.id]))return;t.q.forEach(function(_,i){var k=t.id+"#"+i,r=S.q[k];if(qf.o==="novas"&&r)return;if(qf.o==="erros"&&!(r&&r.err))return;l.push(k);});});
    l=mistura(l).slice(0,+qf.n);if(!l.length)return avisa("Nenhuma questão com esses filtros.");
    if(qf.v==="treino")treino(l);else simulado(l);};
};
function treino(l){ROTA="#/questoes";var n=0,c=0;main('<div id="ses"></div>');sessao($("#ses"),l.map(function(k){return {q:k};}),function(r){return {t:r.c===r.n?"Tudo certo de primeira":"Treino concluído",p:pl(r.c,"acerto","acertos")+" de primeira em "+pl(r.n,"questão","questões")+".",h:"#/questoes",b:"Nova rodada",h2:noReforco().length?"#/reforco":"",b2:"Ver onde melhorar"};},"#/questoes");}
function pesou(X){var k=Object.keys(X).sort(function(a,b){return X[b]*((PESO[b]||0)+1)-X[a]*((PESO[a]||0)+1);}).slice(0,5);
  return k.length?'<h3 style="margin:20px 0 4px">Estude primeiro</h3>'+lista(k,function(i){return '<span class="m p">'+pl(X[i],"questão perdida","questões perdidas")+'</span>'+(S.rf[i]?'<span class="tag at">no reforço</span>':"");}):"";}
function simulado(l){var resp={},fim=Date.now()+l.length*120000,pen=0.5,els=[],pronto=false;
  main(topo("Simulado",pl(l.length,"questão","questões"))+'<div class="fixa lin entre"><span class="tempo" id="tm"></span><button class="btn mini pri" id="fecha">Entregar</button></div><div id="res"></div><div id="qs"></div>');
  l.forEach(function(k,i){var el=questao(k,i+1,false,function(r){resp[k]=r;});els.push([k,el]);$("#qs").appendChild(el);});scrollTo(0,0);
  function fecha(){if(pronto)return;pronto=true;clearInterval(id);var a=0,e=0,b=0,n=0,X={};els.forEach(function(x){var i=x[0].split("#")[0],ok=x[1].corrige(resp[x[0]]==null?null:resp[x[0]]);if(!ok)X[i]=(X[i]||0)+1;if(ok==null)b++;else if(ok){a++;n++;}else{e++;if(typeof pegaQ(x[0])[1]==="boolean")n-=pen;}});
    $("#fecha").disabled=true;$("#res").innerHTML=L('<div class="cx" style="margin-bottom:20px"><p class="k">Nota líquida</p><p class="pfim">'+num(n)+' <span class="m" style="font-size:1.2rem">de '+l.length+'</span></p><p>'+pl(a,"acerto","acertos")+', '+pl(e,"erro","erros")+' e '+b+' em branco. A correção está em cada questão.</p>'+pesou(X)+'<p><button class="btn" data-a="volta">Nova rodada</button></p></div>');scrollTo(0,0);lado();}
  var tic=function(){var r=(fim-Date.now())/1000;if(r<=0){fecha();avisa("O tempo acabou.");}else $("#tm").textContent=relogio(r);},id=setInterval(tic,500);tic();$("#fecha").onclick=fecha;solta=function(){clearInterval(id);};}

/* --- do básico ao avançado: três níveis por matéria e quatro passos por tópico --- */
var NN=[["Básico","A base da matéria. Comece por aqui, mesmo que já tenha visto."],["Intermediário","O que mais exige prática. Precisa da base firme."],["Avançado","Junta os assuntos anteriores e cobra detalhe."]];
function nivelDe(t){var n=(BANCA.niveis[t.m]||[]).findIndex(function(x){return x.indexOf(t.id)>=0;});return n<0?2:n;}
function porNivel(m,l){var o=[].concat.apply([],BANCA.niveis[m]||[]);return l.slice().sort(function(a,b){return (a.c==="C")-(b.c==="C")||o.indexOf(a.id)-o.indexOf(b.id);});}
function passoT(id){var d=dominio(id).d,k=d.indexOf(false),z=[["ler a aula",""],["lembrar os cartões","/cartoes"],["acertar as inéditas","/questoes"],["fazer as questões de prova","/prova"]][k<0?3:k];return [k<0?"dominado":z[0],"#/t/"+id+z[1]];}
function niveis(m,l,mx){var o=porNivel(m,l);return '<p class="m degr">Em cada assunto, suba quatro degraus: <b>ler</b>, <b>lembrar</b>, <b>acertar as inéditas</b> e <b>passar de 70% nas questões de prova</b>. Cada degrau acende uma estrela.</p>'+[0,1,2].map(function(n){var ts=o.filter(function(t){return nivelDe(t)===n;});if(!ts.length)return "";var c=ts.reduce(function(s,t){return s+dominio(t.id).n;},0);
  return '<section class="nvl" '+mc(m)+'><header><span class="nn">'+(n+1)+'</span><div><h2>'+NN[n][0]+'</h2><p class="m">'+NN[n][1]+'</p></div><span class="m p">'+c+' de '+4*ts.length+' estrelas</span></header><div class="g g2">'+ts.map(function(t){var q=passoT(t.id);return '<a class="cx tp'+(S.est[t.id]?" ok":"")+'" '+mc(m)+' href="#/t/'+t.id+'"><div class="lin entre"><h3>'+t.t+'</h3>'+estrelas(dominio(t.id).n)+'</div><p>'+t.d+'</p><div class="mini"><span>'+sitT(t)+'</span><span>'+(CNT[t.id]?"caiu "+pl(CNT[t.id],"vez","vezes"):"não caiu nesta coleção")+'</span><span class="prox">'+(q[0]==="dominado"?"Dominado":"Agora: "+q[0])+'</span></div>'+barra(CNT[t.id]||0,mx)+'</a>';}).join("")+'</div></section>';}).join("");}

/* --- comer a prova: tudo o que já caiu, em lotes de 12 --- */
function resp(p,n){var c=S.ct[p.id+"#"+n],a=S.pv[p.id];if(c)return c.ok?2:1;if(a&&a.ok&&a.r&&a.r[n])return p.gab[n-1]==="X"||a.r[n]===p.gab[n-1]?2:1;return 0;}
function comida(p){var o={n:0,f:0,a:0};Object.keys(p.top).forEach(function(n){var x=resp(p,+n);o.n++;if(x)o.f++;if(x===2)o.a++;});return o;}
/* sete de TI e cinco das outras matérias, de uma prova só, para abrir um PDF. Dois dias de FGV para cada um de Cebraspe. */
function lote(){var h=hoje();if(S.lt.d===h&&S.lt.ks)return S.lt;var k=Math.floor(Date.UTC(+h.slice(0,4),+h.slice(5,7)-1,+h.slice(8))/864e5),
  ab=function(b){return PROVAS.filter(function(p){return p.banca===b&&p.ano>=2016&&p.ano<=2024&&p.id!=="bacen24"&&livres(p).length;}).sort(function(x,y){return y.ano-x.ano||livres(x).length-livres(y).length;});},
  l=k%3===2?ab("Cebraspe").concat(ab("FGV")):ab("FGV").concat(ab("Cebraspe")),p=l[0],ks=[];
  if(p){var v=livres(p),ti=v.filter(function(n){return TI.indexOf(TP[p.top[n]].m)>=0;}),ba=v.filter(function(n){return TI.indexOf(TP[p.top[n]].m)<0;}),nt=Math.max(7,12-ba.length);ti=ti.slice(0,nt);ks=ti.concat(ba.slice(0,12-ti.length)).sort(function(a,b){return a-b;}).map(function(n){return p.id+"#"+n;});}
  var rv=errosCT().filter(function(x){return S.ct[x].u<=mais(-7);}).sort(function(a,b){return S.ct[a].u<S.ct[b].u?-1:1;}).slice(0,3);
  S.lt={d:h,ks:ks,rv:rv};return S.lt;}
function livres(p){return Object.keys(p.top).map(Number).filter(function(n){return !resp(p,n)&&p.gab[n-1]!=="X"&&TP[p.top[n]].c!=="C";});}
function itK(k){var a=k.split("#"),p=PV[a[0]];return {p:p,n:+a[1],t:p.top[a[1]],g:p.gab[a[1]-1]};}
function valK(k){var a=k.split("#");return PV[a[0]]&&PV[a[0]].top[a[1]];}
function estL(){var l=lote(),ks=l.ks.filter(valK),rv=l.rv.filter(valK),f=ks.filter(function(k){return S.ct[k];}).length+rv.filter(function(k){return S.ct[k]&&S.ct[k].u===hoje();}).length;return {ks:ks,rv:rv,f:f,n:ks.length+rv.length};}
function cartaLote(){var e=estL();if(!e.n)return "";var p=e.ks[0]&&itK(e.ks[0]).p,ok=e.f>=e.n;return '<a class="cx chama lt" href="#/devorar"><span class="icm" style="--c:#ff9f43">'+ic(ok?"ok":"cad")+'</span><div><h3>Lote do dia</h3><p class="m p">'+(ok?"Feito. Amanhã tem outro.":(p?p.nome.replace(/ \(Tipo.*/,"")+". ":"")+e.f+" de "+e.n+" questões reais.")+'</p><i class="mb"><i style="width:'+100*e.f/e.n+'%"></i></i></div></a>';}
function mapaP(p){return '<div class="mpq" aria-hidden="true">'+Object.keys(p.top).map(function(n){return '<i class="r'+resp(p,+n)+'"></i>';}).join("")+'</div>';}
R.devorar=function(id){
  tom("#ff9f43");var p=PV[id];
  if(p&&p.ano<=2024){var l=Object.keys(p.top).map(function(n){return itK(p.id+"#"+n);}),c=comida(p);main('<header class="topo"><p class="k"><a href="#/devorar">Comer a prova</a></p><h1>'+p.nome+'</h1><p>'+p.serve+'</p></header><div class="nota">'+p.nota+(p.velha?" "+VELHA:"")+'</div><p>'+c.f+' de '+pl(c.n,"questão respondida","questões respondidas")+(c.f?", com "+Math.round(100*c.a/c.f)+"% de acerto":"")+'. As que não têm assunto no site ficam na <a href="#/prova/'+p.id+'">prova inteira</a>.</p><div id="qp"></div>');pintaItens($("#qp"),l,false,true);return;}
  var tt={n:0,f:0,a:0},e=estL(),al=PROVAS.filter(function(x){return x.ano>=2016;});al.forEach(function(x){var c=comida(x);tt.n+=c.n;tt.f+=c.f;tt.a+=c.a;});
  main(topo("Praticar","Comer a prova","Todas as provas de 2016 a 2026 desta coleção, questão por questão. Um lote por dia, sempre de uma prova só, para você abrir um PDF e resolver em uns 25 minutos.")+
  '<div class="geral cx"><b>'+Math.round(100*tt.f/tt.n)+'%</b><div><p>'+tt.f+' de '+tt.n.toLocaleString("pt-BR")+' questões respondidas'+(tt.f?", com "+Math.round(100*tt.a/tt.f)+"% de acerto":"")+'</p>'+barra(tt.f,tt.n)+'</div></div>'+
  '<section id="lt" class="lote"></section>'+
  [["FGV","A banca do BACEN de 2027"],["Cebraspe","A banca do BACEN de 2024"],["Quadrix","Treino extra de TI"]].map(function(b){return '<h2>'+b[0]+'</h2><p class="m">'+b[1]+'. Cada quadrado é uma questão: verde é acerto, vermelho é erro.</p><div class="g g3">'+al.filter(function(x){return x.banca===b[0];}).sort(function(x,y){return y.ano-x.ano;}).map(function(x){var c=comida(x),g=x.ano>2024;return '<a class="cx cp" href="#/'+(g?"prova/":"devorar/")+x.id+'"><h3>'+x.nome.replace(/ \(Tipo.*/,"")+'</h3>'+mapaP(x)+'<p class="m p">'+c.f+' de '+c.n+(c.f?", "+Math.round(100*c.a/c.f)+"% certas":"")+(g?". Guarde para fazer inteira, como simulado":"")+'</p>'+(COM_DE[x.id]?'<p class="lin"><span class="tag at">'+(COM_DE[x.id]<x.n?COM_DE[x.id]+" comentadas":"comentada")+'</span></p>':"")+'</a>';}).join("")+'</div>';}).join("")+
  '<p class="m p">Entram só as questões com assunto no site. O enunciado fica no caderno original, em PDF.</p>');
  var pinta=function(){var e=estL(),ok=e.f>=e.n&&e.n,er=e.ks.concat(e.rv).filter(function(k){return S.ct[k]&&!S.ct[k].ok;}),ts=[];er.forEach(function(k){var t=itK(k).t;if(ts.indexOf(t)<0)ts.push(t);});
    if(ok&&ganha("lt:"+hoje(),PT.lote)){salva();festa();avisa("Lote do dia feito: "+PT.lote+" pontos.");lado();}
    $("#lt-r").innerHTML=L(ok?'<div class="cx chama">'+siri("festa")+'<div><h3>Lote do dia feito</h3><p>'+(ts.length?"Releia o que derrubou você: "+ts.map(function(t){return '<a href="#/t/'+t+'">'+TP[t].t+'</a>';}).join(", ")+". Os erros voltam em 7 dias.":"Sem nenhum erro. Amanhã tem outro.")+'</p></div></div>':'<p class="m">'+e.f+' de '+e.n+' respondidas. Terminar vale '+PT.lote+' pontos.</p>');};
  if(!e.n){$("#lt").innerHTML=L('<div class="cx chama">'+siri("festa")+'<div><h3>Acabaram as questões até 2024</h3><p>Agora faça as provas de 2025 e 2026 inteiras, com tempo.</p></div></div>');return;}
  $("#lt").innerHTML='<h2>Lote de hoje</h2><div id="lt-r"></div><div id="lt-a"></div>'+(e.rv.length?'<h3 style="margin:18px 0 10px">Segunda chance</h3><p class="m">Você errou estas há uma semana ou mais. Resolva de novo antes de lembrar da resposta.</p><div id="lt-b"></div>':"");
  if(e.ks.length)pintaItens($("#lt-a"),e.ks.map(itK),false,true);
  if(e.rv.length){var pd=e.rv.filter(function(k){return S.ct[k].u!==hoje();});pintaItens($("#lt-b"),(pd.length?pd:e.rv).map(itK),!!pd.length,true);}
  pinta();salva();aoResp=pinta;solta=function(){aoResp=null;};
};

/* --- raio-x da banca --- */
function fx(s){var o=[];(s||"").split(",").forEach(function(x){if(!x)return;var a=x.split("-");for(var i=+a[0];i<=+(a[1]||a[0]);i++)o.push(i);});return o;}
function formatos(f){var o={direta:0,neg:0},n=0,q=0;Object.keys(BANCA.fmt).forEach(function(i){if(!f(PV[i]))return;var b=BANCA.fmt[i],s=0,t=b[1]-b[0]+1-fx(b[3]).length;q++;n+=t;Object.keys(b[2]).forEach(function(k){var c=fx(b[2][k]).length;o[k]=(o[k]||0)+c;if(k!=="neg")s+=c;});o.direta+=t-s;});return {o:o,n:n,q:q};}
function motivos(){var o={},n=0,t=0;Object.keys(BANCA.erro).forEach(function(i){Object.keys(BANCA.erro[i]).forEach(function(k){var c=fx(BANCA.erro[i][k]).filter(function(x){return PV[i].gab[x-1]==="E";}).length;o[k]=(o[k]||0)+c;n+=c;});PV[i].gab.forEach(function(g,k){if(k>=50&&g==="E")t++;});});return {o:o,n:n,t:t};}
function barrasB(o,nm,n,c){var ks=Object.keys(nm).filter(function(k){return o[k];}).sort(function(a,b){return o[b]-o[a];});return '<div class="cx brs" style="--c:'+c+'">'+ks.map(function(k){return '<div class="hb hx"><span><b>'+nm[k][0]+'</b><small>'+nm[k][1]+'</small></span><div><i style="width:'+100*o[k]/n+'%"></i></div><b>'+Math.round(100*o[k]/n)+'%</b></div>';}).join("")+'</div>';}
function padroes(l){return '<div class="g g2 pds">'+l.map(function(x,i){return '<article class="cx"><h3>'+(i+1)+'. '+x[0]+'</h3><p>'+x[1]+'</p><p class="def"><b>Como se defender.</b> '+x[2]+'</p><p class="m p">Veja na prova real:</p><ul class="p">'+x[3].map(function(e){var p=PV[e[0]];return '<li><a href="'+p.pdf+'" target="_blank" rel="noopener">'+p.nome.replace(/ \(Tipo.*/,"")+'</a>, '+(p.tipo==="CE"?"item ":"questão ")+e[1]+": "+e[2]+'. <button class="gbt" data-g="'+p.gab[e[1]-1]+'">Ver o gabarito</button></li>';}).join("")+'</ul></article>';}).join("")+'</div>';}
function doisAlvos(){var F=conta(dB("FGV")).t,l=DOBC.filter(function(t){return TI.indexOf(t.m)>=0&&F[t.id]&&PESO[t.id];}),mf=0,mb=0;l.forEach(function(t){mf=Math.max(mf,F[t.id]);mb=Math.max(mb,PESO[t.id]);});
  return l.sort(function(a,b){return F[b.id]/mf+PESO[b.id]/mb-F[a.id]/mf-PESO[a.id]/mb;}).slice(0,12).map(function(t){return {t:t,f:F[t.id],b:PESO[t.id]};});}
R.banca=function(a){
  tom("#8be9fd");
  if(a==="treino"){main('<div id="ses"></div>');var ks=BANCA.det.map(function(_,i){return "k-x"+i;}),er=jgE();ks=mistura(ks).sort(function(x,y){var v=function(k){return (er.indexOf(k)>=0?-3:0)+(S.jg.v[k]||0);};return v(x)-v(y);}).slice(0,10);
    return rodada($("#ses"),{ks:mistura(ks),vidas:null,sai:"#/banca",fim:function(r){return {t:r.er?"Treino feito":"Nenhuma pegadinha passou",p:r.er?"As que enganaram você voltam em Corrigir erros, no jogo.":"Você achou todas de primeira.",b:[["Voltar ao raio-x","#/banca"],["Mais dez","#/banca/treino"]]};}});}
  var ce=a==="cebraspe",h='<div class="chips" role="group" aria-label="Banca">'+[["FGV",""],["Cebraspe","/cebraspe"]].map(function(x){return '<a class="chip" href="#/banca'+x[1]+'"'+((x[1]?ce:!ce)?' aria-current="true"':"")+'>'+x[0]+'</a>';}).join("")+'</div>',c="";
  if(!ce){var f=formatos(function(){return true;}),v=formatos(function(p){return p.ano<=2021;}),n=formatos(function(p){return p.ano>=2024;}),pc=function(z,k){return Math.round(100*(z.o[k]||0)/z.n);},F=conta(dB("FGV")),sent=(F.t["por-int"]||0)+(F.t["por-coe"]||0),gram=(F.t["por-sin"]||0)+(F.t["por-pon"]||0),lt={},nl=0;
    dB("FGV").forEach(function(i){PV[i].gab.forEach(function(g){if(g!=="X"){lt[g]=(lt[g]||0)+1;nl++;}});});
    c='<h2>O formato das questões de TI</h2><p class="m" style="max-width:70ch">'+f.n+' questões de TI em '+f.q+' provas da FGV, de 2018 a 2026. Questão repetida em cargos do mesmo concurso conta uma vez só.</p>'+barrasB(f.o,BANCA.nf,f.n,"#3aa9d6")+
    '<div class="nums">'+[[pc(v,"caso")+"% → "+pc(n,"caso")+"%","casos com personagem, até 2021 e de 2024 em diante"],[pc(v,"cod")+"% → "+pc(n,"cod")+"%","código ou SQL, nos mesmos períodos"],[Math.round(100*sent/(sent+gram))+"%","do português é sentido e reescrita, não regra de gramática"],[pc(f,"neg")+"%","pedem a alternativa errada"]].map(function(x){return '<div><b>'+x[0].replace("→","para")+'</b><span>'+x[1]+'</span></div>';}).join("")+'</div>'+
    '<p class="m" style="max-width:70ch">A letra do gabarito não ajuda a chutar: '+AE.map(function(x){return x+" "+num(100*lt[x]/nl)+"%";}).join(", ")+'.</p>'+
    '<h2>Os padrões que se repetem</h2>'+padroes(BANCA.fgv);}
  else{var m=motivos(),cq=0,eq=0;dB("Cebraspe").forEach(function(i){PV[i].gab.forEach(function(g){if(g==="C")cq++;if(g==="E")eq++;});});
    c='<h2>Por que um item é errado</h2><p class="m" style="max-width:70ch">Motivo de '+m.n+' dos '+m.t+' itens falsos da parte específica do BACEN 2024, da Dataprev 2023 e do Serpro 2023. Nos outros, o motivo não ficou claro na leitura.</p>'+barrasB(m.o,BANCA.ne,m.n,"#e08a2e")+
    '<p class="m" style="max-width:70ch;margin-top:18px">Nas '+dB("Cebraspe").length+' provas daqui, '+Math.round(100*eq/(cq+eq))+'% dos itens são errados e '+Math.round(100*cq/(cq+eq))+'% são certos. Na dúvida total, a proporção não ajuda.</p>'+
    '<h2>As pegadinhas que se repetem</h2>'+padroes(BANCA.ceb);}
  main(topo("Acompanhar","Raio-x da banca","Como as bancas montam as questões de TI. A FGV faz a prova do BACEN de 2027. O Cebraspe fez a de 2024.")+h+
  '<a class="cx chama" style="margin-top:20px" href="#/banca/treino">'+siri("estuda")+'<div><h3>Detector de pegadinhas</h3><p>Dez frases por rodada. Diga se a frase está certa ou que truque há nela.</p><span class="btn pri" style="margin-top:12px">Treinar</span></div></a>'+c+
  '<h2>Alvos em dobro</h2><p class="m" style="max-width:70ch">Assuntos do edital de 2027 que a FGV já cobrou nestas provas. Se o tempo é curto, comece por eles. A coluna do meio é uma estimativa nossa.</p><div class="rol"><table class="alv"><tr><th>Assunto</th><th class="num">Questões esperadas</th><th class="num">FGV, '+dB("FGV").length+' provas</th><th>Seu domínio</th></tr>'+doisAlvos().map(function(x){return '<tr><td><a href="#/t/'+x.t.id+'">'+x.t.t+'</a></td><td class="num">'+num(Math.round(x.b*10)/10)+'</td><td class="num">'+x.f+'</td><td>'+estrelas(dominio(x.t.id).n)+'</td></tr>';}).join("")+'</table></div>'+
  '<h2>O que é dado e o que é leitura nossa</h2><ul style="max-width:70ch"><li><b>Dado:</b> gabaritos, número de questões e distribuição das letras, tirados dos arquivos das bancas.</li><li><b>Classificação nossa:</b> formato da questão, assunto e motivo do erro. Foi feita por leitura automática dos cadernos, e alguns itens podem estar no grupo errado.</li><li><b>Interpretação:</b> os padrões e as dicas de defesa. Ajudam a treinar, mas a banca pode mudar o estilo.</li></ul>');
  $("#conteudo").onclick=function(e){var b=e.target.closest(".gbt");if(b){b.textContent="Gabarito: "+({C:"certo",E:"errado"}[b.closest("li").textContent.indexOf(", item ")>=0?b.dataset.g:""]||(b.dataset.g==="X"?"anulada":"letra "+b.dataset.g));b.disabled=true;}};
};

/* --- caderno de questões reais --- */
var aoResp=null; // avisado a cada questão real respondida
var VELHA="Prova antiga: a Lei 8.429 mudou em 2021, a Lei 8.666 foi substituída pela 14.133, o COBIT 5 pelo COBIT 2019 e o ITIL v3 pelo ITIL 4. Compare com a versão atual.";
var BANCAS=["Cebraspe","FGV","Quadrix"],cd={de:2014,ate:2024,b:"",m:"",o:"todas"},LOTE=60;
function itensDe(f){var o=[];PROVAS.slice().sort(function(x,y){return y.ano-x.ano;}).forEach(function(p){if(p.ano<f.de||p.ano>f.ate||(f.b&&p.banca!==f.b))return;
  p.gab.forEach(function(g,i){var n=i+1,t=p.top[n],c=S.ct[p.id+"#"+n];if(!t||(f.t&&t!==f.t)||(f.m&&TP[t].m!==f.m)||(f.o==="novas"&&c)||(f.o==="erros"&&!(c&&!c.ok))||(f.o==="com"&&!temCom(p.id,n)))return;o.push({p:p,n:n,t:t,g:g});});});return o;}
function errosCT(){return Object.keys(S.ct).filter(function(k){var a=k.split("#");return !S.ct[k].ok&&PV[a[0]]&&PV[a[0]].top[a[1]];});}
/* limpo=true esconde a resposta anterior, para refazer */
/* ---------- questões comentadas ----------
   Cada prova comentada tem um arquivo em dados/com/. Texto que começa com "~" é de questão com gabarito discutível: a explicação diz onde ele não bate com a fonte. */
var COM_F={};
function comDe(id,f){if(!COM_DE[id])return;if((window.COM||{})[id])return f(COM[id]);if(COM_F[id]){COM_F[id].push(f);return;}COM_F[id]=[f];
  var e=document.createElement("script");e.src=(WEB?RAIZ:"")+"dados/com/"+id+".js";e.onload=function(){var l=COM_F[id];delete COM_F[id];l.forEach(function(g){g(COM[id]);});};
  e.onerror=function(){delete COM_F[id];e.remove();$$('[data-cm^="'+id+'#"]').forEach(function(x){x.textContent="O comentário não carregou. Verifique a internet e abra de novo.";});};document.head.appendChild(e);}
function temCom(id,n){return !!COM_DE[id]&&(!COM_Q[id]||COM_Q[id].split(",").some(function(x){x=x.split("-");return n>=+x[0]&&n<=+(x[1]||x[0]);}));}
function caixaCom(k){var a=k.split("#");return temCom(a[0],+a[1])?'<div class="cmt" data-cm="'+k+'"></div>':"";}
function pintaCom(el){$$("[data-cm]:empty",el).forEach(function(x){var a=x.dataset.cm.split("#");comDe(a[0],function(c){var t=c[a[1]];if(!t){x.remove();return;}var rv=t.charAt(0)==="~";
  x.innerHTML=(rv?'<b>Gabarito discutível.</b> ':"")+t.replace(/^~/,"");});});}
function comentadas(p,r){if(!COM_DE[p.id])return "";var er=[],ou=[];p.gab.forEach(function(g,i){var n=i+1;(g!=="X"&&r[n]!==g?er:ou).push(n);});
  var li=function(n){var g=p.gab[n-1],x=r[n],t=p.top[n];return '<li class="'+(g==="X"?"":x===g?"cc":"ce2")+'"><p><b>'+(p.tipo==="CE"?"Item ":"Questão ")+n+'.</b> '+(g==="X"?"Anulada.":"Gabarito: "+g+". "+(x?x===g?"Você acertou.":"Você marcou "+x+".":"Em branco."))+(t?' <a href="#/t/'+t+'">'+TP[t].t+'</a>':"")+'</p>'+caixaCom(p.id+"#"+n)+'</li>';};
  return '<h2>Questões comentadas</h2><p class="m">Por que cada resposta é a certa.'+(COM_DE[p.id]<p.n?" Nesta prova, "+COM_DE[p.id]+" das "+p.n+" questões têm comentário.":"")+' Os comentários são deste site, escritos a partir do gabarito da banca.</p>'+(er.length?'<details class="cx cms" open><summary>Erradas e em branco ('+er.length+')</summary><ol>'+er.map(li).join("")+'</ol></details>':"")+(ou.length?'<details class="cx cms"><summary>Certas e anuladas ('+ou.length+')</summary><ol>'+ou.map(li).join("")+'</ol></details>':"");}
function pintaItens(el,l,limpo,mostraT){
  var max=LOTE;
  function linha(x){var c=limpo?null:S.ct[x.p.id+"#"+x.n];
    return '<div class="ql'+(c?" fim":"")+'" data-k="'+x.p.id+"#"+x.n+'"><span class="qn">'+(x.p.tipo==="CE"?"Item ":"Questão ")+x.n+'</span>'+(mostraT?'<a class="qt p" href="#/t/'+x.t+'">'+TP[x.t].t+'</a>':"")+'<span class="it" role="group" aria-label="'+(x.p.tipo==="CE"?"Item ":"Questão ")+x.n+', '+x.p.nome+'">'+botoes(x,c)+'</span><span class="qr p" role="status">'+(c?fala(x,c):"")+'</span>'+(c?caixaCom(x.p.id+"#"+x.n):"")+'</div>';}
  function botoes(x,c){return (x.p.tipo==="CE"?CE:AE).map(function(y){var on=c&&c.r===y;return '<button data-y="'+y+'" aria-label="'+y+'" aria-pressed="'+!!on+'"'+(c?' disabled class="'+(y===x.g||x.g==="X"&&on?"gab":"nao")+'"':"")+'>'+y+'</button>';}).join("");}
  function fala(x,c){return x.g==="X"?"Anulada pela banca.":c.ok?"Certo.":"Errado. Gabarito: "+x.g+".";}
  function tudo(){var h="",p=null;l.slice(0,max).forEach(function(x){if(x.p!==p){if(p)h+="</div></section>";p=x.p;h+='<section class="qg"><div class="lin entre"><h3>'+p.nome+'</h3><a class="btn mini lim" target="_blank" rel="noopener" href="'+p.pdf+'">Abrir o caderno (PDF)</a></div><p class="m p">'+p.banca+", "+p.ano+(p.status==="definitivo"?"":", gabarito "+p.status)+(p.velha?". Confira se a norma ou a versão mudou desde então":"")+(COM_DE[p.id]?". Com comentário depois da resposta":"")+'.</p><div>';}h+=linha(x);});
    if(p)h+="</div></section>";el.innerHTML=L(h)+(l.length>max?'<p><button class="btn" data-mais>Mostrar mais '+Math.min(LOTE,l.length-max)+' de '+(l.length-max)+'</button></p>':"")+(!limpo&&l.some(function(x){return S.ct[x.p.id+"#"+x.n];})?'<p><button class="btn mini lim" data-zera>Limpar as respostas desta lista</button></p>':"");pintaCom(el);}
  tudo();
  el.onclick=function(e){var b=e.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-mais")){max+=LOTE;tudo();return;}
    if(b.hasAttribute("data-zera")){dois(b,"Confirmar: apagar estas respostas",function(){l.forEach(function(x){delete S.ct[x.p.id+"#"+x.n];});salva();tudo();lado();});return;}
    var y=b.dataset.y;if(!y)return;var q=b.closest(".ql"),k=q.dataset.k,x=l.filter(function(z){return z.p.id+"#"+z.n===k;})[0],c={r:y,ok:x.g==="X"||y===x.g,u:hoje()};
    if(x.g!=="X")anota(x.t,c.ok,S.ct[k]||limpo?"r":"p");S.ct[k]=c;ganha("p:"+k,c.ok?PT.prova:PT.provaE);somaHoje("q");salva();if(aoResp)aoResp();q.classList.add("fim");$(".it",q).innerHTML=botoes(x,c);$(".qr",q).textContent=fala(x,c);if(!$(".cmt",q))q.insertAdjacentHTML("beforeend",caixaCom(k));pintaCom(q);lado();};
}
R.caderno=function(t){
  if(t==="erros"){cd={de:2013,ate:2026,b:"",m:"",o:"erros"};if(WEB){history.replaceState(null,"",U("#/caderno"));rota();}else location.replace("#/caderno");return;}
  t=TP[t]?t:"";var f={de:cd.de,ate:cd.ate,b:cd.b,m:t?"":cd.m,t:t,o:cd.o},l=itensDe(f),er=errosCT().length;
  var op=function(v,x){return x.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(v)?" selected":"")+'>'+o[1]+'</option>';}).join("");},anos=[];for(var y=2013;y<=2026;y++)anos.push([y,y]);
  var lista=t||cd.m||cd.o==="erros";
  main(topo("Treinar",t?TP[t].t:"Caderno de questões",(t?"Questões reais deste assunto.":"Questões reais de "+PROVAS.length+" provas de TI, separadas por assunto. Revise o tópico e depois resolva o que as bancas já cobraram dele.")+" O enunciado abre no PDF do caderno, e a correção sai aqui, pelo gabarito da banca.")+
  '<form class="cx" id="cd"><div class="g g3"><label class="f">De<select name="de">'+op(cd.de,anos)+'</select></label><label class="f">Até<select name="ate">'+op(cd.ate,anos)+'</select></label><label class="f">Banca<select name="b">'+op(cd.b,[["","Todas"]].concat(BANCAS.map(function(b){return [b,b];})))+'</select></label>'+(t?"":'<label class="f">Matéria<select name="m">'+op(cd.m,[["","Todas, por assunto"]].concat(materias().map(function(m){return [m,MATERIAS[m].n];})))+'</select></label>')+'<label class="f">Quais<select name="o">'+op(cd.o,[["todas","Todas"],["novas","Ainda não respondidas"],["erros","Que errei ("+er+")"],["com","Com comentário"]])+'</select></label></div></form>'+
  (t?'<p class="lin" style="margin-top:18px"><a class="btn pri" href="#/t/'+t+'">Revisar o tópico antes</a><a class="btn lim" href="#/caderno">Todos os assuntos</a>'+(S.rf[t]?'<a class="btn lim" href="#/reforco">Voltar ao plano de reforço</a>':"")+'</p>':"")+
  '<p class="m p" style="margin:18px 0">'+pl(l.length,"questão","questões")+' com esses filtros.'+(cd.ate<2025?" As provas de 2025 e 2026 ficam fora do filtro inicial, para você fazer inteiras como simulado.":"")+'</p><div id="qp"></div>');
  if(lista)pintaItens($("#qp"),l,cd.o==="erros",!t);
  else{var c={},d={};l.forEach(function(x){c[x.t]=(c[x.t]||0)+1;if(S.ct[x.p.id+"#"+x.n])d[x.t]=(d[x.t]||0)+1;});
    $("#qp").innerHTML=L(materias().map(function(m){var ts=TOPICOS.filter(function(z){return z.m===m&&c[z.id];}).sort(function(a,b){return c[b.id]-c[a.id];});return ts.length?'<h2>'+MATERIAS[m].n+'</h2><ul class="lista">'+ts.map(function(z){return '<li '+mc(z.m)+'><a class="pt" href="#/caderno/'+z.id+'">'+z.t+'</a><span class="lin">'+(S.est[z.id]?'<span class="tag ok">revisado</span>':"")+'<span class="m p">'+(d[z.id]||0)+' de '+c[z.id]+' feitas</span></span></li>';}).join("")+'</ul>':"";}).join(""));}
  $("#cd").onchange=function(e){var k=e.target.name,v=e.target.value;cd[k]=k==="de"||k==="ate"?+v:v;if(cd.de>cd.ate){if(k==="de")cd.ate=cd.de;else cd.de=cd.ate;}refaz();var s=$('#cd [name="'+k+'"]');if(s)s.focus({preventScroll:true});};
};
function antes(p,ok){var c={};p.gab.forEach(function(_,i){var t=p.top[i+1];if(t)c[t]=(c[t]||0)+1;});var ts=Object.keys(c).sort(function(a,b){return c[b]-c[a];}),f=ts.filter(function(t){return S.est[t];}).length;if(ok||!ts.length)return "";
  return '<details class="cx" style="margin-bottom:20px"><summary>Revise antes: você já estudou '+f+' de '+ts.length+' assuntos desta prova</summary><div style="margin-top:12px">'+lista(ts.slice(0,12),function(t){return '<span class="m p">'+pl(c[t],"questão","questões")+'</span>'+(S.est[t]?'<span class="tag ok">estudado</span>':"");})+'</div></details>';}

/* --- provas --- */
var BC={bacen:"#bd93f9",fgv:"#8be9fd",cebraspe:"#ffb86c",quadrix:"#50fa7b"};
R.provas=function(){
  main(topo("Treinar","Provas anteriores","Provas reais, com caderno na banca ou no Qconcursos e correção aqui, de 2013 a 2026. Para estudar por assunto, use o <a href=\"#/caderno\">caderno de questões</a>. Abra o PDF, marque a folha de respostas e veja a nota com a regra da prova.")+
  SIMULADOS.map(function(x){var a=S.pv[x.p.id],h=S.hist.filter(function(k){return k.p===x.p.id;}).pop();return '<a class="cx pv" style="--c:#8be9fd;display:block" href="#/sim/'+x.id+'"><span class="ano">Inédito</span><h3>'+x.nome+', no estilo da FGV</h3><p style="margin-top:8px">'+x.q.length+' questões escritas para este site, com tempo, nota por matéria e explicação de cada resposta. Não é prova real.</p><p class="lin"><span class="tag">'+x.horas+' horas</span>'+(h?'<span class="tag ok">última nota '+num(h.n)+'</span>':a&&Object.keys(a.r).length?'<span class="tag at">em andamento</span>':"")+'</p></a>';}).join("")+
  [["bacen","BACEN"],["fgv","FGV, a banca do BACEN de 2027"],["cebraspe","Cebraspe, a banca do BACEN em 2013 e 2024"],["quadrix","Quadrix, treino de TI em conselhos"]].map(function(g){return '<h2>'+g[1]+'</h2><div class="g g2">'+PROVAS.filter(function(p){return p.grupo===g[0];}).sort(function(x,y){return y.ano-x.ano;}).map(function(p){
    var h=S.hist.filter(function(x){return x.p===p.id;}),u=h[h.length-1],a=S.pv[p.id];
    return '<a class="cx pv" style="--c:'+BC[p.grupo]+'" href="#/prova/'+p.id+'"><span class="ano">'+p.ano+'</span><h3>'+p.nome+'</h3><p style="margin-top:8px">'+p.serve+'</p><p class="lin"><span class="tag">'+p.n+' questões</span><span class="tag">'+(p.tipo==="CE"?"certo ou errado":"5 alternativas")+'</span><span class="tag '+(p.status==="definitivo"?"ok":"at")+'">gabarito '+p.status+'</span>'+(COM_DE[p.id]?'<span class="tag at">'+(COM_DE[p.id]<p.n?COM_DE[p.id]+" comentadas":"comentada")+'</span>':"")+(u?'<span class="tag ok">última nota '+num(u.n)+'</span>':a&&Object.keys(a.r).length?'<span class="tag at">em andamento</span>':"")+'</p></a>';}).join("")+'</div>';}).join("")+
  (S.hist.length?'<h2>Histórico</h2><div class="rol"><table><tr><th>Data</th><th>Prova</th><th class="num">Acertos</th><th class="num">Erros</th><th class="num">Em branco</th><th class="num">Nota</th><th class="num">Tempo</th></tr>'+S.hist.slice().reverse().map(function(h){return '<tr><td>'+esc(br(h.d))+'</td><td>'+(PV[h.p]?PV[h.p].nome:esc(h.p))+'</td><td class="num">'+esc(h.a)+'</td><td class="num">'+esc(h.e)+'</td><td class="num">'+esc(h.b)+'</td><td class="num">'+num(+h.n)+'</td><td class="num">'+relogio(+h.s)+'</td></tr>';}).join("")+'</table></div>':""));
};
SIMULADOS.forEach(function(x){x.q.forEach(function(q,i){x.p.disc[i+1]=TP[q[0]].m;});});
function corrigeProva(p,r){
  var z=function(){return {a:0,e:0,b:0,n:0,t:0};},T=z(),B=p.blocos.map(z),M={},X={};
  p.gab.forEach(function(g,i){var n=i+1,x=r[n],bi=0;p.blocos.forEach(function(b,k){if(n>=b[1]&&n<=b[2])bi=k;});
    var d=p.disc[n],m=M[d]=M[d]||z(),tp=p.top[n],alv=[T,B[bi],m],c=g==="X"||x===g;
    alv.forEach(function(o){o.t++;if(c){o.a++;o.n++;}else if(x){o.e++;o.n+=p.erro;}else o.b++;});
    if(!c&&tp){X[tp]=(X[tp]||0)+1;}});
  return {T:T,B:B,M:M,X:X};}
/* --- simulado inédito --- */
R.sim=function(id){
  var x=SIMULADOS.filter(function(k){return k.id===id;})[0]||SIMULADOS[0],p=x.p,a=S.pv[p.id];if(!a||typeof a.r!=="object")a=S.pv[p.id]={r:{},s:0,ok:false};
  var ini=0,tempo=function(){return a.s+(ini?(Date.now()-ini)/1000:0);},comecou=a.s>0||Object.keys(a.r).length>0;
  var cab=topo("Treinar",x.nome+", no estilo da FGV",p.n+" questões inéditas de cinco alternativas, em "+p.horas+" horas. No fim, você vê a nota por matéria e a explicação de cada questão.");
  if(!comecou&&!a.ok){main(cab+'<section class="cx chama agp">'+siri("estuda")+'<div><h2>Antes de começar</h2><p>Reserve '+p.horas+' horas sem interrupção, ou pause e continue depois: as respostas ficam guardadas. Erro não desconta ponto, então não deixe questão em branco.</p><p class="lin"><button class="btn pri" id="vai">Começar o simulado</button></p></div></section>'+
    '<h2>O que cai</h2><div class="cx">'+contaSim(x).map(function(c){return '<div class="hb" '+mc(c[0])+'><span>'+MATERIAS[c[0]].n+'</span><div><i style="width:'+100*c[1]/15+'%"></i></div><b>'+c[1]+'</b></div>';}).join("")+'</div>'+
    '<div class="nota"><b>Isto é uma aproximação.</b> As questões foram escritas para este site e não são da FGV. Ele foi feito antes do edital de 2027 e segue as matérias de 2024. Hoje, serve para treinar o estilo da banca. Do edital novo, use as partes de português, dados, banco de dados, lógica e LGPD.</div>');
    $("#vai").onclick=function(){a.s=1;salva();rota();$("#anda").click();};return;}
  var L5=["A","B","C","D","E"],q=function(k,i){var n=i+1,g=p.gab[i],m=a.r[n],ok=m===g;return (p.blocos.map(function(b){return b[1]===n?'<h2>'+b[0]+'</h2>':"";}).join(""))+(i===0?'<section class="cx txs"><p class="k">Texto para as questões de português</p>'+x.texto.map(function(t){return '<p>'+t+'</p>';}).join("")+'</section>':"")+
    '<article class="q" id="q'+n+'"><p class="k">Questão '+n+(a.ok?", "+MATERIAS[TP[k[0]].m].n+(m?ok?", certa":", errada":", em branco"):"")+'</p><div class="eq">'+k[1]+'</div><div class="alts" data-n="'+n+'">'+k[2].map(function(t,j){var l=L5[j];return '<button class="alt'+(a.ok?l===g?" certa":l===m?" errada":"":"")+'" data-x="'+l+'" aria-pressed="'+(m===l)+'"'+(a.ok?" disabled":"")+'><b>'+l+'</b><span>'+t+'</span></button>';}).join("")+'</div>'+(a.ok?'<p class="exp">'+(m&&!ok?"Você marcou "+m+". ":"")+"Resposta: "+g+". "+k[4]+' <a href="#/t/'+k[0]+'">Rever '+TP[k[0]].t+'</a></p>':"")+'</article>';};
  main(cab+'<div id="res"></div><div class="fixa lin entre"><span class="lin"><span class="tempo" id="tm"></span><span class="m p" id="qt"></span></span><span class="lin">'+(a.ok?'<button class="btn mini" id="zera">Refazer</button>':'<button class="btn mini lim" id="falta">Ir para a próxima em branco</button><button class="btn mini" id="anda">'+(a.s>1?"Continuar":"Iniciar")+' tempo</button><button class="btn mini pri" id="corr">Corrigir</button>')+'</span></div>'+x.q.map(q).join(""));
  var pinta=function(){$("#tm").textContent=relogio(tempo())+" de "+relogio(p.horas*3600);$("#qt").textContent=Object.keys(a.r).length+" de "+p.n+" respondidas";};pinta();
  if(a.ok){resultado(p,a);$("#zera").onclick=function(){dois(this,"Apagar as respostas e refazer?",function(){S.pv[p.id]={r:{},s:0,ok:false};salva();rota(true);scrollTo(0,0);});};return;}
  var iv=setInterval(function(){if(ini)pinta();},1000),guarda=function(){a.s=tempo();if(ini)ini=Date.now();salva();},para=function(){a.s=tempo();ini=0;salva();};
  solta=function(){clearInterval(iv);if(ini)para();removeEventListener("pagehide",guarda);};addEventListener("pagehide",guarda);
  $("#conteudo").onclick=function(e){var b=e.target.closest("[data-x]");if(!b)return;var g=b.parentNode,n=g.dataset.n,on=a.r[n]===b.dataset.x;$$("button",g).forEach(function(y){y.setAttribute("aria-pressed","false");});if(on)delete a.r[n];else{a.r[n]=b.dataset.x;b.setAttribute("aria-pressed","true");}guarda();pinta();};
  $("#anda").onclick=function(){if(ini){para();this.textContent="Continuar tempo";}else{ini=Date.now();this.textContent="Pausar";}pinta();};
  $("#falta").onclick=function(){for(var n=1;n<=p.n;n++)if(!a.r[n]){var y=$("#q"+n).getBoundingClientRect().top+scrollY-($(".fixa").offsetHeight+70);scrollTo(0,y);return;}avisa("Todas as questões têm resposta.");};
  $("#corr").onclick=function(){var f=p.n-Object.keys(a.r).length,go=function(){para();a.ok=true;var C=corrigeProva(p,a.r),c=C.T,tp={},M={};
      p.gab.forEach(function(g,i){var t=p.top[i+1],m=a.r[i+1];if(m||f<p.n/2){tp[t]=1;anota(t,m===g,m?"q":"b",true);}});
      Object.keys(tp).forEach(function(i){confere(i,true);});ordemProva(p,a.r).slice(0,3).forEach(function(z){if(situ(z.i)!=="bom")entra(z.i);});Object.keys(C.M).forEach(function(m){M[m]=[C.M[m].a,C.M[m].t];});
      ganha("s:"+p.id+":"+hoje(),PT.simulado);somaHoje("q");S.hist.push({p:p.id,d:hoje(),a:c.a,e:c.e,b:c.b,n:c.n,s:Math.round(a.s),m:M});salva();rota(true);scrollTo(0,0);};
    if(!Object.keys(a.r).length)return avisa("Responda pelo menos uma questão antes de corrigir.");if(f)dois(this,"Corrigir com "+f+" em branco?",go);else go();};
};
function contaSim(x){var o={};x.q.forEach(function(q){var m=TP[q[0]].m;o[m]=(o[m]||0)+1;});return Object.keys(o).map(function(m){return [m,o[m]];}).sort(function(a,b){return b[1]-a[1];});}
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
  $("#corr").onclick=function(){var f=p.n-Object.keys(a.r).length,go=function(){para();a.ok=true;var c=corrigeProva(p,a.r).T;Object.keys(a.r).forEach(function(n){var g=p.gab[n-1];S.ct[id+"#"+n]={r:a.r[n],ok:g==="X"||a.r[n]===g,u:hoje()};});
      var tp={},C=corrigeProva(p,a.r),M={},rs=function(n,ok,k){tp[p.top[n]]=1;anota(p.top[n],ok,k,true);};Object.keys(a.r).forEach(function(n){if(p.top[n]&&p.gab[n-1]!=="X")rs(n,a.r[n]===p.gab[n-1],"p");});brancos(p,a.r).forEach(function(n){rs(n,false,"b");});
      Object.keys(tp).forEach(function(i){confere(i,true);});ordemProva(p,a.r).slice(0,3).forEach(function(x){if(situ(x.i)!=="bom")entra(x.i);});Object.keys(C.M).forEach(function(m){M[m]=[C.M[m].a,C.M[m].t];});
      ganha("s:"+id+":"+hoje(),PT.simulado);somaHoje("q");S.hist.push({p:id,d:hoje(),a:c.a,e:c.e,b:c.b,n:c.n,s:Math.round(a.s),m:M});salva();rota(true);scrollTo(0,0);};
    if(Object.keys(a.r).length===0)return avisa("Marque pelo menos uma resposta antes de corrigir.");if(f)dois(this,"Corrigir com "+f+" em branco?",go);else go();};
};
function dois(b,t,f){if(b.dataset.cf){f();return;}var o=b.textContent;b.dataset.cf=1;b.textContent=t;setTimeout(function(){if(b.isConnected){b.textContent=o;delete b.dataset.cf;}},4000);}
function resultado(p,a){var c=corrigeProva(p,a.r),min=p.min,ok=min==null?null:c.T.n>=min&&p.blocos.every(function(b,i){return b[3]==null||c.B[i].n>=b[3];});
  $("#res").innerHTML=L('<section class="cx" style="margin-bottom:22px"><p class="k">Resultado</p><p class="pfim">'+num(c.T.n)+' <span class="m" style="font-size:1.2rem">de '+c.T.t+'</span></p><p>'+pl(c.T.a,"acerto","acertos")+', '+pl(c.T.e,"erro","erros")+' e '+c.T.b+' em branco.'+(ok==null?"":ok?" Você passou dos mínimos.":" Você ficou abaixo de algum mínimo.")+'</p>'+
  '<div class="rol"><table><tr><th>Bloco</th><th class="num">Acertos</th><th class="num">Erros</th><th class="num">Nota</th>'+(min==null?"":'<th class="num">Mínimo</th>')+'</tr>'+p.blocos.map(function(b,i){var x=c.B[i];return '<tr><td>'+b[0]+'</td><td class="num">'+x.a+' de '+x.t+'</td><td class="num">'+x.e+'</td><td class="num">'+num(x.n)+'</td>'+(min==null?"":'<td class="num">'+b[3]+(x.n>=b[3]?", passou":", abaixo")+'</td>')+'</tr>';}).join("")+(min==null?"":'<tr><td><b>Total</b></td><td class="num">'+c.T.a+' de '+c.T.t+'</td><td class="num">'+c.T.e+'</td><td class="num">'+num(c.T.n)+'</td><td class="num">'+min+(c.T.n>=min?", passou":", abaixo")+'</td></tr>')+'</table></div>'+
  '</section>'+diagnostico(p,a.r,c)+comentadas(p,a.r));pintaCom($("#res"));}
/* pontos que faltaram, pela regra da prova: o erro custa o ponto e o desconto; o branco, só o ponto */
function perdas(p,r){var o={},m={},tt={e:0,b:0,pe:0,pb:0};p.gab.forEach(function(g,k){var n=k+1,x=r[n],t=p.top[n],d=p.disc[n];if(g==="X"||x===g)return;var v=x?1-p.erro:1;tt[x?"e":"b"]++;tt[x?"pe":"pb"]+=v;
  [[m,d],[o,t]].forEach(function(z){if(!z[1])return;var q=z[0][z[1]]=z[0][z[1]]||{p:0,e:0,b:0};q.p+=v;q[x?"e":"b"]++;});});return {t:o,m:m,T:tt};}
function ordemProva(p,r){var o=perdas(p,r).t,meio=Object.keys(r).length<p.n/2;return Object.keys(o).filter(function(i){return TP[i].c!=="C"&&(!meio||o[i].e);}).map(function(i){var m=medida(i);return {i:i,x:o[i],v:(meio?o[i].e*(1-p.erro):o[i].p)*((PESO[i]||0)+1)*(m.n?1-m.p+.1:1)*(situ(i)==="bom"?.3:1)};}).sort(function(a,b){return b.v-a.v;});}
function errou(x){return [x.e?pl(x.e,"erro","erros"):"",x.b?x.b+" em branco":""].filter(Boolean).join(" e ");}
function diagnostico(p,r,c){var d=perdas(p,r),T=d.T,tot=T.pe+T.pb,meio=Object.keys(r).length<p.n/2;if(!tot)return '<section class="cx dgn"><h2>Diagnóstico</h2><p>Você não perdeu nenhum ponto nesta prova.</p></section>';
  var hs=S.hist.filter(function(h){return h.p===p.id;}),ant=hs[hs.length-2],at=hs[hs.length-1],ms=Object.keys(d.m).sort(function(x,y){return d.m[y].p-d.m[x].p;}),mx=d.m[ms[0]].p,l=ordemProva(p,r),l3=l.slice(0,3),todos=Object.keys(d.t).sort(function(x,y){return d.t[y].p-d.t[x].p;});
  return '<section class="dgn"><h2>O que mais tirou pontos</h2><p>Faltaram '+num(tot)+' pontos: '+[T.e?num(T.pe)+' em '+pl(T.e,"erro","erros"):"",T.b?num(T.pb)+' em '+pl(T.b,"questão","questões")+' em branco':""].filter(Boolean).join(" e ")+'.'+(p.erro&&T.e?" Cada erro custa "+num(1-p.erro)+": o ponto que você não fez e o desconto.":"")+' A maior perda foi em <b>'+MATERIAS[ms[0]].n+'</b>, com '+num(100*mx/tot)+'% do total.</p>'+
  (meio?'<div class="nota">Você respondeu menos da metade da prova. O que ficou em branco entra na nota, mas não conta como ponto fraco.</div>':"")+
  (ant&&at?'<p class="evo"><b>Em relação à tentativa de '+br(ant.d)+':</b> a nota foi de '+num(+ant.n)+' para '+num(+at.n)+'. Refazer a mesma prova ajuda a fixar, mas parte do ganho é memória.</p>':"")+
  '<div class="cx">'+ms.map(function(m){var x=d.m[m],k=c.M[m],o=ant&&ant.m&&ant.m[m];return '<div class="hb pd" '+mc(m)+'><span>'+MATERIAS[m].n+'<small>'+k.a+' de '+k.t+' certas'+(o?", antes "+(+o[0]):"")+'</small></span><div><i style="width:'+100*x.p/mx+'%"></i></div><b>-'+num(x.p)+'</b></div>';}).join("")+'</div>'+
  (l3.length?'<h2>Por onde melhorar</h2><p class="m">A ordem junta três coisas: os pontos perdidos aqui, seu histórico no assunto e o peso dele no edital de 2027.</p><div class="rfs">'+l3.map(function(x,k){return cartaoRf(x.i,k+1,"Nesta prova: "+errou(x.x)+", "+num(x.x.p)+" pontos a menos.");}).join("")+'</div>':"")+
  (todos.length?'<details class="cx" style="margin:18px 0"><summary>Todos os assuntos em que você perdeu pontos ('+todos.length+')</summary><div style="margin-top:10px">'+lista(todos,function(i){return '<span class="m p">'+errou(d.t[i])+', -'+num(d.t[i].p)+'</span>'+(TP[i].c==="C"?'<span class="tag">extra</span>':pede(i));})+'</div></details>':"")+
  '<p class="lin"><a class="btn pri" href="#/reforco">Ver meu plano completo</a></p></section>';}

/* --- onde melhorar --- */
function pede(i){return S.rf[i]?'<span class="tag at">no reforço</span>':'<button class="btn mini lim" data-a="rfadd" data-i="'+i+'">Pôr no reforço</button>';}
function pesoT(i){var t=noEd(i);return t.charAt(0).toLowerCase()+t.slice(1);}
function frase(i){var m=medida(i);return !m.n?"Ainda sem respostas neste assunto.":"Você acertou "+m.a+" "+(m.n===1?"em 1 resposta":"das últimas "+m.n+" respostas")+".";}
function bolas(l){return '<span class="bls" role="img" aria-label="Últimas respostas, da mais antiga à mais nova: '+l.map(function(x){return x[1]?"certa":"errada";}).join(", ")+'">'+l.map(function(x){return '<i class="'+(x[1]?"on":"")+'">'+ic(x[1]?"ok":"x")+'</i>';}).join("")+'</span>';}
function passosRf(id){var r=S.rf[id],er=errosDe(id),nv=itensDe({t:id,de:2013,ate:2024,o:"novas"}).length,al=Math.min(5,nv+r.q),B=function(a){return 'data-a="'+a+'" data-i="'+id+'"';};
  return [{t:"Reler o conteúdo",b:"Reler o conteúdo",ok:!!r.l,h:'href="#/t/'+id+'"'},{t:"Treinar com cartões e questões inéditas",b:"Treinar agora",ok:!!r.t,h:B("rft")}].concat(al?[{t:"Resolver questões de prova",s:Math.min(r.q,al)+" de "+al,b:"Resolver questões de prova",ok:r.q>=al,h:B("rfq")}]:[],er||r.er?[{t:"Refazer as de prova que você errou",s:er?pl(er,"restante","restantes"):"",b:"Refazer as que errei",ok:!er,h:B("rfe")}]:[]);}
function bot(p,t,c){return p.h.indexOf("href")===0?'<a class="btn '+c+'" '+p.h+'>'+t+'</a>':'<button class="btn '+c+'" '+p.h+'>'+t+'</button>';}
function cartaoRf(id,k,mot){var t=TP[id],m=medida(id),r=S.rf[id],h='<article class="cx rfx" '+mc(t.m)+'><header><span class="nr">'+k+'</span><div><h3><a href="#/t/'+id+'">'+t.t+'</a></h3><p class="m p">'+MATERIAS[t.m].n+', '+pesoT(id)+'</p></div></header>'+(mot?'<p>'+mot+'</p>':"")+'<p>'+frase(id)+(m.n&&m.falta?' <span class="tag">poucos dados</span>':"")+'</p>'+(m.n?bolas(m.l):"");
  if(!r)return h+'<p class="pf lin">'+(situ(id)==="bom"?'<span class="m p">Seu histórico aqui é bom. Reveja só o que errou.</span>':"")+pede(id)+'</p></article>';
  var ps=passosRf(id),px=ps.filter(function(x){return !x.ok;})[0];
  return h+'<ol class="pss">'+ps.map(function(x){return '<li class="'+(x.ok?"ok":x===px?"vez":"")+'"><i>'+ic("ok")+'</i>'+bot(x,x.t,"txt")+(x.s?'<span class="m p">'+x.s+'</span>':"")+'</li>';}).join("")+'</ol>'+
  '<p class="pf">'+(px?bot(px,px.b,"pri"):'<button class="btn pri" data-a="rft" data-i="'+id+'">Treinar de novo</button>')+'</p><p class="m p">'+(px?"":"Você fez todos os passos e ainda não chegou a 70%. ")+(m.falta?"Sai do reforço com 70% de acerto em pelo menos 5 respostas. "+(m.falta===1?"Falta 1.":"Faltam "+m.falta+"."):"Sai do reforço quando chegar a 70% nas últimas 10 respostas. Hoje: "+Math.round(100*m.p)+"%.")+'</p></article>';}
function faixaRf(){var l=noReforco();if(!l.length)return "";var i=l[0],px=passosRf(i).filter(function(x){return !x.ok;})[0];
  return '<div class="frf"><span class="icm">'+ic("alvo")+'</span><p><b>Reforço: '+TP[i].t+'.</b> '+(px?"Próximo passo: "+px.t.charAt(0).toLowerCase()+px.t.slice(1)+".":"Ainda abaixo de 70%. Treine de novo.")+'</p><span class="lin">'+(px?bot(px,"Continuar","mini pri"):'<button class="btn mini pri" data-a="rft" data-i="'+i+'">Treinar</button>')+'<a class="btn mini lim" href="#/reforco">Ver '+(l.length>1?"os "+l.length+" assuntos":"o plano")+'</a></span></div>';}
function treinaRf(id){var t=TP[id],it=(window.INTRO||{})[id],q=t.q.map(function(_,i){return id+"#"+i;}).sort(function(a,b){var v=function(k){var r=S.q[k];return !r?1:r.err?0:2;};return v(a)-v(b);});ROTA="#/reforco";if(solta){var f=solta;solta=null;f();}$("#conteudo").onclick=null;tom(cor(t.m));main('<div id="ses"></div>');
  sessao($("#ses"),[{txt:'<ul class="pgl">'+(it?it.r:[t.d]).map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>',tt:"Revisão em 1 minuto",r:t.t},{txt:'<ul class="pgl">'+t.pg.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>',tt:"Cuidado com estas pegadinhas",r:t.t}].concat(t.f.map(function(x,i){return {f:id+"#"+i,t:t,x:x};}),q.map(function(k){return {q:k};})),
    function(r){var e=S.rf[id],m;if(e&&!e.t){e.t=1;somaHoje("rf");}m=medida(id);return {t:e?"Treino de reforço feito":"Assunto recuperado",p:t.t+(e?": "+m.a+" certas nas últimas "+m.n+" respostas. Agora confirme nas questões de prova.":" saiu do reforço."),h:"#/reforco",b:"Voltar ao plano"};},"#/reforco");}
R.reforco=function(){tom("#ff7096");
  var l=noReforco(),com=Object.keys(S.dg).filter(function(i){return TP[i]&&S.dg[i].length;}),cedo=com.filter(function(i){return !S.rf[i]&&situ(i)==="cedo"&&medida(i).e;}).sort(function(a,b){return risco(b)-risco(a);}),fora=Object.keys(S.rfok).filter(function(i){return TP[i]&&!S.rf[i];}).sort(function(a,b){return S.rfok[a].d<S.rfok[b].d?1:-1;});
  var ev=com.filter(function(i){return S.dg[i].length>=6;}).map(function(i){var g=S.dg[i],f=function(v){return Math.round(100*v.filter(function(x){return x[1];}).length/v.length);},n=Math.min(10,Math.floor(g.length/2));return {i:i,a:f(g.slice(0,n)),b:f(g.slice(-n)),l:g.slice(-10)};}).sort(function(x,y){return Math.abs(y.b-y.a)-Math.abs(x.b-x.a);});
  var linhaEv=function(x){var d=x.b-x.a;return '<tr><td><a href="#/t/'+x.i+'">'+TP[x.i].t+'</a></td><td>'+bolas(x.l)+'</td><td class="num">'+x.a+'%</td><td class="num"><b>'+x.b+'%</b></td><td><span class="tag '+(d>0?"ok":"")+'">'+(d>0?"subiu "+d:d<0?"caiu "+-d:"igual")+'</span></td></tr>';},tab=function(v){return '<div class="rol"><table><tr><th>Assunto</th><th>Últimas respostas</th><th class="num">Começo</th><th class="num">Agora</th><th>Mudança, em pontos</th></tr>'+v.map(linhaEv).join("")+'</table></div>';};
  main(topo("Acompanhar","Onde melhorar","O que mais está tirando seus pontos e o que fazer agora, a partir das provas e questões que você respondeu.")+
  (!com.length?'<div class="cx chama">'+siri("estuda")+'<div><h3>Faltam respostas para o diagnóstico</h3><p class="m">Faça a prova do Tesouro 2024, da FGV. Ao corrigir, o site mostra o que mais pesou e monta seu plano.</p><p class="lin"><a class="btn pri" href="#/prova/stntd24">Fazer a prova</a><a class="btn lim" href="#/caderno">Resolver por assunto</a></p></div></div>':
  l.length?'<div class="cx chama">'+siri("estuda")+'<div><h3>Comece por '+TP[l[0]].t+'</h3><p>'+frase(l[0])+' '+noEd(l[0])+'.'+(medida(l[0]).falta?" Ainda são poucas respostas, então trate como indício.":"")+'</p></div></div><h2>Seu plano agora</h2><p class="m">Faça um assunto por vez, na ordem dos passos.</p><div class="rfs">'+l.slice(0,3).map(function(i,k){return cartaoRf(i,k+1);}).join("")+'</div>':
  '<div class="cx chama">'+siri("festa")+'<div><h3>Nenhum assunto no reforço agora</h3><p class="m">Continue resolvendo questões. Um assunto entra aqui quando o acerto fica abaixo de 70%.</p><a class="btn pri" href="#/caderno">Resolver questões</a></div></div>')+
  (l.length>3?'<h2>Na fila</h2><p class="m p">Entram no plano conforme você fecha os de cima.</p>'+lista(l.slice(3),function(i){var m=medida(i);return '<span class="m p">'+m.a+' de '+m.n+' certas, '+pesoT(i)+'</span>'+(m.falta?'<span class="tag">poucos dados</span>':"");}):"")+
  (cedo.length?'<h2>Ainda é cedo para dizer</h2><p class="m p">Você errou aqui, mas respondeu menos de 5 questões. Responda mais algumas para confirmar.</p>'+lista(cedo.slice(0,8),function(i){var m=medida(i);return '<span class="m p">'+m.a+' de '+m.n+' certas</span><button class="btn mini lim" data-a="rfq" data-i="'+i+'">Responder mais '+m.falta+'</button>';}):"")+
  (ev.length?'<h2>Sua evolução por assunto</h2><p class="m p">Compara suas primeiras respostas guardadas com as mais recentes, em grupos do mesmo tamanho.</p><div class="cx">'+tab(ev.slice(0,8))+(ev.length>8?'<details><summary>Ver os outros '+(ev.length-8)+'</summary>'+tab(ev.slice(8))+'</details>':"")+'</div>':"")+
  (fora.length?'<h2>Já saíram do reforço</h2>'+lista(fora,function(i){var x=S.rfok[i];return '<span class="tag ok">de '+(+x.de)+'% para '+(+x.ate)+'%</span><span class="m p">'+esc(br(x.d))+'</span>';}):"")+
  '<details class="cx" style="margin-top:32px"><summary>Como o site decide</summary><ul style="margin-top:12px"><li>Contam as questões de prova, as inéditas e os itens que você deixou em branco em prova corrigida. Se você respondeu menos da metade da prova, os brancos não contam.</li><li>Um assunto que fica vermelho na aula de revisão da semana também entra aqui.</li><li>Para cada assunto valem as 10 últimas respostas. Repetir a mesma questão logo depois de errar não conta.</li><li>A ordem multiplica sua taxa de erro pelas questões esperadas do assunto. O edital de 2027 dá o total de cada bloco, e a divisão dentro do bloco é estimativa nossa.</li><li>Com menos de 5 respostas, o resultado é só um indício.</li></ul></details>');};

/* --- revisões --- */
R.revisoes=function(){
  var v=vencidos(),c=cartoes(),fut=Object.keys(S.est).filter(function(i){return TP[i]&&S.est[i].p>hoje();}).sort(function(a,b){return S.est[a].p<S.est[b].p?-1:1;});
  main(topo("Treinar","Revisões","O tópico estudado volta em 1, 7, 15 e 30 dias. O cartão que você acerta volta cada vez mais tarde. O que você erra recomeça.")+
  portaSv(semAtual())+'<h2>Cartões de hoje</h2><div id="fc"></div><h2>Tópicos de hoje</h2>'+(v.length?'<p class="m p">Tente lembrar o conteúdo antes de abrir. Depois confira o resumo e refaça as questões.</p>'+lista(v,function(i){return '<span class="m p">desde '+br(S.est[i].p)+'</span><a class="p" href="#/caderno/'+i+'" style="color:var(--cyan)">Questões de prova</a><button class="btn mini" data-a="revi" data-i="'+i+'">Revisei</button>';}):'<p class="m">'+(fut.length?"Nenhum tópico para hoje.":"Nenhum tópico estudado ainda. Comece pelas <a href=\"#/materias\">matérias</a>.")+'</p>')+
  (fut.length?'<h2>Próximas</h2>'+lista(fut.slice(0,12),function(i){return '<span class="m p">'+br(S.est[i].p)+'</span>';}):""));
  $("#fc").innerHTML=L(c.length?'<div class="cx chama">'+siri("estuda")+'<div><h3>'+pl(c.length,"cartão","cartões")+' para hoje</h3><p class="m">Cada um que você lembra vale '+PT.cartao+' pontos.</p><button class="btn pri" id="vai">Começar</button></div></div>':'<div class="cx chama">'+siri()+'<div><h3>Nenhum cartão para hoje</h3><p class="m">Os cartões de um tópico entram aqui quando você marca o tópico como estudado.</p></div></div>');
  if(c.length)$("#vai").onclick=function(){main('<div id="ses"></div>');sessao($("#ses"),mistura(c).slice(0,20).map(function(x){return {f:x.k,t:x.t,x:x.f};}),function(r){return {t:"Cartões revisados",p:"Você lembrou "+r.c+" de "+r.n+" de primeira.",h:"#/revisoes",b:"Voltar às revisões"};},"#/revisoes");};
};

/* --- aula de revisão da semana ---
   S.sv: {"1": {m lembrança por tópico (0, 1, 2), l tópicos (só nas revisões gerais), q questões, e erros a refazer, d dia da lista de erros, x trocas abertas, t pegadinhas, c motivo de cada erro, f dia em que fechou, r cor por tópico}}.
   Depois da última semana, a chave é "d" mais a segunda-feira. As listas ficam fixas a partir da primeira resposta. */
var MOTIVO={n:["Não sabia","Volte à aula do tópico antes de fazer mais questões."],c:["Confundi dois conceitos","Escreva em uma linha a diferença entre os dois e releia a parte do que a banca confunde."],l:["Li mal","Grife o comando e as palavras não, exceto, sempre e somente antes de olhar as alternativas."],p:["Pressa ou chute","Marque a questão, siga adiante e volte no fim com o tempo que sobrou."]};
var CORSV=["Vermelho","Amarelo","Verde"];
function chSv(w){if(w<PLANO.semanas.length)return String(w+1);var d=dt(hoje());return "d"+mais(-((d.getDay()+6)%7));}
function geralSv(w){return w>=PLANO.semanas.length-1;} // sem assunto novo: usa os pontos fracos de todas as semanas
function topSv(w){if(!geralSv(w)){var s=PLANO.semanas[w];return s.ti.concat(s.base);}
  var o=[],ad=function(i){if(TP[i]&&o.indexOf(i)<0&&o.length<8)o.push(i);};noReforco().forEach(ad);marcasSv(w).forEach(ad);Object.keys(S.est).filter(function(i){return TP[i];}).sort(function(a,b){return risco(b)-risco(a);}).forEach(ad);return o;}
function estudadosSv(w){return topSv(w).filter(function(i){return S.est[i]||geralSv(w);});}
/* tópicos que não ficaram verdes na última vez em que passaram por uma revisão anterior */
function marcasSv(w){var u={},k=chSv(w),at=function(x){return x.charAt(0)==="d"?x:"0"+("0"+x).slice(-2);};Object.keys(S.sv).filter(function(x){return S.sv[x].f&&at(x)<at(k);}).sort(function(a,b){return at(a)<at(b)?-1:1;}).forEach(function(x){var r=S.sv[x].r||{};Object.keys(r).forEach(function(i){u[i]=r[i];});});
  return Object.keys(u).filter(function(i){return TP[i]&&u[i]<2;}).sort(function(a,b){return u[a]-u[b]||risco(b)-risco(a);});}
function voltaSv(w){if(geralSv(w))return [];var t=topSv(w),o=marcasSv(w);noReforco().forEach(function(i){if(o.indexOf(i)<0)o.push(i);});return o.filter(function(i){return t.indexOf(i)<0;}).slice(0,3);}
/* até 8 questões da semana, no máximo 2 por tópico e de poucos cadernos, mais 3 de semanas anteriores */
function sorteiaSv(w,ts,vs){var ok=function(x){return x.g!=="X"&&(x.p.id!=="bacen24"||fez("bacen24"));},o=[],n={},pega=function(l,max){var ps={};l.forEach(function(x){(ps[x.p.id]=ps[x.p.id]||[]).push(x);});
    while(max>0){var m=null,mv=0;Object.keys(ps).forEach(function(i){var c={},v=0;ps[i].forEach(function(x){c[x.t]=(c[x.t]||0)+1;});Object.keys(c).forEach(function(t){v+=Math.min(c[t],Math.max(0,2-(n[t]||0)));});v=Math.min(v,max);if(!v)return;v+=(o.some(function(x){return x.p.id===i;})?1.5:0)+(PV[i].banca==="FGV"?.6:0)+(COM_DE[i]?.3:0);if(v>mv){mv=v;m=i;}});
      if(!m)break;ps[m].forEach(function(x){if(max>0&&(n[x.t]||0)<2){n[x.t]=(n[x.t]||0)+1;o.push(x);max--;}});delete ps[m];}},
    de=function(l){return itensDe({de:2016,ate:2024,o:"novas"}).filter(function(x){return l.indexOf(x.t)>=0&&ok(x);});};
  pega(de(ts),8);var an=vs.slice();if(an.length<3&&!geralSv(w))for(var i=w-1;i>=0;i--)estudadosSv(i).forEach(function(t){if(an.indexOf(t)<0&&ts.indexOf(t)<0)an.push(t);});if(an.length)pega(de(an),3);
  return o.map(function(x){return x.p.id+"#"+x.n;});}
function abreSv(w){var k=chSv(w),r=S.sv[k]=S.sv[k]||{m:{},q:[],e:[],d:"",x:{},t:{},c:{},f:"",r:{}},ts=estudadosSv(w),vs=voltaSv(w);
  if(r.f){if(geralSv(w))ts=Object.keys(r.r).filter(function(i){return TP[i];});return {k:k,r:r,ts:ts,vs:geralSv(w)?[]:Object.keys(r.r).filter(function(i){return TP[i]&&topSv(w).indexOf(i)<0;})};}
  if(geralSv(w)){if(r.l&&(Object.keys(r.m).length||r.q.some(function(x){return S.ct[x];})))ts=r.l.filter(function(i){return TP[i];});else r.l=ts;}
  if(!r.q.some(function(x){return S.ct[x];}))r.q=ts.length?sorteiaSv(w,ts,vs):[];
  if(!r.e.some(function(x){return S.ct[x]&&S.ct[x].u>=r.d;})){r.d=hoje();var td=ts.concat(vs);r.e=errosCT().filter(function(x){return td.indexOf(itK(x).t)>=0&&S.ct[x].u!==hoje()&&r.q.indexOf(x)<0;}).sort(function(a,b){return risco(itK(b).t)-risco(itK(a).t);}).slice(0,5);}
  r.q=r.q.filter(valK);r.e=r.e.filter(valK);return {k:k,r:r,ts:ts,vs:vs};}
function portaSv(w){var k=chSv(w),r=S.sv[k]||{},at=semAtual();if(w>at)return "";var n=estudadosSv(w).length;
  return '<a class="cx chama psv" href="#/semana'+(w<PLANO.semanas.length?"/"+(w+1):"")+'"><span class="icm" style="--c:#58c4f6">'+ic(r.f?"ok":"rev")+'</span><div><h3>Aula de revisão da semana'+(w<PLANO.semanas.length?" "+(w+1):"")+'</h3><p class="m p">'+(r.f?"Fechada em "+br(r.f)+".":n?"Uma hora para fechar a semana: "+pl(n,"tópico","tópicos")+", seus erros e questões misturadas.":"Abre quando você estudar o primeiro tópico da semana.")+'</p></div></a>';}
R.semana=function(a){tom("#58c4f6");
  var n=PLANO.semanas.length,at=semAtual(),w=/^\d+$/.test(a||"")&&+a>=1&&+a<=n?+a-1:at,s=PLANO.semanas[w],D=SEMREV[Math.min(w,n-1)],o=abreSv(w),r=o.r,k=o.k,td=o.ts.concat(o.vs),falta=geralSv(w)?[]:topSv(w).filter(function(i){return !S.est[i];});
  var det=BANCA.det.map(function(d,i){return {d:d,i:i};}).filter(function(x){return td.indexOf(x.d[3])>=0;}).slice(0,6);
  var lig=function(t){return t.replace(/\[\[(.+?)\]\]\(([a-z0-9-]+)\)/g,function(_,x,i){return '<a href="#/t/'+i+'">'+x+'</a>';});};
  var resp1=function(l){return l.filter(function(x){return S.ct[x];}).length;},refez=function(x){return S.ct[x]&&S.ct[x].u>=r.d;};
  /* cor de um tópico: junta a lembrança e as respostas desta aula */
  var cores=function(t){var c=0,e=0;r.q.concat(r.e.filter(refez)).forEach(function(x){if(S.ct[x]&&itK(x).t===t){if(S.ct[x].ok)c++;else e++;}});var m=r.m[t];return m===0||e>c?0:m===1||e?1:2;};
  var cab=topo(s?"Semana "+(w+1)+", "+br(s.ini)+" a "+br(s.fim):"Semana de "+br(k.slice(1)),"Aula de revisão"+(s?": "+s.nome:""),"Uma hora para fechar a semana. A aula muda conforme o que você estudou e errou, e o que travar aqui volta na próxima.")+
    '<nav class="chips" aria-label="Semanas">'+PLANO.semanas.map(function(_,i){return i>at?"":'<a class="chip" href="#/semana/'+(i+1)+'"'+(i===w?' aria-current="true"':"")+'>Semana '+(i+1)+((S.sv[i+1]||{}).f?", feita":"")+'</a>';}).join("")+(at>=n?'<a class="chip" href="#/semana"'+(w>=n?' aria-current="true"':"")+'>Esta semana</a>':"")+'</nav>';
  var vid=function(){var vs=D.v||[];if(w>=n-1){vs=[];SEMREV.forEach(function(x){x.v.forEach(function(v){if(!v[3]||td.indexOf(v[3])>=0)vs.push(v);});});}
    return vs.length?'<h2>Se travou, veja em vídeo</h2><p class="m" style="max-width:70ch">Aulas gratuitas de outros professores, no YouTube. Conferimos o título e o canal, mas não assistimos ao conteúdo. Se algo divergir da aula daqui, confira na lei ou na norma. Veja só o do assunto que travou: o vídeo não entra na hora da revisão.</p><ul class="lista vds">'+vs.map(function(v){var f=v[3]&&(cores(v[3])===0&&(r.m[v[3]]!=null)||S.rf[v[3]]);return '<li '+mc(v[3]?TP[v[3]].m:"por")+'><span class="pt">'+link("https://www.youtube.com/watch?v="+v[0],v[1])+'<small class="m p">'+v[2]+'</small></span><span class="lin">'+(f?'<span class="tag at">indicado para você</span>':"")+'</span></li>';}).join("")+'</ul>':"";};
  if(!o.ts.length){main(cab+'<div class="cx chama" style="margin-top:20px">'+siri("estuda")+'<div><h3>Ainda não há o que revisar</h3><p>A aula usa os tópicos que você marcou como estudados. Comece por um destes e volte na sexta.</p></div></div>'+(falta.length?lista(falta):'<p><a class="btn pri" href="#/">Ir para a trilha</a></p>')+vid());return;}
  var passo=function(i,t,m,p,c){return '<section class="cx svp" id="sv'+i+'"><header><span class="nr">'+i+'</span><div><h2>'+t+'</h2><p class="m p">'+m+' minutos. '+p+'</p></div><span class="tag" data-st="'+i+'"></span></header>'+c+'</section>';};
  var lemb=function(t){var m=r.m[t],q=INTRO[t]&&INTRO[t].r||[];return '<li class="svt" data-t="'+t+'" '+mc(TP[t].m)+'><h3><a href="#/t/'+t+'">'+TP[t].t+'</a>'+(o.vs.indexOf(t)>=0?' <span class="tag at">voltou</span>':"")+'</h3><details'+(m!=null?" open":"")+'><summary>Já escrevi. Mostrar os pontos</summary><ul>'+q.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul><div class="lin" role="group" aria-label="Quanto você lembrou">'+["Não lembrei","Em parte","Lembrei"].map(function(x,i){return '<button class="chip" data-m="'+i+'" aria-pressed="'+(m===i)+'">'+x+'</button>';}).join("")+'</div></details></li>';};
  main(cab+'<div class="cx svb"><p><b id="sv-n"></b></p><div class="barra"><i id="sv-b"></i></div></div>'+
    (falta.length?'<p class="nota">Ficaram de fora, porque ainda não foram estudados: '+falta.map(function(i){return '<a href="#/t/'+i+'">'+TP[i].t+'</a>';}).join(", ")+'.</p>':"")+
    passo(1,"Folha em branco",15,"Pegue papel. Para cada tópico, escreva em um minuto o que lembra, sem abrir nada. Só depois confira.",'<ol class="svl">'+td.map(lemb).join("")+'</ol>')+
    passo(2,"O fio da semana",10,(D.tr.length?"Leia a história, que junta os assuntos em um caso só. Depois tente dizer a diferença entre os pares antes de abrir.":"Junte o que você errou em semanas diferentes."),'<div class="fio">'+D.fio.map(function(x,i){return '<p>'+(w>=n&&!i?"Aqui não entra assunto novo. O caso é o seu: acima estão os tópicos em que você mais perdeu pontos até agora.":lig(x))+'</p>';}).join("")+'</div>'+(D.tr.length?'<h3>Trocas que a banca faz</h3><div class="g g2">'+D.tr.map(function(x,i){return '<details class="trc" data-x="'+i+'"'+(r.x[i]?" open":"")+'><summary><b>'+x[0]+'</b> ou <b>'+x[1]+'</b>?</summary><p>'+x[2]+' <a href="#/t/'+x[3]+'">Rever</a></p></details>';}).join("")+'</div>':""))+
    passo(3,"Seus erros de volta",10,"Questões reais que você errou nestes assuntos. Resolva de novo, sem procurar a resposta antiga.",r.e.length?'<div id="sv-e"></div>':'<p>Nenhum erro guardado nestes assuntos. Use o tempo no passo seguinte.</p>')+
    passo(4,"Questões misturadas",20,"São de provas reais, desta semana e das anteriores. A mistura é de propósito: na prova, ninguém avisa qual é o assunto.",r.q.length?'<div id="sv-q"></div>':'<p>Acabaram as questões novas destes assuntos até 2024. Refaça as erradas no <a href="#/caderno/erros">caderno</a>.</p>')+
    (det.length?passo(5,"Ache a pegadinha",3,"A frase está certa ou esconde um truque? São frases deste site, não de prova.",'<ul class="svd">'+det.map(function(x){return '<li data-pg="'+x.i+'"></li>';}).join("")+'</ul>'):"")+
    '<section class="cx svp" id="sv6"></section>'+vid());
  var feitos=function(){return [td.every(function(t){return r.m[t]!=null;}),!D.tr.length||D.tr.every(function(_,i){return r.x[i];}),r.e.every(refez),r.q.every(function(x){return S.ct[x];}),det.every(function(x){return r.t[x.i]!=null;})];};
  var fecho=function(){var er=r.q.concat(r.e.filter(refez)).filter(function(x){return S.ct[x]&&!S.ct[x].ok;}),f=feitos(),pode=f[0]&&f[3],v=[[],[],[]];td.forEach(function(t){v[r.f&&r.r[t]!=null?r.r[t]:cores(t)].push(t);});
    var c={},mx=null;er.forEach(function(x){var m=r.c[x];if(m){c[m]=(c[m]||0)+1;if(!mx||c[m]>c[mx])mx=m;}});
    var ger={},gt=0;Object.keys(S.sv).forEach(function(i){var y=S.sv[i].c||{};Object.keys(y).forEach(function(z){ger[y[z]]=(ger[y[z]]||0)+1;gt++;});});
    var h='<header><span class="nr">'+(det.length?6:5)+'</span><div><h2>Fechamento</h2><p class="m p">2 minutos. Diga por que errou e veja o que volta na próxima semana.</p></div>'+(r.f?'<span class="tag ok">feito</span>':"")+'</header>'+
      (er.length?'<h3>Por que você errou?</h3><ul class="svc">'+er.map(function(x){var q=itK(x);return '<li><p><b>'+(q.p.tipo==="CE"?"Item ":"Questão ")+q.n+'</b>, '+q.p.nome.replace(/ \(Tipo.*/,"")+'. <a href="#/t/'+q.t+'">'+TP[q.t].t+'</a></p><div class="lin" role="group" aria-label="Motivo do erro">'+Object.keys(MOTIVO).map(function(m){return '<button class="chip" data-c="'+x+'" data-v="'+m+'" aria-pressed="'+(r.c[x]===m)+'">'+MOTIVO[m][0]+'</button>';}).join("")+'</div></li>';}).join("")+'</ul>'+(mx?'<p class="nota"><b>'+MOTIVO[mx][0]+'</b> foi o motivo mais comum nesta aula. '+MOTIVO[mx][1]+'</p>':"")+(gt>=8?'<p class="m p">Em todas as suas revisões: '+Object.keys(MOTIVO).filter(function(m){return ger[m];}).map(function(m){return MOTIVO[m][0].toLowerCase()+" "+Math.round(100*ger[m]/gt)+"%";}).join(", ")+'.</p>':""):"");
    if(!pode&&!r.f)h+='<p>Para fechar, termine '+(!f[0]?"a folha em branco":"")+(!f[0]&&!f[3]?" e ":"")+(!f[3]?"as questões misturadas":"")+'.</p>';
    else h+='<h3>Como ficou cada tópico</h3><div class="svr">'+v.map(function(l,i){return '<div class="c'+i+'"><h4>'+CORSV[i]+' ('+l.length+')</h4><p class="m p">'+["Vai para o reforço e volta na próxima aula.","Volta na próxima aula.","Pronto. Segue só nas revisões normais."][i]+'</p>'+(l.length?'<ul>'+l.map(function(t){return '<li><a href="#/t/'+t+'">'+TP[t].t+'</a></li>';}).join("")+'</ul>':"")+'</div>';}).join("")+'</div>'+(r.f?'<p>Aula fechada em '+br(r.f)+'. <a href="#/reforco">Ver o reforço</a></p>':'<p><button class="btn pri" id="sv-f">Fechar a semana, vale '+PT.semrev+' pontos</button></p>');
    $("#sv6").innerHTML=L(h);};
  var pinta=function(){var f=feitos(),ns=det.length?5:4,q=0;for(var i=0;i<ns;i++){var g=$('[data-st="'+(i+1)+'"]');if(f[i])q++;if(g){g.textContent=f[i]?"feito":"a fazer";g.className="tag"+(f[i]?" ok":"");}}if(r.f)q++;$("#sv-n").textContent=q+" de "+(ns+1)+" passos feitos";$("#sv-b").style.width=100*q/(ns+1)+"%";fecho();};
  var pintaD=function(li){var x=BANCA.det[+li.dataset.pg],v=r.t[li.dataset.pg],tr=x[1]!==0;li.innerHTML=L('<p>'+x[0]+'</p>'+(v==null?'<div class="lin"><button class="chip" data-j="0">Está certa</button><button class="chip" data-j="1">Tem truque</button></div>':'<p class="p" role="status"><b class="'+(v?"cbom":"cruim")+'">'+(v?"Você acertou.":"Você errou.")+'</b> '+(tr?BANCA.tipos[x[1]]+". ":"A frase está certa. ")+x[2]+' <a href="#/t/'+x[3]+'">Rever</a></p>'));};
  $$("[data-pg]").forEach(pintaD);
  if(r.q.length)pintaItens($("#sv-q"),r.q.map(itK),false,true);
  if(r.e.length){var pd=r.e.filter(function(x){return !refez(x);});pintaItens($("#sv-e"),(pd.length?pd:r.e).map(itK),!!pd.length,true);}
  $$("[data-zera]").forEach(function(b){b.parentNode.remove();});
  pinta();aoResp=pinta;solta=function(){aoResp=null;};
  $$(".trc").forEach(function(d){d.ontoggle=function(){if(d.open&&!r.x[d.dataset.x]){r.x[d.dataset.x]=1;salva();pinta();}};});
  $("#conteudo").onclick=function(e){var b=e.target.closest("button");if(!b)return;var li;
    if(b.dataset.m!=null){if(r.f)return avisa("Esta aula já foi fechada.");li=b.closest("[data-t]");r.m[li.dataset.t]=+b.dataset.m;$$("[data-m]",li).forEach(function(x){x.setAttribute("aria-pressed",x===b);});}
    else if(b.dataset.j!=null){li=b.closest("[data-pg]");r.t[li.dataset.pg]=(BANCA.det[+li.dataset.pg][1]!==0)===(b.dataset.j==="1")?1:0;pintaD(li);}
    else if(b.dataset.c){r.c[b.dataset.c]=b.dataset.v;}
    else if(b.id==="sv-f"){td.forEach(function(t){var c=cores(t);r.r[t]=c;if(c===0&&TP[t].c!=="C")entra(t);if(c===2&&S.est[t]&&S.est[t].p<=hoje())revisa(t);});r.f=hoje();ganha("sv:"+k,PT.semrev);festa();avisa("Semana fechada: "+PT.semrev+" pontos.");lado();}
    else return;salva();pinta();if(b.dataset.c){var y=$('[data-c="'+b.dataset.c+'"][data-v="'+b.dataset.v+'"]');if(y)y.focus({preventScroll:true});}};
};

/* --- escrita ---
   S.es: u estrelas das etapas, t tarefas {"virgula/0":{x,k,ok}}, p parágrafos do dia {data:{x,k,ok}}, c correções registradas. */
var POR_LINHA=75;
function nLinhas(t){return t.trim()?t.trim().split(/\n+/).reduce(function(a,l){return a+Math.ceil(Math.max(1,l.length)/POR_LINHA);},0):0;}
function nPal(t){return (t.match(/\S+/g)||[]).length;}
/* sinais comuns de problema. Não entende o texto: só procura padrões. */
var VICIOS=[[/\bhouveram\b/i,"No sentido de existir, \"haver\" fica no singular: houve."],[/\bhaviam\s+(muit|vári|algu|pouc|dois|duas|três|erro|falha|problema)/i,"No sentido de existir, use \"havia\"."],[/\bfazem\s+(\d+|um|dois|duas|três|quatro|cinco|seis|dez|muitos|vários|alguns)\s+(anos|meses|dias|semanas)/i,"Tempo decorrido pede singular: faz dois anos."],[/\bcuj[oa]s?\s+[oa]s?\b/i,"\"Cujo\" não leva artigo depois."],[/\ba\s+gente\b/i,"\"A gente\" é da fala. Use \"nós\" ou reescreva."],[/\bà\s+partir\b/i,"\"A partir\" não tem crase."],[/\bapartir\b/i,"\"A partir\" se escreve separado."],[/\bà\s+(todos|todas|ela|ele|elas|eles|cada|qualquer|você|vocês)\b/i,"Não há crase antes dessa palavra."],[/\bafim\s+de\b/i,"Finalidade é \"a fim de\", separado."],[/\b(derrepente|concerteza|porisso|encima|menas|seje|esteje)\b/i,"Confira a grafia desta palavra."],[/\ba\s+n[ií]vel\s+de\b/i,"Troque \"a nível de\" por \"em\" ou \"quanto a\"."],[/\bmas\s+porém\b/i,"Use só um: \"mas\" ou \"porém\"."],[/\bsendo\s+que\b/i,"\"Sendo que\" quase sempre pode virar um ponto."],[/\bembora\b[^.,;]{0,40}\s(é|são|está|estão|tem|há|foi)\b/i,"\"Embora\" pede outro modo do verbo: seja, esteja, tenha, haja."],[/\b(pra|pro|tá|né|daí|tipo assim)\b/i,"Palavra da fala. Escreva a forma completa."],[/\bimplica(m|r|rá|rão|ndo)?\s+(em|na|no|nas|nos)\b/i,"No sentido de causar, \"implicar\" dispensa o \"em\"."],[/\bh[áa]\s+[^.,;]{1,25}\s+atrás\b/i,"\"Há\" e \"atrás\" dizem a mesma coisa. Fique com um."],[/\b(eu acho|na minha opinião|ao meu ver)\b/i,"Em prova, afirme direto, sem \"eu acho\"."],[/\bdesde os primórdios\b|\bnos dias de hoje\b|\bhoje em dia\b/i,"Abertura gasta. Comece pelo tema."],[/\bonde\b/i,"Confira: \"onde\" só vale para lugar. Nos outros casos, use \"em que\"."],[/,\S/,"Falta espaço depois da vírgula."],[/\s[,.;:]/,"Há espaço antes do sinal de pontuação."]];
var FRACAS=" para como mais pelo pela pelos pelas esse essa esses essas este esta isso isto quando onde porque também entre sobre seus suas dele dela deles delas muito muitos ainda cada sem ser são está foram pode podem deve devem não que uma com dos das nos nas por seu sua ".split(" ");
function revisor(t){var o=[],fr=t.replace(/\n+/g," ").split(/[.!?]+\s/).filter(function(x){return x.trim();}),ps=t.trim().split(/\n+/),c={},m;
  VICIOS.forEach(function(v){m=v[0].exec(" "+t);if(m){var T=" "+t,i=Math.max(0,m.index-12),j=m.index+m[0].length+12;while(i>0&&/\S/.test(T[i-1]))i--;while(j<T.length&&/\S/.test(T[j]))j++;o.push([T.slice(i,j).trim(),v[1]]);}});
  fr.forEach(function(f){var n=nPal(f);if(n>30)o.push([f.trim().split(/\s+/).slice(0,6).join(" ")+"...","Frase com "+n+" palavras. Veja se cabe um ponto no meio."]);});
  (t.toLowerCase().match(/[a-zà-ÿ]{4,}/g)||[]).forEach(function(w){if(FRACAS.indexOf(w)<0)c[w]=(c[w]||0)+1;});
  Object.keys(c).filter(function(w){return c[w]>=4&&c[w]/nPal(t)>.03;}).sort(function(a,b){return c[b]-c[a];}).slice(0,3).forEach(function(w){o.push([w,"Aparece "+c[w]+" vezes. Se não for termo técnico, varie ou omita."]);});
  if(ps.length>2)ps.forEach(function(x){if((x.match(/[.!?](\s|$)/g)||[]).length<2)o.push([x.split(/\s+/).slice(0,6).join(" ")+"...","Parágrafo de uma frase só. Falta explicação ou exemplo."]);});
  if(t.trim()&&!/[.!?]["”)]?$/.test(t.trim()))o.push([t.trim().split(/\s+/).slice(-4).join(" "),"O texto termina sem ponto final."]);
  return o;}
function pedido(c,tx){var n=nLinhas(tx),e=ERROS_ESCRITA.map(function(x){return x[1]+": 0";}).join("\n");
  return "Corrija meu texto. Estou treinando a parte escrita para o concurso do BACEN, perfil Inteligência de Dados, e tenho dificuldade em português. Explique de forma simples.\n\nTIPO: "+c.tipo+"\nTEMA: "+c.tema+"\nPEDIDO: "+semTags(c.p)+(c.q&&c.q.length?"\nO QUE O TEXTO PRECISA TER:\n- "+c.q.map(semTags).filter(function(x){return x.indexOf("Li em voz")!==0;}).join("\n- "):"")+"\n\nMEU TEXTO (cerca de "+pl(n,"linha","linhas")+"):\n\"\"\"\n"+tx.trim()+"\n\"\"\"\n\nCOMO CORRIGIR:\n1. Liste cada erro de português na ordem do texto: o trecho, a correção e a regra em uma frase.\n2. Diga, item por item, o que foi atendido e o que faltou.\n"+(c.max?"3. Dê uma nota estimada de conteúdo, de 0 a "+c.max+", e explique. "+(c.peso?"Desconte "+c.peso+" vezes o número de erros dividido pelo número de linhas, como no BACEN de 2024.":"Avalie se a resposta está certa, o domínio do tema, a fluência e a coerência.")+"\n":"3. Diga o ponto mais forte do texto.\n")+"4. Reescreva só o meu pior trecho, mantendo as minhas ideias.\n5. Termine com a contagem de erros, neste formato:\n"+e;}
function copia(t,ok){var velho=function(){var a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity=0;document.body.appendChild(a);a.select();var f=false;try{f=document.execCommand("copy");}catch(e){}a.remove();ok(f);};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(function(){ok(true);},velho);else velho();}
/* c: {id, tipo, tema, p, q:[conferir], m: modelo em html, min palavras, linhas, max, peso, s: registro {x,k,ok}, grava(), fim()} */
function editor(el,c){
  var s=c.s;s.k=s.k||{};
  el.innerHTML='<label class="k" for="tx-'+c.id+'">Seu texto</label><textarea id="tx-'+c.id+'" class="tx'+(c.max?" gde":"")+'" spellcheck="false" autocomplete="off"></textarea><p class="m p qtd"></p><div class="lin bts"><button class="btn mini" data-e="rev">Procurar sinais de erro</button><button class="btn mini pri" data-e="cop">Copiar para correção</button></div><div class="rvs" role="status"></div>'+
    '<h3>Confira você</h3>'+c.q.map(function(k,i){return '<label class="ck"><input type="checkbox" data-kk="'+i+'"'+(s.k[i]?" checked":"")+'><span>'+k+'</span></label>';}).join("")+(c.m?'<details class="mdl"><summary>Ver um modelo possível</summary>'+c.m+'</details>':"")+'<p class="bfim"><button class="btn '+(s.ok?"lim":"pri")+'" data-e="fim">'+(s.ok?"Feito. Voltar a editar":c.bt||"Marcar como feito")+'</button></p>';
  var tx=$("textarea",el),R1=$(".rvs",el),tm=0,pinta=function(){var n=nLinhas(tx.value);$(".qtd",el).textContent="Cerca de "+pl(n,"linha","linhas")+(c.linhas?" de "+c.linhas:"")+", "+pl(nPal(tx.value),"palavra","palavras")+".";$(".qtd",el).classList.toggle("ruim2",!!c.linhas&&n>c.linhas);};
  tx.value=s.x||"";pinta();var g=function(){clearTimeout(tm);tm=0;s.x=tx.value;c.grava(s);};
  tx.oninput=function(){pinta();clearTimeout(tm);tm=setTimeout(g,400);};
  $$("[data-kk]",el).forEach(function(b){b.onchange=function(){s.k[b.dataset.kk]=b.checked;g();};});
  var falta=function(){var n=nPal(tx.value);if(n>=c.min)return false;avisa(n?"Escreva pelo menos "+c.min+" palavras. Você tem "+n+".":"Escreva o texto primeiro.");tx.focus();return true;};
  if($(".mdl",el))$(".mdl",el).addEventListener("toggle",function(){if(this.open&&nPal(tx.value)<c.min){this.open=false;avisa("Escreva a sua versão antes de ver o modelo.");tx.focus();}});
  el.onclick=function(e){var b=e.target.closest("[data-e]");if(!b)return;var a=b.dataset.e;
    if(a==="rev"){if(falta())return;var l=revisor(tx.value);tx.spellcheck=true;tx.lang="pt-BR";R1.innerHTML='<div class="cx"><h3>'+(l.length?pl(l.length,"ponto","pontos")+" para conferir":"Nenhum sinal conhecido")+'</h3>'+(l.length?'<ul class="sin">'+l.map(function(x){return '<li><b>'+esc(x[0])+'</b><span>'+x[1]+'</span></li>';}).join("")+'</ul>':"")+'<p class="m p">Esta busca só reconhece padrões comuns. Ela não entende o texto, pode errar e não vê a maioria dos erros de vírgula e concordância. Para isso, peça a correção.</p></div>';}
    if(a==="cop"){if(falta())return;g();copia(pedido(c,tx.value),function(ok){R1.innerHTML='<div class="cx"><h3>'+(ok?"Texto copiado":"Copie o texto abaixo")+'</h3>'+(ok?"":'<textarea readonly class="tx">'+esc(pedido(c,tx.value))+'</textarea>')+'<p>Cole no chat do projeto, no Claude. A correção volta com cada erro explicado e uma contagem por tipo.</p><p>Depois, registre a contagem aqui. O site passa a indicar a etapa que você mais precisa treinar.</p>'+formCor(c)+'</div>';var f=$("form",R1);f.onsubmit=function(ev){ev.preventDefault();var er={},t=0;ERROS_ESCRITA.forEach(function(x){var v=Math.max(0,Math.min(99,Math.round(+f[x[0]].value||0)));if(v)er[x[0]]=v;t+=v;});var o={d:hoje(),i:c.id,t:c.tema,l:nLinhas(tx.value),e:er,n:t};if(c.max&&f.nc.value!==""){o.nc=Math.max(0,Math.min(c.max,+f.nc.value));o.max=c.max;o.nf=Math.max(0,o.nc-c.peso*t/Math.max(1,o.l));}S.es.c.push(o);if(S.es.c.length>80)S.es.c.shift();salva();R1.innerHTML='<div class="cx"><h3>Correção registrada</h3>'+(o.nf!=null?'<p>Nota estimada: <b>'+num(o.nf)+'</b> de '+c.max+'. Os erros tiraram '+num(o.nc-o.nf)+'.</p>':"")+'<p>'+(t?pl(t,"erro","erros")+" em "+pl(o.l,"linha","linhas")+".":"Nenhum erro de português. Muito bom.")+'</p>'+L(dicaErro())+'</div>';};});}
    if(a==="fim"){if(!s.ok&&falta())return;s.ok=s.ok?0:1;g();if(s.ok)c.fim(s);salva();lado();b.className="btn "+(s.ok?"lim":"pri");b.textContent=s.ok?"Feito. Voltar a editar":c.bt||"Marcar como feito";if(s.ok&&$(".mdl",el)){$(".mdl",el).open=true;}}};
  return {tx:tx,solta:function(){if(tm)g();}};
}
function formCor(c){return '<form class="fcor">'+ERROS_ESCRITA.map(function(x){return '<label class="f">'+x[1]+'<input type="number" name="'+x[0]+'" min="0" max="99" inputmode="numeric" placeholder="0"></label>';}).join("")+(c.max?'<label class="f">Nota de conteúdo, de 0 a '+c.max+'<input type="number" name="nc" min="0" max="'+c.max+'" step="0.1" inputmode="decimal"></label>':"")+'<button class="btn pri">Registrar</button></form>';}
/* soma as cinco últimas correções e aponta a etapa que treina o erro mais comum */
function errosEsc(){var o={},u=S.es.c.slice(-5);u.forEach(function(c){Object.keys(c.e).forEach(function(k){o[k]=(o[k]||0)+c.e[k];});});return Object.keys(o).map(function(k){return [ERROS_ESCRITA.filter(function(x){return x[0]===k;})[0],o[k]];}).filter(function(x){return x[0];}).sort(function(a,b){return b[1]-a[1];});}
function dicaErro(){var l=errosEsc();if(!l.length)return "";var u=EU[l[0][0][2]];return '<p>Nas últimas correções, seu erro mais comum foi <b>'+l[0][0][1].toLowerCase()+'</b>. <a href="#/escrita/'+u.id+'">Treinar a etapa '+u.n+', '+u.t+'</a>.</p>';}
function temaDia(){return DIARIO[Math.floor(Date.UTC(+hoje().slice(0,4),+hoje().slice(5,7)-1,+hoje().slice(8))/864e5)%DIARIO.length];}
function etapaAt(){return ESCRITA.filter(function(u){return !S.es.u[u.id];})[0];}
R.escrita=function(a,b){tom("#22a35a");
  if(a==="hoje"){var d=temaDia(),h=hoje(),s=S.es.p[h]||{x:"",k:{},ok:0};
    main('<header class="topo"><p class="k"><a href="#/escrita">Escrever</a></p><h1>Parágrafo do dia</h1></header><div class="duo2"><section class="cx tema"><p class="k">'+d.t+'</p><h2>'+d.p+'</h2><p class="m p">De quatro a sete linhas, em cerca de 10 minutos.</p><h3>Roteiro</h3><ol>'+d.r.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ol>'+(d.a?'<p class="m p">Para lembrar o assunto: <a href="#/t/'+d.a+'">'+TP[d.a].t+'</a></p>':"")+'</section><div id="ed"></div></div>');
    var e=editor($("#ed"),{id:"dia",tipo:"parágrafo de quatro a sete linhas",tema:d.t,p:d.p,q:d.r.concat(["Li em voz baixa e nenhuma frase passou de duas linhas"]),m:'<p>'+d.m+'</p>',min:30,linhas:7,s:s,bt:"Concluir o parágrafo de hoje",grava:function(x){S.es.p[h]=x;salva();},fim:function(){if(ganha("ed:"+h,PT.paragrafo))somaHoje("ed");}});solta=e.solta;return;}
  var u=EU[a];
  if(u&&b==="treino"){main('<div id="ses"></div>');var px=ESCRITA[u.n];return rodada($("#ses"),{ks:mistura(u.ex.map(function(_,i){return "w-"+a+"~x"+i;})),vidas:VIDAS,sai:"#/escrita/"+a,fim:function(r){var w=!r.perdeu,n=w?(r.er===0?3:r.er<=2?2:1):0;if(w){if(!S.es.u[a])ganha("we:"+a,PT.etapa);S.es.u[a]=Math.max(n,S.es.u[a]||0);somaHoje("t");}
    return {est:n,t:w?(n===3?"Etapa perfeita":"Etapa concluída"):"Acabaram as vidas",p:w?"Agora use a regra em um texto seu, nas tarefas desta etapa.":"Releia a explicação e tente de novo. São poucos minutos.",b:w?[["Escrever as tarefas","#/escrita/"+a]].concat(px?[["Próxima etapa","#/escrita/"+px.id]]:[]):[["Reler","#/escrita/"+a],["Tentar de novo","#/escrita/"+a+"/treino"]]};}});}
  if(u){var es=[],pv=ESCRITA[u.n-2],nx=ESCRITA[u.n];
    main('<header class="topo"><p class="k"><a href="#/escrita">Escrever</a>, etapa '+u.n+' de '+ESCRITA.length+'</p><h1>'+u.t+'</h1><p>'+u.d+'</p></header><div class="lei aulaE">'+u.aula+'</div><section class="cx chama trE">'+siri("estuda")+'<div><h2>'+(S.es.u[a]?"Treinar de novo":"Agora treine")+'</h2><p>'+u.ex.length+' exercícios rápidos, corrigidos na hora.</p>'+(S.es.u[a]?tresE(S.es.u[a]):"")+'<p><a class="btn pri" href="#/escrita/'+a+'/treino">'+(S.es.u[a]?"Refazer":"Começar")+'</a></p></div></section>'+
      u.tar.map(function(t,i){return '<section class="tar"><h2>'+(u.tar.length>1?"Tarefa "+(i+1):"Tarefa")+'</h2><p class="pd">'+t.p+'</p><div data-tar="'+i+'"></div></section>';}).join("")+
      '<p class="lin">'+(pv?'<a class="btn lim" href="#/escrita/'+pv.id+'">Anterior: '+pv.t+'</a>':"")+(nx?'<a class="btn" href="#/escrita/'+nx.id+'">Próxima: '+nx.t+'</a>':'<a class="btn" href="#/discursivas">Escrever um texto completo</a>')+'</p>');
    $$("[data-tar]").forEach(function(z,i){var t=u.tar[i],k=a+"/"+i,s=S.es.t[k]||{x:"",k:{},ok:0};es.push(editor(z,{id:a+i,tipo:"exercício curto, sobre "+u.t.toLowerCase(),tema:u.t,p:t.p,q:t.c,m:'<p>'+t.m+'</p>',min:12,s:s,grava:function(x){S.es.t[k]=x;salva();},fim:function(){if(ganha("wt:"+k,PT.tarefa))somaHoje("et");}}));});
    solta=function(){es.forEach(function(x){x.solta();});};return;}
  var at=etapaAt(),er=errosEsc(),mx=er.length?er[0][1]:1,ud=S.es.c.slice(-8),fd=S.es.p[hoje()]&&S.es.p[hoje()].ok;
  main(topo("Treinar","Escrever","Da frase curta à resposta de 30 linhas da prova. Você não precisa ser bom em português para começar: cada etapa trata de um tipo de erro, com explicação, exercícios e um texto seu.")+
  '<div class="modos"><a class="modo re" href="#/escrita/hoje"><span class="icm">'+ic("dis")+'</span><b>Parágrafo do dia</b><span>'+temaDia().t+', cerca de 10 minutos</span><i>'+(fd?"Feito hoje":"Escrever agora")+'</i></a><a class="modo vd2" href="#/escrita/'+(at||ESCRITA[0]).id+'"><span class="icm">'+ic("por")+'</span><b>'+(at?"Etapa "+at.n+": "+at.t:"Etapas concluídas")+'</b><span>'+(at?at.d:"Refaça a que quiser")+'</span><i>'+(at?"Continuar":"Rever")+'</i></a><a class="modo pa" href="#/discursivas"><span class="icm">'+ic("cad")+'</span><b>Texto completo</b><span>Temas reais e inéditos, com tempo e quesitos</span><i>Escolher um tema</i></a></div>'+
  '<h2>As 10 etapas</h2><div class="mapa" style="--c:#22a35a">'+ESCRITA.map(function(x){var n=S.es.u[x.id]||0,ft=x.tar.filter(function(_,i){return (S.es.t[x.id+"/"+i]||{}).ok;}).length;return '<a class="fase'+(n?" ok":"")+(x===at?" at":"")+'" href="#/escrita/'+x.id+'"><span class="bl">'+x.n+'</span><b>'+x.t+'</b>'+tresE(n)+(x===at?'<span class="tag at">'+(x.n>1?"Próxima":"Comece aqui")+'</span>':'<span class="m p">'+(ft===x.tar.length?"Texto escrito":ft?ft+" de "+x.tar.length+" tarefas":"")+'</span>')+'</a>';}).join("")+'</div>'+
  '<h2>Seus erros</h2>'+(er.length?'<div class="cx"><div class="ers">'+er.map(function(x){return '<div><span>'+x[0][1]+'</span><i class="mb"><i style="width:'+100*x[1]/mx+'%"></i></i><b>'+x[1]+'</b></div>';}).join("")+'</div>'+dicaErro()+'</div>':"")+
  (ud.length?'<div class="cx" style="margin-top:16px"><h3>Erros a cada 10 linhas</h3><table><tbody>'+ud.slice().reverse().map(function(c){return '<tr><td>'+br(c.d)+'</td><td>'+esc(c.t)+'</td><td class="num"><b>'+num(10*c.n/Math.max(1,c.l))+'</b></td><td class="num">'+(c.nf!=null?num(c.nf)+" de "+c.max:"")+'</td></tr>';}).join("")+'</tbody></table></div>':'<p class="m">Quando você registrar uma correção, este espaço mostra os erros que mais se repetem e a etapa que treina cada um.</p>')+
  '<h2>Como receber a correção</h2><ol style="max-width:66ch"><li>Escreva aqui e clique em <b>Copiar para correção</b>.</li><li>Cole no chat do projeto, no Claude. O site não corrige texto sozinho.</li><li>Leia cada erro explicado e reescreva o trecho.</li><li>Registre a contagem de erros. O site mostra o que treinar em seguida.</li></ol><p style="max-width:66ch">A prova é feita à mão. Na sexta, escreva no papel e envie a foto no chat, para treinar também a letra e o espaço.</p>');};

/* --- textos completos --- */
R.discursivas=function(){main('<header class="topo"><p class="k"><a href="#/escrita">Escrever</a></p><h1>Texto completo</h1><p>Na tarde de 11/04/2027, das 16h às 20h, são duas questões do seu perfil, à mão, com até 30 linhas cada. Cada uma vale 20 pontos, e é preciso tirar 10 em cada. A banca avalia se a resposta está certa, se você domina o tema e se o texto flui. A dissertação de atualidades acabou.</p></header>'+
  [["No formato da prova, até 30 linhas",function(d){return d.e27;}],["Outros temas de TI que estão no edital",function(d){return !d.e27&&!d.at&&d.id!=="alimentos"&&noTema(d);}],["Fora do edital novo, só para treinar o texto",function(d){return !d.e27&&(d.at||d.id==="alimentos"||!noTema(d));}]].filter(function(c){return DISCURSIVAS.some(c[1]);}).map(function(c){return '<h2>'+c[0]+'</h2><div class="g g2">'+DISCURSIVAS.filter(c[1]).map(function(d){var s=S.disc[d.id];return '<a class="cx" href="#/disc/'+d.id+'"><h3>'+d.t+'</h3><p class="m p" style="margin:8px 0 12px">'+d.o+'</p><p class="lin"><span class="tag '+(d.real?"at":"")+'">'+(d.real?"tema real":"inédito")+'</span>'+(d.m?'<span class="tag">com modelo</span>':"")+(s&&s.ok?'<span class="tag ok">concluída</span>':s&&s.x?'<span class="tag">rascunho salvo</span>':"")+'</p></a>';}).join("")+'</div>';}).join("")+
  '<h2>Uma resposta de 30 linhas, na sexta</h2><ol style="max-width:66ch"><li><b>10 minutos.</b> Leia o caso, sublinhe os verbos e divida as 30 linhas entre os quesitos.</li><li><b>50 minutos.</b> Escreva sem consultar nada. À mão, se puder. Comece já respondendo, sem introdução longa.</li><li><b>10 minutos.</b> Releia procurando só um tipo de erro: o que você mais comete.</li><li><b>35 minutos.</b> Peça a correção e reescreva o pior parágrafo.</li></ol>');};
R.disc=function(id){
  var d=DS[id];if(!d)return R.discursivas();tom("#22a35a");var s=S.disc[id];if(!s||typeof s!=="object")s={x:"",k:{},s:0,ok:false};s.k=s.k||{};var ini=0,tempo=function(){return (s.s||0)+(ini?(Date.now()-ini)/1000:0);},mx=d.n===80?50:d.n===40?30:20;
  main('<header class="topo"><p class="k"><a href="#/discursivas">Texto completo</a>, '+d.o+'</p><h1>'+d.t+'</h1><p>'+d.r+'</p></header>'+(d.real?'<p class="m p">Resumo do tema. O enunciado completo está na fonte: '+d.l.map(function(x){return link(x[1],x[0]);}).join(", ")+'.</p>':"")+
  '<div class="fixa lin entre"><span class="tempo" id="tm"></span><button class="btn mini" id="anda">Iniciar tempo</button></div><section class="cx" style="margin-bottom:22px"><h3>O que o texto precisa ter</h3><ol style="margin-bottom:0">'+d.k.map(function(k){return '<li>'+k+'</li>';}).join("")+'</ol></section><div id="ed"></div>'+(d.cr?'<section class="cx crt"><h2 style="margin-top:0">Dê a sua nota</h2><p>Releia o seu texto e compare com cada critério. A divisão dos pontos é deste site, feita só para treinar: '+num(mx*.95)+' de conteúdo, em partes iguais, e '+num(mx*.05)+' de apresentação e estrutura.</p><div id="crt"></div></section>':"")+(d.top.length?'<h2>Estude antes</h2>'+lista(d.top):""));
  var junta=function(x){x.s=tempo();if(ini)ini=Date.now();S.disc[id]=x;salva();},pt=function(){$("#tm").textContent=relogio(tempo());};pt();
  var e=editor($("#ed"),{id:"d-"+id,tipo:(d.at||id==="alimentos"?"dissertação de atualidades":"questão dissertativa de TI")+", até "+d.n+" linhas",tema:d.t,p:d.r,q:d.k,m:d.m?d.m.map(function(x){return '<p class="nt">'+x[0]+'</p><p>'+x[1]+'</p>';}).join(""):"",min:60,linhas:d.n,max:mx,peso:mx===20?0:d.n===80?5:6,s:s,bt:"Marcar como concluída",grava:junta,fim:function(){if(ganha("d:"+id,PT.disc)){somaHoje("t");somaHoje("et");}}});
  if(d.cr){var cs=d.cr.concat(["Letra legível, parágrafos definidos e texto dentro do limite de linhas"]),val=function(i){return i<d.cr.length?mx*.95/d.cr.length:mx*.05;};s.n=s.n||{};
    var pc=function(){var tt=0,f=0;cs.forEach(function(_,i){if(s.n[i]!=null){tt+=s.n[i]*val(i)/2;f++;}});
      $("#crt").innerHTML='<ol class="crl">'+cs.map(function(t,i){return '<li><span>'+t+'<small>vale '+num(val(i))+'</small></span><span class="lin" role="group" aria-label="Critério '+(i+1)+'">'+[["Não",0],["Em parte",1],["Sim",2]].map(function(o){return '<button class="chip" data-cv="'+i+"|"+o[1]+'" aria-pressed="'+(s.n[i]===o[1])+'">'+o[0]+'</button>';}).join("")+'</span></li>';}).join("")+'</ol><p role="status"><b>'+(f<cs.length?"Avalie os "+cs.length+" critérios para ver a nota. Faltam "+(cs.length-f)+".":"Conteúdo: "+num(tt)+" de "+mx+". ")+'</b>'+(f<cs.length?"":mx===20?(tt>=10?"Passa do mínimo de 10.":"Ainda abaixo do mínimo de 10.")+" O edital de 2027 não traz desconto fixo por erro de português, mas avalia a fluência e a coerência.":"Desconte agora os erros de português: "+(d.n===80?5:6)+" vezes o número de erros, dividido pelas linhas escritas. Em 2024 era preciso ter metade dos pontos dos dois textos somados.")+'</p>';};
    pc();$("#crt").onclick=function(ev){var b=ev.target.closest("[data-cv]");if(!b)return;var a=b.dataset.cv;s.n[a.split("|")[0]]=+a.split("|")[1];junta(s);pc();var z=$('[data-cv="'+a+'"]');if(z)z.focus({preventScroll:true});};}
  var iv=setInterval(function(){if(ini)pt();},1000);
  $("#anda").onclick=function(){if(ini){junta(s);ini=0;this.textContent="Continuar";}else{ini=Date.now();this.textContent="Pausar";e.tx.focus();}};
  solta=function(){clearInterval(iv);e.solta();if(ini)junta(s);};
};

/* --- o que estudar agora ---
   Monta o dia dentro do tempo escolhido. A ordem: o que vence hoje, o ponto fraco que mais pesa, o assunto da semana e questões.
   S.ag guarda o plano do dia: {d: dia, m: minutos, l: [[minutos, tipo, alvo]], k: {posição marcada à mão}}. */
function pesoP(i){return (PESO[i]||0)*4+(TP[i]&&TP[i].p?4-TP[i].p:0);}
function faltaSem(b){var o=[],at=semAtual();for(var w=0;w<=Math.min(at,PLANO.semanas.length-1);w++)PLANO.semanas[w][b].forEach(function(i){if(!feito(w,i)&&o.indexOf(i)<0)o.push(i);});
  if(!o.length)DOBC.forEach(function(t){if(!S.est[t.id]&&(TI.indexOf(t.m)>=0)===(b==="ti"))o.push(t.id);});return o;}
function montaDia(T){var l=[],q=T,ds=dt(hoje()).getDay(),por=function(m,t,a){if(q<m||l.some(function(x){return x[1]===t&&x[2]===(a||"");}))return false;l.push([m,t,a||""]);q-=m;return true;};
  var nr=vencidos().length+Math.ceil(cartoes().length/8),rf=noReforco(),ti=faltaSem("ti").sort(function(a,b){return pesoP(b)-pesoP(a);}),ba=faltaSem("base").sort(function(a,b){return pesoP(b)-pesoP(a);}),qt=function(i){return itensDe({t:i,de:2013,ate:2024,o:"novas"}).length;};
  if(nr)por(Math.min(T<60?10:25,5+5*nr),"rev");
  if(!S.dj[hoje()])por(5,"jogo");
  if(ds===5&&T>=60&&!(S.sv[chSv(semAtual())]||{}).f&&estudadosSv(semAtual()).length>1)por(60,"sem");
  if(!fez("bacen24")&&!fez("stntd24")&&T>=120)por(T>=180?105:90,"diag");
  if(ds===5&&T>=120){var d=DISCURSIVAS.filter(function(x){return !(S.disc[x.id]||{}).ok&&x.cr&&noTema(x);}).sort(function(a,b){return (b.e27?1:0)-(a.e27?1:0);})[0];if(d)por(60,"disc",d.id);}
  if(rf[0])por(q>=30?30:15,"rf",rf[0]);
  if(ds===1||ds===2)ba=ba.filter(function(i){return TP[i].m==="por";}).concat(ba.filter(function(i){return TP[i].m!=="por";}));
  if(T<40&&estL().n)por(25,"lote");
  if(ti[0]&&por(40,"top",ti[0])&&qt(ti[0]))por(20,"cad",ti[0]);
  if(!(S.es.p[hoje()]||{}).ok)por(15,"par");
  if(ba[0])por(30,"top",ba[0]);
  if(errosCT().length>=5)por(15,"err");
  if(estL().n)por(25,"lote");
  if(rf[1])por(25,"rf",rf[1]);
  for(var k=1;k<6;k++){if(ti[k])por(40,"top",ti[k]);if(ba[k])por(30,"top",ba[k]);}
  var e=etapaAt();if(e)por(15,"esc",e.id);return l;}
function noTema(d){return !d.top.length||d.top.some(function(i){return TP[i]&&TP[i].c!=="C";});}
function feitosHoje(i){return (S.dg[i]||[]).filter(function(x){return x[0]===hoje()&&(x[2]==="p"||x[2]==="r");}).length;}
function bloco(b){var t=b[1],a=b[2],T=TP[a],m=T&&medida(a),at=PLANO.semanas[semAtual()],p,e;switch(t){
  case "rev":return ["Revisar o que vence hoje","#/revisoes","Rever perto de esquecer é o que mais fixa. São "+pl(vencidos().length,"tópico","tópicos")+" e "+pl(cartoes().length,"cartão","cartões")+".",!vencidos().length&&!cartoes().length,"rev","#58c4f6"];
  case "jogo":return ["Partida do dia","#/jogar/hoje","Aquecimento curto com o que você errou antes.",!!S.dj[hoje()],"jogo","#ff9f43"];
  case "diag":p=S.pv.stntd24;return ["Prova do Tesouro 2024, "+(p&&Object.keys(p.r||{}).length?"continuar":"primeira parte"),"#/prova/stntd24","Sem este diagnóstico, o site ainda não sabe onde você perde pontos. Faça metade hoje e o resto no próximo dia.",fez("stntd24"),"prv","#ffd43b"];
  case "sem":return ["Aula de revisão da semana","#/semana","Fecha a semana: lembrar sem olhar, refazer erros e resolver questões misturadas.",!!(S.sv[chSv(semAtual())]||{}).f,"rev","#58c4f6"];
  case "disc":return ["Texto completo: "+DS[a].t,"#/disc/"+a,"Sexta também é dia de escrita. A prova tem duas respostas de até 30 linhas, e cada uma precisa de 10 dos 20 pontos.",!!(S.disc[a]||{}).ok,"dis","#4ade80"];
  case "rf":return ["Reforço: "+T.t,"#/reforco",(m.n?"Você acertou "+m.a+" de "+m.n+" aqui. ":"")+noEd(a)+".",!S.rf[a],"alvo","#ff7096"];
  case "top":return ["Estudar: "+T.t,"#/t/"+a,(at&&(at.ti.indexOf(a)>=0||at.base.indexOf(a)>=0)?"É assunto desta semana. ":"Ficou de uma semana anterior ou vem a seguir. ")+noEd(a)+".",!!S.est[a],T.m,cor(T.m)];
  case "cad":return ["Questões de prova: "+T.t,"#/caderno/"+a,"Resolver logo depois da aula mostra se você entendeu. Faça 5 ou mais.",feitosHoje(a)>=5,"cad","#a78bfa"];
  case "par":return ["Parágrafo do dia","#/escrita/hoje","Escrever um pouco todo dia rende mais que um texto longo por mês.",!!(S.es.p[hoje()]||{}).ok,"dis","#4ade80"];
  case "esc":return ["Escrita: "+EU[a].t,"#/escrita/"+a,"Próxima etapa do treino de escrita.",!!S.es.u[a],"por","#4ade80"];
  case "err":return ["Refazer questões que você errou","#/caderno/erros","Você tem "+pl(errosCT().length,"questão errada","questões erradas")+" guardadas.",false,"rev","#ff7096"];
  default:e=estL();return ["Lote do dia: questões de uma prova real","#/devorar",e.f+" de "+e.n+" respondidas.",e.f>=e.n,"trof","#ff9f43"];}}
function diaAg(novo,T){var g=S.ag;if(novo||g.d!==hoje()||!g.l){T=T||g.m||S.hd*60;S.ag=g={d:hoje(),m:T,l:montaDia(T),k:{}};salva();}
  return g.l.filter(function(b){return (b[1]!=="top"&&b[1]!=="cad"&&b[1]!=="rf"||TP[b[2]])&&(b[1]!=="disc"||DS[b[2]])&&(b[1]!=="esc"||EU[b[2]]);}).map(function(b,i){var x=bloco(b);return {i:i,m:b[0],t:x[0],h:x[1],p:x[2],ok:x[3]||!!g.k[i],au:x[3],ic:x[4],c:x[5]};});}
function cartaAgora(){var l=diaAg(),px=l.filter(function(x){return !x.ok;})[0],f=l.filter(function(x){return x.ok;}).length;
  return '<section class="cx agr"><div class="lin entre"><h3>O que estudar agora</h3><span class="tag'+(px?"":" ok")+'">'+f+' de '+l.length+'</span></div>'+(px?'<p><b>'+px.t+'</b><span class="m p">'+px.m+' minutos</span></p><p class="lin"><a class="btn pri" href="'+px.h+'">Começar</a><a class="btn lim" href="#/agora">Ver o dia</a></p>':'<p>Você terminou o plano de hoje. <a href="#/agora">Ver o dia</a></p>')+'</section>';}
R.agora=function(){tom("#8b6cff");var l=diaAg(),f=l.filter(function(x){return x.ok;}),px=l.filter(function(x){return !x.ok;})[0],s=function(v){return v.reduce(function(a,x){return a+x.m;},0);},h=function(m){return m<60?m+" min":Math.floor(m/60)+"h"+(m%60?("0"+m%60).slice(-2):"");};
  main(topo("Hoje, "+DSEM[dt(hoje()).getDay()].toLowerCase(),"O que estudar agora","Diga quanto tempo você tem. O site monta o dia com as revisões que vencem, os assuntos que você mais erra e o que mais pesa no BACEN.")+
  '<div class="chips" role="group" aria-label="Tempo de estudo hoje">'+[30,60,90,120,180].map(function(m){return '<button class="chip" data-tp="'+m+'" aria-pressed="'+(S.ag.m===m)+'">'+(m<60?m+" minutos":h(m).replace("h","h"))+'</button>';}).join("")+'</div>'+
  (px?'<section class="cx chama agp">'+siri("estuda")+'<div><p class="k">'+(f.length?"Próximo passo":"Comece por aqui")+'</p><h2>'+px.t+'</h2><p>'+px.p+'</p><p class="lin"><a class="btn pri" href="'+px.h+'">Começar, '+px.m+' minutos</a></p></div></section>':'<section class="cx chama agp">'+siri("festa")+'<div><h2>Dia concluído</h2><p>Descanse. O plano de amanhã usa o que você acertou e errou hoje.</p></div></section>')+
  '<h2>Seu dia</h2><p class="m">'+f.length+' de '+l.length+' blocos feitos, '+h(s(f))+' de '+h(s(l))+'. A maioria é marcada sozinha quando você termina.</p><ol class="agl">'+l.map(function(x){return '<li class="cx'+(x.ok?" ok":"")+(x===px?" at":"")+'" style="--c:'+x.c+'"><span class="icm">'+ic(x.ok?"ok":x.ic)+'</span><div><h3><a href="'+x.h+'">'+x.t+'</a></h3><p class="m p">'+x.p+'</p></div><b class="mn">'+x.m+' min</b>'+(x.au?'<span class="tag ok">feito</span>':'<button class="btn mini lim" data-fz="'+x.i+'" aria-pressed="'+x.ok+'">'+(x.ok?"Desmarcar":"Marcar como feito")+'</button>')+'</li>';}).join("")+'</ol>'+
  '<p class="lin"><button class="btn" id="agn">Montar de novo</button><a class="btn lim" href="#/cronograma">Ver o cronograma</a></p><details class="cx" style="margin-top:20px"><summary>Como o site escolhe</summary><p>Primeiro vêm as revisões vencidas. Depois, o assunto do reforço com a pior combinação de erros e peso. Em seguida, o assunto da semana que mais pesa no edital de 2027, com questões de prova logo após a aula. Segunda e terça dão preferência a português, e sexta é dia da aula de revisão e de texto completo. O máximo é de 3 horas por dia.</p></details>');
  $("#conteudo").onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.tp){diaAg(true,+b.dataset.tp);rota(true);}else if(b.id==="agn"){diaAg(true);rota(true);avisa("Plano refeito com o que você já fez hoje.");}else if(b.dataset.fz!=null){var k=S.ag.k;if(k[b.dataset.fz])delete k[b.dataset.fz];else k[b.dataset.fz]=1;salva();rota(true);}};
};

/* --- cronograma --- */
var abertas={};
function planoDia(k){var f=S.hd/3,x=PLANO.dias[k];return x&&x.map(function(l){return [Math.max(5,Math.round(l[0]*f/5)*5),l[1],l[2]];});}
R.cronograma=function(){
  var at=semAtual(),hd=dt(hoje()).getDay(),h=S.horas=S.hd*S.ds;
  main(topo("Estudar","Cronograma","No máximo 3 horas por dia, de segunda a sexta. O plano fecha o programa do edital de 2027 até 28/03, faz um simulado e termina em revisão, na semana da prova.")+
  '<div class="cx"><div class="lin entre"><h2 style="margin:0">Seu dia de estudo</h2><label class="f">Tempo por dia<select id="hd">'+[[1,"1 hora"],[1.5,"1h30"],[2,"2 horas"],[2.5,"2h30"],[3,"3 horas"]].map(function(x){return '<option value="'+x[0]+'"'+(x[0]===S.hd?" selected":"")+'>'+x[1]+'</option>';}).join("")+'</select></label></div><div class="sdia">'+[1,2,3,4,5].map(function(k){return '<section class="'+(k===hd?"hj":"")+'"><h3>'+DSEM[k].replace("-feira","")+(k===hd?', hoje':"")+'</h3><ul>'+planoDia(k).map(function(l){return '<li><b>'+l[0]+' min</b> '+(l[2]?'<a href="'+l[2]+'">'+l[1]+'</a>':l[1])+'</li>';}).join("")+'</ul></section>';}).join("")+'</div><p class="m p">Sábado e domingo ficam livres. Se quiser manter a sequência, a partida do dia leva 5 minutos.'+(h<12?" Com menos de 12 horas por semana, o plano não cabe inteiro. Faça primeiro os tópicos de prioridade 1.":"")+'</p></div>'+
  PLANO.semanas.concat(null).map(function(s,w){var l=itensSem(w),f=l.filter(function(i){return feito(w,i);}).length;
    return '<details class="cx sem2'+(w===at?" agora":w<at?" foi":"")+'"'+(abertas[w]==null?(w===at?" open":""):abertas[w]?" open":"")+' data-s="'+w+'"><summary><span class="num">'+(s?w+1:"fim")+'</span><span class="tit"><b>'+(s?s.nome:"Depois da prova")+'</b><span class="m p">'+(s?br(s.ini)+' a '+br(s.fim):"A partir de "+br(PLANO.depois.ini))+(w===at?", semana atual":"")+'</span></span><span class="pontos">'+l.map(function(i){return '<i style="--c:'+(TP[i]?cor(TP[i].m):"#f8f8f2")+'" class="'+(feito(w,i)?"ok":"")+'"></i>';}).join("")+'</span><span class="m p">'+f+' de '+l.length+'</span></summary><div class="corpo">'+(s?BL.map(function(b){return s[b[0]].length?'<div><p class="gr">'+b[1]+'</p>'+s[b[0]].map(function(i){return caixa(w,i);}).join("")+'</div>':"";}).join(""):'<div>'+l.map(function(i){return caixa(w,i);}).join("")+'</div>')+'</div>'+portaSv(w)+((s||PLANO.depois).nota?'<p class="m p">'+(s||PLANO.depois).nota+'</p>':"")+'</details>';}).join(""));
  $$("details[data-s]").forEach(function(d){d.ontoggle=function(){abertas[d.dataset.s]=d.open;};});
  $("#hd").onchange=function(){S.hd=+this.value;salva();rota(true);};
};

/* --- método --- */
R.metodo=function(){
  main(topo("Estudar","Método","Como os cursos preparatórios organizam o estudo e como este site aplica cada ideia. O conteúdo não foi copiado deles.")+
  METODO.map(function(m){return '<section class="sem"><h3>'+m[0]+'</h3><div><p>'+m[1]+' '+link(m[3],"Fonte")+'</p><p><b style="color:var(--ink)">Aqui:</b> '+m[2]+'</p></div></section>';}).join("")+
  '<h2>Um bloco de 1h30</h2><ol style="max-width:66ch"><li>10 minutos: cartões e tópicos vencidos, em Revisões.</li><li>30 minutos: leia um tópico e escreva, sem olhar, o que lembra.</li><li>40 minutos: questões inéditas do tópico e, em seguida, as questões de prova do mesmo assunto.</li><li>10 minutos: anote o motivo de cada erro e marque o tópico como estudado.</li></ol>'+
  '<h2>Calculadora de chute</h2><div class="cx"><div class="lin" style="gap:20px"><label class="f">Itens em dúvida<input type="number" id="c-n" min="1" max="120" value="20" style="width:110px"></label><label class="f">Chance de acerto, em %<input type="number" id="c-p" min="0" max="100" value="60" style="width:130px"></label></div><p id="c-r" style="margin-top:18px" role="status"></p></div>'+
  '<h2>O que é escolha nossa</h2><p style="max-width:66ch">Os intervalos de 1, 7, 15 e 30 dias e as caixas de cartões não vieram desses cursos. São uma forma comum de revisão espaçada. O cronograma respeita o seu limite de 3 horas por dia, de segunda a sexta. Você pode reduzir o tempo na página dele.</p>');
  var f=function(){var n=Math.min(120,Math.max(1,+$("#c-n").value||1)),p=Math.min(100,Math.max(0,+$("#c-p").value||0))/100,b=n*(1.5*p-.5),x=function(v){return (v>0?"ganho de ":v<0?"perda de ":"ganho de ")+num(Math.abs(v))+" pontos";};$("#c-r").innerHTML="Em média, marcar os "+n+" itens dá "+x(b)+" na regra do BACEN de 2024. No de 2027, erro não desconta: responda tudo.";};
  $("#c-n").oninput=$("#c-p").oninput=f;f();
};

/* ---------- busca ---------- */
var IDX=null,sel=0,volta=null;
function indice(){return IDX||(IDX=[["Caderno de questões de prova","#/caderno","Página"],["Trilha","#/","Página"],["Edital verticalizado","#/edital","Página"],["Onde melhorar, plano de reforço","#/reforco","Página"],["Desempenho","#/desempenho","Página"],["Conquistas","#/conquistas","Página"],["Cronograma","#/cronograma","Página"],["O que mais cai","#/raiox","Página"],["Método","#/metodo","Página"],["Revisões","#/revisoes","Página"],["Questões inéditas","#/questoes","Página"],["Jogar","#/jogar","Página"],["O que estudar agora, plano do dia","#/agora","Página"],["Raio-x da banca: como FGV e Cebraspe montam as questões","#/banca","Página"],["Detector de pegadinhas","#/banca/treino","Página"],["Comer a prova, lote do dia","#/devorar","Página"],["Escrever, treino de português e discursiva","#/escrita","Página"],["Parágrafo do dia","#/escrita/hoje","Página"],["Texto completo, discursivas","#/discursivas","Página"],["BACEN","#/bacen","Concurso"],["Concursos previstos para TI","#/previstos","Página"],["Assuntos fora do edital do BACEN","#/materias/todas/C","Página"]]
  .concat(TOPICOS.map(function(t){return [t.t,"#/t/"+t.id,MATERIAS[t.m].n,semTags(t.d+textoAula(t.id)+" "+t.h+" "+((window.FUNDO||{})[t.id]||"")+" "+((window.INTRO||{})[t.id]?INTRO[t.id].h+" "+INTRO[t.id].v.join(" "):"")+" "+t.pg.join(" ")+" "+t.f.join(" "))];}),PROVAS.map(function(p){return [p.nome,"#/prova/"+p.id,"Prova, "+p.banca];}),DISCURSIVAS.map(function(d){return [d.t,"#/disc/"+d.id,"Discursiva"];}),ESCRITA.map(function(u){return [u.t,"#/escrita/"+u.id,"Escrita",semTags(u.d+" "+u.aula)];}))
  .map(function(x){return {t:x[0],h:x[1],s:x[2],a:norm(x[0]),b:norm(x[3]||"")};}));}
function abreBusca(){volta=document.activeElement;$("#busca").hidden=false;$("#busca-q").value="";acha();$("#busca-q").focus();}
function fechaBusca(){$("#busca").hidden=true;if(volta&&volta.isConnected)volta.focus();}
function acha(){var q=norm($("#busca-q").value.trim()),p=q.split(/\s+/),l=!q?indice().slice(0,7):indice().map(function(x){var n=0;for(var i=0;i<p.length;i++){if(x.a.indexOf(p[i])>=0)n+=10;else if(x.b.indexOf(p[i])>=0)n+=1;else return null;}return [n,x];}).filter(Boolean).sort(function(a,b){return b[0]-a[0];}).slice(0,12).map(function(x){return x[1];});
  sel=0;$("#busca-r").innerHTML=l.length?l.map(function(x,i){return '<a href="'+U(x.h)+'" data-h="'+x.h+'"'+(i?"":' class="on"')+'>'+x.t+'<small>'+x.s+'</small></a>';}).join(""):'<p class="m" style="padding:12px">Nada encontrado.</p>';}
$("#busca-q").oninput=acha;
$("#busca").onclick=function(e){if(e.target.id==="busca"||e.target.closest("a"))fechaBusca();};
addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#busca").hidden?abreBusca():fechaBusca();return;}
  if($("#busca").hidden)return;var l=$$("#busca-r a");
  if(e.key==="Escape")fechaBusca();else if(e.key==="Tab"){e.preventDefault();}
  else if((e.key==="ArrowDown"||e.key==="ArrowUp")&&l.length){e.preventDefault();l[sel].className="";sel=(sel+(e.key==="ArrowDown"?1:-1)+l.length)%l.length;l[sel].className="on";l[sel].scrollIntoView({block:"nearest"});}
  else if(e.key==="Enter"&&l[sel]){var h=l[sel].dataset.h;fechaBusca();ir(h);}});

/* ---------- eventos gerais ---------- */
document.addEventListener("click",function(e){var vai=e.target.closest("[data-ir]");if(vai){e.preventDefault();var dt=$("#"+vai.dataset.ir).closest("details");if(dt)dt.open=true;$("#"+vai.dataset.ir).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});return;}var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a,i=b.dataset.i;
  if(a==="busca")abreBusca();
  else if(a==="menu")menu(true);
  else if(a==="tema"){S.tema=S.tema==="claro"?"escuro":"claro";salva();tema();lado();}
  else if(a==="meta"){S.meta=+i;salva();avisa("Meta diária: "+i+" pontos.");rota(true);}
  else if(a==="pomo"){if(pomo.fim){pomo.resta=(pomo.fim-Date.now())/1000;pomo.fim=0;}else pomo.fim=Date.now()+pomo.resta*1000;pintaPomo();}
  else if(a==="pomo0"){pomo={fim:0,resta:1500,pausa:false};pintaPomo();}
  else if(a==="est"){var s=!S.est[i];estuda(i,s);avisa(s?"Marcado. A primeira revisão é amanhã.":"Desmarcado.");refaz();}
  else if(a==="revi"){revisa(i);avisa("Próxima revisão em "+br(S.est[i].p)+".");refaz();}
  else if(a==="px"||a==="pxt"){var cp=b.closest(".cpo"),ls=$$(".pasX li",cp),fe=ls.filter(function(x){return x.hidden;}),k=ls.length-fe.length;(a==="pxt"?fe:fe.slice(0,1)).forEach(function(x){x.hidden=false;});k=a==="pxt"?ls.length:k+1;if(k>=ls.length){$(".respX",cp).hidden=false;$(".btX",cp).hidden=true;}else $("[data-a=px]",cp).textContent="Mostrar o passo "+(k+1)+" de "+ls.length;}
  else if(a==="lp"){var n=+b.dataset.n,ds=$$(".pte"),v=S.lp[i]||(S.lp[i]=[]);for(var z=0;z<=n;z++)v[z]=z===n?1:(v[z]||0);salva();$(".nu",ds[n]).className="nu ok";$(".nu",ds[n]).innerHTML=ic("ok");ds[n].open=false;if(ds[n+1]){ds[n+1].open=true;ds[n+1].scrollIntoView({block:"start"});$("summary",ds[n+1]).focus({preventScroll:true});}else{avisa("Leitura concluída. Agora teste a memória.");$(".passo").scrollIntoView({block:"center"});}}
  else if(a==="rfl"){revi(i);salva();avisa("Passo feito. O próximo é treinar.");refaz();}
  else if(a==="rft")treinaRf(i);
  else if(a==="rfq"||a==="rfe"){cd.de=2013;cd.ate=a==="rfe"?2026:2024;cd.b="";cd.m="";cd.o=a==="rfe"?"erros":itensDe({t:i,de:2013,ate:2024,o:"novas"}).length?"novas":"todas";ir("#/caderno/"+i);}
  else if(a==="rfadd"){entra(i);salva();avisa(TP[i].t+" entrou no reforço.");refaz();}
  else if(a==="volta"){e.preventDefault();ir("#/questoes");}
  else if(a==="exporta"){var u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="progresso-concursos-"+hoje()+".json";l.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);}
  else if(a==="importa")$("#arq").click();});
document.addEventListener("change",function(e){var c=e.target;
  if(c.dataset.w!=null){alterna(+c.dataset.w,c.dataset.i,c.checked);refaz();}
  else if(c.id==="arq"&&c.files[0]){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o!=="object"||!o.est||!Array.isArray(o.hist))throw 0;S=limpo(o);converte();semeia();salva();tema();rota();avisa("Progresso importado.");}catch(x){avisa("Este arquivo não é uma cópia do progresso.");}};r.readAsText(c.files[0]);}});
document.addEventListener("pointermove",function(e){var a=e.target.closest&&e.target.closest("[data-d]"),d=$("#dica");if(!a){d.hidden=true;return;}d.textContent=a.dataset.d;d.hidden=false;d.style.left=Math.min(e.clientX+14,innerWidth-d.offsetWidth-10)+"px";d.style.top=Math.min(e.clientY+16,innerHeight-d.offsetHeight-10)+"px";});
function menu(s){$("#lado").classList.toggle("on",s);$("#fundo").hidden=!s;if(s){var a=$("#lado a");if(a)a.focus();}}
$("#fundo").onclick=function(){menu(false);};
addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("#fundo").hidden)menu(false);});
$("#lado").addEventListener("click",function(e){if(e.target.closest("a,[data-a=busca]"))menu(false);});

function rota(fica){
  if(solta){var f=solta;solta=null;f();}
  if(WEB&&location.hash.indexOf("#/")===0){ROTA=location.hash;history.replaceState(null,"",U(ROTA));} // links antigos
  else ROTA=interna();
  $("#conteudo").onclick=null;$("#dica").hidden=true;document.onkeydown=null;
  var p=ROTA.slice(2).split("/");tom("#bd93f9");
  (R.hasOwnProperty(p[0])?R[p[0]]:R[""])(p[1],p[2]);lado();
  var h=$("#conteudo h1");document.title=(p[0]&&h?h.textContent+" | ":"")+"Concursos TI";
  if(!fica){scrollTo(0,0);$("#conteudo").focus({preventScroll:true});}
}
if(WEB){addEventListener("popstate",function(e){rota();if(e.state&&e.state.y)scrollTo(0,e.state.y);});
  document.addEventListener("click",function(e){var a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.origin!==location.origin||a.hash||a.pathname.indexOf(RAIZ)!==0||a.dataset.a)return;
    e.preventDefault();history.replaceState({y:scrollY},"");history.pushState({y:0},"",a.href);rota();});
}else addEventListener("hashchange",function(){rota();});
converte();semeia();salva();delete S.novos;tema();rota();
})();
