/* Aulas de Português, Estatística e Lógica, e Economia. Formato em figuras.js. */
(function(){var F=Fg,c=F.c,s=F.s,t=F.t,p=F.p,ar=F.ar,o=F.o,fig=F.fig;

A("log-var",{
fig:[
 fig(212,"O exemplo do essencial em barras. A <b>moda</b> é a barra mais alta. A <b>média</b> é o ponto de equilíbrio, e não precisa ser um valor possível.",
  p("M30 170H335","n"),c(52,142,44,28,"","") ,c(122,58,44,112,"","a"),c(192,86,44,84,"",""),c(262,114,44,56,"",""),
  t(74,132,"0,1"),t(144,48,"0,4"),t(214,76,"0,3"),t(284,104,"0,2"),t(74,184,"0"),t(144,184,"1"),t(214,184,"2"),t(284,184,"3"),
  s(186,204,186,174,"","g"),t(194,203,"média 1,6","i"),t(144,112,"moda")),
 fig(196,"A escada do <b>acumulado</b>. Para achar mediana e quartil, suba até a altura pedida e veja em que x a escada chega lá.",
  p("M46 168H340M46 168V22","n"),p("M46 168H60V154H130V98H200V56H270V28H335","a"),
  p("M46 98H130","g d n"),p("M46 133H130","g d n"),t(40,98,"0,5","f"),t(40,133,"0,25","f"),t(40,28,"1","f"),
  t(60,182,"0"),t(130,182,"1"),t(200,182,"2"),t(270,182,"3"),t(208,120,"em x = 1 o acumulado\nvai de 0,1 a 0,5:\nQ1 = 1 e mediana = 1","i"))],
porque:`<p>A distribuição de uma variável é só uma <b>partilha de 100%</b> entre os valores possíveis. Quase toda conta sai dessa ideia.</p>
<ul><li><b>Por que a soma tem de dar 1?</b> Porque algum valor vai ocorrer. É isso que permite achar uma constante desconhecida na tabela.</li>
<li><b>Por que a média multiplica pelo peso?</b> Porque um valor que sai quatro vezes mais puxa a média quatro vezes mais.</li>
<li><b>Por que a variância soma quando subtraio?</b> A incerteza de X continua lá e a de Y também. Subtrair dois números incertos não cancela a dúvida, junta as duas.</li>
<li><b>Por que o coeficiente de variação divide pela média?</b> Um desvio de R$ 10 é enorme em um lanche e nada em um carro. A divisão coloca os dois na mesma régua.</li></ul>`,
ex:{t:`<p>X assume os valores −2, −1, 0, 1 e 2 com probabilidades k, 2k, 4k, 2k e k. Ache k, a média, a variância, a mediana e o primeiro quartil.</p>`,
p:["<b>Ache k.</b> A soma é 1: k + 2k + 4k + 2k + k = 10k = 1. Logo k = 0,1. As probabilidades são 0,1, 0,2, 0,4, 0,2 e 0,1.",
"<b>Média.</b> (−2)(0,1) + (−1)(0,2) + 0 + (1)(0,2) + (2)(0,1) = 0. A distribuição é simétrica em torno de zero, então dava para responder sem conta.",
"<b>Variância.</b> Primeiro E(X²) = 4(0,1) + 1(0,2) + 0 + 1(0,2) + 4(0,1) = 1,2. Depois subtraia o quadrado da média: 1,2 − 0² = 1,2.",
"<b>Acumulado.</b> Até −2: 0,1. Até −1: 0,3. Até 0: 0,7. Até 1: 0,9. Até 2: 1.",
"<b>Mediana.</b> É o primeiro x cujo acumulado chega a 0,5. Em −1 temos 0,3, ainda não. Em 0 temos 0,7. Mediana = 0.",
"<b>Primeiro quartil.</b> É o primeiro x cujo acumulado chega a 0,25. Em −2 temos 0,1. Em −1 temos 0,3. Q1 = −1."],
r:"k = 0,1, média 0, variância 1,2, mediana 0 e Q1 = −1. A moda também é 0, o valor com maior probabilidade."},
conf:[["Variância","Desvio padrão","Desvio é a raiz da variância. Se o desvio dobra, a variância fica 4 vezes maior."],
["Eventos independentes","Eventos exclusivos","Independentes: um não muda a chance do outro. Exclusivos: um impede o outro."],
["Discreta","Contínua","Discreta tem valores que dá para listar. Contínua ocupa um intervalo, e cada ponto isolado tem probabilidade zero."],
["Moda","Valor da maior probabilidade","A moda é o x, e não a altura da barra. Se P(1) = 0,4 é a maior, a moda é 1, e não 0,4."]],
casos:`<ul><li><b>Média zero e coeficiente de variação.</b> Como ele divide pela média, não existe quando a média é zero.</li>
<li><b>Desvio de X − Y com dependência.</b> Se X e Y não são independentes, entra a covariância: Var(X) + Var(Y) − 2Cov(X, Y). Só some as variâncias direto quando o enunciado disser independentes.</li>
<li><b>Mudar a unidade.</b> Passar de reais para centavos multiplica o desvio por 100 e a variância por 10.000. O coeficiente de variação não muda.</li></ul>`,
reais:[["bacen24","27, 29, 30 e 32","Traziam uma tabela com constante a descobrir. O caminho é o do exemplo: soma igual a 1, média ponderada e depois acumulado para mediana e quartil."],
["bacen24","31","Com média 1, o coeficiente de variação é igual ao desvio. Dobrar o coeficiente dobra o desvio e <b>quadruplica</b> a variância. O item falava em dobrar."],
["bacen24","33 e 34","Com independência, a chance dos dois é o produto (0,3 × 0,7 = 0,21), e saber que B ocorreu não altera a chance de A."],
["bacen24","35","Desvios 3 e 4, variáveis independentes: some as variâncias, 9 + 16 = 25, e tire a raiz. O desvio da diferença é 5, e não 1."],
["tcepe26","7","Variância pelo atalho: média dos quadrados menos o quadrado da média."]],
lig:["log-est","log-com","dad-met"]});

A("por-int",{
fig:[fig(206,"O item certo cabe <b>dentro</b> do que o texto autoriza. Os três erros são três jeitos de sair desse espaço.",
  c(14,14,212,178,"","a"),t(120,34,"O que o texto autoriza","n"),c(34,50,172,50,"Explícito\nestá escrito",""),c(34,108,172,66,"Inferência\no texto obriga\na aceitar",""),
  c(252,18,98,48,"Extrapolação\ndiz mais","b"),c(252,80,98,48,"Redução\numa parte só","b"),c(252,142,98,48,"Contradição\ninverte","b"))],
porque:`<p>Prova de interpretação não mede opinião nem cultura geral. Mede se você sabe <b>separar o que foi dito do que você completou de cabeça</b>.</p>
<p>O cérebro preenche lacunas sem avisar. Se o texto fala dos riscos de uma tecnologia, a gente conclui que o autor é contra. A banca escreve o item justamente nesse ponto: uma frase plausível, que combina com o assunto e que o texto não disse. Por isso "faz sentido" não é critério. O critério é apontar o trecho.</p>
<p>O mesmo vale para o comando. <b>"De acordo com o texto"</b> pede o que está escrito, talvez com outras palavras. <b>"Infere-se"</b> e <b>"depreende-se"</b> pedem o que não está escrito, mas que o texto torna obrigatório.</p>`,
ex:{t:`<p>"Os aplicativos de entrega oferecem horário flexível, vantagem citada pela maioria dos entregadores. A mesma flexibilidade, contudo, transfere a eles o custo do veículo, do combustível e dos dias parados."</p><p><b>Item:</b> Segundo o texto, as vantagens do trabalho por aplicativo superam as desvantagens para os entregadores.</p>`,
p:["<b>Traduza o item em uma pergunta.</b> O texto compara vantagens e desvantagens e diz qual lado pesa mais?",
"<b>Ache os trechos.</b> A vantagem está na primeira frase: horário flexível. As desvantagens estão na segunda: três custos.",
"<b>Procure a palavra que faria a comparação.</b> Seria algo como \"supera\", \"compensa\" ou \"mais do que\". Não existe no texto.",
"<b>Olhe o conectivo.</b> \"Contudo\" introduz a ideia que o autor quer destacar, e ela é o custo. Se houvesse um lado mais forte, seria o oposto do item.",
"<b>Dê nome ao erro.</b> O item criou uma conclusão que o texto não tirou: extrapolação."],
r:"Errado. \"A maioria cita a vantagem\" não quer dizer que a vantagem é maior."},
conf:[["Descrever","Defender","Contar que a plataforma é eficiente é descrição. Para ser defesa, precisa haver recomendação ou juízo de valor do autor."],
["Entre outros","Os principais","Uma lista aberta dá exemplos. Ela não diz que aqueles são os mais importantes."],
["Existe","É inevitável","Dizer que algo tem impacto não é dizer que ele não pode ser evitado."],
["Opinião do autor","Opinião citada","\"Segundo especialistas\" traz a voz de outro. O autor pode concordar, discordar ou só relatar."]],
casos:`<ul><li><b>Item verdadeiro no mundo e errado na prova.</b> A frase é fato conhecido, mas o texto não a afirma. Diante de "segundo o texto", é errado.</li>
<li><b>Item com ideia certa e uma palavra a mais.</b> "Todos", "apenas" e "sobretudo" costumam ser o ponto de erro. Tire a palavra e veja se o item passaria.</li>
<li><b>Dupla negação.</b> "Não é impossível que a medida falhe" quer dizer que pode falhar. Reescreva em forma positiva antes de julgar.</li></ul>`,
reais:[["bacen24","2 e 4","O texto listava facilidades das plataformas e também riscos. Os itens diziam que as vantagens venciam e que o autor defendia o uso. Nenhum trecho fazia isso: errados."],
["bacen24","15 e 16","Trocas de grau. \"Tem impactos\" virou \"são inevitáveis\", e uma lista aberta virou \"os principais\". Errados."],
["bacen24","17","O item dizia que <b>cada</b> parágrafo tratava da mesma ideia. Basta um parágrafo diferente para derrubar. Errado."],
["dataprev26","9 e 11","A FGV pediu a finalidade e o tipo do texto. Pergunte o que o texto faz com o leitor: explica, convence, conta, descreve ou manda."]],
lig:["por-coe","por-sin"]});

A("por-coe",{
fig:[fig(134,"O conectivo é a placa que diz a relação entre as duas ideias. Troque a placa e muda o caminho.",
  c(8,42,104,48,"Estudou pouco",""),c(248,6,104,46,"não passou","o"),c(248,80,104,46,"passou","a"),
  s(112,56,248,30,"","o"),s(112,76,248,102,"","a"),t(170,26,"por isso","n"),t(170,56,"consequência","m"),t(170,78,"oposição","m"),t(170,110,"mas","n"))],
porque:`<p>Coesão é o que transforma frases soltas em texto. Há dois tipos de cola: a que <b>retoma</b> (ele, essa medida, o órgão) e a que <b>liga ideias</b> (mas, porque, embora).</p>
<ul><li><b>Por que "mas" e "embora" não se trocam no mesmo lugar?</b> O "mas" marca a ideia mais forte. O "embora" marca a mais fraca. Em "estudou pouco, mas passou", o forte é "passou". Para usar "embora", ele tem de ir para a outra oração: "embora tenha estudado pouco, passou".</li>
<li><b>Por que o verbo muda?</b> Porque "embora" apresenta um obstáculo vencido, e a língua usa o subjuntivo para isso. "Apesar de" é preposição, e depois dela vem infinitivo.</li>
<li><b>Por que "pois" tem dois sentidos?</b> Antes do verbo, explica ("volte, pois vai chover"). Depois do verbo, conclui ("choveu; o jogo, pois, parou").</li></ul>`,
ex:{t:`<p>Texto: "O sistema foi entregue no prazo, mas apresentou falhas."</p><p><b>Item:</b> O sentido e a correção seriam mantidos se o trecho fosse reescrito como "Embora o sistema apresentou falhas, foi entregue no prazo".</p>`,
p:["<b>Marque o que mudou.</b> \"Mas\" virou \"embora\", as orações trocaram de lugar e o verbo \"apresentou\" ficou igual.",
"<b>Teste a gramática.</b> \"Embora\" pede subjuntivo: \"tenha apresentado\". Com \"apresentou\", já há erro. O item pode ser julgado aqui.",
"<b>Teste o sentido mesmo assim.</b> No original, a ideia forte é \"apresentou falhas\", porque vem depois do \"mas\".",
"<b>Na reescrita,</b> a ideia forte é \"foi entregue no prazo\", porque \"embora\" está na outra. O peso foi invertido.",
"<b>Reescrita correta:</b> \"Embora tenha sido entregue no prazo, o sistema apresentou falhas.\""],
r:"Errado, por dois motivos: modo verbal e inversão da ideia principal."},
conf:[["Mas também (adição)","Mas (oposição)","Em \"não só reduz custos, mas também amplia o acesso\", a expressão inteira soma. O \"mas\" sozinho não deve ser analisado fora dela."],
["Causa","Explicação","Causa é o motivo do fato. Explicação justifica o que eu disse: \"Choveu, pois o chão está molhado\". O chão molhado não causou a chuva."],
["Ou de escolha","Ou de sinônimo","\"Suplementado ou substituído\" são duas possibilidades diferentes. \"Aipim ou macaxeira\" são dois nomes da mesma coisa."],
["Resultar em","Acarretar","\"Resultar em perda\" tem preposição. \"Acarretar perda\" não tem. Trocar um pelo outro exige tirar o \"em\"."]],
casos:`<ul><li><b>Mudar "ainda" de lugar.</b> "Ainda podem ocorrer falhas" fala de tempo. "Podem ocorrer ainda falhas" pode virar "além disso". Advérbio que anda na frase muda de alcance.</li>
<li><b>Dois antecedentes possíveis.</b> "O diretor avisou o gerente de que seu pedido foi negado." Pedido de quem? Quando o item diz que o pronome retoma um termo com certeza, verifique concordância e lógica.</li>
<li><b>"Este" e "esse" no mesmo texto.</b> Ao retomar dois termos, "este" aponta para o último citado e "aquele" para o primeiro.</li></ul>`,
reais:[["bacen24","5 e 21","O valor de \"ou\" e de \"mas também\". O primeiro item via sinônimos onde havia alternativas. O segundo isolava o \"mas\" da expressão. Errados."],
["bacen24","12","Pedia o termo retomado por \"o qual\". Substitua o pronome pelo termo na frase e veja se concorda e faz sentido. Certo."],
["bacen24","23 e 24","Reescritas que pareciam inocentes: um verbo com regência diferente e um advérbio deslocado. Errados."],
["dataprev26","4, 7 e 8","A FGV pediu a função do conectivo, o antecedente e se uma palavra repetida mantinha o mesmo sentido."]],
lig:["por-sin","por-pon","por-int"]});

A("por-sin",{
fig:[fig(226,"A crase em duas perguntas. Só há acento quando as duas primeiras respostas são sim, ou quando é locução feminina.",
  c(60,8,240,38,"O termo de antes pede \"a\"?",""),s(180,46,180,74,"sim","o"),c(60,76,240,38,"A palavra seguinte aceita artigo \"a\"?",""),s(180,114,180,139,"sim","o"),c(100,140,160,34,"à, com acento","o"),
  p("M60 27H26V196H100","b"),p("M60 95H26","b n"),t(38,14,"não"),c(100,184,238,34,"a, sem acento, salvo locução: à noite","b"))],
porque:`<p>Quase tudo em sintaxe se resolve com uma pergunta: <b>quem depende de quem?</b></p>
<ul><li><b>Concordância:</b> o verbo depende do sujeito. Ache o núcleo do sujeito, ignore o que vem no meio e compare os dois.</li>
<li><b>Regência:</b> o complemento depende do verbo ou do nome. É o verbo que decide se há preposição.</li>
<li><b>Crase:</b> é regência somada a artigo. O acento avisa que há dois "a" no mesmo lugar: a preposição, pedida pelo termo anterior, e o artigo da palavra feminina.</li>
<li><b>Vírgula na oração adjetiva:</b> sem vírgula, ela escolhe um grupo. Com vírgula, comenta o grupo inteiro.</li></ul>
<p>Haver, no sentido de existir, não tem sujeito. Como não há com quem concordar, fica no singular. Existir tem sujeito, e concorda com ele. É a mesma ideia com estruturas diferentes.</p>`,
ex:{t:`<p>Escolha a forma correta e justifique: "Entre as mudanças que ______ (afetar) o setor, ______ (dever/haver) algumas favoráveis ______ (a) empresas menores."</p>`,
p:["<b>Primeira lacuna.</b> O sujeito de \"afetar\" é o \"que\". Ele retoma \"mudanças\", plural. O verbo concorda com o antecedente: <b>afetam</b>.",
"<b>Segunda lacuna.</b> \"Haver\" aqui é existir, então é impessoal. O auxiliar herda isso e fica no singular: <b>deve haver</b>.",
"<b>Terceira lacuna, primeira pergunta.</b> \"Favoráveis\" pede \"a\"? Sim, favorável a algo.",
"<b>Terceira lacuna, segunda pergunta.</b> \"Empresas\" aceita artigo? Aceita \"as\". Então há duas formas corretas: \"a empresas\", sem artigo e sem acento, ou \"às empresas\", com artigo.",
"<b>O que não pode:</b> \"à empresas\". O artigo teria de estar no plural."],
r:"Afetam, deve haver, a empresas (ou às empresas)."},
conf:[["Adjunto adverbial","Modificador de adjetivo","\"Caiu drasticamente\" e \"mais eficiente\": nos dois casos é advérbio com função de adjunto adverbial. O que muda é a palavra modificada."],
["Complemento nominal","Adjunto adnominal","\"A crítica <b>ao juiz</b>\": ele recebe a crítica, complemento. \"A crítica <b>do juiz</b>\": ele faz a crítica, adjunto."],
["Objeto direto","Sujeito posposto","Em \"faltam três dias\", \"três dias\" é sujeito, embora venha depois. Teste: ele manda no verbo?"],
["Próclise","Ênclise depois de pausa","Logo após vírgula ou travessão, a norma-padrão evita começar pelo pronome: \"no fim, verifica-se\"."]],
casos:`<ul><li><b>"A distribuição" depois de verbo sem preposição.</b> Em "alterou a distribuição de renda", o "a" é só artigo. Acento ali não é facultativo, é erro.</li>
<li><b>Sujeito longe do verbo.</b> "O aumento das demandas por serviços digitais exigem": o núcleo é "aumento". O correto é "exige".</li>
<li><b>"Que" com dois antecedentes.</b> "O conjunto de regras que regula" ou "que regulam"? As duas são possíveis, conforme o que o "que" retoma. Item que diz ser obrigatória uma só forma tende a ser errado.</li></ul>`,
reais:[["bacen24","8","Comparava dois advérbios. Um modificava verbo e outro, adjetivo, mas a função sintática era a mesma. Certo."],
["bacen24","9","Oração sem vírgula antes do \"que\" é restritiva: delimita. O gabarito marcou errado, então releia o comando e a pontuação no caderno para ver o que o item atribuía a ela."],
["bacen24","10","\"A\" que era só artigo diante de nome feminino. O item dizia que a crase era facultativa. Errado."],
["bacen24","11 e 22","Verbo que concorda com o antecedente do \"que\". Sempre localize esse antecedente antes de julgar."],
["dataprev26","5 e 10","Regência de intervir e requisitar, \"eu\" ou \"mim\" e o papel da preposição \"de\"."]],
lig:["por-pon","por-coe"]});

A("por-pon",{
fig:[fig(158,"A ordem direta não leva vírgula entre as peças principais. O que entra no meio precisa de <b>duas</b>, uma de cada lado.",
  c(8,16,84,40,"Os alunos","a"),c(98,16,88,40,"entregaram","a"),c(192,16,72,40,"a prova","a"),c(270,16,82,40,"ontem",""),
  c(8,98,84,40,"Os alunos","a"),c(104,98,112,40,"segundo a banca","g"),c(228,98,124,40,"entregaram","a"),
  t(98,122,",","n"),t(222,122,",","n"),t(180,76,"intercalação: abre e fecha","m"))],
porque:`<p>Vírgula não marca respiração. Ela marca <b>quebra da ordem direta</b>: sujeito, verbo, complemento, circunstância. Enquanto a frase segue essa ordem, não há o que separar.</p>
<p>Três coisas quebram a ordem: algo que <b>entrou no meio</b>, algo que foi <b>puxado para a frente</b> e itens <b>em lista</b>. Se nenhuma delas aconteceu e há vírgula, desconfie.</p>
<p>A vírgula também carrega sentido. Sem ela, "os servidores que faltaram" são alguns. Com ela, "os servidores, que faltaram," são todos. Por isso a banca separa as perguntas: a correção continua? o sentido continua?</p>`,
ex:{t:`<p>Julgue a pontuação: "As plataformas digitais — criadas para aproximar oferta e demanda —, em poucos anos, mudaram o mercado, e, seus efeitos, ainda são estudados."</p>`,
p:["<b>Ache a espinha.</b> \"As plataformas digitais mudaram o mercado, e seus efeitos ainda são estudados.\" São duas orações com sujeitos diferentes.",
"<b>Primeira intercalação.</b> O trecho entre travessões abre e fecha. Correto.",
"<b>Vírgula depois do travessão.</b> Ela existe por causa de \"em poucos anos\", que está intercalado e fecha com outra vírgula. Correto.",
"<b>Vírgula antes do \"e\".</b> Os sujeitos são diferentes (plataformas e efeitos). Aceita.",
"<b>\"seus efeitos,\"</b> A vírgula caiu entre o sujeito e o verbo \"são\". Erro. A vírgula depois do \"e\" também sobra, porque não há intercalação."],
r:"Errado em \"e, seus efeitos, ainda\". O correto é \"e seus efeitos ainda são estudados\"."},
conf:[["Ponto e vírgula","Vírgula","Em lista cujos itens já têm vírgula, o ponto e vírgula organiza os níveis. Trocar pode ser gramatical e ainda assim confuso: leia o que o item pergunta."],
["Travessão","Vírgula do travessão","O par de travessões isola o que está dentro. A vírgula que vem depois pertence à frase de fora. Um não dispensa o outro."],
["Aposto explicativo","Aposto especificativo","\"Recife, capital de Pernambuco,\" explica. \"A cidade de Recife\" identifica, e não leva vírgula."]],
casos:`<ul><li><b>Tire a intercalação.</b> Cubra o que está entre travessões ou vírgulas. Se a frase que sobra pede vírgula naquele ponto, ela tem de continuar lá.</li>
<li><b>Sujeito oracional.</b> "Quem estuda por questões, aprende mais": o sujeito é a oração "quem estuda por questões". A vírgula está errada, por mais longa que a oração seja.</li>
<li><b>Vírgula que indica verbo escondido.</b> "Eu estudo redes; ele, banco de dados." A vírgula marca a elipse de "estuda". É correta.</li></ul>`,
reais:[["bacen24","7","Dizia que o travessão tornava dispensável a vírgula seguinte. A vírgula servia à frase de fora, então continuava necessária. Errado."],
["bacen24","20","Troca de ponto e vírgula por vírgula em enumeração. O gabarito aceitou: a correção se mantinha."]],
lig:["por-sin","por-coe"]});

A("log-com",{
fig:[fig(216,"O caso da fraude em árvore. O alerta falso (495) vence o verdadeiro (90) porque há muito mais transação normal.",
  c(4,86,82,44,"10.000\ntransações",""),s(86,100,122,56,"","b"),s(86,116,122,160,"","o"),
  c(124,34,84,44,"100\nfraudes","b"),c(124,138,84,44,"9.900\nnormais","o"),
  s(208,48,250,28,"","a"),s(208,62,250,84),s(208,152,250,132,"","a"),s(208,168,250,188),
  c(252,8,104,38,"90 alertas","a"),c(252,64,104,38,"10 sem alerta",""),c(252,112,104,38,"495 alertas","a"),c(252,168,104,38,"9.405 sem alerta",""))],
porque:`<p>Contagem é a arte de <b>não contar duas vezes e não esquecer ninguém</b>. As fórmulas só abreviam o princípio multiplicativo.</p>
<ul><li><b>Por que a combinação divide por p!?</b> Escolher Ana, Beto e Caio em sequência dá 3 × 2 × 1 = 6 filas diferentes. Se é uma comissão, as 6 são a mesma. Então divido por 6.</li>
<li><b>Por que "pelo menos um" pede o complementar?</b> Porque inclui um, dois, três ou mais. O contrário é um caso só: nenhum.</li>
<li><b>Por que a condicional divide?</b> Porque saber que B ocorreu encolhe o mundo. O total deixa de ser 100% e passa a ser P(B).</li></ul>`,
ex:{t:`<p>De 10 processos, 4 têm irregularidade. Um auditor sorteia 3, sem reposição. Qual a chance de haver exatamente 2 irregulares? E pelo menos 1?</p>`,
p:["<b>A ordem importa?</b> Não. Três processos sorteados formam um grupo. Use combinação.",
"<b>Total de grupos.</b> C(10,3) = (10 × 9 × 8) ÷ 6 = 120.",
"<b>Exatamente 2 irregulares.</b> Escolho 2 dos 4 <b>e</b> 1 dos 6 regulares: C(4,2) × C(6,1) = 6 × 6 = 36.",
"<b>Primeira resposta.</b> 36 ÷ 120 = 30%.",
"<b>Pelo menos 1.</b> Pelo contrário: nenhum irregular é C(6,3) = 20. A chance é 20 ÷ 120 = 1/6.",
"<b>Segunda resposta.</b> 1 − 1/6 = 5/6, cerca de 83,3%."],
r:"30% e 5/6. Esse modelo, sorteio sem reposição de um grupo com dois tipos, chama-se hipergeométrico."},
conf:[["P(A|B)","P(B|A)","Chance de ser fraude dado o alerta não é a chance de alerta dada a fraude. No exemplo, 15,4% contra 90%."],
["Com reposição","Sem reposição","Com reposição, as chances não mudam. Sem reposição, o total e os favoráveis diminuem a cada retirada."],
["Arranjo","Combinação","Troque dois escolhidos de lugar. Se virou outro resultado, é arranjo."]],
casos:`<ul><li><b>Restrição primeiro.</b> Comece sempre pela posição mais limitada, como o último dígito par ou o primeiro que não pode ser zero.</li>
<li><b>Grupos iguais.</b> Dividir 4 pessoas em 2 duplas sem nome dá C(4,2) ÷ 2 = 3, e não 6. As duplas não têm ordem.</li>
<li><b>Independência não se vê, se testa.</b> Só há independência se P(A e B) = P(A) × P(B). Se o enunciado dá os três números, faça a conta.</li></ul>`,
reais:[["bacen24","33 e 34","Eventos independentes com chances 0,3 e 0,7. A interseção é 0,21, e a condicional P(A|B) continua 0,3. O item dizia que ela aumentava: errado."],
["tcepe26","8","É o exemplo desta aula: C(4,2) × C(6,1) ÷ C(10,3) = 36/120 = 0,3."]],
lig:["log-var","log-est"]});

A("log-pro",{
fig:[fig(196,"\"Se p, então q\" em conjuntos: p fica dentro de q. Estar fora de q obriga a estar fora de p. Estar fora de p não diz nada.",
  '<ellipse class="c" cx="130" cy="98" rx="118" ry="86"/>',o(82,112,44,"a","p\nestudo"),t(140,36,"q: passo","n"),
  o(202,96,7,"g"),t(188,72,"passou sem\nestudar: pode"),o(290,60,7,"b"),t(290,84,"não passou:\nnão estudou"))],
porque:`<p>A lógica olha só para a <b>forma</b>. Não importa se a frase é verdadeira no mundo, e sim o que ela obriga a aceitar.</p>
<ul><li><b>Por que p falso torna "se p, então q" verdadeiro?</b> Pense em promessa: "se chover, levo guarda-chuva". Se não choveu, eu não quebrei a promessa, com ou sem guarda-chuva. Ela só é quebrada em um caso: choveu e não levei.</li>
<li><b>Por que a negação é "p e não q"?</b> Porque negar é apontar exatamente esse caso em que a promessa foi quebrada.</li>
<li><b>Por que a recíproca não equivale?</b> "Se é recifense, é pernambucano" é verdade. "Se é pernambucano, é recifense" não é.</li></ul>`,
ex:{t:`<p>Regra de um sistema: "O acesso é liberado se o usuário é servidor e tem senha válida, ou se é administrador." Escreva em símbolos e diga quando o acesso é negado.</p>`,
p:["<b>Dê nomes.</b> s: é servidor. v: senha válida. a: é administrador.",
"<b>Agrupe pelo sentido.</b> \"Servidor e senha\" formam um bloco. O \"ou\" liga o bloco ao administrador: (s ∧ v) ∨ a.",
"<b>Negue de fora para dentro.</b> A negação de \"X ou a\" é \"não X e não a\": ~(s ∧ v) ∧ ~a.",
"<b>Negue o bloco.</b> A negação de \"s e v\" é \"não s ou não v\": (~s ∨ ~v) ∧ ~a.",
"<b>Traduza de volta.</b> O acesso é negado quando a pessoa não é administradora e, além disso, não é servidora ou não tem senha válida."],
r:"Liberado: (s ∧ v) ∨ a. Negado: (~s ∨ ~v) ∧ ~a. O erro comum é escrever ~s ∧ ~v."},
conf:[["Contrapositiva","Recíproca","Contrapositiva inverte e nega: equivale. Recíproca só inverte: não equivale."],
["Negação de \"todo\"","Nenhum","Basta uma exceção para negar \"todo\". A negação é \"algum não é\", e não \"nenhum é\"."],
["Ou inclusivo","Ou... ou","\"p ou q\" aceita os dois. \"Ou p ou q\" aceita só um."],
["Argumento válido","Conclusão verdadeira","\"Todo gato voa. Tom é gato. Logo, Tom voa.\" É válido, embora falso. Validade é sobre a forma."]],
casos:`<ul><li><b>Condicional disfarçado.</b> "Todo servidor é estável" vira "se é servidor, é estável". "Não há acesso sem senha" vira "se há acesso, há senha".</li>
<li><b>Negar "todo A é B e C".</b> Fica "algum A não é B ou não é C". Mudam o quantificador e o conectivo ao mesmo tempo.</li>
<li><b>Conta de chegada.</b> Para ir de 1 a 100 só somando 1 ou dobrando, no menor número de passos, ande para trás: 100, 50, 25, 24, 12, 6, 3, 2, 1. São 8 passos.</li></ul>`,
reais:[["dataprev26","25","Pediu frase equivalente a um condicional. Há duas saídas: a contrapositiva ou \"não p ou q\"."],
["dataprev26","26","Duas premissas com \"todo\". Desenhe os conjuntos e marque só o que é obrigatório."],
["dataprev26","28 e 29","Tradução de regra para símbolos e negação de \"todo... e...\". É o passo a passo do exemplo."]],
lig:["log-com","bd-sql"]});

A("log-est",{
fig:[fig(186,"O boxplot dos dados 2, 4, 5, 7, 8, 9, 30. A caixa guarda a metade central. O ponto isolado passou do limite 16,5.",
  p("M20 130H344","n"),[0,5,10,15,20,25,30].map(function(v){return p("M"+(24+v*10.2)+" 126V134","n")+t(24+v*10.2,148,v);}).join(""),
  c(64.8,56,51,42,"","a"),p("M95.4 56V98","g"),p("M44.4 77H64.8M44.4 66V88M115.8 77H115.8M115.8 66V88"),o(330,77,5,"b"),
  t(60,44,"Q1 = 4"),t(126,44,"Q3 = 9","i"),t(95,114,"mediana 7"),p("M192.3 52V126","d b"),t(186,38,"limite 16,5","i"),t(322,58,"30 é atípico","f"),t(182,176,"escala dos valores","m"))],
porque:`<p>A estatística descritiva resume muitos números em poucos. Todo resumo perde algo, e a questão é saber o quê.</p>
<ul><li><b>Média</b> usa todos os valores. Por isso, um salário milionário a arrasta.</li>
<li><b>Mediana</b> só olha a posição. O milionário conta como mais uma pessoa na fila.</li>
<li><b>Variância</b> eleva ao quadrado para que desvios para cima e para baixo não se anulem. O preço é a unidade ao quadrado, e a raiz (desvio padrão) desfaz isso.</li>
<li><b>Amostra divide por n − 1</b> porque os desvios são medidos em relação à média da própria amostra, que já fica perto demais dos dados. Dividir por um número menor corrige essa subestimação.</li></ul>`,
ex:{t:`<p>Tempos de atendimento, em minutos: 6, 8, 8, 10, 18. Calcule média, mediana, desvio padrão populacional e coeficiente de variação. Depois diga o que muda se cada atendimento ganhar 2 minutos.</p>`,
p:["<b>Média.</b> Soma 50, dividida por 5: 10.",
"<b>Mediana.</b> Os dados já estão em ordem. O terceiro de cinco é 8.",
"<b>Desvios.</b> −4, −2, −2, 0 e 8. A soma dá zero, sinal de que a média está certa.",
"<b>Variância.</b> Quadrados: 16 + 4 + 4 + 0 + 64 = 88. Dividido por 5: 17,6.",
"<b>Desvio padrão.</b> Raiz de 17,6, cerca de 4,2. <b>CV:</b> 4,2 ÷ 10 = 42%.",
"<b>Somar 2 a todos.</b> Média 12 e mediana 10. O desvio continua 4,2, porque ninguém se afastou de ninguém. O CV cai para 35%."],
r:"Média 10, mediana 8, desvio 4,2 e CV 42%. A média acima da mediana mostra assimetria à direita, puxada pelo 18."},
conf:[["Correlação","Causa","Sorvete e afogamento crescem juntos por causa do calor. Correlação mede associação linear, e nada mais."],
["Correlação zero","Independência","Em y = x², com x de −1 a 1, a correlação é zero, e y depende totalmente de x."],
["Quartil","Quarto dos dados","Q1 é um ponto de corte. O primeiro quarto é o grupo que está abaixo dele."]],
casos:`<ul><li><b>Juntar dois grupos.</b> Média 6 em 10 pessoas e média 9 em 30 pessoas não dá 7,5. É (60 + 270) ÷ 40 = 8,25.</li>
<li><b>Aumento em reais ou em porcentagem.</b> Somar valor fixo reduz o coeficiente de variação. Reajuste percentual igual não o altera.</li>
<li><b>Desvio padrão zero.</b> Só acontece quando todos os valores são iguais.</li></ul>`,
reais:[["tcepe26","9","Pediu a leitura correta de um coeficiente de correlação. A certa falava em associação linear, sem prometer causa."],
["stntd24","66","Medidas de posição e dispersão. Refaça a conta com os passos do exemplo antes de olhar as alternativas."]],
lig:["log-var","dad-met"]});

A("eco-mon",{
fig:[fig(238,"Como o juro chega ao preço. Cada seta leva tempo, e por isso o Copom decide olhando meses à frente.",
  c(92,6,176,36,"Copom sobe a Selic","a"),s(140,42,74,72),s(180,42,180,72),s(220,42,286,72),
  c(8,74,112,48,"Crédito\nmais caro",""),c(126,74,108,48,"Expectativas\nmais baixas",""),c(240,74,112,48,"Dólar tende\na cair",""),
  s(64,122,130,152),s(286,122,286,152),s(180,122,180,196),c(12,152,156,34,"Menos consumo",""),c(208,152,144,34,"Importado mais barato",""),
  s(100,186,140,200),s(270,186,230,200),c(92,200,176,34,"Inflação menor","o"))],
porque:`<p>Inflação é dinheiro demais atrás de produto de menos, ou custo que sobe e é repassado, ou reajuste que olha para trás. O remédio depende da causa.</p>
<ul><li><b>Por que juro alto segura preço?</b> Financiar fica caro e guardar rende mais. As pessoas adiam a compra, e quem vende perde força para reajustar.</li>
<li><b>Por que juro não resolve tudo?</b> Contra uma quebra de safra, ele não faz chover. A visão estruturalista insiste nisso: se a oferta não responde, qualquer aumento de demanda vira preço.</li>
<li><b>Por que vender título retira moeda?</b> O Banco Central entrega o papel e recebe dinheiro, que sai de circulação. Comprar título faz o contrário.</li>
<li><b>Por que a cesta fixa exagera a inflação?</b> Se o café dobra, muita gente muda para o chá. O índice de cesta fixa continua cobrando o café.</li></ul>`,
ex:{t:`<table><tr><th>Bem</th><th>Quantidade fixa</th><th>Preço 2022</th><th>Preço 2023</th></tr><tr><td>Pão</td><td>4</td><td>2</td><td>3</td></tr><tr><td>Leite</td><td>6</td><td>3</td><td>3</td></tr><tr><td>Carne</td><td>5</td><td>20</td><td>25</td></tr></table><p>Calcule a inflação de 2023 e o índice de 2023 com base em 2022.</p>`,
p:["<b>Custo da cesta em 2022.</b> 4 × 2 + 6 × 3 + 5 × 20 = 8 + 18 + 100 = 126.",
"<b>Custo da cesta em 2023.</b> 4 × 3 + 6 × 3 + 5 × 25 = 12 + 18 + 125 = 155. As quantidades não mudam.",
"<b>Inflação.</b> (155 − 126) ÷ 126 = 29 ÷ 126 ≈ 23%.",
"<b>Índice.</b> 155 ÷ 126 × 100 ≈ 123. O ano-base vale 100.",
"<b>Armadilha.</b> A carne subiu 25% e o pão, 50%. A média simples, contando o leite parado, também daria 25%. Mas o índice pondera pelo gasto, e não tira média das altas."],
r:"Cerca de 23%, índice 123."},
conf:[["Meta da Selic","Selic efetiva","A meta é decidida pelo Copom. A efetiva é a média das operações de um dia com títulos públicos, que o Banco Central mantém perto da meta."],
["Taxa nominal","Taxa real","A real desconta a inflação. A conta exata divide: (1 + nominal) ÷ (1 + inflação) − 1. Subtrair é só aproximação."],
["Compulsório","Redesconto","Compulsório é a parte dos depósitos que o banco não pode emprestar. Redesconto é o empréstimo do Banco Central ao banco."],
["Desinflação","Deflação","Desinflação: os preços sobem mais devagar. Deflação: os preços caem."]],
casos:`<ul><li><b>Expandir ou contrair.</b> Comprar títulos, baixar o compulsório e baratear o redesconto expandem. O contrário contrai. Monte a lista antes de ler o item.</li>
<li><b>Meta contínua.</b> Não se espera mais dezembro para avaliar. Se a inflação em 12 meses ficar fora do intervalo por seis meses seguidos, a meta foi descumprida.</li>
<li><b>Moeda que os bancos criam.</b> Com compulsório de 20%, um depósito de 100 pode gerar até 500 em moeda, pelo multiplicador simples 1 ÷ 0,2. É o teto, e não o resultado certo.</li></ul>`,
reais:[["bacen24","45 e 46","Cesta de três bens em três anos. A inflação dava cerca de 23%, e o item dizia 25%. O índice de 2021 com base em 2022 era 63 ÷ 126 × 100 = 50."],
["bacen24","44","Falava do viés de substituição. O item foi anulado, mas o conceito volta: cesta fixa tende a superestimar o custo de vida."],
["bacen24","47","Um gráfico atribuído à visão estruturalista. Nela, o ponto central é a rigidez da <b>oferta</b>. O gabarito foi errado."]],
fon:[["Decreto 12.079/2024, meta contínua","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/decreto/d12079.htm"],["Nota do Copom de 9 de dezembro de 2026","https://www.bcb.gov.br/content/copom/atascopom/Copom283-not20261209283.pdf","Selic mantida em 13,75% ao ano. Confira o valor atual antes da prova"]],
lig:["eco-mic","eco-pib"]});

A("eco-mic",{
fig:[fig(212,"Mudou o preço do próprio bem: você anda <b>na</b> curva. Mudou outra coisa: a curva inteira se desloca.",
  p("M30 14V176H168","n"),p("M44 34L150 160","a"),o(72,67,5,"g"),o(116,120,5,"g"),s(82,68,122,114,"","g"),t(100,196,"Andar na curva","n"),t(20,18,"P"),t(162,190,"Q"),
  p("M206 14V176H348","n"),p("M220 50L300 160","a"),p("M262 34L340 142","d a"),s(262,96,292,86,"","g"),t(276,196,"Deslocar a curva","n"),t(196,18,"P"),t(342,190,"Q")),
 fig(200,"Fronteira de produção. De b para e, abre-se mão de alimento para ter roupa: custo de oportunidade. De c para b, só se usa melhor o que já existe.",
  p("M40 14V166H330","n"),p("M40 30C170 34 262 80 280 166","a"),o(118,41,5,"g"),t(130,32,"b","i"),o(236,96,5,"g"),t(248,92,"e","i"),o(110,120,5,"b"),t(98,130,"c"),
  s(111,112,117,50,"","o"),s(126,46,228,88,"","g"),t(44,184,"Alimentos no eixo vertical, vestuário no horizontal","i m"),t(212,150,"c: recurso parado"))],
porque:`<p>Microeconomia estuda escolhas com recurso limitado. Dela saem quatro ideias que respondem à maioria das questões.</p>
<ul><li><b>Escolher custa.</b> O custo de oportunidade é o melhor que você deixou de fazer.</li>
<li><b>Por que a fronteira é curva para fora?</b> Porque os recursos não são igualmente bons em tudo. As primeiras pessoas que trocam o campo pela confecção são as que costuram bem. As últimas eram ótimas agricultoras, e cada roupa passa a custar mais alimento.</li>
<li><b>Por que o preço se ajusta?</b> Preço alto deixa sobra, e quem vende baixa. Preço baixo deixa fila, e quem vende sobe.</li>
<li><b>Por que a elasticidade decide a receita?</b> Se o comprador foge fácil, subir o preço perde mais em quantidade do que ganha em preço.</li></ul>`,
ex:{t:`<p>Demanda: Qd = 120 − 2P. Oferta: Qo = 4P. Ache o equilíbrio. Depois, uma nova tecnologia leva a oferta a Qo = 4P + 30. O que acontece? E com um preço máximo de 10 na situação inicial?</p>`,
p:["<b>Iguale.</b> 120 − 2P = 4P, então 6P = 120 e P = 20. Q = 4 × 20 = 80.",
"<b>Confira na demanda.</b> 120 − 2 × 20 = 80. Bate.",
"<b>Nova oferta.</b> 120 − 2P = 4P + 30, então 6P = 90 e P = 15. Q = 120 − 30 = 90.",
"<b>Leia o resultado.</b> A oferta foi para a direita: preço menor e quantidade maior. A curva de demanda não se moveu. Quem compra andou ao longo dela.",
"<b>Preço máximo de 10.</b> Demanda: 100. Oferta: 40. Falta de 60 unidades. O teto abaixo do equilíbrio gera escassez."],
r:"Equilíbrio em P = 20 e Q = 80. Com tecnologia, P = 15 e Q = 90. Com teto de 10, faltam 60."},
conf:[["Demanda","Quantidade demandada","Demanda é a curva inteira. Quantidade demandada é um ponto. O preço do próprio bem muda só o ponto."],
["Ir até a fronteira","Empurrar a fronteira","Ir de um ponto interno até ela é eficiência. Empurrar a curva para fora exige tecnologia ou mais recursos."],
["Bem inferior","Bem de Giffen","Inferior: a renda sobe e a demanda cai. Giffen: o preço sobe e a demanda sobe. Todo Giffen é inferior, e quase nenhum inferior é Giffen."],
["Elástica","Inelástica","Acima de 1, em módulo, o comprador reage muito, e subir o preço derruba a receita. Abaixo de 1, a receita sobe."]],
casos:`<ul><li><b>As duas curvas se movem.</b> Se demanda e oferta crescem juntas, a quantidade sobe com certeza. O preço depende de qual cresceu mais.</li>
<li><b>Quem paga o imposto.</b> Não é quem a lei indica, e sim o lado menos elástico, que tem menos para onde fugir.</li>
<li><b>Elasticidade em reta.</b> A inclinação é constante, mas a elasticidade não. Em cima, a demanda é elástica. Embaixo, inelástica.</li></ul>`,
reais:[["bacen24","48","Demanda e oferta cresceram, mas a oferta cresceu mais, com pesquisa agrícola. O preço caiu. Certo."],
["bacen24","49","Mover-se ao longo da fronteira é trocar um bem pelo outro: custo de oportunidade. Certo."],
["bacen24","50","Ir de um ponto interno para a fronteira foi atribuído a avanço tecnológico. É uso melhor dos recursos. Errado."]],
lig:["eco-mer","eco-mon"]});

A("eco-pib",{
fig:[fig(262,"A escada do PIB até a renda nacional, com os números do exemplo. Cada degrau tem um motivo.",
  c(20,8,200,36,"PIB a preços de mercado: 250","a"),s(120,44,120,68),t(130,58,"− depreciação (30)","i"),
  c(20,70,200,36,"PIL a preços de mercado: 220",""),s(120,106,120,130),t(130,120,"− renda líquida enviada (25)","i"),
  c(20,132,200,36,"PNL a preços de mercado: 195",""),s(120,168,120,206),t(130,182,"− impostos indiretos (80)","i"),t(130,198,"+ subsídios (20)","i"),
  c(20,208,200,36,"Renda nacional: 135","o"))],
porque:`<p>As siglas parecem muitas, mas são três trocas de letra, e cada uma responde a uma pergunta.</p>
<table><tr><th>Troca</th><th>Pergunta</th><th>Conta</th></tr><tr><td>Bruto para líquido</td><td>Quanto da máquina gastou?</td><td>Tira a depreciação</td></tr><tr><td>Interno para nacional</td><td>De quem é a renda?</td><td>Tira a enviada e soma a recebida</td></tr><tr><td>Preço de mercado para custo de fatores</td><td>Quanto chegou a quem produziu?</td><td>Tira imposto indireto e soma subsídio</td></tr></table>
<p><b>Por que as três óticas dão o mesmo número?</b> Porque são o mesmo dinheiro visto de três lados: o que foi produzido, quem comprou e quem recebeu.</p>`,
ex:{t:`<p>PIB a preços de mercado: 250. Depreciação: 30. Renda recebida do exterior: 35. Renda enviada ao exterior: 60. Impostos indiretos: 80. Subsídios: 20. Ache o PNB a preços de mercado e a renda nacional.</p>`,
p:["<b>Renda líquida enviada.</b> Enviada menos recebida: 60 − 35 = 25.",
"<b>PNB.</b> Interno para nacional: 250 − 25 = 225.",
"<b>PNL.</b> Bruto para líquido: 225 − 30 = 195.",
"<b>Custo de fatores.</b> 195 − 80 + 20 = 135.",
"<b>Confira o sentido.</b> O subsídio soma porque quem produziu recebeu esse valor, embora ele não esteja no preço."],
r:"PNB de 225 e renda nacional de 135."},
conf:[["PIB","Bem-estar","Conta de hospital e reconstrução depois de enchente aumentam o PIB. Ele mede produção, e não qualidade de vida."],
["PIB nominal","PIB real","O nominal sobe só com inflação. O real sobe quando se produz mais."],
["Investimento","Aplicação financeira","Máquina, obra e estoque são investimento. Ação e título não são."],
["Imposto direto","Imposto indireto","Só o indireto, como o que vem na nota fiscal, separa preço de mercado de custo de fatores."]],
casos:`<ul><li><b>Sinal trocado.</b> Se o enunciado dá renda líquida <b>recebida</b>, ela soma. Se dá <b>enviada</b>, subtrai. Leia o nome antes de fazer a conta.</li>
<li><b>Produto importado.</b> Um carro importado de 100 aumenta C em 100 e M em 100. Efeito no PIB: zero.</li>
<li><b>Estoque.</b> O que foi produzido e não vendido entra como variação de estoque, dentro do investimento. O PIB conta a produção do ano, e não a venda.</li></ul>`,
reais:[["bacen24","41","É o exemplo desta aula: renda nacional de 135. Certo."],
["bacen24","42","Mesmos dados. O item trazia PNB de 190, e o correto é 225. Errado."],
["bacen24","43","Tratava PIB maior como bem-estar maior. Errado."]],
lig:["eco-mon","eco-mer"]});

A("eco-mer",{
fig:[fig(216,"Monopólio do exemplo. Ele produz onde a receita marginal encontra o custo marginal e cobra o que a <b>demanda</b> aceita. O triângulo é o que a sociedade perde.",
  ar("M150 97L150 162L260 162Z","b"),p("M40 14V194H344","n"),p("M40 32L315 194","a"),p("M40 32L177 194","d a"),p("M40 162H330","o"),
  p("M150 97V194M40 97H150","d g"),t(24,97,"60"),t(24,162,"20"),t(150,208,"40"),t(260,208,"80"),t(208,112,"demanda","i"),t(350,150,"custo marginal","f"),t(76,132,"receita\nmarginal","m"),t(178,146,"peso\nmorto"))],
porque:`<p>O que separa um mercado do outro é uma pergunta: <b>quem vende consegue escolher o preço?</b> Isso depende de quantos concorrentes há, se o produto é igual e se é fácil entrar.</p>
<ul><li><b>Por que produzir até receita marginal = custo marginal?</b> Se a próxima unidade traz mais do que custa, vale fazer. Se custa mais do que traz, já passou do ponto.</li>
<li><b>Por que, no monopólio, a receita marginal é menor que o preço?</b> Para vender uma unidade a mais, ele baixa o preço de todas. Ganha na nova e perde um pouco nas outras.</li>
<li><b>Por que o lucro econômico some na concorrência?</b> Porque lucro atrai gente. Entram empresas, a oferta sobe e o preço cai até cobrir só os custos, com o de oportunidade dentro.</li></ul>`,
ex:{t:`<p>Demanda P = 100 − Q e custo total CT = 20Q. Compare preço, quantidade e lucro no monopólio e na concorrência perfeita. Calcule o peso morto.</p>`,
p:["<b>Custo marginal.</b> Cada unidade custa mais 20. CMg = 20.",
"<b>Monopólio, quantidade.</b> Receita marginal = 100 − 2Q. Igual a 20: Q = 40.",
"<b>Monopólio, preço.</b> Volte à <b>demanda</b>: P = 100 − 40 = 60. Usar a receita marginal aqui é o erro clássico.",
"<b>Lucro do monopólio.</b> (60 − 20) × 40 = 1.600.",
"<b>Concorrência.</b> P = CMg = 20, logo Q = 80 e lucro econômico zero.",
"<b>Peso morto.</b> Triângulo de base 80 − 40 = 40 e altura 60 − 20 = 40: 40 × 40 ÷ 2 = 800."],
r:"Monopólio: preço 60, quantidade 40, lucro 1.600. Concorrência: preço 20, quantidade 80. Perda social de 800."},
conf:[["Seleção adversa","Risco moral","Antes do contrato, a informação escondida é sobre <b>quem</b> a pessoa é. Depois, é sobre o que ela <b>faz</b>."],
["Economia de escala","Rendimento decrescente","Escala é longo prazo, com tudo variável. Rendimento decrescente é curto prazo, com um fator fixo."],
["Lucro contábil","Lucro econômico","O econômico desconta também o que você ganharia na melhor alternativa. Pode ser zero com lucro contábil positivo."],
["Bem público","Serviço do governo","Bem público é não rival e não excludente, como defesa nacional. Hospital público tem fila: é rival."]],
casos:`<ul><li><b>Fechar ou continuar no prejuízo?</b> Se o preço cobre o custo variável médio, continue no curto prazo: o que sobra ajuda a pagar o custo fixo, que existiria de qualquer jeito.</li>
<li><b>Concorrência monopolística.</b> Tem marca própria, como o monopólio, e livre entrada, como a concorrência. No longo prazo, o lucro econômico tende a zero.</li>
<li><b>Nash não é o melhor.</b> É só a situação em que ninguém melhora mudando sozinho. Pode ser ruim para todos.</li></ul>`,
reais:[["alego25","50","Firma em concorrência perfeita: produz onde o preço iguala o custo marginal, desde que o preço cubra o custo <b>variável</b> médio. Alternativa A. A opção que exigia cobrir o custo total médio vale para o longo prazo."],
["alego25","51","Três afirmações sobre monopólio, todas certas (E): receita marginal igual ao custo marginal, margem maior quando a demanda é menos elástica, e peso morto."],
["alego25","52 e 53","Oligopólio. Cournot disputa quantidade, Bertrand disputa preço, e Stackelberg tem líder. Era falso dizer que cartel é estável: cada um ganha furando o acordo. A 53 é o dilema do prisioneiro, com Nash em trair e trair."],
["stneco24","11","Setor de rede, com custo fixo enorme e custo por cliente baixo. É <b>monopólio natural</b>: uma empresa só produz mais barato que duas. Alternativa D."],
["stneco24","62","Pedia o que <b>não</b> corrige o monopólio. Um imposto do tamanho do peso morto não resolve: não faz a empresa produzir mais. Alternativa D."]],lig:["eco-mic","eco-pib"]});

})();
