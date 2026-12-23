/* Aulas de Engenharia de Software. Formato em figuras.js. */
(function(){var F=Fg,c=F.c,s=F.s,t=F.t,p=F.p,ar=F.ar,o=F.o,bd=F.bd,fig=F.fig;

A("eng-api",{
fig:[fig(236,"Quatro jeitos de conversar. A diferença está em quem fala, quantas vezes e em que formato.",
  c(6,8,70,40,"cliente",""),c(284,8,70,40,"servidor",""),s(76,16,284,16,"","a"),s(284,42,76,42,"","a"),t(180,30,"REST: um pedido, uma resposta"),
  c(6,64,70,40,"cliente",""),c(284,64,70,40,"servidor",""),s(76,72,284,72,"","o"),s(284,98,76,98,"","o"),t(180,86,"GraphQL: só os campos pedidos"),
  c(6,120,70,40,"serviço",""),c(284,120,70,40,"serviço",""),s(76,128,284,128,"","g"),s(284,154,76,154,"","g"),t(180,142,"gRPC: binário sobre HTTP/2"),
  c(6,176,70,40,"cliente",""),c(284,176,70,40,"servidor",""),p("M84 183H276M84 209H276","b"),s(100,183,76,183,"","b"),s(260,183,284,183,"","b"),s(100,209,76,209,"","b"),s(260,209,284,209,"","b"),t(180,196,"WebSocket: os dois falam"),t(180,228,"a conexão fica aberta","m"))],
porque:`<p>Toda API é um contrato: o que posso pedir, como peço e o que recebo. Os estilos mudam porque os problemas são diferentes.</p>
<ul><li><b>Por que REST não guarda estado?</b> Se cada requisição traz tudo o que é preciso, qualquer servidor pode atender. É isso que permite pôr dez máquinas atrás de um balanceador sem que elas troquem informação de sessão.</li>
<li><b>Por que idempotência importa?</b> A rede falha. O cliente não sabe se o pedido chegou e repete. Repetir um PUT é seguro. Repetir um POST pode cobrar duas vezes.</li>
<li><b>Por que GraphQL não substitui o banco?</b> Ele descreve o que o cliente quer. Quem busca é uma função do servidor, o <i>resolver</i>, que pode ir a um banco, a outra API ou a um arquivo.</li>
<li><b>Por que WebSocket é por mensagem?</b> O TCP entrega um fluxo contínuo de bytes, sem marcar onde um recado termina. O WebSocket põe essa marcação por cima.</li></ul>`,
ex:{t:`<p>Desenhe a API de inscrições: criar, consultar, trocar o endereço e cancelar. Diga método, caminho e código de resposta. Depois, trate um cliente que envia a mesma inscrição duas vezes porque a rede caiu.</p>`,
p:["<b>Recurso.</b> É um substantivo no plural: <code>/inscricoes</code>. Nada de <code>/criarInscricao</code>.",
"<b>Criar.</b> <code>POST /inscricoes</code>. Resposta <b>201</b> com o cabeçalho <code>Location: /inscricoes/42</code>.",
"<b>Consultar.</b> <code>GET /inscricoes/42</code>. Resposta <b>200</b>, ou <b>404</b> se não existir.",
"<b>Trocar só o endereço.</b> <code>PATCH /inscricoes/42</code> com o campo alterado. PUT exigiria mandar o recurso inteiro.",
"<b>Cancelar.</b> <code>DELETE /inscricoes/42</code>. Resposta <b>204</b>, sem corpo. Repetir pode dar 404, mas o efeito é o mesmo: a inscrição não existe. Continua idempotente.",
"<b>Pedido repetido.</b> POST não é idempotente. O cliente manda uma chave única, como <code>Idempotency-Key: 8f3a</code>. O servidor guarda a chave e, se ela voltar, devolve a primeira resposta sem criar outra inscrição."],
r:"Quatro métodos sobre o mesmo recurso, códigos 201, 200, 204 e 404, e uma chave de idempotência para o POST."},
conf:[["401","403","401: não sei quem você é, autentique-se. 403: sei quem é, e não pode."],
["PUT","PATCH","PUT substitui o recurso inteiro. PATCH altera uma parte."],
["Seguro","Idempotente","Seguro não altera nada. Idempotente pode alterar, mas repetir não muda mais. DELETE é idempotente e não é seguro."],
["429","503","429: <b>você</b> mandou demais. 503: o <b>servidor</b> não dá conta agora."]],
casos:`<ul><li><b>REST sem JSON.</b> REST não fixa formato. JSON é costume, e XML também serve.</li>
<li><b>200 com erro no corpo.</b> É comum em GraphQL, que costuma responder 200 e trazer a lista <code>errors</code>. Em REST, o código deve contar o que houve.</li>
<li><b>gRPC no navegador.</b> O navegador não dá à página controle suficiente do HTTP/2, então se usa o gRPC-Web, com um intermediário.</li></ul>`,
reais:[["bacen24","72","Trocava as características: dizia que o WebSocket trabalha com fluxo de bytes, e não com mensagens. É o contrário. Errado."],
["bacen24","75 e 78","gRPC sobre HTTP/2 e limitação de taxa ligada ao código 429. Certos."],
["bacen24","89 e 90","GraphQL não executa SQL direto no banco. REST trata cada pedido de forma independente. Errado e certo, nessa ordem."],
["stninf24","69","Pediu o padrão que descreve um serviço SOAP e suas operações: WSDL."]],
fon:[["Métodos idempotentes, na MDN","https://developer.mozilla.org/en-US/docs/Glossary/idempotent","A norma de origem é a RFC 9110"]],
lig:["eng-web","seg-iam","eng-arq"]});

A("eng-srv",{
fig:[fig(238,"Quem cuida de cada camada. Quanto mais à direita, menos você administra. Em todas, seus <b>dados e acessos</b> continuam com você.",
  t(52,14,"IaaS","n"),t(138,14,"Contêiner","n"),t(224,14,"FaaS","n"),t(310,14,"BaaS","n"),
  ["Dados","Código","Runtime","Sistema","Servidor"].map(function(n,l){return [0,1,2,3].map(function(k){var meu=[[1,1,1,1],[1,1,1,0],[1,1,0,0],[1,0,0,0],[0,0,0,0]][l][k];return c(12+k*86,26+l*36,80,31,n,meu?"a":"");}).join("");}).join(""),
  c(60,214,18,14,"","a"),t(84,221,"você","i"),c(180,214,18,14,"",""),t(204,221,"provedor","i"))],
porque:`<p>A ideia nasceu de um desperdício: servidor ligado à espera de trabalho. No modelo de função, a unidade deixa de ser a máquina e passa a ser <b>a execução</b>.</p>
<ul><li><b>Por que não pode guardar estado?</b> O provedor cria e destrói cópias sem avisar. O que ficou na memória de uma não existe na outra.</li>
<li><b>Por que existe partida a frio?</b> Escalar até zero significa não ter nada pronto. A primeira chamada paga o tempo de montar o ambiente.</li>
<li><b>Por que nem sempre é barato?</b> Você paga um preço maior por unidade de trabalho em troca de não pagar ociosidade. Se não há ociosidade, a troca perde o sentido.</li></ul>`,
ex:{t:`<p>Uma função usa 0,5 GB e dura 200 ms. Preços hipotéticos: R$ 0,0001 por GB-segundo. Uma máquina sempre ligada custa R$ 300 por mês. A partir de quantas execuções mensais a máquina fica mais barata?</p>`,
p:["<b>Consumo por execução.</b> 0,5 GB × 0,2 s = 0,1 GB-segundo.",
"<b>Custo por execução.</b> 0,1 × 0,0001 = R$ 0,00001.",
"<b>Iguale.</b> 300 ÷ 0,00001 = 30 milhões de execuções por mês.",
"<b>Traduza em ritmo.</b> Um mês tem cerca de 2,6 milhões de segundos. Isso dá perto de 11,6 execuções por segundo, o tempo todo.",
"<b>Decida.</b> Pico no último dia de inscrição e quase nada no resto do mês: função. Tráfego constante acima desse ritmo: máquina ou contêiner."],
r:"30 milhões por mês. A conta mostra por que carga irregular combina com função e carga constante, não."},
conf:[["FaaS","BaaS","Em FaaS, o código é seu e a execução é do provedor. Em BaaS, a função pronta também é dele: você só chama a API."],
["Serverless","PaaS","No PaaS clássico, há uma instância sua ligada. No serverless, a cobrança é por uso e a escala vai a zero."],
["Orquestrar funções","Encadear funções","Uma função que espera outra paga pelas duas. O orquestrador guarda o andamento e chama cada etapa."]],
casos:`<ul><li><b>Kubernetes não é serverless por si só.</b> Você ainda cuida de nós e capacidade. Existem camadas e serviços que escondem isso, como o Knative, mas é algo a mais.</li>
<li><b>Contêiner por baixo.</b> Dizer que FaaS roda em contêiner efêmero e sem estado está certo. O fato de haver contêiner não tira o caráter serverless.</li>
<li><b>Evento repetido.</b> Muitos gatilhos garantem entrega "pelo menos uma vez". A função precisa aguentar receber o mesmo evento duas vezes.</li></ul>`,
reais:[["bacen24","83","Misturava tudo: dizia que os pods gerenciam os kubelets. O kubelet é que roda no nó e cuida dos pods. Errado."],
["bacen24","84, 85 e 86","As três definições desta aula: o provedor cuida da infraestrutura, BaaS por API e FaaS por evento. Certos."]],
lig:["inf-nuv","inf-k8s","eng-arq"]});

A("eng-cod",{
fig:[fig(222,"A recursão desce até o caso base e volta somando. Cada chamada espera a de baixo terminar.",
  c(20,8,140,34,"fun(4) = 4 + fun(3)","a"),c(48,56,140,34,"fun(3) = 3 + fun(2)","a"),c(76,104,140,34,"fun(2) = 2 + fun(1)","a"),c(104,152,140,34,"fun(1) = 0, base","g"),
  s(34,42,34,72,"","n"),s(34,72,48,72),s(62,90,62,120,"","n"),s(62,120,76,120),s(90,138,90,168,"","n"),s(90,168,104,168),
  s(244,162,290,130,"","o"),s(216,114,290,86,"","o"),s(188,66,290,42,"","o"),t(298,128,"volta 0","i"),t(298,84,"volta 2","i"),t(298,40,"volta 5","i"),t(180,208,"resultado: 4 + 5 = 9","n"))],
porque:`<p>Questão de código não mede memória, mede <b>paciência para seguir a máquina</b>. O computador faz uma coisa por vez. Faça igual, no papel.</p>
<ul><li><b>Por que == falha com objetos em Java?</b> A variável guarda o endereço do objeto, e não o objeto. O == compara endereços. Duas casas iguais em ruas diferentes não são a mesma casa.</li>
<li><b>Por que b.append muda a?</b> Em Python, <code>b = a</code> dá um segundo nome à mesma lista. Para copiar, use <code>a.copy()</code> ou <code>a[:]</code>.</li>
<li><b>Por que a lambda exige variável que não muda?</b> Ela pode rodar depois que o método terminou. Java guarda uma cópia do valor, e uma cópia que muda geraria dúvida sobre qual valor vale.</li>
<li><b>Por que chamar funções em sequência não é assíncrono?</b> A segunda só começa quando a primeira acaba. Ser independente permite paralelizar, mas não paraleliza sozinho.</li></ul>`,
ex:{t:`<pre>static int fun(int n) {
  if (n == 1) return 0;
  return n + fun(n - 1);
}
System.out.println(fun(4));</pre><p>Qual é a saída? E se a chamada for <code>fun(0)</code>?</p>`,
p:["<b>Ache o caso base.</b> n igual a 1 devolve 0. Atenção: não devolve 1. É aqui que quase todo mundo erra.",
"<b>Desça.</b> fun(4) = 4 + fun(3). fun(3) = 3 + fun(2). fun(2) = 2 + fun(1). fun(1) = 0.",
"<b>Suba.</b> fun(2) = 2 + 0 = 2. fun(3) = 3 + 2 = 5. fun(4) = 4 + 5 = 9.",
"<b>Desconfie do atalho.</b> A soma de 1 a 4 é 10. Aqui o 1 não entra, então dá 9.",
"<b>fun(0).</b> 0 não é 1. Chama fun(−1), depois fun(−2), e nunca encontra a base. A pilha enche: <code>StackOverflowError</code>."],
r:"Imprime 9. Com 0, estoura a pilha."},
conf:[["Concorrência","Paralelismo","Concorrência é lidar com várias tarefas, alternando. Paralelismo é executar várias ao mesmo tempo, em núcleos diferentes."],
["Sobrecarga","Sobrescrita","Sobrecarga: mesmo nome, parâmetros diferentes, na mesma classe. Sobrescrita: a subclasse refaz o método herdado."],
["len em dicionário","len em lista","Em dicionário, conta <b>chaves</b>. Em lista, conta elementos. Uma lista dentro da lista vale 1."],
["Retornar","Imprimir","Função Python sem <code>return</code> devolve <code>None</code>. <code>print(f())</code> pode mostrar o texto de f e depois None."]],
casos:`<ul><li><b>int que estoura.</b> Em Java, o int volta ao negativo depois de 2.147.483.647, sem erro. Em Python, o inteiro cresce sem esse limite.</li>
<li><b>Threads em Python.</b> No CPython tradicional, o GIL deixa uma thread por vez executar bytecode. Threads ajudam quando há espera por rede ou disco, e não em cálculo pesado. Há uma versão sem GIL, opcional.</li>
<li><b>finally com return.</b> Um <code>return</code> no finally substitui o do try. É legal e péssima ideia.</li></ul>`,
reais:[["bacen24","94","Recursão igual à do exemplo, com 3. O caso base devolve 0, a saída é 5, e o item dizia 6. Errado."],
["bacen24","95","len de um texto, de uma lista e de um dicionário: 5, 3 e 2. Certo."],
["bacen24","87","Chamava de assíncrono um código que executa uma função depois da outra. Errado."],
["dataprev26","60 e 61","JPA é a especificação e Hibernate a implementa. Lambda só captura variável que não muda."]],
lig:["eng-uml","eng-test","eng-gof"]});

A("eng-agil",{
fig:[fig(232,"O ciclo do Scrum. A Sprint é o recipiente: os outros quatro eventos acontecem dentro dela.",
  c(4,70,72,58,"Product\nBacklog","g"),c(92,6,264,184,"",""),t(224,22,"Sprint, até 1 mês","n"),
  s(76,99,104,99),c(104,72,74,54,"Planning\naté 8 h","a"),s(178,99,190,99),c(190,72,80,54,"Trabalho e\nDaily 15 min","a"),s(270,99,280,99),c(280,72,68,54,"Review\naté 4 h","a"),
  s(314,126,314,146),c(262,146,86,36,"Retro até 3 h","a"),s(262,164,40,164,"","n"),s(40,164,40,128),t(176,176,"o aprendizado volta","m"),
  s(229,72,229,56),c(166,32,126,24,"Incremento pronto","o"),t(180,212,"PO ordena o Backlog. Developers decidem como fazer.\nScrum Master ajuda o Scrum a funcionar.","m"))],
porque:`<p>O Scrum parte de uma admissão: em trabalho complexo, <b>o plano inicial estará errado</b>. Em vez de planejar melhor, ele encurta a distância entre fazer e descobrir o erro.</p>
<ul><li><b>Por que Sprint de tamanho fixo?</b> Porque o ritmo força o time a mostrar algo. Sem prazo, o "quase pronto" dura meses.</li>
<li><b>Por que o PO não diz como fazer?</b> Quem executa conhece o custo de cada caminho. O PO responde pelo que tem valor.</li>
<li><b>Por que limitar o trabalho em andamento?</b> Dez tarefas começadas não valem nada para o cliente. Cinco terminadas valem. O limite obriga a terminar e mostra onde o fluxo entope.</li></ul>`,
ex:{t:`<p>Um time Kanban entrega 4 itens por dia e tem 20 em andamento. O gestor quer que cada item leve 3 dias e propõe contratar gente. Avalie. Depois, uma Sprint chega ao meio e a meta perdeu sentido porque a lei mudou. O que fazer?</p>`,
p:["<b>Lei de Little.</b> Tempo médio = trabalho em andamento ÷ vazão = 20 ÷ 4 = 5 dias.",
"<b>Meta de 3 dias.</b> Mantida a vazão, o trabalho em andamento precisa ser 3 × 4 = 12.",
"<b>Conclusão.</b> Baixar o limite de 20 para 12 resolve sem contratar. Pôr mais gente começando mais coisas pode até piorar.",
"<b>Sprint sem sentido.</b> Quem pode cancelar? Só o Product Owner.",
"<b>Depois do cancelamento.</b> O que está pronto pode ser aproveitado. O resto volta ao Product Backlog, e o time planeja uma nova Sprint."],
r:"Limitar o WIP a 12. E o PO cancela a Sprint."},
conf:[["Review","Retrospective","Review olha o <b>produto</b>, com as partes interessadas. Retrospective olha o <b>jeito de trabalhar</b>, só o time."],
["Meta do Produto","Meta da Sprint","A primeira é o compromisso do Product Backlog. A segunda, do Sprint Backlog. A Definição de Pronto é do Incremento."],
["Lead time","Cycle time","Lead time conta desde o pedido. Cycle time conta desde o início do trabalho."],
["Scrum","XP","Scrum organiza o trabalho e não fala de técnica. XP traz as práticas: par, TDD, integração contínua."]],
casos:`<ul><li><b>"Time de desenvolvimento".</b> O Guia de 2020 fala em Developers dentro de um único Scrum Team. Provas ainda usam o termo antigo. Não derrube o item só por isso.</li>
<li><b>Três perguntas da Daily.</b> Saíram do Guia em 2020. O time escolhe o formato.</li>
<li><b>Kanban dentro do Scrum.</b> Um quadro kanban pode acompanhar a Sprint. Kanban, o método, não exige Sprint. A prova já aceitou o primeiro sentido.</li></ul>`,
reais:[["bacen24","117","Dava ao Product Owner a tarefa de planejar como cada item seria feito. Isso é dos Developers. Errado."],
["bacen24","118","Tratava o Kanban como ferramenta para acompanhar o progresso na Sprint. O gabarito foi certo: leu \"kanban\" como quadro."],
["dataprev26","53","Limite de WIP e gargalo. Quando a coluna enche, para-se de puxar e ajuda-se a desentupir."],
["tcepe26","61","Evento em que se mostra o resultado às partes interessadas: Sprint Review."]],
fon:[["Guia do Scrum, novembro de 2020","https://scrumguides.org/scrum-guide.html","É a edição mais recente publicada"]],
lig:["eng-devops","ges-pmb","eng-req"]});

A("eng-test",{
fig:[fig(190,"O ciclo do TDD. O teste vem <b>antes</b> do código e tem de falhar primeiro, para provar que ele testa alguma coisa.",
  c(20,20,100,48,"Vermelho\nteste falha","b"),c(240,20,100,48,"Verde\nmínimo passa","o"),c(130,116,100,48,"Refatorar\nmelhora","a"),
  s(120,44,240,44,"escrever código"),s(284,68,220,116,"","" ),s(140,116,76,68),t(292,98,"limpar","m"),t(54,98,"novo teste","m"),t(180,182,"voltas de poucos minutos","m")),
 fig(150,"Valor limite para idade de 18 a 75. Teste os dois lados de cada fronteira.",
  c(10,46,110,40,"menor que 18","b"),c(124,46,112,40,"18 a 75","o"),c(240,46,110,40,"maior que 75","b"),
  s(104,122,104,88,"","g"),s(138,122,138,88,"","g"),s(222,122,222,88,"","g"),s(256,122,256,88,"","g"),t(104,134,"17"),t(138,134,"18"),t(222,134,"75"),t(256,134,"76"),t(65,34,"inválida","m"),t(180,34,"válida","m"),t(295,34,"inválida","m"))],
porque:`<p>Teste não prova que o programa está certo. Ele <b>mostra que há defeito</b> ou aumenta a confiança. Testar tudo é impossível, então a técnica serve para escolher bem.</p>
<ul><li><b>Por que partição?</b> Se 30 anos funciona, 31 funciona pelo mesmo motivo. Um representante basta.</li>
<li><b>Por que as bordas?</b> Porque o erro humano mais comum é trocar <code>&gt;</code> por <code>&gt;=</code>, e ele só aparece em cima do limite.</li>
<li><b>Por que o teste antes do código?</b> Porque ele obriga a decidir o que o código deve fazer. Escrito depois, tende a descrever o que o código já faz, com o defeito junto.</li></ul>`,
ex:{t:`<pre>String situacao(double nota, int faltas) {
  if (faltas > 25) return "reprovado por falta";
  if (nota >= 7) return "aprovado";
  if (nota >= 5) return "recuperação";
  return "reprovado";
}</pre><p>Ache a complexidade ciclomática e monte os casos de teste com valor limite.</p>`,
p:["<b>Conte as decisões.</b> Três <code>if</code>. V(G) = 3 + 1 = 4.",
"<b>Interprete.</b> São 4 caminhos independentes. Neste código, 4 testes cobrem todas as saídas.",
"<b>Fronteira de faltas.</b> 25 passa adiante e 26 reprova.",
"<b>Fronteira de aprovação.</b> Com 0 faltas, 7,0 aprova e 6,9 vai para recuperação.",
"<b>Fronteira de recuperação.</b> 5,0 recuperação e 4,9 reprova.",
"<b>Combine.</b> Nota 10 com 26 faltas mostra que a falta manda na nota. É o caso que um testador apressado esquece."],
r:"V(G) = 4. Casos: (10, 26), (7,0, 25), (6,9, 0), (5,0, 0) e (4,9, 0)."},
conf:[["Reteste","Regressão","Reteste repete o que falhou, para ver se foi corrigido. Regressão repete o que passava, para ver se quebrou."],
["Mock","Stub","Stub devolve resposta pronta. Mock confere se foi chamado do jeito esperado."],
["TDD","BDD","TDD guia o código, em linguagem de programador. BDD descreve o comportamento, em frases que o cliente lê."],
["Cobertura alta","Teste bom","100% de cobertura diz que as linhas rodaram. Não diz que alguém verificou o resultado."]],
casos:`<ul><li><b>TDD é teste de unidade?</b> É uma técnica de desenvolvimento que usa testes automatizados, em geral de unidade. A frase que o define como "teste escrito depois do código" está errada pela ordem.</li>
<li><b>Condição composta.</b> <code>if (a &amp;&amp; b)</code> é uma decisão com duas condições. Algumas ferramentas contam 1 e outras, 2. Siga o critério do enunciado.</li>
<li><b>Exceção esperada.</b> Em JUnit 5, use <code>assertThrows</code>. Ele devolve a exceção, e dá para conferir a mensagem com <code>assertEquals</code>.</li></ul>`,
reais:[["bacen24","80","Em BDD, o nome do teste é uma frase com significado. Certo."],
["bacen24","81","Invertia a ordem do TDD, com a especificação depois do código. Errado."],
["dataprev26","56 e 59","O ciclo do TDD e as anotações do JUnit 5 para testar exceção."],
["tcepe26","65","Executar de novo testes antigos após uma mudança: regressão."]],
lig:["eng-cod","eng-devops","seg-owa"]});

A("eng-gof",{
fig:[fig(206,"Três padrões que a prova mistura, pelo desenho. Composite é árvore, Decorator é casca, Facade é balcão.",
  t(60,14,"Composite","n"),c(34,28,52,28,"pasta","a"),s(50,56,30,84),s(70,56,90,84),c(4,84,52,28,"arquivo",""),c(66,84,48,28,"pasta","a"),s(90,112,90,136),c(64,136,52,28,"arquivo",""),
  t(180,14,"Decorator","n"),c(128,28,104,136,"","g"),t(180,42,"com SMS"),c(138,54,84,100,"","o"),t(180,68,"com log"),c(148,82,64,58,"e-mail","a"),
  t(302,14,"Facade","n"),c(256,28,92,32,"comprar()","a"),s(276,60,268,88),s(302,60,302,88),s(328,60,336,88),c(248,88,34,34,"",""),c(285,88,34,34,"",""),c(322,88,34,34,"",""),t(302,138,"estoque, frete,\npagamento","m"),
  t(180,190,"parte e todo iguais / camadas por fora / entrada simples","m"))],
porque:`<p>Padrão de projeto é uma solução com nome. O nome vale tanto quanto a solução, porque encurta a conversa. Quase todos seguem a mesma ideia: <b>isolar o que muda do que fica</b>.</p>
<ul><li><b>O que muda é como criar?</b> Padrão de criação.</li><li><b>O que muda é como as peças se encaixam?</b> Estrutura.</li><li><b>O que muda é quem faz o quê, e quando?</b> Comportamento.</li></ul>
<p>Para a prova, ache o <b>verbo</b> da descrição. Avisar é Observer. Trocar o algoritmo é Strategy. Restaurar é Memento. Montar por etapas é Builder. Simplificar é Facade. Converter é Adapter.</p>`,
ex:{t:`<p>Um sistema calcula frete com <code>if (tipo == "correio") ... else if (tipo == "transportadora") ...</code>. A cada parceiro novo, a classe é alterada. Além disso, vários módulos precisam saber quando o frete muda. Que padrões usar?</p>`,
p:["<b>Primeiro problema: o que muda?</b> A regra de cálculo.",
"<b>Isole.</b> Crie a interface <code>Frete</code> com <code>calcula(pedido)</code> e uma classe por parceiro. O pedido recebe um <code>Frete</code> e o usa sem saber qual é: <b>Strategy</b>.",
"<b>Confira a troca.</b> Parceiro novo é classe nova. O código antigo não muda. É o princípio aberto e fechado.",
"<b>Segundo problema: o que muda?</b> A lista de interessados na mudança.",
"<b>Isole.</b> O pedido guarda uma lista de observadores e avisa todos quando o frete muda: <b>Observer</b>.",
"<b>Descarte os parecidos.</b> State não, porque o objeto não muda de comportamento sozinho. Mediator não, porque ninguém centraliza conversa entre pares."],
r:"Strategy para o cálculo e Observer para os avisos."},
conf:[["Builder","Facade","Builder separa a <b>construção</b> de um objeto complexo da sua representação. Facade só dá uma porta simples a um subsistema."],
["Composite","Decorator","Os dois se compõem com objetos do mesmo tipo. Composite tem vários filhos e forma árvore. Decorator embrulha um e acrescenta função."],
["Memento","Command","Memento guarda o estado, como uma foto. Command guarda a ação, e pode saber desfazê-la."],
["Factory Method","Builder","Factory decide <b>qual</b> objeto criar. Builder decide <b>como montar</b> um objeto cheio de partes."]],
casos:`<ul><li><b>Definição certa, nome trocado.</b> É a forma mais comum de item errado. Julgue a categoria e a definição em separado.</li>
<li><b>MVC é GoF?</b> Não está entre os 23. É um padrão de arquitetura que usa Observer, Strategy e Composite.</li>
<li><b>Injeção de dependência</b> também não é GoF. É uma técnica para receber pronto o que a classe usaria.</li></ul>`,
reais:[["bacen24","91","Acertava as categorias de Abstract Factory e Facade e depois dava ao Facade a definição do Builder. Errado."],
["bacen24","92","Definia o Composite com a função do Decorator. A parte do Memento estava certa, mas não salva o item. Errado."],
["tcepe26","66","Avisar dependentes sem conhecer as classes concretas: Observer."]],
lig:["eng-uml","eng-arq","eng-cod"]});

A("eng-web",{
fig:[fig(216,"O caminho de um clique. Cada parada pode responder antes da próxima e poupar trabalho.",
  c(6,20,80,44,"navegador\ncache local",""),s(86,42,102,42),c(102,20,70,44,"CDN\nestáticos","g"),s(172,42,188,42),c(188,14,82,56,"proxy\nreverso\nTLS","a"),
  s(214,70,150,104),s(229,70,229,104),s(246,70,310,104),c(106,104,78,36,"app 1","o"),c(190,104,78,36,"app 2","o"),c(274,104,78,36,"app 3","o"),
  s(150,140,196,166),s(229,140,229,166),s(310,140,300,166),c(150,166,90,36,"cache\nem memória","g"),bd(262,162,80,44,"banco","" ),s(240,184,262,184))],
porque:`<p>A web foi feita para ser <b>sem memória</b> e cheia de intermediários. O pedido traz tudo o que é preciso, então qualquer parada pode responder.</p>
<ul><li><b>Por que HTTP/2 foi criado?</b> No HTTP/1.1, cada conexão entrega uma resposta por vez, na ordem. Uma lenta segura as outras. O HTTP/2 corta tudo em quadros numerados e mistura várias respostas na mesma conexão.</li>
<li><b>Por que o HTTP/3 largou o TCP?</b> O TCP garante a ordem do fluxo inteiro. Se um pacote some, todas as respostas esperam. O QUIC controla cada fluxo em separado.</li>
<li><b>Por que há cache em tantos lugares?</b> A resposta mais rápida é a que não precisa ser feita. O custo é decidir quando ela envelheceu.</li></ul>`,
ex:{t:`<p>Um site tem 1.000 requisições por segundo. 60% são imagens que a CDN atende. Das restantes, o cache em memória resolve 75%. Cada servidor aguenta 150 requisições por segundo. Quantos servidores são precisos, com um de folga? Quanto chega ao banco?</p>`,
p:["<b>Passa da CDN.</b> 40% de 1.000 = 400 por segundo. Elas chegam à aplicação.",
"<b>Servidores.</b> 400 ÷ 150 = 2,67. Arredonde para cima: 3. Com um de folga, 4.",
"<b>Por que não 3?</b> Se um cair, ficam 2, que aguentam 300. Não basta.",
"<b>Chega ao banco.</b> O cache resolve 75% de 400. Sobram 25%: 100 por segundo.",
"<b>E se o cache cair?</b> O banco passa a receber 400 de uma vez, quatro vezes mais. Por isso o cache também precisa de réplica, e as chaves não devem vencer todas juntas."],
r:"4 servidores e 100 consultas por segundo no banco."},
conf:[["Proxy direto","Proxy reverso","O direto fala em nome do <b>cliente</b> e fica na rede dele. O reverso fala em nome do <b>servidor</b>."],
["Ativo-passivo","Ativo-ativo","No primeiro, o reserva só assume se o principal falhar. No segundo, todos trabalham o tempo todo."],
["HTTP/1.1","HTTP/2","O 1.1 já tem conexão persistente. O que o 2 acrescenta é a multiplexação: várias ao mesmo tempo na mesma conexão."],
["no-cache","no-store","no-cache pode guardar, mas revalida antes de usar. no-store não guarda."]],
casos:`<ul><li><b>HTTP/2 exige TLS?</b> A especificação permite sem. Os navegadores só o usam com TLS.</li>
<li><b>Balanceador que cai.</b> Ele vira ponto único de falha. A solução é ter dois, com um IP virtual que passa de um para o outro.</li>
<li><b>Sticky session.</b> Prender o cliente a um servidor funciona até o servidor cair. Sessão em cache compartilhado aguenta a queda.</li></ul>`,
reais:[["bacen24","73","Descrevia o controlador que só entra no ar quando o principal falha: ativo-passivo. Certo."],
["bacen24","74","Trocava as versões: dava ao HTTP/1 o atendimento simultâneo que é do HTTP/2. Errado."]],
lig:["eng-api","inf-osi","inf-ha"]});

A("eng-devops",{
fig:[fig(200,"Onde cada prática para. A única diferença entre entrega e implantação contínua é o botão.",
  c(6,30,62,44,"commit",""),s(68,52,80,52),c(80,30,58,44,"build",""),s(138,52,150,52),c(150,30,62,44,"testes e\nSAST",""),s(212,52,224,52),c(224,30,60,44,"DAST em\nhomolog.",""),s(284,52,296,52),c(296,30,60,44,"produção","o"),
  p("M8 100H210","a"),t(108,90,"integração contínua"),p("M8 134H284","g"),t(146,124,"entrega contínua: pronta, alguém aprova"),p("M8 168H354","o"),t(180,158,"implantação contínua: vai sozinha"),t(180,190,"quanto mais cedo o defeito aparece, menos ele custa","m"))],
porque:`<p>Desenvolvimento quer mudar. Operação quer estabilidade. Separados, um joga o problema para o outro. DevOps põe os dois no mesmo objetivo: <b>entregar mudança pequena, muitas vezes, com pouco risco</b>.</p>
<ul><li><b>Por que mudança pequena é mais segura?</b> Se algo quebra, há poucas linhas suspeitas, e voltar atrás é fácil.</li>
<li><b>Por que integrar todo dia?</b> Duas pessoas que ficam um mês separadas criam um conflito enorme. As que se juntam todo dia criam conflitos pequenos.</li>
<li><b>Por que segurança à esquerda?</b> A falha achada na revisão custa uma correção. A mesma falha em produção custa correção, incidente e confiança.</li></ul>`,
ex:{t:`<p>Você está na branch <code>nova-tela</code>, criada de um ponto antigo da <code>main</code>. A <code>main</code> ganhou 3 commits, e você tem 2. Compare <code>git merge main</code> com <code>git rebase main</code>. Depois, desfaça um commit que já foi enviado para a <code>main</code>.</p>`,
p:["<b>Merge.</b> Cria um commit novo com dois pais. Seus 2 commits continuam com o mesmo hash. O histórico mostra a bifurcação.",
"<b>Rebase.</b> Pega seus 2 commits e os refaz em cima do último da main. O histórico fica reto, mas os 2 ganham <b>hash novo</b>.",
"<b>Regra de ouro.</b> Não faça rebase do que outros já baixaram. Os commits deles deixariam de existir no histórico oficial.",
"<b>Desfazer commit público.</b> <code>git revert &lt;hash&gt;</code>. Ele cria um commit com a mudança contrária e preserva o histórico.",
"<b>Por que não reset?</b> <code>git reset --hard</code> apaga do histórico local. Para publicar, seria preciso forçar o envio, e isso atropela os colegas."],
r:"Merge preserva, rebase reescreve. Em branch compartilhada, revert."},
conf:[["Entrega contínua","Implantação contínua","Na entrega, a versão está sempre pronta, e publicar é decisão. Na implantação, passou nos testes, foi."],
["SAST","DAST","SAST lê o código parado e aponta a linha. DAST ataca o sistema rodando e não vê o código."],
["git fetch","git pull","fetch só baixa. pull baixa e já integra."],
["Blue-green","Canary","Blue-green troca todo mundo de uma vez entre dois ambientes. Canary começa com poucos usuários."]],
casos:`<ul><li><b>DevSecOps é DevOps?</b> Um item que põe segurança como princípio <b>básico</b> de DevOps pode ser dado como errado, porque isso define o DevSecOps. Observe o nome usado.</li>
<li><b>Esteira verde não é sistema bom.</b> Ela só garante o que os testes verificam.</li>
<li><b>Banco de dados.</b> Blue-green com mudança de esquema exige que as duas versões convivam com o banco. Faça a mudança em etapas: acrescente, migre, e só depois remova.</li></ul>`,
reais:[["bacen24","76","Ferramentas DAST com base nas recomendações da OWASP em DevSecOps. Certo."],
["bacen24","77","Punha segurança em todo o ciclo entre os princípios básicos de DevOps. O gabarito foi errado: essa é a marca do DevSecOps."],
["tcepe26","67","Merge, rebase, fetch e pull. É o exemplo desta aula."],
["tcepe26","68","Entrega contra implantação contínua: a diferença é a decisão de publicar."]],
fon:[["Métricas de entrega do DORA","https://dora.dev/guides/dora-metrics-four-keys/","Hoje são cinco métricas: a quinta é a taxa de retrabalho de implantação"]],
lig:["eng-test","inf-obs","inf-k8s"]});

A("eng-ux",{
fig:[fig(208,"UX é a jornada inteira. UI é o que se vê e se toca. A boa tela em uma jornada ruim ainda é experiência ruim.",
  c(6,24,348,120,"","a"),t(180,40,"UX: consegui o que vim fazer?","n"),c(16,56,74,76,"descobrir\no serviço",""),c(98,56,74,76,"entender\no caminho",""),c(180,50,90,88,"","g"),t(225,66,"UI","n"),t(225,102,"botões,\ncores,\ntexto"),c(278,56,68,76,"receber\ne resolver",""),
  t(180,166,"pesquisa e jornada antes, suporte e resultado depois","m"),t(180,190,"UI está dentro da UX, e não ao lado","n"))],
porque:`<p>Design de interface não é enfeite. Cada escolha reduz ou aumenta <b>o esforço de pensar</b>.</p>
<ul><li><b>Por que reconhecer é melhor que lembrar?</b> Mostrar as opções custa um olhar. Exigir que a pessoa lembre de um código custa memória e erro.</li>
<li><b>Por que prevenir vale mais que avisar?</b> Um calendário que não deixa escolher data passada evita a mensagem de erro.</li></ul>
<p>Em <b>registro distribuído</b>, a pergunta central é outra: como várias partes que não confiam umas nas outras mantêm o mesmo livro? Cada uma guarda uma cópia, um mecanismo de consenso decide o que entra, e o encadeamento por hash denuncia alteração. A chave assimétrica aparece só para assinar as transações. Ela é uma peça, e não a tecnologia inteira.</p>`,
ex:{t:`<p>Uma cadeia tem os blocos 1, 2 e 3. Alguém altera uma transação do bloco 1. Mostre por que a fraude aparece e o que faltaria para escondê-la.</p>`,
p:["<b>Conteúdo muda, hash muda.</b> O hash do bloco 1 deixa de ser A e passa a ser A'.",
"<b>Bloco 2 denuncia.</b> Ele guarda \"anterior: A\". O bloco 1 agora dá A'. Não bate.",
"<b>Corrigir o bloco 2.</b> Se o fraudador troca para A', o hash do bloco 2 também muda, e o bloco 3 denuncia.",
"<b>Refazer tudo.</b> Ele teria de recalcular todos os blocos seguintes. Em prova de trabalho, cada um custa muita computação.",
"<b>E as outras cópias?</b> A rede segue a cadeia aceita pelo consenso. Ele precisaria da maioria do poder de validação."],
r:"O encadeamento torna a alteração visível, e o consenso a torna cara. Nada disso esconde os dados: integridade não é sigilo."},
conf:[["DLT","Blockchain","DLT é o gênero: registro distribuído. Blockchain é a espécie que organiza em blocos encadeados."],
["Wireframe","Protótipo","Wireframe é o rascunho da tela. Protótipo simula o uso, com clique."],
["Avaliação heurística","Teste de usabilidade","Na primeira, especialistas conferem princípios. No segundo, usuários tentam cumprir tarefas."],
["Usabilidade","Acessibilidade","Usabilidade é ser fácil de usar. Acessibilidade é poder ser usado por pessoas com deficiência."]],
casos:`<ul><li><b>Aparência e interatividade ou estabilidade da interação.</b> A prova ligou a primeira a UI e a segunda a UX. Quando o pedido fala do que se vê, é UI. Quando fala do que se sente ao usar, UX.</li>
<li><b>Contrato inteligente.</b> É código que roda na rede. Se tiver defeito, o defeito é executado com fidelidade.</li>
<li><b>Direito de apagar.</b> Registro imutável e LGPD entram em choque. A saída comum é guardar o dado pessoal fora da cadeia e registrar só o hash.</li></ul>`,
reais:[["bacen24","88","Dois pedidos para classificar em UI e UX. Certo."],
["bacen24","93","Definia DLT como tecnologia de chave assimétrica. A chave é usada, mas a definição é registro distribuído. Errado."]],
fon:[["WCAG, página do W3C","https://www.w3.org/WAI/standards-guidelines/wcag/","A versão recomendada é a 2.2. A 3.0 ainda é rascunho"]],
lig:["seg-cri","eng-req"]});

A("eng-req",{
fig:[fig(196,"As quatro atividades formam uma volta, e não uma fila. A gerência acompanha todas.",
  c(16,22,104,44,"Elicitação\ndescobrir","a"),s(120,44,240,44),c(240,22,104,44,"Análise\nresolver conflito","a"),s(292,66,292,116),c(240,116,104,44,"Especificação\nescrever","a"),s(240,138,120,138),c(16,116,104,44,"Validação\nconferir","a"),s(68,116,68,66),
  t(180,84,"Gerência de requisitos","n"),t(180,102,"mudança e rastreio","m"),t(180,184,"dúvida na validação leva de volta à conversa","m"))],
porque:`<p>Requisito errado é o defeito mais caro que existe, porque tudo depois dele é construído certo sobre a coisa errada.</p>
<ul><li><b>Por que não basta perguntar?</b> As pessoas contam o que lembram e pulam o que acham óbvio. Por isso se observa o trabalho e se mostra protótipo.</li>
<li><b>Por que exigir número?</b> "Rápido" para o usuário é 1 segundo. Para o desenvolvedor, 10. O número acaba com a briga antes de ela começar.</li>
<li><b>Por que rastrear?</b> Quando a lei muda, você precisa saber que telas, códigos e testes dependem dela.</li></ul>`,
ex:{t:`<p>O gestor diz: "Quero um sistema seguro e fácil, que mande aviso quando o processo andar." Transforme em requisitos que possam ser testados e classifique cada um.</p>`,
p:["<b>Separe as ideias.</b> São três: segurança, facilidade e aviso.",
"<b>Aviso.</b> É algo que o sistema faz. Funcional: \"Enviar e-mail ao interessado em até 5 minutos após cada mudança de fase.\" O prazo embutido é uma restrição de desempenho.",
"<b>Seguro.</b> Pergunte: contra o quê? \"Exigir dois fatores para servidores\" é funcional na forma, derivado de um requisito de segurança. \"Guardar registro de acesso por 5 anos\" vem de norma: não funcional externo.",
"<b>Fácil.</b> Meça: \"9 em cada 10 usuários novos concluem a consulta em até 2 minutos, sem ajuda.\" Não funcional de produto, usabilidade.",
"<b>Teste o conjunto.</b> Consigo escrever um caso de teste para cada um? Sim. Então dá para aceitar ou recusar a entrega."],
r:"Um desejo virou três requisitos com medida, cada um com teste possível."},
conf:[["Validação","Verificação","Validação: é isto que o cliente precisa? Verificação: está conforme o que foi escrito?"],
["Requisito","Regra de negócio","A regra existe mesmo sem sistema. O requisito diz o que o sistema faz com ela."],
["Questionário","Entrevista","Muita gente espalhada e resposta que vira número: questionário. Poucas pessoas e assunto profundo: entrevista."],
["Ambiguidade","Incompletude","Ambíguo tem duas leituras. Incompleto deixa um caso sem resposta."]],
casos:`<ul><li><b>Não funcional que vira funcional.</b> "O sistema deve ser seguro" acaba gerando tela de login. A origem é não funcional, e a consequência é funcional. Classifique o que está escrito.</li>
<li><b>Conflito entre áreas.</b> Jurídico quer guardar tudo, e a LGPD manda guardar o necessário. Isso se resolve na análise e negociação, e não na programação.</li>
<li><b>História de usuário não é especificação completa.</b> Ela é um lembrete de conversa. Sem critério de aceitação, não está pronta.</li></ul>`,
reais:[["dataprev26","54 e 55","A primeira distinguia as atividades. A segunda descrevia muitos usuários dispersos e dados quantificáveis: questionário."],
["tcepe26","63","Requisito não funcional precisa de métrica verificável, como tempo e disponibilidade."],
["stntd24","41, 46, 47, 48, 49 e 50","A FGV dedicou seis questões ao assunto. É um tema forte dessa banca, mesmo sem ter caído no BACEN de 2024."]],
lig:["eng-uml","eng-agil","ges-bpm"]});

A("eng-uml",{
fig:[fig(250,"As setas da UML. Olhe duas coisas: a linha (cheia ou tracejada) e a ponta.",
  t(12,22,"Herança","i n"),p("M120 22H300"),'<path class="c" d="M300 14L316 22L300 30Z"/>',t(340,22,"mãe"),
  t(12,58,"Realização","i n"),p("M120 58H300","d"),'<path class="c" d="M300 50L316 58L300 66Z"/>',t(340,58,"interf."),
  t(12,94,"Dependência","i n"),p("M120 94H314","d"),p("M304 87L316 94L304 101"),t(340,94,"usado"),
  t(12,130,"Associação","i n"),p("M120 130H316"),t(340,130,"outra"),
  t(12,166,"Agregação","i n"),p("M120 166H292"),'<path class="c" d="M292 166L304 159L316 166L304 173Z"/>',t(340,166,"todo"),
  t(12,202,"Composição","i n"),p("M120 202H292"),'<path class="c che" d="M292 202L304 195L316 202L304 209Z"/>',t(340,202,"todo"),
  t(180,236,"losango preenchido: a parte não vive sem o todo","m"))],
porque:`<p>Orientação a objetos tenta manter junto o que muda junto. O dado e a regra que cuida dele ficam na mesma caixa.</p>
<ul><li><b>Por que encapsular?</b> Se qualquer um altera o saldo, qualquer um pode errar. Se só o método <code>sacar</code> altera, a regra fica em um lugar.</li>
<li><b>Por que polimorfismo?</b> Para não perguntar o tipo. Em vez de <code>if (é PJ)</code>, você pede <code>conta.tarifa()</code>, e cada uma sabe a sua.</li>
<li><b>Por que preferir composição a herança?</b> Herança amarra a filha a tudo o que a mãe faz, para sempre. Composição permite trocar a peça.</li></ul>`,
ex:{t:`<p>"Um concurso tem uma ou mais provas. Uma prova pertence a um único concurso e não existe sem ele. Um candidato pode fazer várias inscrições, e cada inscrição é de um candidato e de um concurso. Há candidato comum e candidato com atendimento especial." Monte o diagrama de classes.</p>`,
p:["<b>Liste os substantivos.</b> Concurso, Prova, Candidato, Inscrição, CandidatoEspecial.",
"<b>Concurso e Prova.</b> A prova não existe sem o concurso: composição. Losango cheio no Concurso. Multiplicidade 1 do lado do Concurso e 1..* do lado da Prova.",
"<b>Candidato e Inscrição.</b> Associação. 1 do lado do Candidato e 0..* do lado da Inscrição.",
"<b>Concurso e Inscrição.</b> Também 1 para 0..*. A Inscrição resolve o muitos para muitos entre candidatos e concursos.",
"<b>CandidatoEspecial.</b> É um Candidato? Sim: herança, com o triângulo apontando para Candidato.",
"<b>Desconfie da herança.</b> Se o atendimento especial pode mudar de um concurso para outro, ele é atributo da Inscrição, e não um tipo de pessoa."],
r:"Composição, duas associações 1 para muitos e, talvez, uma herança. A última pergunta é a que separa quem decora de quem modela."},
conf:[["include","extend","include é obrigatório, e a seta vai do base para o incluído. extend é opcional, e a seta vai de quem estende para o base."],
["Agregação","Composição","Apague o todo. Se a parte continua fazendo sentido, é agregação."],
["Classe abstrata","Interface","Abstrata pode guardar estado e construtor. Interface define contrato, e uma classe pode implementar várias."],
["Diagrama de atividades","Máquina de estados","Atividades: o fluxo do que se faz. Estados: as situações de <b>um</b> objeto e o que o faz mudar."]],
casos:`<ul><li><b>Quadrado herda de retângulo?</b> Em matemática, sim. Em código, mudar só a largura do quadrado quebra o que se espera de um retângulo. Fere a substituição de Liskov.</li>
<li><b>Multiplicidade lida ao contrário.</b> O número perto da classe B diz quantos B se ligam a <b>um</b> A.</li>
<li><b>Ator não é pessoa.</b> Outro sistema ou um relógio também pode ser ator em caso de uso.</li></ul>`,
reais:[["crosp25","86 e 87","Trocava os diagramas. O 86 dizia que o de classes mostra servidores: isso é <b>implantação</b>. O 87 dizia que o de componentes mostra tabelas: isso é modelo de dados. Os dois errados."],
["dperj14","59 e 60","Partes do sistema com interfaces oferecidas e exigidas: diagrama de <b>componentes</b> (B). O que o de classes define: atributos e métodos (C)."],
["tcees23","72 e 73","A 72 pedia o diagrama que estende a UML com estereótipos: o de <b>perfil</b> (A). A 73 era de Processo Unificado: as fases em que o esforço de análise e construção se concentra são Elaboração e Construção (B)."],
["bacen13","72","Chamava a UML de metodologia. Ela é linguagem: diz como desenhar, e não em que ordem trabalhar. Errado."],
["crefito21","111-115","Associação pode ligar três classes ao mesmo tempo, a ternária. O item que negava isso estava errado."]],
fon:[["Especificação da UML na OMG","https://www.omg.org/spec/UML/","A versão formal é a 2.5.1, de dezembro de 2017"]],
lig:["eng-gof","eng-req","eng-arq"]});

A("eng-arq",{
fig:[fig(232,"Saga por orquestração. Se o estoque falha, ninguém desfaz o banco dos outros. Cada serviço executa uma <b>compensação</b>.",
  c(118,6,124,32,"Orquestrador","g"),s(140,38,62,70,"","o"),s(180,38,180,70,"","o"),s(220,38,298,70,"","b"),
  c(12,70,100,40,"Pedido\ncriado","o"),c(130,70,100,40,"Pagamento\naprovado","o"),c(248,70,100,40,"Estoque\nfaltou","b"),
  bd(30,122,64,36,"banco",""),bd(148,122,64,36,"banco",""),bd(266,122,64,36,"banco",""),
  c(12,180,100,40,"2. cancela\no pedido","a"),c(130,180,100,40,"1. estorna\no valor","a"),s(248,200,230,200,"","a"),s(130,200,112,200,"","a"),t(300,200,"compensar\nna volta"))],
porque:`<p>Arquitetura é o conjunto de decisões <b>caras de mudar depois</b>. Não há estilo melhor, há troca: o que ganho e o que passo a pagar.</p>
<ul><li><b>O que o microsserviço compra?</b> Publicar uma parte sem as outras, e escalar só a parte cheia.</li>
<li><b>O que ele cobra?</b> A chamada que era na memória agora passa pela rede. Pode demorar, falhar ou chegar duas vezes.</li>
<li><b>Por que cada um com seu banco?</b> Se dois serviços leem a mesma tabela, mudar uma coluna quebra os dois. Eles voltam a ser um só, com as desvantagens da rede.</li>
<li><b>Por que publicar evento em vez de chamar?</b> Quem publica não precisa saber quem ouve nem esperar resposta. Entra um interessado novo, e o produtor não muda.</li></ul>`,
ex:{t:`<p>O serviço A depende em série de B, C e D. Cada um dos quatro fica disponível 99,9% do tempo. Qual é a disponibilidade para o usuário? Como o circuit breaker e a fila ajudam?</p>`,
p:["<b>Em série, multiplica.</b> 0,999⁴ ≈ 0,996, ou 99,6%.",
"<b>Traduza em horas.</b> 0,4% de um ano dá cerca de 35 horas fora do ar. Cada um sozinho daria menos de 9.",
"<b>Circuit breaker.</b> Se D está fora, A para de insistir e responde sem aquela parte. A falha de D vira um recurso a menos, e não um erro na tela.",
"<b>Fila.</b> Se a chamada a C não precisa de resposta na hora, A grava a mensagem e segue. C pode cair e processar depois.",
"<b>Nova conta.</b> Se só B continua obrigatório, a disponibilidade vira 0,999² ≈ 99,8%."],
r:"99,6% com tudo em série e 99,8% quando duas dependências deixam de travar o fluxo."},
conf:[["SOA","Microsserviços","SOA pensa a empresa inteira, com reuso e, muitas vezes, barramento. Microsserviço pensa um produto, com serviços autônomos e comunicação simples."],
["Fila","Tópico","Na fila, um consumidor leva a mensagem. No tópico, todos os assinantes recebem cópia."],
["Orquestração","Coreografia","Orquestração tem maestro. Na coreografia, cada um reage ao evento do outro."],
["Tier","Layer","Layer é divisão lógica do código. Tier é divisão física, em máquinas."]],
casos:`<ul><li><b>Monólito distribuído.</b> Serviços que só funcionam se publicados juntos têm os custos dos dois mundos.</li>
<li><b>Consistência eventual.</b> O usuário paga e a tela ainda mostra "pendente". Não é defeito: é a escolha. A interface precisa contar isso.</li>
<li><b>Publicar e assinar garante entrega?</b> Depende do broker. O padrão em si promete desacoplamento, e não confirmação de cada consumidor.</li></ul>`,
reais:[["tcepe26","64","Vantagens e custos dos microsserviços diante do monólito, com destaque para a implantação independente."],
["stninf24","70","Publicar e assinar: o produtor não espera pedido nem confirmação de cada consumidor."],
["dataprev26","58","Tratava de SOA e barramento. A questão foi anulada, mas o tema é o do primeiro par acima."]],
lig:["eng-api","inf-k8s","bd-tra"]});

})();
