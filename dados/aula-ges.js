/* AULAS de Gestão e de Direito. Formato em figuras.js. */
(function(){
var fig=Fg.fig,c=Fg.c,bd=Fg.bd,s=Fg.s,t=Fg.t,p=Fg.p,ar=Fg.ar,o=Fg.o;
function pl(n,u){return ["Lei "+n+", texto compilado",u,"Planalto"]}

A("ges-iti",{
fig:[fig(226,"O sistema de valor da ITIL 4. Entra demanda ou oportunidade, sai valor.",
  t(180,14,"sete princípios orientadores","n"),c(66,26,228,34,"governança",""),c(66,66,228,76,"cadeia de valor de serviço\nplanejar, melhorar, engajar,\ndesenhar, obter, entregar","a"),c(66,148,228,34,"34 práticas",""),c(66,188,228,32,"melhoria contínua","o"),
  c(2,82,48,44,"de-\nmanda","g"),s(50,104,66,104,"","g"),s(294,104,310,104,"","g"),c(310,82,48,44,"valor","g")),
 fig(196,"Incidente e problema andam em paralelo. Um devolve o serviço, o outro evita a repetição.",
  c(4,20,84,40,"sistema cai","b"),s(88,40,112,40,"","a"),c(114,20,104,40,"incidente:\nreiniciar","a"),s(218,40,242,40,"","o"),c(244,20,112,40,"serviço de volta\nem 10 min","o"),
  s(166,60,166,92,"repetiu 3 vezes","b"),c(114,94,104,40,"problema:\nachar a causa","g"),s(166,134,166,154,""),c(114,156,104,36,"erro conhecido",""),s(218,114,242,114,"",""),c(244,94,112,40,"mudança:\ncorrigir memória",""))],
porque:`<p>A ITIL parte de uma troca de pergunta. Em vez de "o servidor está no ar?", ela pergunta <b>"o usuário conseguiu o que precisava?"</b>.</p>
<ul><li><b>Por que separar incidente de problema?</b> Quem está sem sistema quer voltar a trabalhar já. Investigar a causa leva dias. Se a mesma fila tratar os dois, um atrasa o outro.</li>
<li><b>Por que mudança padrão existe?</b> Levar toda troca de teclado a um comitê trava a TI. O que é repetido e de baixo risco já nasce aprovado.</li>
<li><b>Por que cocriação de valor?</b> O melhor sistema não gera valor se ninguém o usa. O resultado depende dos dois lados.</li></ul>`,
ex:{t:`<p>Chegam quatro chamados: (1) folha de pagamento parada no dia do fechamento; (2) impressora de uma sala com defeito, e há outra ao lado; (3) site interno lento para todos, com trabalho possível; (4) computador do diretor não liga minutos antes de audiência. Ordene.</p>`,
p:["<b>Duas perguntas.</b> Impacto: quantos e quão grave? Urgência: quanto dá para esperar?","<b>1.</b> Impacto alto, urgência alta: prioridade 1.",
"<b>3.</b> Impacto alto, urgência média: prioridade 2.","<b>4.</b> Impacto baixo (uma pessoa), urgência alta: prioridade 3.","<b>2.</b> Impacto baixo, urgência baixa: prioridade 5."],
r:"Ordem: 1, 3, 4, 2. O cargo da pessoa não define a prioridade. Cada organização escreve a própria matriz, então na prova siga a tabela do enunciado."},
conf:[["Incidente","Problema","Incidente: restaurar rápido. Problema: tratar a causa."],["Incidente","Requisição","Incidente é falha. Requisição é pedido normal, como criar um acesso."],
["Liberação","Implantação","Implantação move para o ambiente. Liberação deixa disponível ao usuário."],["SLA","OLA","SLA com o cliente. OLA entre equipes internas."],["Output","Outcome","Output é a entrega. Outcome é o resultado que ela permitiu."],["Utilidade","Garantia","Utilidade: faz o que preciso. Garantia: funciona como preciso."]],
casos:`<ul><li><b>Solução de contorno resolve o problema?</b> Não. Reduz o impacto. O problema continua aberto como erro conhecido.</li>
<li><b>ITIL 5 já existe.</b> Mantém o sistema de valor e os princípios. Traz um ciclo de vida de produto e serviço em oito etapas: descobrir, desenhar, adquirir, construir, transicionar, operar, entregar e dar suporte. As provas do caderno cobram a 4. Se o edital não disser a versão, comece por ela.</li>
<li><b>ISO 20000 e ITIL.</b> Empresa se certifica na ISO/IEC 20000. Na ITIL, quem se certifica é a pessoa.</li></ul>`,
reais:[["bacen24","120","Gestão de risco dentro da ITIL 4. Certo."],["stninf24","21 a 25","ISO 20000, quatro dimensões, princípios orientadores, sistema de valor e prioridade por impacto e urgência."],
["stntd24","27 e 30","Práticas e conceitos da versão 4."],["dataprev26","68","Prática adequada para a situação."],["tcepe26","51","Diferença entre práticas."]],
fon:[["O que há de novo na ITIL 5","https://itil.com/Itil-News-and-Announcements/itil-version-5-foundation-whats-new-guide"]],
lig:["ges-cob","eng-devops","inf-obs"]});

A("ges-cob",{
fig:[fig(226,"Governança decide e cobra. Gestão planeja e faz. Entre as duas, um circuito.",
  c(60,8,240,56,"EDM: governança\navaliar, dirigir, monitorar","a"),s(110,64,110,96,"direção","a"),s(250,96,250,64,"resultados","o"),
  c(4,98,84,60,"APO\nplanejar","g"),c(94,98,84,60,"BAI\nconstruir",""),c(184,98,84,60,"DSS\nentregar",""),c(274,98,82,60,"MEA\nmedir","o"),s(88,128,94,128,"","n"),s(178,128,184,128,"","n"),s(268,128,274,128,"","n"),
  t(180,184,"5 + 14 + 11 + 6 + 4 = 40 objetivos","n"),t(180,208,"contagem do COBIT 2019","m")),
 fig(206,"A cascata: do que a sociedade quer ao que a TI precisa fazer.",
  [["\"Quero resposta rápida do órgão\"","parte interessada",""],["Serviço contínuo e disponível","objetivo corporativo","g"],["Entrega de TI alinhada ao negócio","objetivo de alinhamento","g"],["DSS04: gerenciar a continuidade","objetivo de gestão","a"]].map(function(l,i){var y=6+i*50;return c(4,y,222,36,l[0],l[2])+t(234,y+18,l[1].replace(" de "," de\n").replace("parte ","parte\n").replace("objetivo corp","objetivo\ncorp"),"i")+(i<3?s(115,y+36,115,y+49,"","a"):"")}).join(""))],
porque:`<p>O COBIT responde a um medo da alta direção: <b>gastar muito com TI sem saber se vale a pena</b>. Ele não ensina a operar servidor. Diz o que precisa estar sob controle.</p>
<ul><li><b>Por que separar governança de gestão?</b> Quem executa não deve ser o único a julgar o próprio trabalho.</li>
<li><b>Por que cascata?</b> "Comprar mais disco" não convence um conselho. "Manter o serviço ao cidadão" convence. A cascata liga as duas frases.</li>
<li><b>Por que fatores de desenho?</b> Um banco e uma prefeitura pequena não precisam dos mesmos 40 objetivos no mesmo nível.</li></ul>`,
ex:{t:`<p>Classifique no COBIT 2019: (a) o conselho define o apetite a risco; (b) a equipe trata um incidente; (c) a TI escreve o orçamento; (d) o projeto levanta requisitos; (e) a auditoria interna avalia os controles.</p>`,
p:["<b>(a)</b> Quem decide é o conselho, e a decisão orienta os outros: EDM.","<b>(b)</b> Operação do dia a dia: DSS.","<b>(c)</b> Planejar e organizar recursos: APO.","<b>(d)</b> Construir a solução: BAI.","<b>(e)</b> Avaliar controle e conformidade: MEA."],
r:"EDM, DSS, APO, BAI, MEA. Só a primeira é governança. A palavra \"monitorar\" aparece em EDM e em MEA: no EDM, é a direção acompanhando a estratégia; no MEA, é a gestão medindo desempenho e controle."},
conf:[["Governança","Gestão","Governança: avaliar, dirigir, monitorar. Gestão: planejar, construir, executar, medir."],["COBIT","ITIL","COBIT diz o que governar. ITIL orienta como gerir serviços."],
["PETI","PDTI","PETI: estratégia. PDTI: projetos e recursos para executá-la."],["Capacidade","Maturidade","Capacidade avalia um processo. Maturidade avalia uma área de foco."],["ISO/IEC 38500","COBIT","A norma dá princípios à alta direção. O COBIT detalha objetivos."]],
casos:`<ul><li><b>Saiu o COBIT 7.</b> A ISACA lançou a nova versão em 19 de novembro de 2026. O desenho passou de quatro para três passos, surgiram dois fatores de desenho (saúde organizacional e estratégia de dados) e cenários de risco de IA. As fontes que li não informam se os 40 objetivos mudaram. As provas do caderno usam versões anteriores. Confira qual o edital cita.</li>
<li><b>Risco aparece em dois lugares.</b> EDM03 garante a otimização do risco. APO12 gerencia o risco.</li>
<li><b>Mudança é BAI, incidente é DSS.</b> Mudar é construir algo diferente. Incidente é manter o que existe.</li></ul>`,
reais:[["stntd24","26, 28, 29 e 31","Domínios, componentes e a separação entre governança e gestão."],["dataprev26","69","Aplicação do COBIT a um caso."],["tcepe26","49","ISO/IEC 38500: papel da alta direção."]],
fon:[["ISACA: lançamento do COBIT 7","https://www.isaca.org/about-us/newsroom/press-releases/2026/isaca-launches-updated-cobit-7-with-enhanced-assessment-model-and-modern-digital-platform"],["Help Net Security: os dois fatores novos","https://www.helpnetsecurity.com/?p=391849","Notícia"]],
lig:["ges-iti","ges-pmb","seg-nor"]});

A("ges-pmb",{
fig:[fig(186,"Rede do exemplo resolvido. O caminho destacado é o crítico: ali, folga zero.",
  c(6,66,66,44,"A\n3 dias","b"),s(72,80,108,46,"","b"),c(110,16,66,44,"B\n4 dias","b"),s(72,96,108,130),c(110,116,66,44,"C\n2 dias",""),s(176,46,212,80,"","b"),s(176,130,212,96),c(214,66,66,44,"D\n5 dias","b"),s(280,88,298,88,"","b"),t(328,88,"12 dias","n"),t(143,174,"folga de 2 dias","m")),
 fig(214,"Valor agregado no mês 5. O agregado abaixo dos dois: atrasado e caro.",
  p("M40 10V170H340","n"),p("M40 170L330 26","n"),p("M40 170C90 150 140 130 185 98","b"),p("M40 170C90 158 140 142 185 112","o"),p("M185 20V170","n d"),o(185,98,4,"b"),o(185,112,4,"o"),
  t(252,34,"planejado","m"),t(194,122,"agregado: 40 mil","i n"),t(174,82,"planejado e gasto: 50 mil","f n"),t(185,186,"mês 5","m"),t(330,186,"mês 10","m"),t(20,40,"R$","m"))],
porque:`<p>Projeto dá errado de um jeito previsível: ninguém percebe o atraso até ser tarde. As ferramentas deste tópico servem para <b>perceber cedo</b>.</p>
<ul><li><b>Por que caminho crítico?</b> Nem todo atraso atrasa o projeto. Ele diz onde um dia perdido é um dia perdido no fim.</li>
<li><b>Por que valor agregado?</b> "Gastamos 50% do orçamento" não diz nada sem saber quanto foi feito. O VA traduz o que está pronto em dinheiro, para comparar.</li>
<li><b>Por que EAP antes do cronograma?</b> Não dá para estimar o que não foi decomposto.</li></ul>`,
ex:{t:`<p>Um projeto de R$ 200 mil deveria estar 60% pronto hoje. Está 50% pronto e gastou R$ 80 mil. Analise custo, prazo e a estimativa no término.</p>`,
p:["<b>Os três valores.</b> VP = 120 mil. VA = 100 mil. CR = 80 mil.","<b>Custo.</b> VA − CR = +20 mil. IDC = 100 ÷ 80 = 1,25: abaixo do custo.",
"<b>Prazo.</b> VA − VP = −20 mil. IDP = 100 ÷ 120 ≈ 0,83: atrasado.","<b>Estimativa no término.</b> 200 ÷ 1,25 = 160 mil.","<b>Quanto falta gastar.</b> 160 − 80 = 80 mil."],
r:"Econômico e atrasado. A economia pode significar que faltou gente trabalhando. Se o ritmo de custo seguir, termina em R$ 160 mil."},
conf:[["Crashing","Fast tracking","Crashing põe mais recurso e custa mais. Fast tracking põe em paralelo e arrisca retrabalho."],["Contingência","Reserva gerencial","Contingência: risco conhecido, dentro da linha de base. Gerencial: desconhecido, fora dela."],
["Programa","Portfólio","Programa: projetos relacionados. Portfólio: o que atende à estratégia."],["Garantia da qualidade","Controle da qualidade","Garantia olha o processo. Controle olha a entrega."],["Mitigar","Transferir","Mitigar reduz a chance ou o impacto. Transferir passa a consequência financeira a outro."]],
casos:`<ul><li><b>Qual edição?</b> Conte pelos números: 49 processos é a 6ª. Doze princípios e oito domínios é a 7ª. Seis princípios e sete domínios é a 8ª, de novembro de 2025.</li>
<li><b>Os sete domínios da 8ª:</b> governança, escopo, cronograma, finanças, partes interessadas, recursos e risco.</li>
<li><b>Mais de um caminho crítico.</b> É possível. Para encurtar o projeto, é preciso encurtar todos.</li>
<li><b>IDP no fim do projeto.</b> Vai a 1 mesmo em projeto atrasado, porque tudo o que era planejado foi feito.</li></ul>`,
reais:[["stntd24","32 e 33","Conceitos e processos de gerenciamento de projetos."],["dataprev26","67 e 70","Aplicação em caso: identifique a área ou a ferramenta."]],
fon:[["PMI: PMBOK, 8ª edição","https://www.pmi.org/standards/pmbok"]],
lig:["eng-agil","ges-cob","ges-bpm"]});

A("ges-bpm",{
fig:[fig(232,"Duas piscinas. Linha cheia é sequência, dentro da piscina. Tracejada é mensagem, entre piscinas.",
  c(2,6,356,74,"",""),t(34,43,"cidadão","n"),o(88,43,11,"o"),s(99,43,122,43),c(124,24,92,38,"envia pedido",""),s(216,43,262,43),c(264,24,60,38,"recebe",""),s(324,43,334,43,"","n"),o(344,43,9,"b"),
  c(2,112,356,112,"",""),t(32,168,"órgão","n"),p("M62 112V224M62 168H358","n"),t(92,122,"protocolo","m"),t(90,214,"análise","m"),
  c(118,128,86,32,"registra","a"),s(161,160,161,178),c(118,180,86,32,"analisa","a"),s(204,196,232,196),p("M250 178L268 196L250 214L232 196Z","g"),t(250,196,"X","n"),p("M250 178V144H270","a"),s(262,144,272,144,"","a"),c(274,128,78,32,"responde","o"),s(268,196,290,196),t(322,196,"arquiva","m"),
  s(150,62,150,126,"","a d"),s(300,128,300,64,"","o d")),
 fig(150,"Dividiu com um gateway, junte com o mesmo tipo. O paralelo espera um caminho que nunca virá.",
  p("M40 52L62 74L40 96L18 74Z","g"),t(40,74,"X","n"),c(84,26,72,32,"boleto",""),c(84,92,72,32,"cartão",""),s(56,60,84,44),s(56,90,84,106),s(156,42,184,62),s(156,106,184,86),p("M200 52L222 74L200 96L178 74Z","b"),t(200,74,"+","n"),t(290,74,"trava: só um dos dois\ncaminhos chega","m"))],
porque:`<p>Um processo mal desenhado esconde a demora <b>entre</b> as áreas. Cada setor cumpre o prazo, e o cidadão espera três meses. O BPM olha de ponta a ponta para achar essa espera.</p>
<ul><li><b>Por que mapear o AS-IS primeiro?</b> Automatizar um processo ruim só faz o erro acontecer mais rápido.</li>
<li><b>Por que uma notação padrão?</b> Quem desenha, quem aprova e quem programa precisam ler a mesma coisa. O BPMN é também a base para o sistema executar.</li>
<li><b>Por que a sequência não cruza piscinas?</b> Uma organização não comanda o passo seguinte da outra. Só pode avisar.</li></ul>`,
ex:{t:`<p>Um pedido tem 3 etapas: triagem (10 min), análise (40 min) e assinatura (10 min). Entre elas, espera 2 dias e 3 dias na fila. O dia útil tem 8 horas. Vale comprar um sistema que faça a análise em 20 minutos?</p>`,
p:["<b>Tempo de trabalho.</b> 10 + 40 + 10 = 60 minutos.","<b>Tempo de espera.</b> 5 dias × 8 h = 40 horas.","<b>Tempo total.</b> 41 horas. Eficiência: 1 ÷ 41 ≈ 2,4%.",
"<b>Com o sistema.</b> Economiza 20 minutos: 40 h 40 min. Ganho de menos de 1%.","<b>Atacando a fila.</b> Reduzir a espera de 5 para 1 dia: 9 horas no total."],
r:"Não por esse motivo. O gargalo é a fila. Eliminar a espera entre etapas corta 78% do tempo, sem mexer na análise."},
conf:[["Piscina","Raia","Piscina: participante. Raia: divisão interna."],["Exclusivo","Inclusivo","Exclusivo: um caminho. Inclusivo: um ou mais."],["BPMN","BPMS","BPMN é a notação. BPMS é o sistema que executa e monitora."],["AS-IS","TO-BE","Como é hoje e como será."],["Fluxo de sequência","Fluxo de mensagem","Sequência fica dentro da piscina. Mensagem liga piscinas."],["Melhoria contínua","Reengenharia","Uma é gradual. A outra recomeça do zero."]],
casos:`<ul><li><b>Gateway toma a decisão?</b> Não. Quem decide é a atividade anterior. O gateway só desvia o fluxo conforme o resultado.</li>
<li><b>Losango vazio.</b> Equivale ao exclusivo.</li>
<li><b>Borda do evento.</b> Fina no início, dupla no meio, grossa no fim.</li></ul>`,
reais:[["stntd24","42, 43, 44 e 54","Elementos do BPMN e melhoria de processo."],["dataprev26","65 e 66","Leitura de diagrama."],["tcepe26","50","Gateways e a diferença entre BPMN e BPMS."]],
fon:[["OMG: BPMN 2.0.2","https://www.omg.org/spec/BPMN/","Versão atual, de janeiro de 2014"]],
lig:["eng-uml","ges-pmb","eng-req"]});

A("adm-ato",{
fig:[fig(222,"O ato tem defeito? Siga as perguntas.",
  c(110,6,140,34,"o ato é legal?","a"),s(140,40,84,66,"","b"),t(86,48,"não","n"),s(220,40,276,66,"","o"),t(274,48,"sim","n"),
  c(8,68,152,34,"dá para corrigir?","a"),c(200,68,152,34,"ainda é conveniente?","a"),
  s(50,102,42,140,"","b"),t(24,122,"não","n"),s(118,102,126,140,"","o"),t(142,122,"sim","n"),s(240,102,232,140,"","b"),t(214,122,"não","n"),s(312,102,318,140,"","o"),t(338,122,"sim","n"),
  c(2,142,78,48,"anular\nretroage","b"),c(88,142,86,48,"convalidar\nretroage","g"),c(188,142,82,48,"revogar\ndaqui em\ndiante","g"),c(284,142,72,48,"manter","o"),t(180,208,"o Judiciário só entra na legalidade","m")),
 fig(196,"Desconcentrar é dividir por dentro. Descentralizar é passar a outra pessoa.",
  t(88,14,"desconcentração","n"),c(6,26,164,140,"",""),t(88,42,"União: uma pessoa só","m"),c(46,54,84,34,"ministério","a"),s(72,88,52,114),s(104,88,124,114),c(14,116,70,34,"secretaria",""),c(92,116,70,34,"diretoria",""),
  t(272,14,"descentralização","n"),c(216,26,112,44,"União","a"),s(272,70,272,112,"lei cria","o"),c(200,114,144,52,"INSS\noutra pessoa jurídica","o"),t(88,182,"há hierarquia","m"),t(272,182,"há vinculação, sem hierarquia","m"))],
porque:`<p>O direito administrativo equilibra duas ideias. O Estado tem <b>poder a mais</b>, porque cuida do que é de todos. E tem <b>limite a mais</b>, porque o poder não é dele.</p>
<ul><li><b>Por que revogação não retroage?</b> O ato era válido. Quem confiou nele agiu certo. Só o futuro muda.</li>
<li><b>Por que anulação retroage?</b> O ato nasceu errado. Em princípio, não deveria ter produzido efeito.</li>
<li><b>Por que o juiz não revoga ato do Executivo?</b> Conveniência é escolha de quem administra. O juiz confere a lei, e não a preferência.</li>
<li><b>Por que presunção de legitimidade?</b> Sem ela, cada multa exigiria um processo antes de valer. A pessoa pode provar o contrário.</li></ul>`,
ex:{t:`<p>Um diretor remove uma servidora para outra cidade e escreve: "necessidade de pessoal na unidade de destino". Depois se prova que a unidade tinha gente sobrando e que o diretor queria puni-la. O que acontece?</p>`,
p:["<b>Era ato discricionário?</b> Sim, há margem de escolha. Mas isso não o livra de controle.","<b>O motivo é verdadeiro?</b> Não. Pela teoria dos motivos determinantes, o motivo escrito vincula o ato.",
"<b>A finalidade é pública?</b> Não. Remoção não é punição: desvio de finalidade.","<b>Dá para convalidar?</b> Não. Finalidade e motivo falso não se corrigem.","<b>Quem pode agir?</b> A própria Administração ou o Judiciário."],
r:"O ato é nulo e deve ser anulado, com efeito retroativo. Há dois vícios: motivo falso e desvio de finalidade."},
conf:[["Anulação","Revogação","Ilegalidade retroage. Inconveniência vale para a frente."],["Excesso","Desvio","Excesso: passou da competência. Desvio: tinha competência, mas buscou outro fim."],["Motivo","Motivação","Motivo é o fato. Motivação é a explicação escrita."],
["Licença","Autorização","Licença é vinculada. Autorização é discricionária e precária."],["Autoexecutoriedade","Imperatividade","Autoexecutoriedade: age sem juiz. Imperatividade: impõe sem concordância."],["Autarquia","Empresa pública","Autarquia tem direito público. Empresa pública tem direito privado."]],
casos:`<ul><li><b>Bens de autarquia.</b> São públicos, mas "sempre inalienáveis" está errado. Os dominicais podem ser vendidos, conforme a lei. Os de uso comum e especial, só depois de desafetados.</li>
<li><b>Multa é autoexecutória?</b> Aplicar, sim. Cobrar de quem não paga exige execução judicial.</li>
<li><b>Avaliar mérito.</b> O juiz pode anular escolha desproporcional. Isso ainda é legalidade em sentido amplo.</li>
<li><b>Banco Central.</b> A LC 179/2021 o define como autarquia de natureza especial, sem vínculo a ministério, sem tutela e sem subordinação hierárquica. É exceção à regra da figura acima.</li></ul>`,
reais:[["bacen24","36","Dizia que os bens da autarquia são sempre inalienáveis. O \"sempre\" derruba. Errado."],["bacen24","38","A indisponibilidade do interesse público como limite ao gestor. Certo."],["tcepe26","26","Desconcentração contra descentralização."]],
lig:["adm-pro","adm-811","adm-imp"]});

A("adm-811",{
fig:[fig(170,"Da aprovação à estabilidade. Cada prazo perdido tem uma consequência diferente.",
  c(4,30,76,40,"nomeação","a"),s(80,50,118,50,"","a")+t(99,18,"30 dias","n"),c(120,30,58,40,"posse","a"),s(178,50,216,50,"","a")+t(197,18,"15 dias","n"),c(218,30,64,40,"exercício","a"),s(282,50,306,50,"","a"),c(308,30,48,40,"está-\nvel","o"),t(292,84,"3 anos","n"),
  s(100,70,100,104,"","b"),t(92,122,"perdeu: ato sem efeito","n"),s(198,70,198,104,"","b"),t(262,122,"perdeu: exonerado","n"),t(180,152,"a investidura acontece na posse","m")),
 fig(230,"O processo disciplinar. O afastamento é cautela, não é pena, e tem prazo.",
  c(4,14,100,48,"instauração\nportaria","a"),s(104,38,130,38,"","a"),c(132,14,100,48,"inquérito\nprova e defesa","a"),s(232,38,256,38,"","a"),c(258,14,98,48,"julgamento\n20 dias","a"),
  p("M4 76V84H232V76","n"),t(118,98,"60 dias, prorrogáveis por mais 60","n"),
  c(4,118,228,40,"afastamento: até 60 + 60 dias,\ncom salário","g"),t(180,178,"Acabou o prazo do afastamento? O servidor volta,\nmesmo com o processo aberto.","m"),t(180,214,"defesa: 10 dias, ou 20 com dois ou mais indiciados","m"))],
porque:`<p>A Lei 8.112 protege o serviço, e não só o servidor. A estabilidade existe para que alguém possa <b>dizer não a uma ordem ilegal</b> sem perder o emprego no dia seguinte.</p>
<ul><li><b>Por que posse e exercício são separados?</b> Na posse a pessoa aceita o cargo. No exercício começa a trabalhar, e daí conta o tempo.</li>
<li><b>Por que perder a posse não é exoneração?</b> Só se exonera quem é servidor. Sem posse, a pessoa nunca foi.</li>
<li><b>Por que afastar com salário?</b> Não houve condenação. O afastamento evita que a pessoa interfira na apuração.</li>
<li><b>Por que três esferas?</b> O mesmo fato pode ferir a disciplina, causar prejuízo e ser crime. Cada uma tem sua finalidade.</li></ul>`,
ex:{t:`<p>Um servidor usou o sistema do órgão para favorecer a empresa do irmão. A chefia soube em 10/03/2024. O processo só foi aberto em 05/02/2029. Ele alega prescrição. E, no processo criminal, foi absolvido por falta de provas. Pode ser demitido?</p>`,
p:["<b>A pena possível.</b> Usar o cargo em proveito de outro: demissão.","<b>O prazo.</b> Demissão prescreve em 5 anos, a contar do conhecimento do fato (art. 142).",
"<b>A conta.</b> De 10/03/2024 a 10/03/2029. A abertura em 05/02/2029 interrompeu a tempo.","<b>A absolvição ajuda?</b> Só vincula se negar o fato ou a autoria (art. 126). Falta de prova não basta."],
r:"Pode. A pretensão não prescreveu, e a absolvição por falta de provas não impede a pena administrativa."},
conf:[["Exoneração","Demissão","Exoneração não é punição. Demissão é."],["Reintegração","Recondução","Reintegração: demissão invalidada. Recondução: volta ao cargo anterior."],["Reversão","Aproveitamento","Reversão: aposentado volta. Aproveitamento: quem estava em disponibilidade."],
["Remoção","Redistribuição","Remoção move o servidor. Redistribuição move o cargo."],["Vencimento","Remuneração","Vencimento é o básico. Remuneração soma as vantagens permanentes."],["Comissão de Ética","Comissão disciplinar","A de Ética só aplica censura. A disciplinar pode levar à demissão."]],
casos:`<ul><li><b>Estágio de 24 ou 36 meses?</b> A lei ainda traz 24. A Constituição e os tribunais aplicam 3 anos. Veja se o item diz "conforme a Lei 8.112".</li>
<li><b>Fila longa é só questão de gestão?</b> Pelo Código de Ética, deixar pessoas esperando sem necessidade também fere a ética e causa grave dano moral.</li>
<li><b>Ordem ilegal.</b> O servidor deve cumprir ordens superiores, exceto as manifestamente ilegais, e deve representar contra elas.</li></ul>`,
reais:[["bacen24","37","Previa o afastamento até o fim do processo. O limite é de 60 dias, prorrogáveis uma vez. Errado."],["bacen24","40","Longa espera do cidadão como falta de ética e dano moral, pelo Decreto 1.171. Certo."]],
em:"22/12/2026",fon:[pl("8.112/1990","https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm"),["Decreto 1.171/1994","https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm","Planalto"]],
lig:["adm-ato","adm-imp","adm-pro"]});

A("adm-pro",{
fig:[fig(216,"Os prazos na ordem em que aparecem. Sem prazo na lei, valem 5 dias.",
  c(6,10,84,40,"início","a"),s(90,30,108,30,"","a"),c(110,10,84,40,"instrução","a"),s(194,30,212,30,"","a"),c(214,10,140,40,"manifestação\n10 dias","g"),s(284,50,284,72,"","a"),
  c(214,74,140,40,"decisão\n30 + 30 dias","a"),s(214,94,196,94,"","b"),c(94,74,100,40,"recurso\n10 dias","b"),s(144,114,144,138),c(74,140,140,40,"mesma autoridade\n5 dias: reconsidera?","g"),s(214,160,238,160,"","b"),t(226,130,"não","n"),c(240,140,114,40,"superior decide\n30 + 30 dias","a"),t(180,202,"no máximo três instâncias","m")),
 fig(150,"Contando 10 dias a partir de uma ciência na segunda, dia 1º. O dia da ciência fica fora, e o do vencimento entra.",
  ["seg","ter","qua","qui","sex","sáb","dom"].map(function(d,i){return t(28+i*50,14,d,"m")}).join(""),[1,2,3,4,5,6,7,8,9,10,11].map(function(d,i){var x=6+(i%7)*50,y=26+(i>=7?46:0);return c(x,y,44,38,String(d),i==0?"":i==10?"b":"o")}).join(""),t(280,92,"vence na quinta, dia 11","n"),t(180,134,"se cair em dia sem expediente, vai para o próximo útil","m"))],
porque:`<p>A Lei 9.784 responde a uma pergunta do cidadão: <b>"o que o órgão não pode fazer comigo sem me ouvir?"</b>. Quase todas as regras vêm disso.</p>
<ul><li><b>Por que a forma é livre?</b> Para que um erro de formulário não derrube um direito. O que importa é a finalidade.</li>
<li><b>Por que motivar?</b> Sem saber a razão, ninguém consegue recorrer.</li>
<li><b>Por que 5 anos para anular?</b> Um dia as pessoas precisam poder confiar no que receberam de boa-fé.</li>
<li><b>Por que a revisão não pode agravar?</b> Ela nasce de fato novo a favor do punido. Agravar faria todos terem medo de pedir.</li></ul>`,
ex:{t:`<p>Em 2018, um servidor passou a receber uma gratificação mensal indevida, de boa-fé, por erro do órgão. Em 2026, o órgão quer cancelar. Pode? E se ele tivesse apresentado documento falso?</p>`,
p:["<b>A regra.</b> A Administração tem 5 anos para anular ato que favorece o destinatário (art. 54).","<b>De quando conta?</b> Em pagamento contínuo, do primeiro pagamento (art. 54, § 1º). Logo, 2018.",
"<b>A conta.</b> 2018 + 5 = 2023. Em 2026, passou.","<b>E o documento falso?</b> Má-fé afasta esse prazo."],
r:"De boa-fé, a Administração perdeu o prazo. Com má-fé comprovada, pode anular. É decadência, e não prescrição."},
conf:[["Delegação","Avocação","Delegar passa e dispensa hierarquia. Avocar puxa e exige hierarquia."],["Recurso","Revisão","Recurso tem prazo e pode agravar. Revisão não tem prazo e não agrava."],["Impedimento","Suspeição","Impedimento é objetivo e deve ser comunicado. Suspeição é amizade íntima ou inimizade notória."],["Decadência","Prescrição","Decadência atinge o direito de anular. Prescrição atinge a pretensão de punir ou cobrar."]],
casos:`<ul><li><b>O que não se delega?</b> Edição de ato normativo, decisão de recurso e competência exclusiva.</li>
<li><b>Recurso suspende a decisão?</b> Em regra, não. A autoridade pode dar esse efeito se houver risco de prejuízo difícil de reparar.</li>
<li><b>Precisa pagar para recorrer?</b> Não. A Súmula Vinculante 21 proíbe exigir depósito prévio.</li>
<li><b>Desistir encerra?</b> Só para quem desistiu. A Administração pode seguir, se o interesse público pedir.</li></ul>`,
reais:[["crosp25","66-70","Cidadão não pode esconder a verdade (67 errado). Recusar documento exige motivo (68 errado). A forma é livre, salvo lei (69 certo). Recurso contra a recusa da suspeição <b>não</b> tem efeito suspensivo (70 errado)."],
["crfpr26","57-60","Formalismo moderado: forma simples, mas que dê certeza (57 certo). Advogado é opcional (58 errado). Recurso alcança legalidade <b>e mérito</b> (59 errado). A prioridade por idade começa aos 60, e não aos 65 (60 errado)."],
["corenpr24","49 e 50","Recurso fora do prazo não é conhecido, mesmo que ataque o mérito (49 errado). Decisão baseada em princípio abstrato precisa mostrar os fatos (50 certo)."],
["tcees23","53","Delegação. Órgão colegiado pode delegar ao seu presidente. Continuam fora: ato normativo, decisão de recurso e competência exclusiva. Alternativa D."],
["cfo22","51-55","Quando motivar? O 53 dizia que aplicar jurisprudência firmada exige motivação. É o contrário: exige quando se <b>afasta</b> dela. Errado."]],em:"22/12/2026",fon:[pl("9.784/1999","https://www.planalto.gov.br/ccivil_03/leis/l9784.htm")],
lig:["adm-ato","adm-811","adm-lai"]});

A("adm-imp",{
fig:[fig(226,"Pergunte nesta ordem. A primeira resposta \"sim\" define o tipo. Sem dolo, a conversa acaba antes.",
  c(90,6,180,32,"houve dolo?","a"),s(270,22,292,22,"","b"),t(326,22,"não: fora","n"),s(180,38,180,54,"","o"),c(90,56,180,32,"alguém enriqueceu?","a"),s(270,72,284,72,"","o"),c(286,56,70,32,"art. 9º","b"),s(180,88,180,104),
  c(90,106,180,32,"o erário perdeu?","a"),s(270,122,284,122,"","o"),c(286,106,70,32,"art. 10","g"),s(180,138,180,154),c(90,156,180,32,"está na lista do 11?","a"),s(270,172,284,172,"","o"),c(286,156,70,32,"art. 11","g"),t(180,208,"não está na lista: pode ser ilegal, mas não é improbidade","m")),
 fig(178,"As sanções máximas encolhem de cima para baixo. No art. 11 não há perda da função nem suspensão de direitos políticos.",
  t(196,14,"direitos políticos","m"),t(312,14,"contratar","m"),t(4,46,"art. 9º: ganhou","i n"),c(120,30,154,32,"14 anos","b"),c(284,30,70,32,"14 anos","b"),t(4,90,"art. 10: perdeu","i n"),c(120,74,132,32,"12 anos","g"),c(284,74,60,32,"12 anos","g"),t(4,134,"art. 11: princípio","i n"),t(190,134,"não há","m"),c(284,118,54,32,"4 anos",""))],
porque:`<p>A lei pune a <b>desonestidade</b>, e não a incompetência. Essa frase explica a reforma de 2021 e boa parte das questões.</p>
<ul><li><b>Por que exigir dolo?</b> A ideia declarada foi evitar que o gestor de boa-fé tivesse medo de decidir. Errar pode gerar outras responsabilidades.</li>
<li><b>Por que a lista do art. 11 é fechada?</b> "Violar princípio" é amplo demais para punir. A pessoa precisa saber de antemão o que é proibido.</li>
<li><b>Por que o STF derrubou partes?</b> Entendeu que alguns trechos enfraqueciam demais a proteção do patrimônio público, como o prazo pela metade.</li></ul>`,
ex:{t:`<p>Um prefeito nomeia a esposa para um cargo em comissão. Ela trabalha e cumpre o horário. A lei e a súmula sobre nepotismo eram conhecidas dele. Há improbidade? Quais sanções cabem?</p>`,
p:["<b>Dolo?</b> Sabia da proibição e quis o resultado. Há elementos para dolo, que precisa ser provado.","<b>Enriquecimento ilícito?</b> Ela trabalhou pelo que recebeu. Não por si só.",
"<b>Dano ao erário?</b> O serviço foi prestado. Não por si só.","<b>Lista do art. 11?</b> Nepotismo está no inciso XI.","<b>Sanções.</b> Multa de até 24 vezes a remuneração e proibição de contratar por até 4 anos."],
r:"Sim, art. 11. Não cabem perda da função nem suspensão de direitos políticos por esse artigo. Se ela não trabalhasse, haveria dano, e o tipo subiria."},
conf:[["Enriquecimento","Dano","No art. 9º, o agente ganha. No art. 10, o Estado perde. Se houver os dois, prevalece o 9º."],["Art. 11 antes de 2021","Art. 11 hoje","Antes: lista de exemplos. Hoje: lista fechada."],
["Improbidade","Crime","Improbidade é ação civil com sanção própria. O mesmo fato pode gerar os dois processos."],["Lei 8.429","Lei Anticorrupção","A primeira exige dolo do agente. A 12.846 pune a empresa sem exigir culpa."]],
casos:`<ul><li><b>"Segundo a lei" ou "segundo o STF"?</b> No prazo após interrupção, a lei ainda pode mostrar "metade", ou 4 anos. Pelo STF, são 8, com teto de 20.</li>
<li><b>Sócio e diretor de empresa.</b> A lei exigia benefício direto para que respondessem. O STF derrubou a palavra "diretos": o indireto também conta.</li>
<li><b>Proibição de contratar.</b> A lei a limitava, em regra, ao ente lesado. O STF derrubou esse limite.</li>
<li><b>Divergência de interpretação (art. 1º, § 8º).</b> Só protege quem seguiu jurisprudência pacificada de tribunal superior ou decisão colegiada definitiva de segundo grau. Nunca cobre dolo, fraude nem erro grosseiro.</li>
<li><b>Desde quando conta a suspensão dos direitos políticos?</b> A lei mandava descontar o tempo entre a decisão colegiada e o trânsito em julgado (art. 12, § 10). O STF derrubou: a suspensão corre inteira depois do trânsito.</li>
<li><b>Solidariedade.</b> A sanção é de cada um. O <b>ressarcimento</b> pode ser cobrado de todos, em solidariedade.</li></ul>`,
reais:[["crosp25","41-46","Sem dolo, não há improbidade (41 certo, 45 errado). Seguir interpretação defendida nos tribunais não é improbidade (42 errado). Sócio só responde se participou (43 errado). Herdeiro paga até o limite da herança (44 certo). Qualquer pessoa pode pedir a apuração (46 errado)."],
["crfpr26","50-54","Um servidor e o cunhado lucram, e o chefe foi só negligente. Ressarcimento por ato doloso não prescreve (50 certo). O cunhado responde, mesmo sem vínculo (51 errado). O chefe, não (52 errado). É enriquecimento ilícito, com até 14 anos de suspensão (54 certo)."],
["tcees23","50","Presidente de autarquia recebe R$ 20 mil, com ajuda do primo. Os dois respondem pelo art. 9º. Alternativa A."],
["corenpr24","43-46","Culpa não basta (43 errado). A ação pode ser julgada improcedente a qualquer momento (44 certo). Bem de família só entra se veio do ilícito (45 errado)."],
["crosp25","54","Dizia que o sócio responde só pelo <b>benefício direto</b>. O gabarito foi certo, pela lei. Depois do STF, em julho de 2026, a palavra \"direto\" caiu. Hoje eu marcaria com cuidado e leria o comando."],
["cfo22","48","Dizia que a proibição de contratar fica, em princípio, no ente lesado. O gabarito de 2022 foi certo. Pelo STF de 2026, esse limite caiu."]],em:"23/12/2026",fon:[pl("8.429/1992","https://www.planalto.gov.br/ccivil_03/leis/l8429.htm"),["MPF: decisão de 1º de julho de 2026","https://www.mpf.mp.br/o-mpf/unidades/procuradoria-geral-da-republica-pgr/noticias/supremo-anula-dispositivo-que-reduzia-pela-metade-o-prazo-de-prescricao-da-acao-de-improbidade","Notícia"],["Informativo STF 1225, comentado pelo Estratégia","https://dhg1h5j42swfq.cloudfront.net/2026/08/26075239/stf-info-1225-doc.pdf","Lido. Resume o julgamento artigo por artigo"],["Informativo STF 1225, página oficial","https://www.stf.jus.br/arquivo/informativo/documento/informativo1225.htm","Não consegui abrir. Confira aqui o texto do próprio STF"],["Atlas Público: dispositivos atingidos","https://atlaspublico.com.br/noticias/stf-conclui-julgamento-de-adis-e-declara-inconstitucionais-77153","Notícia"]],
lig:["adm-ato","adm-811","adm-lai"]});

A("adm-lai",{
fig:[fig(216,"O caminho de um pedido no Executivo federal. Você tem 10 dias para cada recurso. A chefia e a CGU têm 5 para decidir.",
  c(4,12,82,40,"pedido","a"),s(86,32,118,32,"","a"),c(120,12,108,40,"resposta: já, ou\n20 + 10 dias","a"),s(228,32,260,32,"sim","o"),c(262,12,94,40,"informação","o"),s(174,52,174,78,"negou","b"),
  c(108,80,132,38,"chefia superior\n5 dias","g"),s(174,118,174,130),c(108,132,132,34,"CGU: 5 dias","g"),s(174,166,174,176),c(82,178,184,32,"Comissão Mista (CMRI)","g"),t(54,124,"você tem\n10 dias para\nrecorrer","m")),
 fig(168,"Quanto maior o risco, maior o prazo e mais alta a autoridade que classifica.",
  t(4,30,"reservada","i n"),c(94,14,56,32,"5 anos","o"),t(158,30,"nível de direção também pode","i m"),t(4,76,"secreta","i n"),c(94,60,130,32,"15 anos","g"),t(232,76,"dirigentes de\nautarquias e estatais","i m"),t(4,122,"ultrassecreta","i n"),c(94,106,204,32,"25 anos, renovável uma vez","b"),t(180,156,"acabou o prazo, fica pública sem novo ato","m"))],
porque:`<p>A lei inverteu a lógica antiga. <b>O público é a regra, e o sigilo precisa se justificar.</b> O documento não é do servidor que o guarda.</p>
<ul><li><b>Por que não se pode perguntar o motivo?</b> Se a informação é pública, a intenção de quem pede é irrelevante. Exigir motivo seria filtrar quem recebe.</li>
<li><b>Por que se identificar, então?</b> Para poder responder. A exigência não pode ser tão pesada que impeça o pedido.</li>
<li><b>Por que transparência ativa?</b> Cada informação publicada evita centenas de pedidos.</li></ul>`,
ex:{t:`<p>Um jornalista pede as despesas de viagem de um diretor. O órgão responde no 25º dia, sem ter avisado de prorrogação: "negado, há dados pessoais no processo, como CPF e endereço". Aponte os erros e o que ele pode fazer.</p>`,
p:["<b>Prazo.</b> São 20 dias. Os 10 a mais exigem justificativa expressa, comunicada antes do fim. O órgão atrasou.",
"<b>Há dado pessoal?</b> Sim, CPF e endereço. Mas isso não torna sigiloso o documento inteiro.","<b>O que fazer com a parte protegida?</b> Ocultar e entregar o resto (art. 7º, § 2º).",
"<b>Despesa de viagem é pública?</b> Sim, é gasto de dinheiro público.","<b>Caminho.</b> Recurso em 10 dias à autoridade superior. Depois, no Executivo federal, à CGU."],
r:"O órgão errou no prazo e na negativa total. O certo é entregar com CPF e endereço cobertos."},
conf:[["Transparência ativa","Transparência passiva","Ativa: publica sem pedido. Passiva: responde ao pedido."],["Informação sigilosa","Informação pessoal","Sigilosa: classificada, com prazo de 5, 15 ou 25 anos. Pessoal: até 100 anos, sem precisar classificar."],
["LAI","LGPD","A LAI abre o que é público. A LGPD regula o dado da pessoa. As duas se aplicam juntas."],["Primariedade","Integridade","Primária: colhida na fonte, sem modificação. Íntegra: não alterada, inclusive na origem e no destino."]],
casos:`<ul><li><b>Violação de direitos humanos.</b> Documento sobre conduta de agente público nesse tema não pode ter acesso restrito.</li>
<li><b>Direito fundamental.</b> Informação necessária à defesa judicial ou administrativa de direito fundamental não pode ser negada.</li>
<li><b>Entidade privada.</b> A que recebe dinheiro público para ação de interesse público responde só pela parte desse recurso.</li>
<li><b>Município pequeno.</b> Com até 10 mil habitantes, está dispensado de publicar tudo na internet, mas segue obrigado a divulgar as contas em tempo real.</li></ul>`,
reais:[["dataprev26","36","Aplicação da lei a um caso de pedido."],["tcepe26","29","Regras gerais do acesso."]],
em:"22/12/2026",fon:[pl("12.527/2011","https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm")],
lig:["seg-lgpd","adm-pro","adm-imp"]});
})();
