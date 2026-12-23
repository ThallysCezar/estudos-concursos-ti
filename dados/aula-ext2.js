/* TÓPICOS EXTRAS, segunda parte: Direito. Constituição conferida no quadro de emendas do Planalto em 23/12/2026, até a EC 143. */
(function(){
var fig=Fg.fig,c=Fg.c,s=Fg.s,t=Fg.t,p=Fg.p,o=Fg.o;
var EC=function(n){return ["EC "+n+"/20"+(n<139?"25":"26")+" no Planalto","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc"+n+".htm"];};

/* ---------- Licitações ---------- */
I("adm-lic",`<p>Quando você compra um celular, pesquisa e escolhe a loja que quiser. O governo não pode: o dinheiro é de todos, e escolher a loja do primo é tentador. Por isso ele precisa <b>anunciar</b> o que quer, deixar qualquer interessado disputar e escolher por uma regra dita antes. Isso é a licitação.</p>
<p>Às vezes disputar não faz sentido. Só existe um fornecedor? Não há o que comparar: a licitação é <b>inexigível</b>. A disputa até seria possível, mas o valor é pequeno ou o prédio está desabando? A lei <b>deixa</b> comprar direto: a licitação é <b>dispensável</b>.</p>`,
[["Edital","As regras da disputa, publicadas para todos."],["Homologar","Confirmar que tudo correu certo."],["Adjudicar","Entregar o objeto ao vencedor."],["ETP e TR","Estudo técnico preliminar: por que e que solução. Termo de referência: o que será contratado."]],
["Cinco modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo.","Não dá para competir: inexigível. Dá, mas a lei libera: dispensável.","Regra: julga primeiro, habilita depois.","Aditivo obrigatório: até 25%. Reforma: até 50%, só para aumentar.","Impedimento: até 3 anos, no ente. Inidoneidade: 3 a 6 anos, em todos."]);

F("adm-lic",`
<h4>Uma compra do começo ao fim</h4>
<p>Um órgão precisa de 200 notebooks.</p>
<ol><li><b>Demanda</b>: a área diz por que precisa.</li><li><b>Estudo técnico preliminar</b>: comprar, alugar ou usar o que há? O ETP compara e escolhe a solução.</li><li><b>Termo de referência</b>: descreve o notebook sem citar marca, salvo justificativa.</li><li><b>Preço estimado</b>: pesquisa em contratos públicos, painéis e fornecedores.</li><li><b>Edital</b>: notebook tem padrão de mercado, logo é bem comum. Vai por <b>pregão</b>, com publicação no Portal Nacional de Contratações Públicas.</li><li><b>Lances e julgamento</b>: menor preço ou maior desconto.</li><li><b>Habilitação</b>: em regra, só do vencedor.</li><li><b>Recurso, adjudicação e homologação.</b></li><li><b>Contrato</b>: gestor, fiscal e pagamento.</li></ol>
<h4>Pregão ou concorrência?</h4>
<p>Pergunte se dá para descrever o objeto com padrões usuais do mercado. Se dá, é <b>comum</b>: pregão. Se a solução é especial, ou é obra, a regra é a concorrência. <b>Serviço comum de engenharia</b> pode ir por pregão. <b>Obra</b>, não.</p>
<h4>Prazo mínimo entre o edital e as propostas (art. 55)</h4>
<table><tr><th>Objeto</th><th>Dias úteis</th></tr><tr><td>Bens, por menor preço ou maior desconto</td><td>8</td></tr><tr><td>Serviços comuns e obras comuns</td><td>10</td></tr><tr><td>Serviços especiais e obras especiais</td><td>25</td></tr><tr><td>Técnica e preço, ou melhor técnica</td><td>35</td></tr></table>
<h4>Garantia do contrato</h4>
<table><tr><th>Situação</th><th>Limite</th></tr><tr><td>Regra</td><td>Até <b>5%</b> do valor inicial</td></tr><tr><td>Complexidade técnica e risco, com justificativa</td><td>Até <b>10%</b></td></tr><tr><td>Serviço contínuo de mais de um ano</td><td>O percentual incide sobre o valor <b>anual</b></td></tr><tr><td>Obra de grande vulto, com seguro que retoma a obra</td><td>Até <b>30%</b></td></tr><tr><td>Garantia de proposta, ainda na disputa</td><td>Até 1% do valor estimado</td></tr></table>
<p>Quem <b>escolhe</b> a forma é o contratado: caução em dinheiro ou títulos, seguro-garantia, fiança bancária ou título de capitalização. Quem decide <b>se</b> haverá garantia é a Administração, no edital.</p>
<h4>Dispensada, dispensável e inexigível</h4>
<p><b>Dispensada</b> aparece na venda de bens da Administração (art. 76): a própria lei afasta a disputa. <b>Dispensável</b> (art. 75): o gestor escolhe se licita. <b>Inexigível</b> (art. 74): não há como disputar.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Conta uma história e pede o nome. Procure o fato que decide: só um fornecedor, valor baixo, urgência, padrão de mercado. Desconfie de "sempre", "somente" e "obrigatoriamente". E veja se a questão é antiga: tomada de preços e convite são da Lei 8.666, já revogada.</p></section>`,
[["Garantia contratual: qual o limite na regra geral?","5% do valor inicial. Até 10% com justificativa de complexidade e risco."],["Quem escolhe a forma da garantia?","O contratado."],["Obra pode ser licitada por pregão?","Não. Serviço comum de engenharia pode."],["O que o estudo técnico preliminar responde?","Qual é o problema e qual a melhor solução para ele."],["Prazo mínimo do edital para bens por menor preço?","8 dias úteis."]],
[["Na Lei 14.133/2021, cabe à Administração escolher se o contratado prestará a garantia em seguro ou em fiança bancária.",false,"A escolha da modalidade é do contratado."],
["Um órgão quer comprar 200 computadores de configuração usual de mercado. A modalidade adequada é",["pregão","concorrência","diálogo competitivo","concurso","leilão"],0,"É bem comum: o padrão se descreve com termos usuais de mercado."],
["Uma escola foi destelhada por um temporal, e o conserto não pode esperar. A contratação direta se apoia em hipótese de licitação",["dispensável","inexigível","dispensada","deserta","fracassada"],0,"Havia como competir, mas a emergência permite não licitar."],
["Em regra, a garantia exigida na contratação pode chegar a 5% do valor inicial do contrato.",true,"Com justificativa de complexidade e risco, pode ir a 10%."]]);

A("adm-lic",{
fig:[fig(214,"A árvore da contratação direta. A primeira pergunta separa inexigível de dispensável.",
  c(100,6,160,36,"dá para competir?","a"),s(100,24,66,58,"","b"),t(60,34,"não","n"),s(180,42,180,64,"","o"),t(196,53,"sim","n"),c(6,60,86,52,"inexigível\nart. 74","b"),c(108,66,136,40,"a lei permite\nnão licitar?","a"),s(244,86,268,86,"","g"),t(259,58,"sim","n"),c(270,60,84,52,"dispensável\nart. 75","g"),s(180,106,180,130,"","o"),t(198,118,"não","n"),c(120,132,120,36,"licite","o"),t(54,136,"fornecedor\núnico, artista\nconsagrado","m"),t(306,128,"valor baixo,\nemergência","m"),t(180,192,"nos dois casos: motivar, justificar o preço e publicar","m")),
 fig(128,"As fases na ordem da Lei 14.133. Em amarelo, a troca que a banca adora.",
  c(4,14,82,40,"preparação","a"),s(86,34,94,34),c(96,14,72,40,"edital","a"),s(168,34,176,34),c(178,14,82,40,"propostas\ne lances","a"),s(260,34,268,34),c(270,14,86,40,"julgamento","g"),s(313,54,313,72),c(270,74,86,40,"habilitação","g"),s(270,94,262,94),c(178,74,82,40,"recurso","a"),s(178,94,170,94),c(60,74,108,40,"homologação","o"))],
porque:`<ul><li><b>Por que julgar antes de habilitar?</b> Para conferir os documentos de um só, e não de vinte. Era a grande demora da lei antiga.</li>
<li><b>Por que publicidade não entra em notória especialização?</b> Há muitas agências boas e dá para comparar. A lei fechou a porta para um abuso conhecido.</li>
<li><b>Por que proibir o fracionamento?</b> Quem divide uma compra de R$ 600 mil em dez de R$ 60 mil foge da disputa sem que nada tenha mudado.</li>
<li><b>Por que a empresa é obrigada a aceitar 25%?</b> A necessidade pública varia. Ela já sabia disso ao assinar, e recebe na mesma proporção.</li></ul>`,
ex:{t:`<p>Contrato de R$ 1.000.000 para reforma de um prédio. A Administração quer acrescentar R$ 450.000 em serviços. Depois, em outro contrato, de compra, quer cortar R$ 300.000 de R$ 1.000.000. A empresa é obrigada a aceitar?</p>`,
p:["<b>Primeiro contrato: que tipo?</b> Reforma de edifício.","<b>Limite de acréscimo em reforma.</b> 50% de 1.000.000 = 500.000.","<b>Compare.</b> 450.000 cabe. É obrigada.","<b>Segundo contrato: que tipo?</b> Compra. Limite de 25% para mais e para menos.","<b>Compare.</b> 25% de 1.000.000 = 250.000. O corte pedido é de 300.000."],
r:"No primeiro, sim. No segundo, não: passou de 25%. Corte maior só com acordo entre as partes."},
conf:[["Inexigível","Dispensável","Pergunte se havia como competir. Não havia: inexigível. Havia, e a lei libera: dispensável."],["Deserta","Fracassada","Deserta: ninguém apareceu. Fracassada: apareceram, mas ninguém serviu."],["Impedimento","Inidoneidade","O impedimento vale no ente que aplicou, até 3 anos. A inidoneidade vale em todos, de 3 a 6."],["Gestor","Fiscal","O gestor cuida do contrato inteiro. O fiscal acompanha a execução no dia a dia."],["Reajuste","Revisão","Reajuste repõe inflação por índice previsto. Revisão corrige fato imprevisível."]],
casos:`<ul><li><b>Só uma empresa apareceu. É inexigível?</b> Não. Dava para competir, e a licitação segue com uma proposta.</li>
<li><b>Emergência criada por falta de planejamento.</b> Pode contratar para não parar o serviço, mas quem deixou acontecer responde.</li>
<li><b>Audiência pública é obrigatória?</b> Não em toda licitação. A Administração pode convocar.</li>
<li><b>Os valores da dispensa.</b> Os do site são de 2026. O ato que traz os de 2027 ainda não tinha saído em 23/12/2026. Confira em janeiro.</li></ul>`,
reais:[["stninf24","31","Planejamento da contratação. Uma das afirmações dizia que a audiência pública é sempre obrigatória, e essa era a falsa."],["stninf24","32","Descrevia o documento que estuda o problema e as soluções antes de tudo. É o estudo técnico preliminar, e não o termo de referência."],["stninf24","34","Execução do contrato. Só a afirmação sobre o preposto estava certa: a empresa mantém um representante aceito pela Administração."],["dperj14","39","Pedia as modalidades. É de 2014 e segue a Lei 8.666, com tomada de preços e convite. Pela lei de hoje, a resposta seria outra. As armadilhas continuam úteis: dispensa e inexigibilidade <b>não</b> são modalidades."]],
fon:[["Lei 14.133/2021 no Planalto","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm","Arts. 5º a 67 lidos em 22/12/2026"],["Manual de licitações do TCU, garantias","https://licitacoesecontratos.tcu.gov.br/5-11-2-garantias-2/","Manual atualizado em 14/12/2026"]],
lig:["adm-ato","adm-imp","adm-ant"]});

/* ---------- Anticorrupção ---------- */
I("adm-ant",`<p>Antes de 2013, quando uma empresa pagava propina, a punição caía sobre o funcionário que entregou o dinheiro. A empresa demitia essa pessoa e ficava com o contrato. A Lei Anticorrupção mudou o alvo: agora a <b>empresa</b> também paga, mesmo que a diretoria jure que não sabia.</p>
<p>Isso se chama <b>responsabilidade objetiva</b>: não se pergunta se houve culpa. Pergunta-se só se o ato aconteceu e se foi no interesse ou em benefício dela. Para a pessoa física a regra é outra: ela só responde na medida da própria culpa.</p>`,
[["Responsabilidade objetiva","Responder sem que se prove culpa."],["Acordo de leniência","A empresa confessa, ajuda a investigar e recebe pena menor."],["Programa de integridade","As regras e controles internos para evitar corrupção. O famoso compliance."],["Pessoa jurídica","A empresa, separada das pessoas que trabalham nela."]],
["Empresa: objetiva. Dirigente: conforme a culpa.","Multa: 0,1% a 20% do faturamento bruto.","Leniência reduz a multa em até 2/3 e não apaga o dever de reparar.","Defesa em 30 dias. Processo em 180.","Dissolver a empresa, só o juiz."]);

F("adm-ant",`
<h4>O que a lei proíbe (art. 5º)</h4>
<ul><li>Prometer, oferecer ou dar vantagem indevida a agente público, ou a terceiro ligado a ele.</li><li>Financiar ou patrocinar esses atos.</li><li>Usar outra pessoa, física ou jurídica, para esconder quem ganha: o "laranja".</li><li>Fraudar licitação ou contrato: combinar preço, afastar concorrente, criar empresa de fachada para disputar.</li><li>Dificultar investigação ou fiscalização.</li></ul>
<p>Repare: <b>prometer</b> já basta. O agente não precisa aceitar. A lei também alcança atos contra a administração pública <b>estrangeira</b>.</p>
<h4>Dois caminhos ao mesmo tempo</h4>
<table><tr><th></th><th>Administrativo</th><th>Judicial</th></tr><tr><td>Quem conduz</td><td>O próprio órgão</td><td>Juiz, em ação do ente ou do Ministério Público</td></tr><tr><td>Sanções</td><td>Multa e publicação da condenação</td><td>Perda de bens, suspensão de atividades, dissolução, proibição de incentivos</td></tr><tr><td>Prazo</td><td>180 dias, prorrogáveis</td><td>Rito da ação civil pública</td></tr></table>
<p>Na omissão de quem devia agir no caminho administrativo, o Ministério Público pode pedir também as sanções administrativas na ação judicial.</p>
<h4>Dissolução compulsória</h4>
<p>É a pena de morte da empresa e exige prova de que ela foi usada <b>de forma habitual</b> para facilitar ilícitos, ou de que foi criada para esconder os verdadeiros donos.</p>
<h4>O que pesa na multa</h4>
<p>Gravidade, vantagem obtida, consumação, dano, situação econômica, cooperação, <b>programa de integridade</b> efetivo e contratos com o órgão lesado. Ter um código de conduta no site não basta: o que conta é ele funcionar.</p>
<h4>Leniência, passo a passo</h4>
<ol><li>A empresa procura a autoridade: na esfera federal, a <b>CGU</b>.</li><li>É a <b>primeira</b> a se manifestar sobre aquele fato.</li><li>Para de cometer a infração e admite que participou.</li><li>Coopera, com <b>identificação dos envolvidos</b> e entrega rápida de documentos.</li><li>Recebe: multa menor em até <b>2/3</b>, sem publicação da condenação e sem a proibição de incentivos.</li><li>Continua devendo: a <b>reparação integral</b>.</li></ol>
<p>Se a proposta for recusada, ela <b>não</b> vale como confissão.</p>
<h4>Esta lei e as vizinhas</h4>
<table><tr><th></th><th>Anticorrupção</th><th>Improbidade</th></tr><tr><td>Alvo</td><td>A empresa</td><td>O agente e quem concorre com ele</td></tr><tr><td>Culpa</td><td>Não se discute</td><td>Exige dolo</td></tr><tr><td>Quem aplica</td><td>Órgão e juiz</td><td>Só o juiz</td></tr></table>
<section class="caso"><h4>Como a banca cobra</h4><p>Troca o prazo de defesa (30 por 15), diz que a leniência apaga o dano, exige condenação do dirigente antes da empresa ou nega a delegação. O par "pode delegar" e "não pode subdelegar" é clássico.</p></section>`,
[["Prometer vantagem sem que o agente aceite já é infração?","Sim. Basta prometer ou oferecer."],["Quem pode dissolver a empresa?","Só o juiz."],["Proposta de leniência recusada vale como confissão?","Não."],["No Executivo federal, quem celebra a leniência?","A CGU."]],
[["A dissolução compulsória da pessoa jurídica pode ser aplicada pela autoridade máxima do órgão no processo administrativo.",false,"É sanção judicial (art. 19)."],
["Uma empresa ofereceu dinheiro a um servidor, que recusou. Pela Lei 12.846/2013,",["a empresa já pode ser responsabilizada","não há infração, porque não houve pagamento","só o funcionário responde","depende de dano ao erário","depende da condenação do servidor"],0,"Prometer ou oferecer já é ato lesivo (art. 5º, I)."],
["A existência de um programa de integridade efetivo afasta a responsabilidade da pessoa jurídica.",false,"Ele reduz a sanção."],
["A competência para instaurar o processo administrativo de responsabilização pode ser delegada, vedada a subdelegação.",true,"Art. 8º, § 1º."]]);

A("adm-ant",{
fig:[fig(196,"Um ato, dois tipos de resposta. A da empresa não espera a do diretor.",
  c(110,6,140,40,"propina paga por\num vendedor","b"),s(140,46,84,76,"","a"),s(220,46,276,76,"","a"),c(10,78,156,44,"EMPRESA\nhouve benefício? responde","a"),c(194,78,156,44,"DIRETOR\nteve culpa ou dolo?","g"),s(88,122,88,144),c(10,146,156,40,"multa: 0,1% a 20%\ndo faturamento","b"),s(236,122,220,144,"","b"),s(308,122,324,144,"","o"),c(180,146,80,40,"sim:\nresponde","b"),c(274,146,80,40,"não:\nnão","o")),
 fig(164,"O que a leniência leva embora e o que ela deixa.",
  t(90,16,"sem acordo","n"),t(270,16,"com acordo","n"),c(20,28,140,34,"multa cheia","b"),s(162,45,198,45,"","a"),c(200,28,60,34,"de 1/3\nem diante","g"),t(308,45,"desconto\naté 2/3","m"),c(20,70,140,34,"publicação","b"),s(162,87,198,87,"","a"),c(200,70,140,34,"não há","o"),c(20,112,140,34,"reparar o dano","b"),s(162,129,198,129,"","a"),c(200,112,140,34,"continua, inteiro","b"))],
porque:`<ul><li><b>Por que não exigir culpa da empresa?</b> Empresa não tem intenção: tem gente. Exigir a culpa dela faria sempre sobrar para o funcionário mais fraco.</li>
<li><b>Por que premiar quem confessa?</b> Corrupção acontece entre quem não quer falar. O desconto cria um motivo para o primeiro falar.</li>
<li><b>Por que só o primeiro?</b> Se todos pudessem, ninguém teria pressa.</li>
<li><b>Por que o dano fica?</b> Desconto é na punição. O dinheiro desviado nunca foi da empresa.</li></ul>`,
ex:{t:`<p>Uma empresa faturou R$ 200 milhões brutos, sem tributos, no ano anterior ao processo. Pagou propina e ganhou R$ 5 milhões indevidos. Entre que valores fica a multa? Se fizer leniência com desconto máximo sobre uma multa de R$ 12 milhões, quanto paga? E o dano de R$ 3 milhões?</p>`,
p:["<b>Mínimo pela porcentagem.</b> 0,1% de 200 milhões = 200 mil.","<b>Máximo.</b> 20% de 200 milhões = 40 milhões.","<b>Piso da vantagem.</b> A multa não fica abaixo do que ela ganhou, se der para estimar: 5 milhões.","<b>Leniência.</b> Desconto de 2/3: 12 − 8 = 4 milhões.","<b>Dano.</b> Não entra no desconto."],
r:"Entre R$ 5 milhões e R$ 40 milhões. Com o acordo do exemplo, R$ 4 milhões de multa e mais os R$ 3 milhões do dano."},
conf:[["Lei 12.846","Lei 8.429","Anticorrupção mira a empresa, sem discutir culpa. Improbidade mira o agente e exige dolo."],["Leniência","Colaboração premiada","Leniência é da empresa, na esfera administrativa. Colaboração é da pessoa, na esfera penal."],["CNEP","CEIS","CNEP: punidas por esta lei. CEIS: inidôneas e suspensas de contratar."],["Delegar","Subdelegar","A autoridade máxima pode delegar o processo. Quem recebeu não pode passar adiante."]],
casos:`<ul><li><b>A empresa foi comprada depois.</b> A responsabilidade acompanha. Na fusão e na incorporação, limita-se a multa e reparação, até o patrimônio transferido, salvo fraude.</li>
<li><b>Empresas do mesmo grupo.</b> Controladoras, controladas e coligadas respondem solidariamente por multa e reparação.</li>
<li><b>O dirigente foi absolvido.</b> Isso não livra a empresa.</li>
<li><b>Sem faturamento apurável.</b> A multa vai de R$ 6 mil a R$ 60 milhões.</li></ul>`,
reais:[["crosp25","56-59","A responsabilidade é objetiva, no interesse ou benefício, exclusivo ou não (56 certo). A competência pode ser delegada (57 errado). Comissão de dois ou mais estáveis (58 certo). A defesa tem 30 dias, e o item dizia 15 (59 errado)."],["crosp25","60-62","A leniência exige que a cooperação traga documentos e identificação (60 errado) e não libera da reparação integral (61 errado). A celebração interrompe a prescrição (62 certo)."],["crosp25","63-65","A condenação torna certo o dever de reparar (63 certo). O cadastro informa o tipo de sanção (64 errado). A CGU cuida da leniência no Executivo federal e em ato contra administração estrangeira (65 certo)."]],
fon:[["Lei 12.846/2013 no Planalto","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/lei/l12846.htm","Lida em 22/12/2026"]],
lig:["adm-imp","adm-lic","adm-pro"]});

/* ---------- Direitos fundamentais ---------- */
I("con-dir",`<p>A Constituição é a regra que manda em todas as outras. O começo dela responde a três perguntas. O que o Brasil <b>é</b>? São os fundamentos. O que ele <b>quer ser</b>? São os objetivos. O que o Estado <b>não pode fazer comigo</b>, e o que <b>me deve</b>? São os direitos fundamentais.</p>
<p>Direito sem ferramenta não serve. Por isso o art. 5º traz também os <b>remédios</b>: ações para usar quando o direito é violado. Fui preso sem motivo: habeas corpus. Não me mostram meus dados: habeas data.</p>`,
[["Fundamento","A base: o que a República já é."],["Objetivo","A meta. Começa por verbo: construir, garantir, erradicar, promover."],["Remédio constitucional","Ação para proteger um direito violado."],["Cláusula pétrea","O que nem emenda pode abolir."]],
["Fundamentos: SO-CI-DI-VA-PLU.","Objetivos começam por verbo no infinitivo.","Casa: ordem judicial só de dia.","Habeas data é gratuito e trata dos seus próprios dados.","Prisão civil só por alimentos.","Voto facultativo: analfabeto, mais de 70, e de 16 a 18."]);

F("con-dir",`
<h4>Os três artigos que a banca embaralha</h4>
<table><tr><th>Fundamentos (art. 1º)</th><th>Objetivos (art. 3º)</th><th>Relações internacionais (art. 4º)</th></tr><tr><td><b>So</b>berania, <b>ci</b>dadania, <b>di</b>gnidade, <b>va</b>lores do trabalho e da livre iniciativa, <b>plu</b>ralismo político</td><td>Construir, garantir, erradicar, promover</td><td>Independência nacional, prevalência dos direitos humanos, autodeterminação dos povos, não intervenção, igualdade entre os Estados, defesa da paz, solução pacífica dos conflitos, repúdio ao terrorismo e ao racismo, cooperação e asilo político</td></tr></table>
<p>O art. 4º também manda buscar a integração dos povos da <b>América Latina</b>, e não da América do Norte.</p>
<h4>Inviolabilidade da casa</h4>
<table><tr><th>Situação</th><th>De dia</th><th>À noite</th></tr><tr><td>Consentimento do morador</td><td>Pode</td><td>Pode</td></tr><tr><td>Flagrante, desastre ou socorro</td><td>Pode</td><td>Pode</td></tr><tr><td>Ordem judicial</td><td>Pode</td><td><b>Não pode</b></td></tr></table>
<p>"Casa" inclui quarto de hotel ocupado e escritório fechado ao público, segundo o STF.</p>
<h4>Inafiançável e imprescritível</h4>
<table><tr><th>Crime</th><th>Fiança</th><th>Prescrição</th><th>Graça e anistia</th></tr><tr><td>Racismo</td><td>Não</td><td><b>Não prescreve</b></td><td></td></tr><tr><td>Ação de grupo armado contra a ordem constitucional</td><td>Não</td><td><b>Não prescreve</b></td><td></td></tr><tr><td>Tortura, tráfico, terrorismo e hediondos</td><td>Não</td><td>Prescreve</td><td><b>Não</b></td></tr></table>
<h4>Os remédios, por situação</h4>
<table><tr><th>O que houve</th><th>Remédio</th><th>Detalhe</th></tr><tr><td>Prisão ilegal ou ameaça</td><td>Habeas corpus</td><td>Gratuito. Qualquer pessoa pede, sem advogado</td></tr><tr><td>Órgão nega ou erra <b>meus</b> dados</td><td>Habeas data</td><td>Gratuito. Exige recusa antes, segundo a Súmula 2 do STJ</td></tr><tr><td>Direito provado por documento e negado</td><td>Mandado de segurança</td><td>120 dias. Só se não couber HC ou HD</td></tr><tr><td>Falta lei para eu exercer o direito</td><td>Mandado de injunção</td><td>Omissão do legislador</td></tr><tr><td>Ato lesivo ao patrimônio público, à moralidade, ao ambiente</td><td>Ação popular</td><td>Só <b>cidadão</b>. Sem custas, salvo má-fé</td></tr></table>
<h4>Nacionalidade</h4>
<p><b>Nato</b>: nasceu no Brasil, salvo filho de estrangeiros a serviço do país deles; ou nasceu fora, filho de brasileiro a serviço do Brasil; ou nasceu fora, filho de brasileiro, com registro em repartição brasileira, ou veio morar aqui e optou depois dos 18.</p>
<p><b>Cargos só de nato</b>: Presidente e Vice, presidentes da Câmara e do Senado, ministro do STF, diplomata, oficial das Forças Armadas e ministro da Defesa. <b>Governador não está na lista.</b></p>
<p>Desde a EC 131/2023, quem adquire outra nacionalidade <b>não perde</b> a brasileira por isso. Perde se pedir, ou, no caso do naturalizado, por sentença em caso de fraude ou de atentado contra a ordem constitucional.</p>
<h4>O que mudou em 2026</h4>
<ul><li><b>EC 141, de outubro.</b> A jornada máxima cai de 44 para <b>40 horas</b> por semana, em etapas: 42 horas dois meses depois da publicação e 40 um ano depois disso. O descanso semanal passa a <b>dois dias</b>, um deles de preferência no domingo. Material antigo ainda traz 44 horas e um dia.</li><li><b>EC 142, de dezembro.</b> Preso provisório passa a ter os direitos políticos suspensos enquanto estiver recolhido (art. 15, III-A). A lei pode criar punição mais dura para organização criminosa de alta periculosidade e milícia (art. 5º, XLVI-A).</li></ul>
<section class="caso"><h4>Como a banca cobra</h4><p>Põe um objetivo na lista dos fundamentos. Troca suspensão por dissolução de associação. Diz que a ordem judicial vale a qualquer hora. E mistura o remédio: dado de <b>terceiro</b> não se busca por habeas data.</p></section>`,
[["Governador precisa ser brasileiro nato?","Não. A exigência é para Presidente e Vice, entre outros cargos."],["Tortura prescreve?","Sim. Não tem fiança, graça nem anistia. Quem não prescreve é o racismo e a ação de grupos armados."],["Jornada semanal máxima depois da EC 141/2026?","40 horas, com fase de 42 no primeiro ano."],["Associação pode propor ação popular?","Não. Só o cidadão."],["Falta uma lei para exercer meu direito. Qual remédio?","Mandado de injunção."]],
[["São fundamentos da República Federativa do Brasil",["a soberania e o pluralismo político","a erradicação da pobreza e a cidadania","a defesa da paz e a dignidade da pessoa humana","a garantia do desenvolvimento nacional e a soberania","a solução pacífica dos conflitos e a cidadania"],0,"Os outros misturam objetivos (art. 3º) e princípios internacionais (art. 4º)."],
["Por determinação judicial, a polícia pode entrar em uma casa a qualquer hora do dia ou da noite.",false,"Por ordem judicial, só durante o dia."],
["Um servidor quer corrigir seus próprios dados em cadastro público, e o órgão se recusou. O remédio é",["habeas data","habeas corpus","ação popular","mandado de injunção","ação civil pública"],0,"Trata de dados da própria pessoa."],
["O brasileiro que se naturaliza em outro país perde automaticamente a nacionalidade brasileira.",false,"Desde a EC 131/2023, não perde por esse motivo."],
["O crime de racismo é inafiançável e imprescritível.",true,"Art. 5º, XLII."]]);

A("con-dir",{
fig:[fig(246,"Que remédio usar? Comece pelo que foi violado.",
  c(116,4,128,30,"o que violaram?","a"),
  [["minha liberdade de ir e vir","habeas corpus"],["meus próprios dados","habeas data"],["direito certo, com documento","mandado de segurança"],["falta lei para exercer","mandado de injunção"],["patrimônio de todos","ação popular"]].map(function(x,i){var y=44+i*38;return c(6,y,188,30,x[0],"")+s(194,y+15,214,y+15,"","a")+c(216,y,138,30,x[1],i<2?"o":"g")}).join("")+t(180,238,"em verde, os dois gratuitos para todos","m")),
 fig(150,"A casa e o relógio. Só a ordem judicial depende da hora.",
  c(84,8,130,26,"de dia","g"),c(222,8,130,26,"à noite","a"),t(4,54,"ordem\njudicial","i n"),c(84,40,130,30,"entra","o"),c(222,40,130,30,"não entra","b"),t(4,90,"flagrante,\nsocorro","i n"),c(84,76,130,30,"entra","o"),c(222,76,130,30,"entra","o"),t(4,126,"morador\ndeixou","i n"),c(84,112,130,30,"entra","o"),c(222,112,130,30,"entra","o"))],
porque:`<ul><li><b>Por que os objetivos são verbos?</b> Porque ainda não aconteceram. Fundamento é o que já sustenta. Objetivo é o que falta fazer.</li>
<li><b>Por que a ordem judicial espera o dia?</b> Ela não é urgente: o juiz teve tempo de decidir. Flagrante e socorro não esperam.</li>
<li><b>Por que o conselho não pode suspender quem deve anuidade?</b> Seria cobrar dívida tirando o sustento. Há execução fiscal para isso.</li>
<li><b>Por que só cidadão propõe ação popular?</b> Ela é uma forma de participação política. Exige título de eleitor, e não CNPJ.</li></ul>`,
ex:{t:`<p>Marta, enfermeira, deve três anuidades. O conselho suspendeu o registro dela e se recusa a mostrar o que consta em seu cadastro. Um vizinho, indignado, quer processar o conselho em nome dela com uma ação popular. O que cabe em cada situação?</p>`,
p:["<b>A suspensão.</b> O STF decidiu que é inconstitucional suspender o exercício por anuidade (Tema 732).","<b>Que ação contra ela?</b> O direito é certo e se prova com documento: mandado de segurança, em até 120 dias.","<b>O cadastro.</b> São dados da própria Marta, e houve recusa: habeas data.","<b>O vizinho.</b> Ação popular protege o patrimônio e a moralidade públicos, e não o direito de uma pessoa."],
r:"Mandado de segurança contra a suspensão, habeas data para o cadastro e nada para o vizinho."},
conf:[["Fundamento","Objetivo","Objetivo tem verbo. Fundamento é substantivo."],["Suspender associação","Dissolver associação","Suspender: decisão judicial. Dissolver: decisão com trânsito em julgado."],["Habeas data","Mandado de segurança","Dado sobre mim: habeas data. Informação de interesse geral negada: mandado de segurança."],["Imprescritível","Insuscetível de graça","Racismo e grupos armados não prescrevem. Tortura, tráfico, terrorismo e hediondos não têm graça nem anistia."],["Nato","Naturalizado","A lei só pode diferenciar onde a própria Constituição diferencia."]],
casos:`<ul><li><b>Tratado de direitos humanos.</b> Aprovado em cada Casa, em dois turnos, por três quintos, vale como emenda. Sem esse rito, fica acima da lei e abaixo da Constituição, segundo o STF.</li>
<li><b>Direito fundamental é absoluto?</b> Não. A liberdade de expressão não protege o anonimato nem afasta a indenização.</li>
<li><b>Provas por mensagem de celular.</b> O inciso XII fala em interceptação da conversa em curso. O acesso ao aparelho apreendido também pede autorização judicial, em regra.</li>
<li><b>"Preferencialmente aos domingos".</b> A EC 141 não obriga o domingo.</li></ul>`,
reais:[["crfpr26","41","Dizia que, como ninguém é obrigado a se associar, o profissional pode dispensar o conselho. Errado: conselho não é associação. É autarquia, e a lei pode exigir o registro."],["crfpr26","43-45","Depositário infiel não pode ser preso (43 certo). Governador não precisa ser nato (44 errado). Conselho não suspende por anuidade (45 errado)."],["crefito21","58-59","O 58 falava em integração com os Estados Unidos: é com a América Latina. O 59 chamava de fundamentos o que são objetivos. Os dois errados."],["crefito21","67-70","Filho de brasileiro nascido fora e registrado é nato (68 errado, porque dizia naturalizado). Diplomata só pode ser nato (69 errado)."],["dperj14","32 e 34","Informação sobre a pessoa em banco público: habeas data. Exemplo de direito político: voto facultativo para analfabeto, maior de 70 e entre 16 e 18."],["tcepe26","27","Uma associação queria propor ação popular. Não pode: só cidadão."]],
fon:[["Constituição: quadro de emendas no Planalto","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/quadro_emc.htm"],EC(141),EC(142),["Constituição, art. 5º, em reprodução","https://juridico.ai/leis/constituicao-federal/art-5/","Prefira o texto do Planalto para decorar"]],
lig:["con-est","con-sau","seg-lgpd"]});

/* ---------- Organização do Estado ---------- */
I("con-est",`<p>O Brasil é grande demais para uma pessoa mandar em tudo. A Constituição divide o poder duas vezes. Pelo <b>mapa</b>: União, estados, Distrito Federal e municípios, cada um com suas tarefas. E pela <b>função</b>: um Poder faz a lei, outro executa e outro julga.</p>
<p>A divisão existe para que um segure o outro. O Presidente veta a lei, o Congresso derruba o veto, o STF anula a lei contrária à Constituição. Isso se chama <b>freios e contrapesos</b>.</p>`,
[["Ente federativo","União, estado, DF ou município. Todos têm autonomia. Soberania, só a República."],["Competência privativa","Da União, mas pode autorizar os estados por lei complementar."],["Competência concorrente","União faz a regra geral, e o estado completa."],["Controle externo","Fiscalização do gasto pelo Legislativo, com ajuda do Tribunal de Contas."]],
["Exclusiva não delega. Privativa pode delegar.","Concurso: até 2 anos, mais uma prorrogação igual.","Professor pode acumular com outro cargo de qualquer natureza, desde a EC 138/2025.","CPI: 1/3 dos membros, fato determinado e prazo certo.","MP: 60 + 60 dias. Emenda: 3/5, dois turnos, nas duas Casas.","TCU julga contas de administrador. As do Presidente, quem julga é o Congresso."]);

F("con-est",`
<h4>De quem é a competência?</h4>
<table><tr><th>Pista no enunciado</th><th>Tipo</th></tr><tr><td>Verbo de fazer: emitir moeda, manter o serviço postal, declarar guerra</td><td>Exclusiva da União (art. 21)</td></tr><tr><td>"Legislar sobre" direito civil, penal, trabalho, trânsito, informática</td><td>Privativa da União (art. 22)</td></tr><tr><td>Verbo de cuidar: zelar, proteger, combater a pobreza</td><td>Comum a todos (art. 23)</td></tr><tr><td>"Legislar sobre" tributário, financeiro, educação, saúde, proteção de dados do consumidor</td><td>Concorrente (art. 24)</td></tr></table>
<p>Na concorrente, sem lei federal, o estado legisla por inteiro. Chegou a lei federal depois? Ela <b>suspende</b> a estadual naquilo que for contrário. Não revoga. O <b>município</b> não está no art. 24: ele legisla sobre assunto de interesse local e completa as outras leis no que couber.</p>
<h4>Administração pública: o que caiu e o que mudou</h4>
<ul><li><b>Acumulação.</b> Proibida em regra. Com horário compatível, pode: dois cargos de professor; um de <b>professor com outro de qualquer natureza</b>; dois de profissional de saúde com profissão regulamentada. A segunda hipótese mudou com a <b>EC 138, de dezembro de 2025</b>: antes, o outro cargo tinha de ser técnico ou científico. A proibição vale também para autarquias, estatais e empresas controladas.</li><li><b>Teto.</b> Subsídio dos ministros do STF. Parcela indenizatória fica fora só se estiver prevista em <b>lei nacional</b>, desde a EC 135/2024. Autorização de chefe não basta.</li><li><b>Transparência.</b> A EC 143/2026 manda publicar, pessoa por pessoa, tudo o que o agente público recebe.</li><li><b>Estabilidade.</b> Três anos e avaliação especial. O estável só sai por sentença transitada em julgado, processo administrativo, avaliação periódica ou excesso de despesa com pessoal.</li><li><b>Responsabilidade.</b> O Estado responde de forma objetiva, e o agente, só em regresso, com dolo ou culpa.</li></ul>
<h4>Como nasce uma lei</h4>
<table><tr><th></th><th>Lei ordinária</th><th>Lei complementar</th><th>Emenda</th></tr><tr><td>Votos</td><td>Maioria simples</td><td>Maioria absoluta</td><td>3/5, em dois turnos, nas duas Casas</td></tr><tr><td>Quando</td><td>Regra geral</td><td>Só quando a Constituição pede</td><td>Mudar a Constituição</td></tr><tr><td>Sanção</td><td>Tem</td><td>Tem</td><td><b>Não tem</b></td></tr></table>
<p><b>Não podem ser abolidos</b>: a forma federativa, o voto direto, secreto, universal e periódico, a separação dos Poderes e os direitos individuais.</p>
<p><b>Medida provisória</b>: relevância e urgência, 60 dias, mais 60. Depois de 45 dias sem votação, tranca a pauta. Não pode tratar de direito penal, nacionalidade, direitos políticos nem de matéria de lei complementar.</p>
<h4>CPI: o que pode sozinha</h4>
<table><tr><th>Pode</th><th>Precisa de juiz</th></tr><tr><td>Quebrar sigilo bancário, fiscal e de registros telefônicos</td><td>Interceptar a conversa</td></tr><tr><td>Convocar testemunha</td><td>Buscar em domicílio</td></tr><tr><td>Prender em flagrante</td><td>Decretar prisão, bloquear bens</td></tr></table>
<h4>Tribunal de Contas</h4>
<p>O TCU ajuda o Congresso, mas não é subordinado a ele. <b>Aprecia</b> as contas do Presidente com parecer. <b>Julga</b> as dos administradores. A <b>EC 139/2026</b> declarou os Tribunais de Contas instituições <b>permanentes e essenciais</b> ao controle externo e proibiu extingui-los.</p>
<h4>Segurança pública depois da EC 142/2026</h4>
<p>O art. 144 ganhou a <b>polícia municipal</b> entre os órgãos de segurança, e saiu a polícia ferroviária federal. Foi criado o sistema único de segurança pública no próprio texto (art. 144-A). Quem estudou por material de 2025 precisa reler esse artigo.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Troca <b>exclusiva</b> por privativa, põe o Ministério Público ou o TCU dentro do Judiciário e inventa poder para CPI. O <b>CNJ</b>, sim, é do Judiciário, embora não julgue processos.</p></section>`,
[["Professor pode acumular com um cargo administrativo comum?","Sim, com horário compatível, desde a EC 138/2025."],["A lei federal nova revoga a estadual, na concorrente?","Não. Suspende a eficácia no que for contrário."],["Emenda constitucional passa pela sanção do Presidente?","Não. É promulgada pelas Mesas da Câmara e do Senado."],["CPI pode mandar interceptar telefone?","Não. Pode pedir os registros das ligações."],["O CNJ integra o Judiciário?","Sim. Mas não julga processos: faz controle administrativo e financeiro."]],
[["Pela redação atual da Constituição, o professor de universidade pública pode acumular outro cargo público",["de qualquer natureza, com horário compatível","apenas técnico ou científico","apenas de professor","apenas da área da saúde","nenhum outro"],0,"Art. 37, XVI, b, com a redação da EC 138/2025."],
["Na competência concorrente, a superveniência de lei federal sobre normas gerais revoga a lei estadual contrária.",false,"Suspende a eficácia (art. 24, § 4º)."],
["O Tribunal de Contas da União é órgão do Poder Judiciário.",false,"Auxilia o Congresso no controle externo e não integra o Judiciário."],
["A proposta de emenda à Constituição é aprovada por três quintos dos votos, em dois turnos, em cada Casa do Congresso.",true,"Art. 60, § 2º."],
["Uma comissão parlamentar de inquérito pode, por decisão própria e fundamentada,",["quebrar o sigilo bancário do investigado","interceptar suas ligações","decretar sua prisão preventiva","determinar busca em sua casa","bloquear seus bens"],0,"Os demais atos dependem de juiz."]]);

A("con-est",{
fig:[fig(212,"Os três Poderes e quem fica de fora deles. O Tribunal de Contas e o Ministério Público não são de nenhum.",
  c(6,8,110,46,"Legislativo\nfaz a lei","a"),c(125,8,110,46,"Executivo\nexecuta","g"),c(244,8,110,46,"Judiciário\njulga","o"),
  c(6,64,110,44,"Câmara\nSenado","a"),c(125,64,110,44,"Presidente\nministérios","g"),c(244,64,110,44,"STF, STJ, CNJ\ne tribunais","o"),
  s(61,136,61,110,"","d"),c(6,138,110,40,"Tribunal de\nContas: auxilia",""),c(125,138,229,40,"Ministério Público, Advocacia,\nDefensoria: essenciais à Justiça",""),t(180,198,"embaixo: autônomos, fora dos três Poderes","m")),
 fig(146,"A pergunta que separa as competências.",
  c(110,4,140,32,"a frase diz \"legislar\"?","a"),s(140,36,90,58,"","b"),s(220,36,270,58,"","o"),t(90,42,"não","n"),t(270,42,"sim","n"),c(6,60,80,44,"exclusiva\nsó a União","g"),c(94,60,80,44,"comum\ntodos","g"),c(186,60,80,44,"privativa\nda União","g"),c(274,60,80,44,"concorrente\ncom estados","g"),t(90,122,"arts. 21 e 23","m"),t(270,122,"arts. 22 e 24","m"))],
porque:`<ul><li><b>Por que direito penal é só da União?</b> Para que o mesmo ato não seja crime em Pernambuco e permitido na Paraíba.</li>
<li><b>Por que lei federal suspende, e não revoga?</b> Um ente não apaga a lei de outro. Se a federal for revogada, a estadual volta a valer.</li>
<li><b>Por que emenda não tem sanção?</b> Quem muda a Constituição é o poder reformador, que está acima do Presidente nesse ponto.</li>
<li><b>Por que um terço basta para CPI?</b> É direito da minoria. Se exigisse maioria, o governo nunca seria investigado.</li></ul>`,
ex:{t:`<p>Um estado não tinha lei federal geral sobre certo tema de proteção à saúde e fez uma lei completa em 2022. Em 2025, a União editou norma geral, contrária em dois artigos. Em 2026, a lei federal foi revogada. O que vale em cada ano?</p>`,
p:["<b>Tipo de competência.</b> Proteção da saúde, com \"legislar\": concorrente.","<b>2022.</b> Sem norma federal, o estado tem competência plena. Vale a lei inteira.","<b>2025.</b> A norma geral suspende os dois artigos contrários. O resto continua.","<b>2026.</b> Caiu a federal. A suspensão acaba, e os dois artigos voltam a valer."],
r:"Lei estadual inteira, depois sem dois artigos e depois inteira de novo. Se fosse revogação, eles não voltariam."},
conf:[["Exclusiva","Privativa","Exclusiva: executar, sem delegar. Privativa: legislar, com delegação por lei complementar."],["Comum","Concorrente","Comum é fazer. Concorrente é legislar."],["Apreciar contas","Julgar contas","O TCU aprecia as do Presidente e julga as dos administradores."],["Autonomia","Soberania","Entes têm autonomia. Soberania é da República."],["Quebra de sigilo telefônico","Interceptação","Quebra: a lista de ligações. Interceptação: a conversa."]],
casos:`<ul><li><b>Função de confiança e cargo em comissão.</b> A função é só para servidor efetivo. O cargo em comissão pode ter gente de fora. Ambos, só para direção, chefia e assessoramento.</li>
<li><b>Princípios sensíveis.</b> Se o estado desrespeita, por exemplo, a autonomia municipal, o Procurador-Geral da República pede ao STF, e a intervenção depende dele.</li>
<li><b>Veto.</b> O Congresso derruba por maioria absoluta de deputados e senadores, em sessão conjunta.</li>
<li><b>Questão anterior a dezembro de 2025 sobre acumulação.</b> O gabarito segue a regra antiga, de cargo técnico ou científico.</li></ul>`,
reais:[["tcepe26","21","Intervenção por ofensa a princípio sensível. A chave é quem pede: o Procurador-Geral da República, ao STF."],["tcepe26","22","Uma CPI com dois vícios. Teste sempre três coisas: o fato é determinado, há prazo e o poder usado cabe a ela?"],["crfpr26","48-49","A acumulação é exceção, exige horário compatível e a proibição alcança estatais (48 certo). O 49 deixava a verba fora do teto por autorização de autoridade: errado, é preciso lei."],["dperj14","31","Pedia órgãos do Judiciário. O CNJ é. Ministério Público, Defensoria e TCU, que apareciam nas opções, não são."],["dperj14","35","Acesso a cargo público. O concurso é a regra, e o cargo em comissão é a exceção prevista na própria Constituição."]],
fon:[["Constituição: quadro de emendas no Planalto","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/quadro_emc.htm"],EC(138),EC(139),EC(142),EC(143)],
lig:["con-dir","adm-ato","adm-811"]});

/* ---------- Saúde ---------- */
I("con-sau",`<p>Antes de 1988, quem tinha carteira assinada usava o serviço de saúde da previdência. Quem não tinha dependia da caridade. A Constituição mudou isso com uma frase: saúde é <b>direito de todos</b> e <b>dever do Estado</b>. Ninguém precisa pagar nem contribuir para ser atendido.</p>
<p>Para cumprir a promessa, criou uma rede única, o <b>SUS</b>, tocada ao mesmo tempo por União, estados e municípios. O hospital particular continua livre. Se faltar leito, o SUS pode contratar dele, mas como <b>complemento</b>.</p>`,
[["Universal","Para todos, sem exigir contribuição."],["Integral","Da vacina ao transplante."],["Descentralização","Cada esfera tem um comando só na saúde: ministério, secretaria estadual, secretaria municipal."],["Complementar","O privado entra para completar a rede pública."]],
["Direito de todos e dever do Estado.","Diretrizes: descentralização, integralidade, comunidade e, desde a EC 140/2026, agentes de saúde.","Prioridade: prevenção, sem prejuízo da assistência.","Dinheiro público para instituição com fins lucrativos: vedado auxílio ou subvenção.","Preferência: filantrópicas e sem fins lucrativos."]);

F("con-sau",`
<h4>O que a EC 140/2026 mudou no art. 198</h4>
<p>Publicada em 16 de outubro de 2026, ela pôs no texto uma <b>quarta diretriz</b>: a atuação obrigatória e permanente dos <b>agentes comunitários de saúde</b> e dos <b>agentes de combate às endemias</b>, como atividade essencial ao SUS e exclusiva de Estado.</p>
<ul><li>É proibida a contratação <b>temporária ou terceirizada</b> desses agentes, salvo emergência em saúde pública, na forma da lei.</li><li>Eles seguem o regime dos ocupantes de cargo efetivo.</li><li>Têm aposentadoria diferenciada e adicional de insalubridade.</li></ul>
<p>Material anterior fala em <b>três</b> diretrizes. Se a questão for de 2026 para trás, a resposta pode ser essa.</p>
<h4>Saúde, previdência e assistência</h4>
<p>As três formam a <b>seguridade social</b>, e a banca troca uma pela outra.</p>
<table><tr><th></th><th>Quem recebe</th><th>Precisa contribuir?</th></tr><tr><td>Saúde</td><td>Todos</td><td>Não</td></tr><tr><td>Previdência</td><td>Quem é segurado e dependentes</td><td><b>Sim</b></td></tr><tr><td>Assistência social</td><td>Quem precisar</td><td>Não</td></tr></table>
<h4>O setor privado em cinco perguntas</h4>
<table><tr><th>Pergunta</th><th>Resposta</th></tr><tr><td>Pode abrir hospital particular?</td><td>Pode. A assistência é livre</td></tr><tr><td>Pode atender pelo SUS?</td><td>Pode, de forma complementar, por contrato ou convênio</td></tr><tr><td>Quem tem preferência?</td><td>Filantrópicas e sem fins lucrativos</td></tr><tr><td>O governo pode doar dinheiro a hospital com fins lucrativos?</td><td><b>Não.</b> Auxílio e subvenção são vedados</td></tr><tr><td>Pode pagar a ele por serviço contratado?</td><td>Pode. É pagamento, e não ajuda</td></tr></table>
<h4>Cada verbo do art. 200 conta</h4>
<table><tr><th>Tema</th><th>O SUS</th></tr><tr><td>Vigilância sanitária e epidemiológica, saúde do trabalhador</td><td><b>Executa</b></td></tr><tr><td>Formação de recursos humanos</td><td><b>Ordena</b></td></tr><tr><td>Saneamento básico</td><td><b>Participa</b> da política e da execução</td></tr><tr><td>Alimentos, bebidas e água</td><td><b>Fiscaliza e inspeciona</b></td></tr><tr><td>Meio ambiente, inclusive o do trabalho</td><td><b>Colabora</b> na proteção</td></tr></table>
<section class="caso"><h4>Como a banca cobra</h4><p>Troca <b>complementar</b> por suplementar, <b>preventivas</b> por assistenciais e o verbo do art. 200: "compete ao SUS <i>executar</i> o saneamento básico, com exclusividade". Na dúvida, olhe o verbo.</p></section>`,
[["Qual diretriz a EC 140/2026 acrescentou ao SUS?","A atuação permanente dos agentes comunitários de saúde e de combate às endemias."],["Saúde exige contribuição?","Não. Quem exige é a previdência."],["No saneamento básico, o SUS executa sozinho?","Não. Participa da política e da execução."],["O SUS pode pagar a hospital com fins lucrativos por serviço contratado?","Pode. O que é vedado é auxílio ou subvenção."]],
[["A Constituição permite, em regra, a contratação terceirizada de agentes comunitários de saúde.",false,"Desde a EC 140/2026 é vedada, salvo emergência em saúde pública."],
["O acesso aos serviços públicos de saúde depende de contribuição à seguridade social.",false,"Só a previdência é contributiva."],
["Na participação complementar da iniciativa privada no SUS, têm preferência",["as entidades filantrópicas e as sem fins lucrativos","as empresas com maior capital","as operadoras de plano de saúde","os hospitais estrangeiros","as empresas com fins lucrativos"],0,"Art. 199, § 1º."],
["Compete ao SUS ordenar a formação de recursos humanos na área de saúde.",true,"Art. 200, III."]]);

A("con-sau",{
fig:[fig(206,"O SUS é um só, com um comando em cada esfera. O privado entra pela lateral.",
  c(12,8,216,36,"União: Ministério da Saúde","a"),c(12,58,216,36,"Estado: secretaria estadual","a"),c(12,108,216,36,"Município: secretaria municipal","a"),s(120,44,120,56,"","a"),s(120,94,120,106,"","a"),c(262,42,92,68,"privado:\ncontrato ou\nconvênio","g"),s(262,76,232,76,"","g d"),s(120,144,120,162,"","o"),c(12,164,216,34,"todas as pessoas, sem contribuir","o"),t(308,130,"complementar","n"),t(306,154,"filantrópica\nantes","m")),
 fig(136,"As três partes da seguridade social. Só uma pede contribuição.",
  c(6,30,108,56,"saúde\npara todos","o"),c(126,30,108,56,"assistência\na quem precisa","o"),c(246,30,108,56,"previdência\npara quem\ncontribui","b"),t(180,14,"seguridade social","n"),t(60,104,"sem pagar","m"),t(180,104,"sem pagar","m"),t(300,104,"contributiva","m"))],
porque:`<ul><li><b>Por que um comando só em cada esfera?</b> Antes, ministérios diferentes cuidavam de hospitais na mesma cidade, sem conversar.</li>
<li><b>Por que prioridade para a prevenção?</b> Vacina custa pouco, e internação custa muito. Mas quem já está doente não pode esperar: daí o "sem prejuízo".</li>
<li><b>Por que vedar subvenção a quem tem lucro?</b> O imposto pagaria o dividendo do dono.</li>
<li><b>Por que a comunidade participa?</b> Pelos conselhos e conferências de saúde, quem usa ajuda a decidir e a fiscalizar.</li></ul>`,
ex:{t:`<p>Uma cidade não tem tomógrafo. O secretário pensa em três saídas: (1) contratar exames de uma clínica com fins lucrativos; (2) doar dinheiro à clínica para ela comprar o aparelho; (3) assinar convênio com a Santa Casa, que é filantrópica. O que a Constituição permite?</p>`,
p:["<b>Saída 1.</b> É pagar por serviço, em caráter complementar. Permitido.","<b>Saída 2.</b> É auxílio a instituição com fins lucrativos. Vedado pelo art. 199, § 2º.","<b>Saída 3.</b> Convênio com filantrópica. Permitido.","<b>Entre 1 e 3?</b> A filantrópica tem preferência."],
r:"1 e 3 são possíveis, com preferência para a 3. A 2 é proibida."},
conf:[["Complementar","Suplementar","Complementar: o privado dentro do SUS. Suplementar: o plano de saúde, fora dele."],["Subvenção","Pagamento por serviço","Subvenção é ajuda, e é vedada a quem tem lucro. Pagamento é troca, e é permitido."],["Universalidade","Integralidade","Universal: para todas as pessoas. Integral: todos os níveis de cuidado."],["Descentralização","Hierarquização","Descentralizar distribui o comando. Hierarquizar organiza por complexidade."]],
casos:`<ul><li><b>Capital estrangeiro.</b> É vedado na assistência, <b>salvo nos casos previstos em lei</b>. A lei hoje abre espaço grande. Pela Constituição, a regra continua sendo a vedação.</li>
<li><b>Mínimo de recursos.</b> A Constituição fixa o da União, 15% da receita corrente líquida. Os percentuais de estados e municípios estão na LC 141/2012.</li>
<li><b>Sangue e órgãos.</b> A doação é possível. Todo tipo de comercialização é vedado.</li>
<li><b>Tema 793 do STF.</b> Os entes respondem solidariamente pelas prestações de saúde, e o juiz direciona o cumprimento conforme a repartição de tarefas.</li></ul>`,
reais:[["corenrs18","27","Pedia o que <b>não</b> compete ao SUS. Quatro opções repetiam o art. 200. A resposta era destinar recurso público a instituição com fins lucrativos: isso é vedação, e está no art. 199. Só esta questão das provas daqui trata do tema."]],
fon:[EC(140),["Constituição: quadro de emendas no Planalto","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/quadro_emc.htm"]],
lig:["con-est","con-dir"]});
})();
