/* AULAS de Dados e IA e de Banco de Dados. Formato em figuras.js. */
(function(){
var fig=Fg.fig,c=Fg.c,bd=Fg.bd,s=Fg.s,t=Fg.t,p=Fg.p,ar=Fg.ar,o=Fg.o;

A("dad-llm",{
fig:[fig(200,"O RAG não ensina o modelo. Ele procura trechos e os coloca junto da pergunta.",
  c(4,20,84,40,"pergunta",""),s(88,40,132,40,"vetor","a"),bd(136,12,92,58,"trechos","a"),s(228,40,262,40,"","a"),c(266,20,90,40,"3 trechos\nmais próximos","g"),
  s(311,60,311,108,"","a"),p("M46 60V130H258","a"),s(250,130,262,130,"","a"),c(266,110,90,40,"modelo","o"),s(311,150,311,168,"","o"),t(300,182,"resposta com fonte","n"),t(150,118,"a pergunta também vai","m"),t(120,170,"os pesos do modelo\nnão mudam","m")),
 fig(196,"Temperatura: os mesmos quatro candidatos para completar \"o Banco Central fixou a ...\". Baixa concentra a escolha, alta espalha.",
  t(88,14,"temperatura 0,2","n"),t(272,14,"temperatura 1,5","n"),
  ["taxa","meta","regra","banana"].map(function(w,i){var y=30+i*38,a=[86,10,3,1][i],b=[46,29,19,6][i];return t(2,y+13,w,"i")+c(54,y,Math.max(3,a*0.9),26,"",i?"":"a")+t(60+Math.max(3,a*0.9),y+13,a+"%","i")+c(196,y,b*1.6,26,"",i?"":"a")+t(202+b*1.6,y+13,b+"%","i")}).join(""),t(180,188,"Números ilustrativos.","m"))],
porque:`<p>Um LLM faz uma coisa só: dado um texto, calcula a probabilidade de cada próximo token, escolhe um e repete. Quase tudo que a prova pergunta sai daí.</p>
<ul><li><b>Por que ele alucina?</b> Ele foi treinado para produzir a continuação mais <b>plausível</b>, e não a verdadeira. Sem informação, continua soando bem.</li>
<li><b>Por que o RAG ajuda?</b> Coloca o fato no texto de entrada. O modelo passa a copiar e resumir, em vez de lembrar.</li>
<li><b>Por que o Transformer venceu a LSTM?</b> A LSTM lê uma palavra por vez, e o começo da frase vai se apagando. A atenção liga cada palavra a todas as outras de uma vez, e isso roda em paralelo.</li>
<li><b>Por que embeddings?</b> O computador não compara significados, compara números. Textos de sentido parecido viram vetores próximos, mesmo sem palavras em comum.</li></ul>`,
ex:{t:`<p>Um RAG guarda três trechos como vetores: A = (1, 0), B = (0,6; 0,8) e C = (0, 1). A pergunta virou Q = (0,8; 0,6). Qual trecho vai primeiro ao modelo, pela similaridade de cosseno?</p>`,
p:["<b>A fórmula.</b> Cosseno = produto escalar ÷ (tamanho de um × tamanho do outro).",
"<b>Os tamanhos.</b> Todos valem 1: em Q, √(0,64 + 0,36) = 1. Sobra só o produto escalar.",
"<b>Q com A.</b> 0,8 × 1 + 0,6 × 0 = 0,80.",
"<b>Q com B.</b> 0,8 × 0,6 + 0,6 × 0,8 = 0,96.",
"<b>Q com C.</b> 0,8 × 0 + 0,6 × 1 = 0,60."],
r:"B, com 0,96. A ordem é B, A, C. Quanto mais perto de 1, mais parecida a direção dos vetores."},
conf:[["RAG","Ajuste fino","RAG muda o que o modelo <b>lê</b>. Ajuste fino muda os <b>pesos</b>."],
["CNN","RNN e LSTM","CNN usa filtros convolucionais, típica de imagem. RNN e LSTM são recorrentes, para sequência."],
["Bag of Words","Embedding","Bag of Words conta palavras e perde a ordem. Embedding guarda proximidade de sentido."],
["Temperature","Top-p","Temperature achata ou acentua as probabilidades. Top-p corta a lista de candidatos."],
["Stemming","Lematização","Stemming corta o fim da palavra. Lematização chega à forma do dicionário."]],
casos:`<ul><li><b>RAG elimina a alucinação?</b> Não. Reduz. Se a busca traz o trecho errado, a resposta erra com fonte e tudo.</li>
<li><b>Temperatura zero é garantia de verdade?</b> Não. É só mais previsível: pode repetir o mesmo erro sempre.</li>
<li><b>Bag of Words e contexto.</b> "O banco fiscaliza o cliente" e "o cliente fiscaliza o banco" ficam idênticos. Item que diga que ele considera a ordem está errado.</li>
<li><b>Injeção de prompt.</b> Um documento recuperado pode conter ordens escondidas. O texto buscado deve ser tratado como dado, e não como comando.</li></ul>`,
reais:[["bacen24","51","Atribuía ao Bag of Words a ordem e o contexto das palavras. Ele só conta. Errado."],
["bacen24","59","O papel da temperature na variedade da resposta. Certo."],
["bacen24","60","Trocava thread e assistant na API de assistentes. Thread é a conversa; assistant é a configuração que responde. Errado."],
["bacen24","61","Chamava a LSTM de convolucional. Ela é recorrente. Errado."],
["tcepe26","20, 76, 77 e 78","Como reduzir alucinação e usar IA generativa com segurança."],
["dataprev26","33 e 34","Teste de Turing, NLP e a previsão da próxima palavra."]],
lig:["dad-ml","dad-mlo","bd-nos"]});

A("dad-ml",{
fig:[fig(200,"Com o modelo mais complexo, o erro de treino só cai. O erro de teste cai e depois sobe: ali começa o overfitting.",
  p("M36 12V166H350","n"),p("M44 40C100 110 180 148 340 158","o"),p("M44 26C110 104 160 118 195 112C250 104 300 70 340 34","b"),p("M190 18V166","n d"),
  t(300,146,"treino","n"),t(322,24,"teste","n"),t(108,24,"underfitting","m"),t(250,24,"overfitting","m"),t(193,184,"complexidade do modelo","m"),t(20,90,"erro","m")),
 fig(196,"Validação cruzada com k = 5. Cada parte faz a prova uma vez, e o resultado é a média das cinco.",
  [0,1,2,3,4].map(function(l){return t(4,24+l*34,"rodada "+(l+1),"i")+[0,1,2,3,4].map(function(k){return c(76+k*56,10+l*34,52,28,k==l?"valida":"treina",k==l?"g":"")}).join("")}).join(""),t(180,186,"média das 5 notas","n"))],
porque:`<p>Aprender, aqui, é <b>ajustar números para errar menos</b>. O perigo é ajustar tanto que o modelo decora as respostas em vez de achar o padrão.</p>
<ul><li><b>Por que separar um teste?</b> Pelo mesmo motivo que a prova não usa as questões da apostila. Só dado inédito mostra se houve aprendizado.</li>
<li><b>Por que validação cruzada?</b> Com poucos dados, um sorteio infeliz engana. Fazer cinco divisões e tirar a média reduz a sorte.</li>
<li><b>Por que regularizar?</b> Peso muito alto significa confiar demais em um detalhe. A punição por peso alto força um modelo mais simples.</li>
<li><b>Por que juntar árvores?</b> Uma árvore sozinha é instável. Muitas árvores diferentes, na média, erram para lados diferentes e se compensam.</li></ul>`,
ex:{t:`<p>Em 200 compras, 80 têm café, 50 têm pão e 40 têm os dois. Avalie a regra "quem compra café compra pão": suporte, confiança e lift.</p>`,
p:["<b>Suporte.</b> Fração com os dois: 40 ÷ 200 = 20%.",
"<b>Confiança.</b> Entre os que têm café, quantos têm pão: 40 ÷ 80 = 50%.",
"<b>Comparar com o acaso.</b> Sem saber de nada, a chance de pão é 50 ÷ 200 = 25%.",
"<b>Lift.</b> 50% ÷ 25% = 2."],
r:"Suporte de 20%, confiança de 50% e lift 2. Quem leva café tem o dobro da chance de levar pão. Lift 1 indicaria independência."},
conf:[["Classificação","Regressão","Classificação prevê categoria. Regressão prevê número. Regressão logística <b>classifica</b>."],
["Classificação","Agrupamento","Na classificação os rótulos já existem. No agrupamento o algoritmo descobre os grupos."],
["Viés alto","Variância alta","Viés alto: vai mal até no treino. Variância alta: ótimo no treino, ruim no teste."],
["Bagging","Boosting","Bagging treina em paralelo e vota. Boosting treina em série, corrigindo o anterior."],
["Parâmetro","Hiperparâmetro","O modelo aprende o primeiro. Você escolhe o segundo antes do treino."]],
casos:`<ul><li><b>Série temporal.</b> Embaralhar mistura futuro e passado. Treine com o passado e valide com o que veio depois.</li>
<li><b>Transferência indutiva e transdutiva.</b> Na indutiva, a <b>tarefa</b> muda. Na transdutiva, a tarefa é a mesma e muda o <b>domínio</b>. A prova inverteu as duas.</li>
<li><b>Aprendizado profundo dispensa preparar os dados?</b> Reduz a criação manual de atributos, mas ainda há limpeza e normalização. O item do BACEN sobre isso acabou anulado.</li>
<li><b>k igual ao número de linhas.</b> É o leave-one-out: cada linha valida uma vez. Fica caro com muitos dados.</li></ul>`,
reais:[["bacen24","52 e 54","Validação cruzada. O item 54 erra ao descrever o k-fold com k = 5: são quatro partes para treinar e uma para validar, em rodízio."],
["bacen24","57","Agrupamento como tarefa sem rótulos. Certo."],
["bacen24","58","Descrevia a transferência transdutiva com tarefas diferentes. O que muda é o domínio. Errado."],
["dataprev26","35 e 64","Tipos de aprendizado e a conta de suporte e confiança, como no exemplo acima."],
["tcepe26","19, 74, 75 e 80","Escolha do tipo de aprendizado e do modelo para a situação descrita."]],
lig:["dad-met","dad-llm","log-est"]});

A("dad-mlo",{
fig:[fig(212,"O ciclo não termina na implantação. O monitoramento é o que manda treinar de novo.",
  c(6,14,96,40,"dados\nversionados","a"),s(102,34,130,34,"","a"),c(132,14,96,40,"treino",""),s(228,34,256,34,"","a"),c(258,14,96,40,"avaliação",""),s(306,54,306,88,"passou","o"),
  c(258,90,96,40,"registro\ndo modelo","g"),s(258,110,230,110,"","a"),c(132,90,96,40,"implantação",""),s(132,110,104,110,"","a"),c(6,90,96,40,"monitora","o"),s(54,90,54,56,"piorou","b"),
  t(180,162,"Três coisas mudam: código, dados e modelo.","n"),t(180,186,"Todas precisam de versão para refazer\num resultado antigo.","m")),
 fig(176,"Duas formas de o modelo envelhecer. À esquerda, mudam as entradas. À direita, muda a regra que liga entrada e resposta.",
  t(88,14,"data drift","n"),p("M10 120H166","n"),p("M12 118C40 118 46 44 66 44C86 44 92 118 118 118","a"),p("M56 118C84 118 92 58 112 58C132 58 138 118 164 118","b d"),t(88,140,"antes (cheia) e depois\n(tracejada)","m"),
  t(272,14,"concept drift","n"),c(196,34,152,36,"antes: PIX de R$ 5 mil\né normal","o"),s(272,70,272,86,""),c(196,88,152,36,"depois: o mesmo PIX\né golpe","b"),t(272,146,"a entrada é igual,\na resposta certa mudou","m"))],
porque:`<p>Software comum quebra quando alguém mexe no código. Um modelo quebra <b>sem ninguém mexer em nada</b>, porque o mundo mudou. O DevOps não basta, e daí vem o MLOps.</p>
<ul><li><b>Por que versionar dados?</b> O mesmo código com outros dados gera outro modelo. Sem a versão dos dados, não há como explicar uma decisão antiga.</li>
<li><b>Por que a feature store?</b> Se o treino calcula "média de 30 dias" de um jeito e a produção de outro, o modelo recebe algo que nunca viu.</li>
<li><b>Por que explicar?</b> Quem teve o crédito negado tem direito a saber os critérios. E quem mantém o modelo precisa achar o erro.</li></ul>`,
ex:{t:`<p>Um modelo aprova crédito. No grupo A, aprovou 60 de 100 pedidos. No grupo B, 36 de 100. A equipe garante que a coluna "raça" não foi usada. Há motivo para investigar?</p>`,
p:["<b>Taxas.</b> A: 60%. B: 36%.","<b>Razão entre elas.</b> 36 ÷ 60 = 0,60. O grupo B é aprovado a 60% da taxa do A.",
"<b>A defesa se sustenta?</b> Não basta. CEP, escola e tipo de emprego podem funcionar como substitutos da coluna retirada.",
"<b>O próximo passo.</b> Comparar erros por grupo: entre os bons pagadores, quantos de cada grupo foram negados?",
"<b>O que registrar.</b> Dados usados, versão do modelo, resultado por grupo e decisão humana."],
r:"Há motivo para investigar. A diferença não prova discriminação sozinha, mas exige apuração. A referência de 0,8, usada como alerta nos Estados Unidos, não é regra da lei brasileira."},
conf:[["Data drift","Concept drift","Data: mudaram as <b>entradas</b>. Concept: mudou a <b>relação</b> entre entrada e resposta."],
["Shadow","Canary","Shadow não afeta o usuário. Canary atende uma pequena parte de verdade."],
["CI/CD","CT","CI/CD integra e entrega. CT, treino contínuo, é próprio de MLOps."],
["Transparência","Explicabilidade","Transparência informa que há IA e como é usada. Explicabilidade mostra por que deu aquele resultado."],
["SHAP","LIME","SHAP reparte a contribuição de cada atributo. LIME cria um modelo simples perto daquele caso."]],
casos:`<ul><li><b>Opacidade é qualidade?</b> Não. A dificuldade de entender a decisão é um risco. Item que trate a caixa-preta como aceitável em princípio está errado.</li>
<li><b>A acurácia caiu e nada mudou na entrada.</b> Suspeite de concept drift ou de atraso nos rótulos, e não de erro no pipeline.</li>
<li><b>Lei de IA no Brasil.</b> Até 22/12/2026, o PL 2.338/2023 não era lei. Segundo a imprensa, a Câmara adiou a votação para fevereiro de 2027. A ideia central é graduar deveres conforme o risco, mas o texto ainda pode mudar. Já a revisão de decisão automatizada está em vigor: é o art. 20 da LGPD.</li></ul>`,
reais:[["bacen24","62","Pipeline automatizado no ciclo de MLOps. Certo."],["bacen24","63","Controle de versão também para dados e modelos. Certo."],
["bacen24","64","Tratava a opacidade como compatível com IA responsável. O princípio é o contrário. Errado."]],
fon:[["Situação do PL 2.338/2023","https://www.tecstudio.com.br/brasil/camara-vota-hoje-o-marco-legal-da-ia-o-que-muda-para-voce-e-para-as-big-techs/","Notícia de 21/12/2026, e não a página oficial da Câmara"]],
lig:["dad-ml","seg-lgpd","eng-devops"]});

A("dad-big",{
fig:[fig(236,"Modelo estrela: o fato guarda números e chaves. As dimensões respondem quando, onde, o quê e quem.",
  c(116,84,128,68,"FATO_VENDA\nquantidade\nvalor","a"),c(120,8,120,40,"TEMPO\ndia, mês, ano",""),c(4,98,88,40,"PRODUTO\ncategoria",""),c(268,98,88,40,"LOJA\ncidade",""),c(120,188,120,40,"CLIENTE\nfaixa etária",""),
  s(180,48,180,84,"","n"),s(92,118,116,118,"","n"),s(244,118,268,118,"","n"),s(180,152,180,188,"","n"),t(62,30,"1 dimensão:\nN fatos","m")),
 fig(222,"HDFS: o NameNode sabe onde cada bloco está. Os DataNodes guardam três cópias. O Secondary NameNode não é reserva.",
  c(110,8,140,40,"NameNode\nmapa dos blocos","a"),c(270,8,86,40,"Secondary\ncheckpoint","g"),s(270,28,252,28,"","g"),
  [0,1,2,3].map(function(i){var x=6+i*90;return s(180,48,x+39,84,"","n")+c(x,84,78,84,"","")+t(x+39,100,"DataNode "+(i+1),"")+[["1","2"],["1","3"],["1","2","3"],["2","3"]][i].map(function(b,k,l){return c(x+39-l.length*12+k*24+1,118,22,32,"B"+b,b=="1"?"o":b=="2"?"g":"a")}).join("")}).join(""),
  t(180,196,"Se um DataNode cair, as cópias que faltam são refeitas\nnos outros.","m"))],
porque:`<p>Um banco de operação e um de análise querem coisas opostas. O caixa precisa gravar <b>uma venda em milissegundos</b>. A diretoria quer <b>somar dez anos de vendas</b>. No mesmo lugar, um atrapalha o outro.</p>
<ul><li><b>Por que a estrela repete dados?</b> Para evitar junções. No armazém quase não há alteração, então repetir "Recife, PE" em mil lojas não traz risco de divergência.</li>
<li><b>Por que levar o programa até o dado?</b> Em petabytes, mover o dado pela rede é o gargalo. O MapReduce roda perto de cada bloco.</li>
<li><b>Por que ELT ficou comum?</b> O armazenamento ficou barato. Guarda-se o bruto e transforma-se depois, quantas vezes for preciso.</li></ul>`,
ex:{t:`<p>Uma carga recebe 200 mil registros. 10% são duplicados e saem primeiro. Do que sobra, 5% são rejeitados por erro. Entre os aceitos, 30% já existem no destino e serão atualizados. Quantas linhas novas entram?</p>`,
p:["<b>Tirar duplicados.</b> 200.000 × 0,90 = 180.000.","<b>Tirar rejeitados.</b> 5% de 180.000 = 9.000. Sobram 171.000.",
"<b>Separar atualizações.</b> 30% de 171.000 = 51.300.","<b>Inserções.</b> 171.000 − 51.300 = 119.700."],
r:"119.700 linhas novas e 51.300 atualizadas. O erro comum é aplicar todas as porcentagens sobre 200 mil."},
conf:[["Drill down","Roll up","Descer ao detalhe (ano para mês) e subir ao resumo (mês para ano)."],["Slice","Dice","Slice fixa <b>uma</b> dimensão. Dice filtra <b>várias</b>."],
["Estrela","Floco de neve","Na estrela, cada dimensão é uma tabela. No floco, a dimensão é normalizada em várias."],
["Data warehouse","Data lake","O armazém exige esquema na escrita. O lago aceita bruto e define o esquema na leitura."],
["NameNode","Secondary NameNode","O primeiro atende o cluster. O segundo só junta o log à imagem dos metadados."],
["Dono do dado","Steward","O dono decide e responde. O steward cuida da qualidade no dia a dia."]],
casos:`<ul><li><b>Somar saldo por mês.</b> Saldo de janeiro mais saldo de fevereiro não significa nada. Medida semiaditiva: some por agência, tire média ou o último valor no tempo.</li>
<li><b>CNPJ em formatos diferentes.</b> "12.345.678/0001-90" e "12345678000190" são a mesma empresa. Padronize <b>antes</b> de procurar duplicados.</li>
<li><b>Data mart é sempre parte do armazém?</b> Em Inmon, deriva dele. Em Kimball, o conjunto dos data marts forma o armazém.</li></ul>`,
reais:[["bacen24","55","O papel do Secondary NameNode. O item foi anulado, mas o conceito volta: ele não substitui o NameNode."],
["bacen24","56","Consistência em big data. Também anulado."],["bacen24","119","Planejamento na governança de dados pelo DMBOK. Certo."],
["dataprev26","48, 49, 62 e 63","Metadados, estrela, BI e uma conta de ETL igual à do exemplo."],["tcepe26","18 e 79","Padronização de CNPJ antes do cruzamento."]],
fon:[["DAMA: projeto do DMBOK 3.0","https://dama.org/dama-dmbok-3-0-project/","Em elaboração, sem data. Estude a segunda edição"]],
lig:["bd-mod","dad-ml","bd-nos"]});

A("dad-met",{
fig:[fig(214,"A matriz de confusão. Precisão lê a coluna. Recall lê a linha.",
  t(212,14,"o modelo disse","m"),t(158,34,"fraude","n"),t(266,34,"normal","n"),t(50,74,"era fraude","n"),t(50,132,"era normal","n"),
  c(106,46,104,54,"15\nVP: acertou","o"),c(214,46,104,54,"5\nFN: não viu","b"),c(106,104,104,54,"10\nFP: alarme falso","b"),c(214,104,104,54,"970\nVN: acertou","o"),
  s(158,160,158,178,"","g"),t(158,196,"precisão 15 ÷ 25","n"),s(320,73,330,73,"","g"),t(343,73,"re-\ncall","n"),t(292,186,"recall 15 ÷ 20","n")),
 fig(204,"Curva ROC. Quanto mais encosta no canto de cima à esquerda, melhor. A diagonal é o acaso.",
  p("M70 16V166H230","n"),p("M70 166L220 16","n d"),ar("M70 166C74 60 110 26 220 16V166Z","a"),p("M70 166C74 60 110 26 220 16","a"),o(98,70,5,"g"),t(290,40,"bom modelo:\nAUC perto de 1","n"),t(290,110,"tracejada:\nAUC 0,5","m"),t(34,90,"recall","m"),t(148,186,"taxa de falsos positivos","m"),t(136,92,"um limiar","n"))],
porque:`<p>Não existe "o modelo é bom" sem perguntar <b>que erro custa mais</b>. Cada métrica existe para vigiar um tipo de erro.</p>
<ul><li><b>Por que a acurácia engana?</b> Com 2% de fraudes, um modelo que sempre responde "normal" acerta 98% e não serve para nada.</li>
<li><b>Por que precisão e recall brigam?</b> Para não perder nenhuma fraude, você aponta mais gente, e o alarme falso cresce. O limiar decide o ponto de equilíbrio.</li>
<li><b>Por que média harmônica no F1?</b> Ela é puxada para o menor valor. Só fica alta quando as duas são altas.</li></ul>`,
ex:{t:`<p>Um exame foi aplicado a 1.000 pessoas, e 50 estão doentes. O exame deu positivo para 40 dos doentes e para 95 dos saudáveis. Calcule recall, precisão, especificidade e acurácia.</p>`,
p:["<b>Monte a matriz.</b> VP = 40, FN = 10, FP = 95, VN = 950 − 95 = 855.","<b>Recall.</b> 40 ÷ 50 = 80%.","<b>Precisão.</b> 40 ÷ (40 + 95) = 40 ÷ 135 ≈ 29,6%.",
"<b>Especificidade.</b> 855 ÷ 950 = 90%.","<b>Acurácia.</b> (40 + 855) ÷ 1.000 = 89,5%."],
r:"Com 89,5% de acurácia, só cerca de 3 em cada 10 positivos estão doentes. É o efeito de o evento ser raro. Um modelo que dissesse \"saudável\" para todos teria 95%."},
conf:[["Precisão","Recall","Precisão: dos que <b>apontei</b>, quantos eram? Recall: dos que <b>eram</b>, quantos apontei?"],
["Recall","Especificidade","Recall olha os positivos reais. Especificidade olha os negativos reais."],["MAE","RMSE","RMSE eleva ao quadrado e pune mais o erro grande."],
["Falso positivo","Falso negativo","Falso positivo: alarme sem fogo. Falso negativo: fogo sem alarme."]],
casos:`<ul><li><b>Baixei o limiar. O que muda?</b> O recall sobe ou fica igual. A precisão em geral cai, mas pode subir em um trecho.</li>
<li><b>Classe muito rara.</b> A curva ROC pode parecer ótima. A curva de precisão por recall mostra melhor o problema.</li>
<li><b>R² negativo existe?</b> Sim, em dado novo, quando o modelo é pior que chutar a média.</li></ul>`,
reais:[["tcerr25","85","Dava a matriz: 90 VP, 93 VN, 60 FP e 10 FN. Precisão: 90 ÷ 150 = 0,6. Recall: 90 ÷ 100 = 0,9. F1: 2 × 0,6 × 0,9 ÷ 1,5 = 0,72. Alternativa B. Escrever a matriz antes de olhar as opções evita trocar linha por coluna."],
["tcepi25","71","Matriz de três classes. A acurácia é a diagonal sobre o total: 15 + 23 + 35 = 73 em 100, ou 0,73. Alternativa C. Com mais classes, a conta não muda."],
["tcees23","79","Que métrica sai de uma matriz de confusão pronta? O F1, sim. A AUC, não: ela precisa das pontuações do modelo em vários limiares, e a matriz é a foto de um só. Alternativa D."],
["tcepi25","70","Subajuste e sobreajuste pelo erro. Ruim no treino e no teste: subajuste. Ótimo no treino e ruim no teste: sobreajuste. Alternativa E."]],lig:["dad-ml","log-pro","dad-mlo"]});

A("bd-mod",{
fig:[fig(170,"Do modelo conceitual à tabela. O relacionamento N:M vira uma tabela com as duas chaves.",
  c(4,16,94,36,"CANDIDATO","a"),s(98,34,132,34,"N","n"),p("M180 12L228 34L180 56L132 34Z",""),t(180,34,"inscreve-se",""),s(228,34,262,34,"M","n"),c(262,16,94,36,"CARGO","a"),
  s(180,60,180,84,"","g"),c(4,92,94,44,"CANDIDATO\nid","a"),c(118,88,124,54,"INSCRICAO\ncandidato, cargo,\ndata","g"),c(262,92,94,44,"CARGO\nid","a"),s(118,114,100,114),s(242,114,260,114),t(180,158,"a chave estrangeira aponta para a tabela dona","m")),
 fig(228,"Normalizar é seguir as setas de dependência. A que sai de parte da chave quebra a 2FN. A que passa por um não chave quebra a 3FN.",
  c(6,14,76,34,"pedido","a"),c(88,14,76,34,"produto","a"),c(170,14,42,34,"qtd",""),c(218,14,64,34,"cliente",""),c(288,14,66,34,"cidade",""),t(84,60,"chave","m"),
  p("M126 48V84H60","b"),s(66,84,60,84,"","b"),t(72,100,"nome do produto\nparte da chave: 2FN","n"),
  p("M250 48V78H320","b"),s(320,78,320,50,"","b"),t(286,98,"cliente define cidade:\n3FN","n"),
  s(180,120,180,142,"","g"),c(6,148,80,40,"PRODUTO","o"),c(94,148,80,40,"ITEM","o"),c(182,148,80,40,"PEDIDO","o"),c(270,148,84,40,"CLIENTE","o"),t(180,208,"cada fato fica em um lugar só","m"))],
porque:`<p>Normalizar tem um objetivo simples: <b>cada fato escrito uma única vez</b>. Se o endereço do cliente aparece em 500 pedidos, um dia 499 serão atualizados e um não.</p>
<ul><li><b>Por que N:M vira tabela?</b> Uma célula guarda um valor. Não cabe uma lista de cargos dentro do candidato nem o contrário. A solução é uma linha por par.</li>
<li><b>Por que a chave estrangeira vai no lado N?</b> O servidor tem um departamento: cabe em uma coluna. O departamento tem muitos servidores: não cabe.</li>
<li><b>A frase para lembrar.</b> Todo atributo depende da chave (1FN), da chave inteira (2FN) e só da chave (3FN).</li></ul>`,
ex:{t:`<p>R(A, B, C, D, E), com A, B → C; B → D; D → E. Ache a chave, diga em que forma normal está e decomponha até a 3FN.</p>`,
p:["<b>Quem nunca aparece à direita?</b> A e B. Eles têm de estar na chave.","<b>Fecho de {A, B}.</b> Com AB chega a C; com B, a D; com D, a E. Fecho completo: AB é chave.",
"<b>2FN?</b> B → D depende de parte da chave. Não está na 2FN. Está só na 1FN.","<b>Separar a parcial.</b> R1(<u>A, B</u>, C) e R2(<u>B</u>, D, E).",
"<b>3FN em R2?</b> D → E, e D não é chave. Separar: R2(<u>B</u>, D) e R3(<u>D</u>, E)."],
r:"R1(A, B, C), R2(B, D) e R3(D, E), todas na 3FN. A original estava na 1FN."},
conf:[["2FN","3FN","2FN acaba com dependência de <b>parte da chave</b>. 3FN acaba com dependência <b>entre não chaves</b>."],
["3FN","FNBC","A 3FN tolera determinante não chave se o lado direito faz parte de alguma chave candidata. A FNBC não tolera."],
["3FN","4FN","Dependência multivalorada é assunto da 4FN, e não da 3FN."],["Chave candidata","Superchave","A candidata é mínima: sem sobras. A superchave pode ter colunas a mais."],
["Multivalorado","Composto","Telefones: vários valores. Endereço: um valor com partes."]],
casos:`<ul><li><b>Chave simples já está na 2FN?</b> Sim, se estiver na 1FN: não existe parte de uma chave de uma coluna.</li>
<li><b>Desnormalizar é erro?</b> Não, quando é decisão consciente para leitura. No armazém de dados é o padrão.</li>
<li><b>1:1.</b> A chave estrangeira pode ficar em qualquer lado. Prefira o de participação total, para evitar nulos.</li></ul>`,
reais:[["bacen24","115","Definia a 3FN pela ausência de dependência multivalorada. O certo é transitiva. Errado."],["stninf24","40","Reconhecer a FNBC: todo determinante é chave candidata."],
["dataprev26","46 e 52","2FN com chave composta e tabela para o N:M."],["tcepe26","69","Leitura de modelo entidade-relacionamento."],["stntd24","60 e 70","Modelagem. O item 61 foi anulado."]],
lig:["bd-sql","dad-big","bd-tra"]});

A("bd-sql",{
fig:[fig(214,"A ordem em que o banco executa não é a que você escreve. Por isso o WHERE não enxerga o COUNT nem o apelido do SELECT.",
  [["1 FROM e JOIN","junta as tabelas",""],["2 WHERE","descarta linhas","a"],["3 GROUP BY","forma grupos",""],["4 HAVING","descarta grupos","a"],["5 SELECT","calcula e apelida","g"],["6 ORDER BY","ordena",""]].map(function(l,i){var y=6+i*34;return c(30,y,130,26,l[0],l[2])+t(174,y+13,l[1],"i")+(i<5?s(95,y+26,95,y+34,"","n"):"")}).join("")),
 fig(206,"As junções com as mesmas duas tabelas. A cor mostra o que entra no resultado.",
  [["INNER","","o",""],["LEFT","o","o",""],["RIGHT","","o","o"],["FULL","o","o","o"]].map(function(j,i){var x=(i%2)*180+8,y=(i>>1)*100+22;return t(x+82,y-10,j[0],"n")+c(x,y,54,46,"só no\nservidor",j[1])+c(x+56,y,54,46,"casou",j[2])+c(x+112,y,52,46,"só no\ndepto",j[3])}).join(""),t(180,194,"o lado que não casou vem com NULL","m"))],
porque:`<p>SQL diz <b>o que</b> você quer, e não como buscar. Quem decide o caminho é o otimizador. Para acertar a prova, imagine a tabela intermediária depois de cada etapa.</p>
<ul><li><b>Por que NULL não é igual a NULL?</b> NULL quer dizer "não sei". Dois desconhecidos são iguais? Também não sei. O WHERE só aceita o que é verdadeiro.</li>
<li><b>Por que NOT IN falha com nulo?</b> "5 não está em (1, 2, não sei)" dá "não sei". Nenhuma linha passa.</li>
<li><b>Por que o HAVING existe?</b> Quando o WHERE roda, os grupos ainda não foram formados. Não há o que contar.</li></ul>`,
ex:{t:`<p>Tabela <code>servidor</code>: (Ana, TI, 10), (Beto, TI, 20), (Caio, RH, 30), (Duda, RH, NULL), (Edu, NULL, 40). O que devolve a consulta?</p><pre>SELECT depto, COUNT(*) AS n, COUNT(salario) AS c, AVG(salario) AS m
FROM servidor
WHERE depto &lt;&gt; 'TI'
GROUP BY depto;</pre>`,
p:["<b>WHERE linha a linha.</b> Ana e Beto: falso. Caio e Duda: verdadeiro. Edu: NULL &lt;&gt; 'TI' é desconhecido, então <b>sai</b>.",
"<b>Agrupar.</b> Sobra um grupo, RH, com Caio e Duda.","<b>COUNT(*).</b> Conta linhas: 2.","<b>COUNT(salario).</b> Ignora o nulo: 1.","<b>AVG(salario).</b> Também ignora o nulo: 30 ÷ 1 = 30, e não 15."],
r:"Uma linha: RH, 2, 1, 30. As duas pegadinhas são o Edu, que some, e a média, que não divide por 2."},
conf:[["WHERE","HAVING","WHERE filtra linhas antes de agrupar. HAVING filtra grupos depois."],["DELETE","TRUNCATE","DELETE aceita WHERE e é DML. TRUNCATE esvazia tudo e é DDL."],
["UNION","UNION ALL","UNION remove repetidas. UNION ALL mantém e é mais rápido."],["RANK","DENSE_RANK","Com empate em 2º, RANK pula para 4º. DENSE_RANK vai para 3º."],
["View","Tabela temporária","A view comum guarda a consulta. A temporária guarda os dados."],["Trigger","Procedure","O trigger dispara sozinho com um evento. A procedure é chamada."]],
casos:`<ul><li><b>UPDATE com subconsulta sem correspondência.</b> <code>UPDATE a SET x = (SELECT ...)</code> grava <b>NULL</b> onde a subconsulta não acha nada. Proteja com <code>WHERE EXISTS</code>.</li>
<li><b>LEFT JOIN que virou INNER.</b> <code>WHERE d.nome = 'TI'</code> elimina os nulos da direita. Para manter, ponha a condição no <code>ON</code>.</li>
<li><b>Apagar repetidos.</b> Numere com <code>ROW_NUMBER() OVER (PARTITION BY cpf ORDER BY id)</code> e apague os maiores que 1.</li>
<li><b>TRUNCATE tem volta?</b> Depende do banco: no PostgreSQL, dentro de transação, sim. No Oracle, confirma sozinho.</li></ul>`,
reais:[["bacen24","114","Uso de subconsultas. Certo."],["stninf24","36 a 39 e 41","Subconsulta correlacionada, AVG com GROUP BY, lógica de três valores e remoção de repetidos."],
["stntd24","56 a 59 e 62","Leitura de consultas: monte a tabela intermediária."],["dataprev26","47 e 51","ON DELETE CASCADE e o UPDATE que grava NULL."],["tcepe26","17, 71 e 72","DDL, DML e DCL; view, procedure e trigger."]],
lig:["bd-mod","bd-tra","bd-nos"]});

A("bd-tra",{
fig:[fig(226,"Deadlock: cada transação segura o que a outra quer. O banco escolhe uma vítima e a desfaz.",
  c(20,20,96,44,"T1","a"),c(244,20,96,44,"T2","g"),bd(20,132,96,54,"conta A",""),bd(244,132,96,54,"conta B",""),
  s(56,64,56,130,"tem","o"),s(304,64,304,130,"tem","o"),s(116,58,244,138,"","b d"),s(244,58,116,138,"","b d"),t(180,70,"T1 quer B","n"),t(180,134,"T2 quer A","n"),t(180,208,"solução na aplicação: todas pegam A antes de B","m")),
 fig(216,"Índice B-tree: três passos para achar o 42, em vez de ler a tabela inteira. As folhas ligadas servem para intervalo.",
  c(140,8,80,30,"30 | 60","a"),s(150,38,70,66),s(180,38,180,66,"","a"),s(210,38,290,66),c(30,68,80,30,"10 | 20",""),c(140,68,80,30,"40 | 50","a"),c(250,68,80,30,"70 | 80",""),
  s(152,98,96,128),s(180,98,180,128,"","a"),s(208,98,264,128),c(50,130,82,30,"30 a 39",""),c(142,130,76,30,"40 a 49","o"),c(228,130,82,30,"50 a 59",""),s(132,145,142,145),s(218,145,228,145),t(180,184,"cada folha aponta para as linhas\ne para a folha seguinte","m"))],
porque:`<p>Isolar totalmente seria fazer uma transação de cada vez. Seguro e lento. Os níveis de isolamento são <b>o quanto de mistura você aceita</b> em troca de velocidade.</p>
<ul><li><b>Por que gravar o log antes do dado?</b> Se faltar luz no meio, o log diz o que refazer e o que desfazer. O log é sequencial, por isso é rápido.</li>
<li><b>Por que índice não é de graça?</b> Cada INSERT precisa atualizar todos os índices da tabela. Índice demais deixa a escrita lenta.</li>
<li><b>Por que o banco às vezes ignora o índice?</b> Se a consulta traz metade da tabela, ler tudo em sequência custa menos que saltar linha a linha.</li></ul>`,
ex:{t:`<p>Duas transações usam X e Y nesta ordem: r1(X), w2(X), r2(Y), w1(Y). (r = lê, w = grava.) A execução é serializável por conflito?</p>`,
p:["<b>O que é conflito.</b> Mesmo item, transações diferentes, e pelo menos uma escrita.","<b>Em X.</b> r1 vem antes de w2. Aresta T1 → T2.",
"<b>Em Y.</b> r2 vem antes de w1. Aresta T2 → T1.","<b>Olhe o grafo.</b> T1 → T2 → T1 forma um ciclo."],
r:"Não é serializável. Nenhuma ordem em série dá o mesmo efeito, pois cada uma teria de vir antes da outra."},
conf:[["2PL","2PC","2PL é <b>bloqueio</b> em duas fases, para isolamento. 2PC é <b>confirmação</b> em duas fases, para transação distribuída."],
["Não repetível","Fantasma","Não repetível: a mesma linha mudou. Fantasma: apareceu ou sumiu linha."],["Redo","Undo","Redo refaz o confirmado. Undo desfaz o que não foi."],
["Deadlock","Starvation","Deadlock é espera circular. Starvation é um que nunca chega a vez."],["Índice clusterizado","Não clusterizado","O clusterizado define a ordem física: só um por tabela."]],
casos:`<ul><li><b>Repeatable read e fantasmas.</b> Pelo padrão SQL, pode haver. No PostgreSQL, não há, porque ele usa uma foto dos dados. Sem nome de produto, responda pelo padrão.</li>
<li><b>Deadlock em armazém de dados.</b> É raro, porque quase tudo é leitura. O item que o tratava como problema crítico ali foi dado como errado.</li>
<li><b>Backup lógico.</b> O <code>pg_dump</code> gera uma cópia coerente sem parar o banco, mas não serve para voltar a um instante qualquer. Para isso, é preciso o log arquivado.</li></ul>`,
reais:[["bacen24","116","Deadlock como preocupação central em armazém de dados. Errado."],["stninf24","45, 46, 48 e 49","Otimizador por custo, 2PC e 2PL, pg_dump e B-tree."],
["stntd24","67 e 69","Transações e controle de acesso simultâneo."],["tcepe26","70","As propriedades ACID."]],
lig:["bd-sql","bd-nos","inf-ha"]});

A("bd-nos",{
fig:[fig(206,"CAP só obriga a escolher quando a rede se parte. Um lado precisa decidir: recusar ou arriscar um valor antigo.",
  bd(10,16,100,54,"nó 1\nsaldo 50","o"),bd(250,16,100,54,"nó 2\nsaldo 100","g"),p("M112 44H164","n"),p("M198 44H248","n"),t(181,44,"X","n"),t(181,76,"rede partida","m"),s(290,112,290,74,"lê saldo","a"),
  c(6,122,168,60,"CP: \"não posso responder\"\nconsistente,\nmas indisponível","a"),c(184,122,170,60,"AP: \"saldo 100\"\ndisponível,\nmas desatualizado","g")),
 fig(216,"Sharding divide. Replicação copia. Bancos grandes usam os dois juntos.",
  t(88,14,"sharding","n"),bd(6,28,50,50,"A a H","a"),bd(63,28,50,50,"I a P","g"),bd(120,28,50,50,"Q a Z","o"),t(88,98,"cada nó tem um pedaço:\ncabe mais e grava mais","m"),
  t(272,14,"replicação","n"),bd(190,28,50,50,"tudo","a"),bd(247,28,50,50,"tudo","a"),bd(304,28,50,50,"tudo","a"),t(272,98,"todos têm tudo:\nlê mais e não some","m"),
  t(180,140,"N = 3, W = 2, R = 2","n"),c(70,154,64,30,"gravou","o"),c(148,154,64,30,"gravou\ne leu","g"),c(226,154,64,30,"leu","a"),t(180,202,"2 + 2 > 3: sempre há um nó em comum","m"))],
porque:`<p>O banco relacional nasceu para uma máquina grande e esquema fixo. O NoSQL surgiu quando os dados passaram a exigir <b>muitas máquinas</b> ou <b>formato variável</b>.</p>
<ul><li><b>Por que abrir mão de junção?</b> Se cada tabela está em outro nó, juntar custa viagem pela rede. Guarda-se junto o que se lê junto.</li>
<li><b>Por que não dá para ter C, A e P?</b> Com a rede partida, o nó isolado não sabe se houve mudança do outro lado. Ou ele cala, ou responde com risco.</li>
<li><b>Por que a chave de partição importa?</b> Se for a data, todas as gravações de hoje caem no mesmo nó. Os outros ficam parados.</li></ul>`,
ex:{t:`<p>Um banco tem N = 5 réplicas. A equipe quer sempre ler o último valor gravado e continuar gravando com um nó fora do ar. Quais W e R escolher? E para leitura muito rápida?</p>`,
p:["<b>Condição da leitura atual.</b> R + W &gt; N, ou seja, R + W ≥ 6.","<b>Condição da queda.</b> Com um nó fora, há 4. W tem de ser no máximo 4.",
"<b>Equilíbrio.</b> W = 3 e R = 3: soma 6 e tolera até 2 nós fora, para ler e gravar.","<b>Leitura rápida.</b> R = 2 e W = 4: soma 6. A leitura espera menos nós, e a gravação tolera 1 fora."],
r:"W = 3 e R = 3 é o equilíbrio. R = 2 e W = 4 favorece a leitura. R = 1 exigiria W = 5, e uma única queda impediria a gravação."},
conf:[["Sharding","Replicação","Sharding divide dados diferentes. Replicação copia os mesmos dados."],["C do CAP","C do ACID","No CAP: todos leem o último valor. No ACID: as regras do banco são respeitadas."],
["Escala vertical","Escala horizontal","Vertical: máquina maior. Horizontal: mais máquinas."],["Família de colunas","Armazenamento colunar","Cassandra agrupa colunas por linha. Colunar para análise guarda cada coluna separada."]],
casos:`<ul><li><b>"CA" existe?</b> Em um sistema distribuído, não se escolhe se a rede vai falhar. Na prática, a escolha é entre CP e AP.</li>
<li><b>NoSQL sem esquema.</b> O banco pode não exigir, mas o programa espera algum. O esquema mudou de lugar.</li>
<li><b>NoSQL sem ACID.</b> Falso como regra: o MongoDB tem transação de vários documentos.</li></ul>`,
reais:[["bacen24","113","Sharding como divisão horizontal dos dados. Certo."],["dataprev26","50","Banco de documentos para estrutura variável."],["tcepe26","73","Escolha da família NoSQL conforme o uso."]],
lig:["bd-sql","dad-big","inf-ha"]});
})();
