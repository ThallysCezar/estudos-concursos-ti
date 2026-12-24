/* AULAS ACRESCENTADAS NA REVISÃO DE 24/12/2026: Engenharia de Software.
   Cada assunto junta aqui o texto-base (T), a porta de entrada (I), a aula (A) e o jogo (J).
   c: "B" está no programa do BACEN de 2024. "F" ficou fora dele, mas cai nas provas da FGV. */
(function(){var fig=Fg.fig,c=Fg.c,s=Fg.s,t=Fg.t,o=Fg.o,p=Fg.p;

/* ---------- algoritmos e estruturas de dados ---------- */
T("eng-alg","eng","Algoritmos e estruturas de dados","F",1,
"Pilha, fila, lista, árvore, grafo, hash, ordenação, busca e notação O: o que cada um faz e quanto custa.",
`<h4>Estruturas lineares</h4><table><tr><th>Estrutura</th><th>Regra</th><th>Uso típico</th></tr>
<tr><td>Vetor (array)</td><td>Posições vizinhas na memória. Acesso direto pelo índice</td><td>Tabela, busca binária</td></tr>
<tr><td>Lista encadeada</td><td>Cada nó aponta para o próximo. Sem acesso direto</td><td>Inserir e remover muito</td></tr>
<tr><td>Pilha (LIFO)</td><td>O último que entra é o primeiro que sai: push e pop</td><td>Desfazer, chamadas de função, parênteses</td></tr>
<tr><td>Fila (FIFO)</td><td>O primeiro que entra é o primeiro que sai</td><td>Impressão, mensagens</td></tr>
<tr><td>Tabela hash</td><td>Uma função transforma a chave em posição</td><td>Dicionário, cache, índice por igualdade</td></tr></table>
<h4>Árvores</h4><table><tr><th>Tipo</th><th>Marca</th></tr>
<tr><td>Binária</td><td>No máximo dois filhos por nó</td></tr><tr><td>Binária de busca</td><td>Menores à esquerda, maiores à direita</td></tr>
<tr><td>AVL</td><td>As alturas dos dois lados de cada nó diferem no máximo em 1. Rotações corrigem</td></tr><tr><td>Rubro-negra</td><td>Balanceamento mais frouxo, menos rotações</td></tr>
<tr><td>B e B+</td><td>Muitos filhos por nó, feita para disco. Na B+, os dados ficam só nas folhas, ligadas entre si</td></tr><tr><td>Heap</td><td>O pai é maior (ou menor) que os filhos. Base da fila de prioridade</td></tr></table>
<h4>Percursos em árvore binária</h4><ul><li><b>Pré-ordem:</b> raiz, esquerda, direita.</li><li><b>Em ordem:</b> esquerda, raiz, direita. Na árvore de busca, sai <b>tudo ordenado</b>.</li><li><b>Pós-ordem:</b> esquerda, direita, raiz. Serve para apagar a árvore.</li></ul>
<h4>Grafos</h4><p>Vértices ligados por arestas. <b>Busca em largura (BFS)</b> usa fila e acha o caminho com menos arestas. <b>Busca em profundidade (DFS)</b> usa pilha ou recursão. <b>Dijkstra</b> acha o menor caminho com pesos que não sejam negativos. <b>Kruskal</b> e <b>Prim</b> acham a árvore geradora mínima.</p>
<h4>Quanto custa cada operação</h4><table><tr><th>Operação</th><th>Caso médio</th><th>Pior caso</th></tr>
<tr><td>Ler vetor pelo índice</td><td>O(1)</td><td>O(1)</td></tr><tr><td>Busca sequencial</td><td>O(n)</td><td>O(n)</td></tr><tr><td>Busca binária (exige ordenação)</td><td>O(log n)</td><td>O(log n)</td></tr>
<tr><td>Busca em hash</td><td>O(1)</td><td>O(n), com muitas colisões</td></tr><tr><td>Busca em árvore de busca comum</td><td>O(log n)</td><td>O(n), se virar uma linha</td></tr><tr><td>Busca em AVL</td><td>O(log n)</td><td>O(log n)</td></tr></table>
<h4>Ordenação</h4><table><tr><th>Algoritmo</th><th>Ideia</th><th>Médio</th><th>Pior</th><th>Estável?</th></tr>
<tr><td>Bolha</td><td>Troca vizinhos fora de ordem</td><td>O(n²)</td><td>O(n²)</td><td>Sim</td></tr><tr><td>Inserção</td><td>Encaixa cada um na parte já ordenada, como cartas na mão</td><td>O(n²)</td><td>O(n²)</td><td>Sim</td></tr>
<tr><td>Seleção</td><td>Procura o menor e põe na frente</td><td>O(n²)</td><td>O(n²)</td><td>Não, na versão comum</td></tr><tr><td>Merge sort</td><td>Divide, ordena as metades e intercala</td><td>O(n log n)</td><td>O(n log n)</td><td>Sim</td></tr>
<tr><td>Quicksort</td><td>Escolhe um pivô e separa menores e maiores</td><td>O(n log n)</td><td>O(n²)</td><td>Não</td></tr><tr><td>Heapsort</td><td>Usa um heap para tirar o maior</td><td>O(n log n)</td><td>O(n log n)</td><td>Não</td></tr></table>
<p>Estável é o que mantém a ordem original entre valores iguais. Bolha com verificação de troca e inserção fazem O(n) quando os dados já estão ordenados.</p>
<h4>Colisão no hash</h4><p>Duas chaves caem na mesma posição. No <b>encadeamento</b>, cada posição guarda uma lista. No <b>endereçamento aberto</b>, procura-se outra posição livre.</p>
<h4>Recursão</h4><p>A função chama a si mesma. Precisa de um <b>caso base</b>, que para, e de um passo que se aproxima dele. Sem caso base, a pilha estoura.</p>
<pre>def fatorial(n):
    if n <= 1:                    # caso base
        return 1
    return n * fatorial(n - 1)    # passo</pre>`,
["Busca binária em vetor desordenado: não funciona.","O pior caso do quicksort é O(n²), e não O(n log n).","A fila é FIFO e a pilha é LIFO. O item troca as siglas.","Nem toda árvore binária é de busca, e nem toda árvore de busca é balanceada.","Hash é ótimo para igualdade e ruim para intervalo e ordenação."],
[["Pilha ou fila: desfazer a última ação?","Pilha. O último que entrou sai primeiro."],["O que a busca binária exige?","Dados ordenados e acesso direto pela posição."],["Que percurso devolve a árvore de busca ordenada?","Em ordem: esquerda, raiz, direita."],["Pior caso do quicksort?","O(n²), quando o pivô divide muito mal."],["Que busca em grafo usa fila?","A busca em largura."],["O que a AVL garante?","Diferença de altura de no máximo 1 entre os lados de cada nó."],["O que é ordenação estável?","A que mantém a ordem original entre valores iguais."],["Quantas comparações, no máximo, para achar um item entre 1.000 ordenados?","10, porque 2 elevado a 10 é 1.024."]],
[["A busca binária exige que os dados estejam ordenados.",true,"Ela descarta metade a cada passo com base na ordem. Sem ordem, não há como saber que metade descartar."],
["Em uma fila, o último elemento inserido é o primeiro a sair.",false,"Isso é a pilha, LIFO. Na fila, o primeiro que entra é o primeiro que sai."],
["O quicksort tem pior caso O(n log n).",false,"O pior caso é O(n²), com pivôs ruins. O caso médio é O(n log n)."],
["Empilham-se 1, 2 e 3, nessa ordem. Faz-se um pop e empilha-se 4. Que sequência sai se a pilha for esvaziada?",["4, 2, 1","1, 2, 4","4, 3, 2, 1","3, 2, 1, 4","2, 1, 4"],0,"O primeiro pop tira o 3. Ficam 1 e 2, e entra o 4. Esvaziando, saem 4, 2 e 1."],
["Os valores 50, 30, 70, 20, 40 entram, nessa ordem, em uma árvore binária de busca vazia. Qual é o percurso em pré-ordem?",["50, 30, 20, 40, 70","20, 30, 40, 50, 70","20, 40, 30, 70, 50","50, 30, 70, 20, 40","70, 50, 40, 30, 20"],0,"Pré-ordem é raiz, esquerda e direita: 50, depois 30 com 20 e 40, depois 70. A opção B é em ordem, a C é pós-ordem e a D é por nível."],
["Um sistema precisa achar um cadastro pelo CPF o mais rápido possível, sem listar em ordem. Qual estrutura é a mais indicada?",["Tabela hash","Pilha","Lista encadeada","Árvore geradora mínima","Vetor desordenado com busca sequencial"],0,"Igualdade por chave é o caso ideal do hash: O(1) em média. Se fosse preciso listar em ordem ou por faixa, seria uma árvore."],
["Em um grafo sem pesos, a busca em largura encontra o caminho com menos arestas entre dois vértices.",true,"Ela visita primeiro todos os vizinhos a uma aresta, depois os que estão a duas, e assim por diante."]]);
I("eng-alg",`<p>Você procura um nome em uma lista telefônica de mil páginas. Se olhar página por página, pode levar mil passos. Se abrir no meio, ver se o nome vem antes ou depois e repetir na metade certa, acha em dez. O nome é o mesmo, a lista também. O que mudou foi o <b>algoritmo</b>, a receita de passos.</p>
<p>A <b>estrutura de dados</b> é o jeito de guardar as coisas para que a receita funcione. Pratos empilhados: você tira o de cima. Fila do banco: quem chegou primeiro sai primeiro. Escolher bem a estrutura decide se o programa responde em um segundo ou em uma hora.</p>`,
[["Algoritmo","Sequência finita de passos para resolver um problema."],["Notação O","O quanto o trabalho cresce quando os dados crescem."],["Nó","Cada elemento de uma lista ou árvore."],["Recursão","Função que chama a si mesma com um problema menor."],["Colisão","Duas chaves que caem na mesma posição do hash."]],
["Pilha: último a entrar, primeiro a sair. Fila: primeiro a entrar, primeiro a sair.","Busca binária: dados ordenados e O(log n).","Em ordem, a árvore de busca sai ordenada.","Quicksort: O(n log n) em média e O(n²) no pior caso. Merge sort: sempre O(n log n).","Hash para igualdade. Árvore B+ para intervalo."]);
A("eng-alg",{
fig:[fig(212,"A mesma árvore de busca, com três percursos. O percurso em ordem devolve os números ordenados.",
 s(170,40,104,72,"","n"),s(190,40,256,72,"","n"),s(86,96,56,126,"","n"),s(104,96,134,126,"","n"),
 o(180,30,20,"a","50"),o(95,82,20,"","30"),o(265,82,20,"","70"),o(48,138,20,"","20"),o(142,138,20,"","40"),
 t(180,178,"pré-ordem: 50 30 20 40 70","m"),t(180,196,"em ordem: 20 30 40 50 70   , pós-ordem: 20 40 30 70 50","m")),
 fig(190,"O trabalho quando os dados crescem. Com 1.000 itens, a diferença entre as curvas é de 10 passos para 1 milhão.",
 s(40,160,340,160),s(40,160,40,14),p("M40 156Q120 140 330 134","o"),p("M40 160L320 62","a"),p("M40 160Q110 150 150 20","b"),
 t(334,124,"O(log n)","f"),t(330,52,"O(n)","f"),t(160,26,"O(n²)","i"),t(190,178,"quantidade de dados","m"),t(48,10,"passos","i m"))],
porque:`<p>Quase tudo neste assunto sai de uma pergunta: <b>quantos itens eu consigo descartar a cada passo?</b></p>
<ul><li><b>Por que a busca binária é tão rápida?</b> Cada comparação elimina metade. De 1.000 itens, sobram 500, 250, 125... Em 10 passos, acabou.</li>
<li><b>Por que balancear a árvore?</b> Inserir 1, 2, 3, 4, 5 em ordem cria uma linha, e a árvore vira lista. O balanceamento mantém a altura baixa.</li>
<li><b>Por que banco de dados usa árvore B, e não binária?</b> Cada leitura do disco traz um bloco inteiro. Um nó com centenas de filhos aproveita o bloco, e a árvore fica com três ou quatro níveis.</li>
<li><b>Por que a notação O ignora constantes?</b> Ela mede crescimento. Com muitos dados, n² perde para n log n por mais rápida que seja a máquina.</li></ul>`,
ex:{t:`<p>Quantas vezes a linha marcada executa quando n = 8? Qual é a complexidade?</p><pre>for (int i = 0; i &lt; n; i++)
    for (int j = 1; j &lt; n; j = j * 2)
        soma++;          // marcada</pre>`,
p:["<b>Laço de fora.</b> i vai de 0 a 7: 8 voltas.","<b>Laço de dentro.</b> j vale 1, 2 e 4. Em 8, a condição j &lt; 8 falha. São 3 voltas.","<b>Total.</b> 8 × 3 = 24.","<b>Generalize.</b> Quem dobra a cada volta chega a n em log₂ n passos. Quem soma 1 leva n passos.","<b>Laços aninhados se multiplicam.</b> n × log n."],
r:"24 execuções. Complexidade O(n log n). Se o j somasse 1, seria O(n²)."},
conf:[["Pilha","Fila","Pilha: sai o último. Fila: sai o primeiro."],["BFS","DFS","BFS vai por níveis e usa fila. DFS vai até o fundo e usa pilha."],["Árvore B","Árvore B+","Na B+, os dados ficam só nas folhas, que são ligadas. Isso acelera intervalo."],["Dijkstra","Kruskal","Dijkstra: menor caminho a partir de um ponto. Kruskal: ligar todos com o menor custo total."],["Caso médio","Pior caso","No quicksort, O(n log n) e O(n²). A prova pede um e oferece o outro."]],
casos:`<ul><li><b>Lista em ordem inversa.</b> É o pior caso da inserção e da bolha: cerca de n²/2 passos. O merge sort nem percebe.</li>
<li><b>Lista já ordenada.</b> A inserção faz O(n). O quicksort com pivô na primeira posição faz O(n²).</li>
<li><b>Remover de árvore de busca com dois filhos.</b> Troca-se o nó pelo menor da direita ou pelo maior da esquerda.</li>
<li><b>Fila com duas pilhas.</b> É possível: uma recebe, a outra entrega. Ao passar de uma para a outra, a ordem se inverte e vira FIFO.</li></ul>`,
reais:[["niteroi24","60","Lista em ordem inversa e ordenação por inserção. Cada elemento anda até o começo: O(n²)."],["tjrrinf24","47","Árvore é hierárquica, e não linear. Só a binária limita a dois filhos. Folha é o nó sem filhos."]],
lig:["eng-cod","bd-tra","inf-so"]});
J("eng-alg",{par:[[["Pilha","Último a entrar, primeiro a sair"],["Fila","Primeiro a entrar, primeiro a sair"],["Hash","Posição calculada pela chave"],["Grafo","Vértices e arestas"]],[["O(1)","Ler vetor pelo índice"],["O(log n)","Busca binária"],["O(n)","Busca sequencial"],["O(n²)","Bolha no pior caso"]]],
ord:[["Do crescimento mais lento ao mais rápido",["O(1)","O(log n)","O(n)","O(n log n)","O(n²)"]]],
lac:[["A busca em largura usa uma {fila}.",["pilha"],"Ela visita primeiro os vizinhos mais próximos."],["Toda recursão precisa de um {caso base}.",["laço infinito","vetor ordenado"],"É ele que faz a função parar."],["Na árvore B+, os dados ficam só nas {folhas}.",["raízes"],"Os nós de cima só guiam a busca."]]});

/* ---------- programação assíncrona, GRASP e transação distribuída ---------- */
T("eng-asy","eng","Programação assíncrona, mensageria, GRASP e transações distribuídas","B",1,
"async e await, threads, filas, Kafka e RabbitMQ, os nove padrões GRASP e como confirmar uma operação em vários bancos.",
`<h4>Quatro palavras parecidas</h4><table><tr><th>Termo</th><th>O que é</th></tr><tr><td>Concorrência</td><td>Várias tarefas em andamento, alternando. Cabe em um núcleo só</td></tr><tr><td>Paralelismo</td><td>Várias tarefas executando no mesmo instante. Exige mais de um núcleo</td></tr><tr><td>Assíncrono</td><td>Pede e segue trabalhando, sem esperar parado</td></tr><tr><td>Não bloqueante</td><td>A chamada retorna logo, mesmo sem o resultado pronto</td></tr></table>
<h4>async e await</h4><p>O <code>await</code> suspende <b>aquela função</b>, e não o programa. Enquanto a resposta não vem, o laço de eventos atende outras tarefas. Serve para espera de rede e disco. Conta pesada de processador não melhora com isso.</p>
<pre>import asyncio
async def busca(nome, seg):
    await asyncio.sleep(seg)      # simula uma chamada de rede
    return nome

async def main():
    r = await asyncio.gather(busca("saldo", 2), busca("extrato", 3))
    print(r)                      # ['saldo', 'extrato'] em cerca de 3 s, e não 5

asyncio.run(main())</pre>
<h4>Em Java</h4><p><code>ExecutorService</code> distribui tarefas em um conjunto de threads. <code>CompletableFuture</code> encadeia o que fazer quando o resultado chegar. As <b>threads virtuais</b>, estáveis desde o Java 21, são leves: dá para ter muitas esperando rede. <code>synchronized</code> evita que duas threads mexam no mesmo dado.</p>
<h4>Problemas de concorrência</h4><ul><li><b>Condição de corrida:</b> o resultado depende de quem chega primeiro.</li><li><b>Deadlock:</b> um espera o outro para sempre.</li><li><b>Inanição (starvation):</b> uma tarefa nunca tem a vez.</li></ul>
<h4>Mensageria</h4><table><tr><th></th><th>RabbitMQ</th><th>Kafka</th></tr><tr><td>Ideia</td><td>Correio: entrega e apaga após a confirmação</td><td>Diário: grava em sequência e guarda por um prazo</td></tr><tr><td>Protocolo principal</td><td>AMQP</td><td>Próprio, binário, sobre TCP</td></tr><tr><td>Peças</td><td>Exchange, fila, binding</td><td>Tópico, partição, offset, grupo de consumidores</td></tr><tr><td>Reler mensagem antiga</td><td>Em fila comum, não</td><td>Sim, voltando o offset</td></tr><tr><td>Ordem</td><td>Na fila</td><td>Só dentro de cada partição</td></tr></table>
<h4>Garantia de entrega</h4><p><b>No máximo uma vez:</b> pode perder. <b>Pelo menos uma vez:</b> pode repetir, então o consumidor precisa ser idempotente. <b>Exatamente uma vez:</b> cara e com limites.</p>
<h4>Transação distribuída</h4><table><tr><th></th><th>2PC</th><th>Saga</th></tr><tr><td>Como</td><td>Coordenador pergunta se todos podem confirmar. Depois manda confirmar ou desfazer</td><td>Cada serviço confirma a sua parte. Se algo falha, executa compensações</td></tr><tr><td>Consistência</td><td>Imediata</td><td>Eventual</td></tr><tr><td>Custo</td><td>Bloqueia recursos. Se o coordenador cai na hora errada, todos esperam</td><td>Estados intermediários ficam visíveis</td></tr></table>
<h4>GRASP: a quem dar a responsabilidade</h4><table><tr><th>Padrão</th><th>Resposta</th></tr>
<tr><td>Especialista na informação</td><td>Quem tem os dados faz a conta</td></tr><tr><td>Criador</td><td>Quem contém ou usa de perto cria o objeto</td></tr><tr><td>Controlador</td><td>Quem recebe o evento do sistema, sem ser a tela</td></tr><tr><td>Baixo acoplamento</td><td>Dependa de pouco</td></tr><tr><td>Alta coesão</td><td>Cada classe com um assunto</td></tr><tr><td>Polimorfismo</td><td>Tipos diferentes respondem à mesma chamada, em vez de um if por tipo</td></tr><tr><td>Invenção pura</td><td>Classe que não existe no negócio, criada para manter a coesão, como um repositório</td></tr><tr><td>Indireção</td><td>Um intermediário separa dois lados</td></tr><tr><td>Variações protegidas</td><td>Cerque o que muda com uma interface estável</td></tr></table>`,
["Assíncrono não quer dizer paralelo. Pode rodar em uma thread só.","No Kafka, a ordem vale dentro da partição, e não no tópico inteiro.","2PC é confirmação em duas fases. 2PL é bloqueio em duas fases.","GRASP são nove princípios de atribuição de responsabilidade. GoF são 23 padrões.","Saga não faz rollback automático: executa compensações."],
[["O que o await suspende?","A função que o chamou. O laço de eventos segue atendendo outras tarefas."],["Concorrência e paralelismo?","Concorrência alterna tarefas. Paralelismo executa ao mesmo tempo, em vários núcleos."],["O que é o offset no Kafka?","A posição de cada mensagem na partição. O consumidor anota até onde leu."],["Entrega pelo menos uma vez exige o quê do consumidor?","Idempotência, porque a mensagem pode se repetir."],["Quais são as duas fases do 2PC?","Preparar, em que todos votam, e confirmar ou desfazer."],["Que padrão GRASP dá a conta a quem tem os dados?","Especialista na informação."],["Que padrão GRASP explica um repositório?","Invenção pura."]],
[["A programação assíncrona exige mais de um núcleo de processador.",false,"Um laço de eventos atende muitas esperas em uma única thread. Quem exige mais de um núcleo é o paralelismo."],
["No Kafka, a ordem das mensagens é garantida em todo o tópico, mesmo com várias partições.",false,"A garantia é por partição. Para manter a ordem de um cliente, use a mesma chave, que leva à mesma partição."],
["No padrão Especialista na informação, a responsabilidade vai para a classe que tem os dados necessários.",true,"É a definição. O total do pedido é calculado pelo Pedido, que conhece os itens."],
["Três chamadas de rede independentes levam 2, 3 e 4 segundos. Disparadas juntas com asyncio.gather, em quanto tempo terminam, aproximadamente?",["4 segundos","9 segundos","3 segundos","2 segundos","24 segundos"],0,"Elas esperam ao mesmo tempo. O total é o da mais lenta. Em sequência, seriam 9."],
["Uma compra envolve três microsserviços, cada um com seu banco. O último falha, e os anteriores já confirmaram. O que a saga faz?",["Executa ações de compensação nos anteriores","Desfaz os três bancos com um único ROLLBACK","Mantém os bancos bloqueados até o serviço voltar","Apaga as mensagens do tópico","Refaz a compra com outro cliente"],0,"Cada banco já confirmou. Só uma nova ação, como estornar o pagamento, corrige o efeito."],
["Uma classe da tela calcula imposto, grava no banco e envia e-mail. Qual princípio GRASP é o mais ferido?",["Alta coesão","Polimorfismo","Criador","Variações protegidas","Indireção"],0,"São três assuntos sem relação em uma classe só. A coesão ficou baixa."],
["No 2PC, um participante que votou sim pode decidir sozinho desfazer se o coordenador cair.",false,"Depois do voto positivo, ele precisa esperar a decisão, com os recursos presos. É a principal fraqueza do protocolo."]]);
I("eng-asy",`<p>Você põe a água para ferver. Fica olhando a panela ou corta os legumes enquanto isso? Quem corta os legumes trabalha de forma <b>assíncrona</b>: começou uma coisa, não ficou parado e volta quando ela estiver pronta. Um servidor que espera resposta do banco pode fazer o mesmo e atender outras pessoas.</p>
<p>Entre sistemas, a mesma ideia vira <b>mensagem</b>. Em vez de telefonar e esperar na linha, você deixa um recado. O outro lê quando puder. Isso solta um do outro, mas traz perguntas novas: e se o recado chegar duas vezes? E se metade do trabalho deu certo e a outra metade não?</p>`,
[["Thread","Uma linha de execução dentro do programa."],["Laço de eventos","O gerente que retoma cada tarefa quando a espera dela acaba."],["Broker","O sistema que recebe e entrega mensagens."],["Partição","Pedaço de um tópico do Kafka, lido em ordem."],["Compensação","Ação que corrige o efeito de outra já confirmada."]],
["Assíncrono: não fica parado esperando. Paralelo: executa ao mesmo tempo.","Espera de rede melhora com async. Conta pesada, não.","RabbitMQ entrega e apaga. Kafka guarda e deixa reler.","2PC trava e confirma junto. Saga confirma aos poucos e compensa.","GRASP: especialista, criador, controlador, coesão, acoplamento, polimorfismo, invenção pura, indireção e variações protegidas."]);
A("eng-asy",{
fig:[fig(176,"Esperar em fila ou esperar junto. As barras são tempo de rede, em que o processador não faz nada.",
 t(20,20,"em sequência: 5 s","i n"),c(20,32,120,26,"saldo, 2 s","b"),c(140,32,180,26,"extrato, 3 s","b"),
 t(20,88,"assíncrono: 3 s","i n"),c(20,100,120,26,"saldo, 2 s","o"),c(20,130,180,26,"extrato, 3 s","o"),s(200,92,200,164,"fim","d n")),
 fig(196,"Kafka: a mesma chave cai sempre na mesma partição. A ordem vale em cada linha, e não entre elas.",
 c(10,70,70,50,"produtor","a"),c(120,16,40,30,"0"),c(160,16,40,30,"1"),c(200,16,40,30,"2","g"),c(120,80,40,30,"0"),c(160,80,40,30,"1","g"),c(120,144,40,30,"0"),c(160,144,40,30,"1"),c(200,144,40,30,"2"),
 s(80,86,118,34),s(80,95,118,95),s(80,104,118,156),t(180,8,"partição A","m"),t(140,72,"partição B","m"),t(180,136,"partição C","m"),
 c(280,30,72,44,"consumidor\n1","o"),c(280,120,72,44,"consumidor\n2","o"),s(278,46,242,32,"","d"),s(278,60,202,90,"","d"),s(278,146,242,158,"","d"))],
porque:`<p>Um programa passa boa parte da vida esperando: rede, disco, outro sistema. Todo este assunto trata de <b>não desperdiçar a espera</b> e de lidar com o que isso complica.</p>
<ul><li><b>Por que não abrir uma thread para cada pedido?</b> Thread comum ocupa memória e troca de contexto. Com dez mil pedidos esperando, o sistema gasta mais tempo trocando do que trabalhando.</li>
<li><b>Por que usar fila entre sistemas?</b> Se o de lá cair, o recado espera. Se o movimento triplicar, a fila absorve o pico.</li>
<li><b>Por que mensagem repete?</b> O consumidor processa e cai antes de confirmar. O broker não sabe e envia de novo. É mais seguro repetir do que perder.</li>
<li><b>Por que não usar 2PC em tudo?</b> Ele prende todos no ritmo do mais lento. Em microsserviços, uma queda travaria os outros.</li></ul>`,
ex:{t:`<p>Um serviço grava o pedido no banco e depois publica "pedido criado" no broker. Às vezes, o pedido existe e a mensagem nunca saiu. O que aconteceu, e como corrigir?</p>`,
p:["<b>Ache a brecha.</b> São duas gravações em lugares diferentes. O serviço caiu entre a primeira e a segunda.","<b>Inverter resolve?</b> Não. Publicar antes cria mensagem de um pedido que pode não ter sido gravado.","<b>2PC resolve?</b> Em teoria. Na prática, muitos brokers não participam dele, e ele trava os dois lados.","<b>Outbox.</b> Grave o pedido e a mensagem na mesma transação local, em duas tabelas do mesmo banco.","<b>Publicação.</b> Outro processo lê a tabela de mensagens e publica. Se cair depois de publicar, publica de novo.","<b>Consumidor.</b> Guarda o identificador da mensagem e ignora repetida."],
r:"Padrão outbox no produtor e idempotência no consumidor. A entrega passa a ser pelo menos uma vez, sem perda."},
conf:[["Concorrência","Paralelismo","Concorrência é estrutura: várias tarefas em andamento. Paralelismo é execução ao mesmo tempo."],["2PC","2PL","2PC confirma em vários bancos. 2PL bloqueia dentro de um banco."],["Orquestração","Coreografia","Na orquestração, um coordenador manda. Na coreografia, cada um reage a eventos."],["GRASP","GoF","GRASP diz quem deve fazer. GoF dá soluções prontas para problemas de desenho."],["Controlador GRASP","Controller do MVC","O do GRASP é qualquer objeto que recebe o evento do sistema. O do MVC é uma peça da arquitetura de tela. Costumam coincidir."]],
casos:`<ul><li><b>async em conta pesada.</b> Um cálculo de dez segundos dentro do laço de eventos para <b>todos</b>. Mande para outro processo.</li>
<li><b>Mais consumidores que partições.</b> No Kafka, dentro do mesmo grupo, cada partição tem um consumidor. O que sobrar fica parado.</li>
<li><b>await em sequência.</b> Dois awaits, um depois do outro, esperam um de cada vez. Para esperar juntos, use gather em Python ou Promise.all em JavaScript.</li>
<li><b>Exatamente uma vez.</b> O Kafka oferece isso dentro dele. Se o consumidor grava em outro banco, a garantia depende de você.</li></ul>`,
reais:[["tjap24","73","@EnableAsync liga o recurso no Spring e @Async marca o método. O nome parecido @Asynchronous é de outro padrão, o Jakarta EE."],["tcerr25","60","Compara dois sistemas de mensagens. Um tem protocolo binário próprio sobre TCP; o outro segue o AMQP."],["tjrrcib24","68","No MQTT, se publica em um tópico. \"Publicar em um link\" é linguagem de outro protocolo."]],
lig:["eng-arq","eng-gof","bd-tra"]});
J("eng-asy",{par:[[["RabbitMQ","Filas e AMQP"],["Kafka","Partições e offset"],["2PC","Todos votam e confirmam juntos"],["Saga","Compensa o que já foi confirmado"]],[["Especialista","Quem tem os dados faz"],["Criador","Quem contém instancia"],["Invenção pura","Classe que não existe no negócio"],["Indireção","Intermediário entre dois lados"]]],
ord:[["Uma saga que falha no estoque",["Pedido criado","Pagamento aprovado","Estoque recusa","Pagamento estornado","Pedido cancelado"]]],
lac:[["No Kafka, a ordem é garantida dentro da {partição}.",["empresa","rede inteira"],"Mensagens com a mesma chave vão para a mesma partição."],["Se a mensagem pode repetir, o consumidor deve ser {idempotente}.",["síncrono","maior"],"Processar duas vezes não pode mudar o resultado."],["Executar tarefas no mesmo instante, em núcleos diferentes, é {paralelismo}.",["idempotência","coesão"],"Alternar entre elas é concorrência."]]});

/* ---------- frameworks e plataformas ---------- */
T("eng-jee","eng","Frameworks: Spring, Jakarta EE, .NET, React, Angular, Vue e mobile","F",2,
"Para que serve cada framework, as anotações do Spring e do JPA que mais caem e como diferenciar os do navegador e do celular.",
`<h4>Biblioteca e framework</h4><p>Você chama a <b>biblioteca</b>. O <b>framework</b> chama você. Essa troca se chama <b>inversão de controle</b>.</p>
<h4>Spring</h4><p>O contêiner do Spring cria os objetos (<b>beans</b>) e entrega a cada um o que ele precisa. É a <b>injeção de dependência</b>. O Spring Boot acrescenta configuração automática, dependências prontas (starters) e servidor embutido.</p>
<table><tr><th>Anotação</th><th>Para quê</th></tr><tr><td>@Component, @Service, @Repository</td><td>Tornam a classe um bean. @Repository também traduz erros de banco</td></tr><tr><td>@Autowired</td><td>Pede a injeção. Com um só construtor, é dispensável</td></tr><tr><td>@RestController</td><td>@Controller mais @ResponseBody: devolve dados, e não uma tela</td></tr><tr><td>@GetMapping, @PostMapping</td><td>Ligam método e endereço HTTP</td></tr><tr><td>@RequestBody</td><td>Corpo JSON vira objeto</td></tr><tr><td>@PathVariable</td><td>Pega do caminho: /inscricoes/42</td></tr><tr><td>@RequestParam</td><td>Pega da consulta: ?pagina=2</td></tr><tr><td>@Transactional</td><td>Abre e fecha a transação em volta do método</td></tr></table>
<pre>@RestController
@RequestMapping("/inscricoes")
class InscricaoController {
  private final InscricaoService servico;
  InscricaoController(InscricaoService s) { servico = s; }   // injeção pelo construtor

  @GetMapping("/{id}")
  Inscricao ler(@PathVariable Long id) { return servico.buscar(id); }
}</pre>
<h4>JPA e Hibernate</h4><p><b>JPA</b> (hoje Jakarta Persistence) é a especificação. <b>Hibernate</b> é uma implementação. Mapeiam classe em tabela: é o ORM.</p>
<table><tr><th>Anotação ou termo</th><th>Papel</th></tr><tr><td>@Entity, @Id, @GeneratedValue</td><td>Classe com tabela, chave e geração da chave</td></tr><tr><td>@OneToMany, @ManyToOne, @JoinColumn</td><td>Relacionamentos e chave estrangeira</td></tr><tr><td>LAZY e EAGER</td><td>Buscar só quando usar ou já trazer junto</td></tr><tr><td>JPQL</td><td>Consulta sobre classes e atributos, e não sobre tabelas</td></tr></table>
<p>Pela especificação, @OneToMany e @ManyToMany são LAZY por padrão. @ManyToOne e @OneToOne são EAGER.</p>
<h4>Jakarta EE</h4><table><tr><th>Peça</th><th>Papel</th></tr><tr><td>Servlet</td><td>Classe que recebe a requisição HTTP</td></tr><tr><td>JSP</td><td>Página com código, transformada em servlet</td></tr><tr><td>JSF (Jakarta Faces)</td><td>Telas por componentes</td></tr><tr><td>EJB</td><td>Regras de negócio geridas pelo servidor: stateless, stateful, singleton e MDB, que ouve mensagens</td></tr><tr><td>CDI</td><td>Injeção de dependência do padrão</td></tr></table>
<p>O <b>Tomcat</b> é contêiner de servlets e JSP. WildFly (antigo JBoss) é servidor de aplicação completo, com EJB.</p>
<h4>.NET</h4><p><b>C#</b> e VB compilam para uma linguagem intermediária (IL). O <b>CLR</b> executa e compila na hora (JIT). ASP.NET Core faz web, Entity Framework é o ORM e LINQ consulta coleções com sintaxe na linguagem.</p>
<h4>No navegador</h4><table><tr><th></th><th>React</th><th>Angular</th><th>Vue</th></tr><tr><td>É</td><td>Biblioteca de interface</td><td>Framework completo</td><td>Framework progressivo</td></tr><tr><td>Linguagem</td><td>JavaScript com JSX</td><td>TypeScript</td><td>JavaScript ou TypeScript</td></tr><tr><td>Dados</td><td>Fluxo de cima para baixo: props e estado</td><td>Interpolação, eventos e ligação nos dois sentidos com [(ngModel)]</td><td>Reatividade e v-model</td></tr></table>
<p>No React, <b>props</b> vêm do pai e não se alteram. <b>State</b> é do componente, e mudá-lo redesenha a tela. <b>useState</b> guarda estado e <b>useEffect</b> cuida do que é externo, como buscar dados. TypeScript é JavaScript com tipos conferidos antes de rodar.</p>
<h4>PHP</h4><p>Roda no servidor. Variável começa com <code>$</code>, e o ponto junta textos. Laravel segue MVC, com Eloquent (ORM) e Blade (telas).</p>
<h4>Celular</h4><table><tr><th>Forma</th><th>Exemplos</th></tr><tr><td>Nativo</td><td>Kotlin ou Java no Android, Swift no iOS</td></tr><tr><td>Multiplataforma</td><td>Flutter (Dart), React Native (JavaScript), .NET MAUI (C#)</td></tr><tr><td>Web com cara de app</td><td>PWA: manifesto, service worker e HTTPS</td></tr></table>`,
["JPA é a especificação. Hibernate é quem implementa.","@PathVariable lê o caminho. @RequestParam lê o que vem depois do ponto de interrogação.","Tomcat não executa EJB.","No React, props não se alteram dentro do componente filho.","Flutter usa Dart. React Native usa JavaScript."],
[["O que é inversão de controle?","O framework cria e chama os objetos, em vez de o seu código fazer isso."],["@RestController equivale a quê?","A @Controller mais @ResponseBody."],["JPA e Hibernate?","Especificação e implementação."],["Padrão de busca do @OneToMany?","LAZY."],["Que anotação transforma o JSON do corpo em objeto?","@RequestBody."],["Props e state no React?","Props vêm do pai e são só leitura. State é do componente."],["O que o CLR faz?","Executa o código intermediário do .NET, com compilação na hora e coleta de lixo."]],
[["O Hibernate é uma especificação implementada pelo JPA.",false,"É o contrário. O JPA define, e o Hibernate implementa."],
["No Spring, @RequestBody converte o corpo da requisição em objeto Java.",true,"O JSON recebido vira o objeto do parâmetro. É o caminho inverso de @ResponseBody."],
["Qual anotação captura o 42 em GET /inscricoes/42?",["@PathVariable","@RequestParam","@RequestBody","@ResponseBody","@Autowired"],0,"O 42 faz parte do caminho. Se fosse /inscricoes?id=42, seria @RequestParam."],
["Uma lista de 100 pedidos dispara uma consulta e depois mais 100, uma para o cliente de cada pedido. Como se chama o problema?",["N+1","Deadlock","Condição de corrida","Injeção de SQL","Impedância"],0,"Uma consulta para a lista e N para os itens. Resolve-se com junção na consulta (JOIN FETCH) ou carga em lote."],
["No React, um componente filho pode alterar diretamente as props que recebeu.",false,"Props são só leitura. O filho avisa o pai por uma função recebida, e o pai muda o próprio estado."],
["Qual par liga corretamente a tecnologia móvel à sua linguagem?",["Flutter e Dart","React Native e C#","SwiftUI e Kotlin",".NET MAUI e Dart","Flutter e Swift"],0,"React Native usa JavaScript, SwiftUI usa Swift e .NET MAUI usa C#."]]);
I("eng-jee",`<p>Construir uma casa do zero é possível. Comprar uma estrutura pronta, com encanamento e fiação no lugar, e só decidir os cômodos é mais rápido. O <b>framework</b> é essa estrutura. Ele já sabe receber um pedido da internet, falar com o banco e montar a tela. Você preenche os espaços.</p>
<p>A prova não pede que você programe em todos. Ela pede que reconheça: este é do servidor, aquele é do navegador, esta marca pega o dado do endereço, aquela pega do corpo. Leia as marcas, chamadas <b>anotações</b>, como etiquetas coladas na classe para o framework saber o que fazer com ela.</p>`,
[["Anotação","Etiqueta que começa com @ e orienta o framework."],["Bean","Objeto criado e cuidado pelo Spring."],["Injeção de dependência","Receber pronto aquilo de que a classe precisa."],["ORM","Ponte entre objetos do programa e tabelas do banco."],["Componente","Pedaço de tela com aparência e comportamento próprios."]],
["Biblioteca: eu chamo. Framework: ele me chama.","Caminho: @PathVariable. Consulta: @RequestParam. Corpo: @RequestBody.","JPA é a regra, Hibernate é quem cumpre.","Para muitos, LAZY. Para um, EAGER, pela especificação.","React é biblioteca, Angular é completo com TypeScript e Flutter usa Dart."]);
A("eng-jee",{
fig:[fig(222,"Uma requisição dentro do Spring Boot. Cada camada recebe pronta a camada de baixo.",
 c(16,14,110,36,"navegador",""),c(200,14,144,36,"@RestController","a"),c(200,72,144,36,"@Service","a"),c(200,130,144,36,"@Repository","a"),Fg.bd(226,184,92,36,"banco",""),
 s(126,26,198,26,"JSON"),s(198,42,126,42,"","d"),s(272,50,272,70),s(272,108,272,128),s(272,166,272,182),t(16,92,"HTTP e formato","i m"),t(16,108,"regra e transação","i m"),t(16,148,"entidade e consulta","i m"))],
porque:`<p>Todo framework web repete as mesmas perguntas: como chega o pedido, quem aplica a regra, como o dado vai e volta do banco e como a tela se atualiza. Mudam os nomes.</p>
<ul><li><b>Por que injetar em vez de usar new?</b> Se a classe cria o próprio banco, você não consegue testá-la sem um banco. Recebendo pronto, no teste ela recebe um de mentira.</li>
<li><b>Por que LAZY?</b> Buscar um cliente não deveria trazer os dez mil pedidos dele sem ninguém pedir.</li>
<li><b>Por que o React redesenha?</b> Você diz como a tela deve ser para cada estado. Ele compara com a anterior e muda só a diferença.</li>
<li><b>Por que existe o CLR ou a JVM?</b> O programa vira um código intermediário, e a máquina virtual o traduz para cada processador.</li></ul>`,
ex:{t:`<p>Complete as lacunas para que PUT /inscricoes/42?avisar=true, com um JSON no corpo, funcione.</p><pre>@PutMapping("/{id}")
Inscricao troca(__1__ Long id,
                __2__ boolean avisar,
                __3__ Inscricao nova) { ... }</pre>`,
p:["<b>De onde vem o id?</b> Do caminho, /inscricoes/42. @PathVariable.","<b>De onde vem avisar?</b> Depois da interrogação. @RequestParam.","<b>De onde vem nova?</b> Do corpo, em JSON. @RequestBody.","<b>E o retorno?</b> Se a classe tem @RestController, o objeto devolvido já vira JSON."],
r:"@PathVariable, @RequestParam e @RequestBody. Pergunte sempre de que parte do pedido vem o dado."},
conf:[["@Controller","@RestController","O primeiro costuma devolver o nome de uma tela. O segundo devolve dados."],["JPQL","SQL","JPQL fala de classes e atributos. SQL fala de tabelas e colunas."],["Servlet","EJB","Servlet trata HTTP. EJB trata regra de negócio."],["React","Angular","Biblioteca de interface contra framework com rotas, formulários e injeção."],["Compilador AOT","JIT","AOT compila antes de executar. JIT compila durante a execução."]],
casos:`<ul><li><b>@Transactional que não funciona.</b> Chamar o método de dentro da própria classe passa por fora do intermediário do Spring, e a transação não abre.</li>
<li><b>Fetch preguiçoso fora da sessão.</b> Usar a lista depois de fechar a sessão do Hibernate gera LazyInitializationException.</li>
<li><b>javax ou jakarta.</b> Desde o Jakarta EE 9, os pacotes mudaram de javax para jakarta. O Spring Boot 3 e o 4 usam jakarta. O 4 saiu em novembro de 2025 e mantém o Java 17 como mínimo.</li></ul>`,
reais:[["tjap24","63 e 73","@RequestBody transforma o JSON do corpo em objeto. @EnableAsync liga a execução assíncrona e @Async marca o método."],["dpers23","65","Tomcat não tem contêiner de EJB. Bean de mensagem precisa de um servidor como o JBoss."],["niteroi24","58","JIT compila durante a execução. A frase que dizia antes era a falsa."],["dtpdev24","48","Dart é a linguagem do Flutter."],["alero18","41","O .NET Framework é o ambiente que executa o programa. DLL é biblioteca."],["tcerr25","62","Pacotes de autenticação do Laravel: o mínimo e o completo."]],
em:"24/12/2026",fon:[["Spring Boot 4.0","https://spring.io/blog/2025/11/20/spring-boot-4-0-0-available-now/","Lançamento, compatível com Java 17 e com suporte ao 25"]],
lig:["eng-cod","eng-front","eng-api"]});
J("eng-jee",{par:[[["@PathVariable","Dado do caminho"],["@RequestParam","Dado depois da interrogação"],["@RequestBody","Dado do corpo"],["@Transactional","Abre e fecha a transação"]],[["Flutter","Dart"],["React Native","JavaScript"],["Angular","TypeScript"],["ASP.NET Core","C#"]]],
lac:[["O JPA é a especificação, e o {Hibernate} é uma implementação.",["Tomcat","Angular"],"Um define, o outro cumpre."],["No React, o que vem do componente pai são as {props}.",["threads","tabelas"],"Elas são só leitura no filho."],["O Tomcat é um contêiner de {servlets}.",["EJB","imagens Docker"],"Para EJB, é preciso um servidor de aplicação completo."]]});

/* ---------- qualidade, métricas e maturidade ---------- */
T("eng-qua","eng","Qualidade de software, pontos de função, CMMI e MPS.BR","F",2,
"ISO 25010, contagem de pontos de função, níveis de maturidade, dívida técnica e métricas de código.",
`<h4>Processos de software</h4><table><tr><th>Modelo</th><th>Marca</th></tr><tr><td>Cascata</td><td>Uma fase depois da outra. Teste no fim</td></tr><tr><td>Modelo V</td><td>Cada fase de construção tem um nível de teste correspondente</td></tr><tr><td>Incremental</td><td>Entrega em partes que somam</td></tr><tr><td>Espiral</td><td>Cada volta analisa o risco</td></tr><tr><td>Processo unificado</td><td>Iterativo, em quatro fases: concepção, elaboração, construção e transição</td></tr></table>
<h4>Qualidade do produto: ISO/IEC 25010</h4><p>A edição de <b>2023</b> tem nove características. A de 2011 tinha oito.</p>
<table><tr><th>Característica</th><th>Pergunta</th></tr><tr><td>Adequação funcional</td><td>Faz o que precisa, e certo?</td></tr><tr><td>Eficiência de desempenho</td><td>Gasta quanto tempo e recurso?</td></tr><tr><td>Compatibilidade</td><td>Convive e troca dados com outros?</td></tr><tr><td>Capacidade de interação (antes, usabilidade)</td><td>A pessoa consegue usar?</td></tr><tr><td>Confiabilidade</td><td>Continua funcionando?</td></tr><tr><td>Segurança (security)</td><td>Protege os dados?</td></tr><tr><td>Manutenibilidade</td><td>É fácil corrigir e mudar?</td></tr><tr><td>Flexibilidade (antes, portabilidade)</td><td>Adapta-se a outro ambiente e a outra escala?</td></tr><tr><td>Segurança física (safety), nova em 2023</td><td>Evita dano a pessoas e bens?</td></tr></table>
<h4>Análise de pontos de função</h4><p>Mede o <b>tamanho funcional</b> pelo que o usuário reconhece, sem depender da linguagem. São cinco tipos.</p>
<table><tr><th>Tipo</th><th>O que é</th><th>Baixa</th><th>Média</th><th>Alta</th></tr><tr><td>ALI</td><td>Dados mantidos pelo sistema</td><td>7</td><td>10</td><td>15</td></tr><tr><td>AIE</td><td>Dados só consultados, mantidos por outro sistema</td><td>5</td><td>7</td><td>10</td></tr><tr><td>EE</td><td>Entrada: grava ou altera</td><td>3</td><td>4</td><td>6</td></tr><tr><td>SE</td><td>Saída com cálculo ou dado derivado</td><td>4</td><td>5</td><td>7</td></tr><tr><td>CE</td><td>Consulta sem cálculo</td><td>3</td><td>4</td><td>6</td></tr></table>
<p>ALI e AIE são funções de <b>dados</b>. EE, SE e CE são funções de <b>transação</b>. O <b>SNAP</b> mede a parte não funcional.</p>
<h4>CMMI</h4><table><tr><th>Nível</th><th>Nome</th><th>Frase</th></tr><tr><td>1</td><td>Inicial</td><td>Depende de heróis</td></tr><tr><td>2</td><td>Gerenciado</td><td>Cada projeto é planejado e acompanhado</td></tr><tr><td>3</td><td>Definido</td><td>A organização inteira tem um padrão</td></tr><tr><td>4</td><td>Gerenciado quantitativamente</td><td>Decide com estatística</td></tr><tr><td>5</td><td>Em otimização</td><td>Melhora de forma contínua</td></tr></table>
<h4>MPS.BR</h4><p>Modelo brasileiro, com sete níveis, do <b>G</b> (o primeiro) ao <b>A</b> (o mais alto): G parcialmente gerenciado, F gerenciado, E parcialmente definido, D largamente definido, C definido, B gerenciado quantitativamente e A em otimização. Os degraus menores ajudam empresa pequena a avançar.</p>
<h4>Qualidade do código</h4><ul><li><b>Complexidade ciclomática:</b> número de caminhos independentes. Conte as decisões e some 1.</li><li><b>Análise estática:</b> lê o código parado. SonarQube é o exemplo comum. Um <b>quality gate</b> barra a entrega que não atinge a régua.</li><li><b>Dívida técnica:</b> atalho de hoje, com juros em cada mudança futura. <b>Refatorar</b> é melhorar a estrutura sem mudar o comportamento.</li></ul>`,
["CMMI vai de 1 a 5. MPS.BR vai de G a A, e A é o melhor.","Saída externa calcula. Consulta externa só recupera.","Ponto de função não depende da linguagem de programação.","Refatorar não acrescenta função.","Na edição de 2023 da ISO 25010, usabilidade virou capacidade de interação, e portabilidade virou flexibilidade."],
[["Qual é o primeiro nível do MPS.BR?","G, parcialmente gerenciado."],["ALI e AIE?","ALI é mantido pelo sistema contado. AIE é mantido por outro e só consultado."],["SE e CE?","SE tem cálculo ou dado derivado. CE só recupera."],["Nível 3 do CMMI?","Definido: padrão da organização inteira."],["Como contar a complexidade ciclomática?","Número de decisões mais 1."],["Que modelo de processo põe o risco no centro?","Espiral."],["O que mudou na ISO 25010 em 2023?","Passou de oito para nove características, com a entrada de safety."]],
[["No MPS.BR, o nível A é o ponto de partida da empresa.",false,"O ponto de partida é o G. O A, em otimização, é o topo."],
["Uma consulta que apenas recupera dados, sem cálculo, é contada como consulta externa.",true,"Se houvesse cálculo ou dado derivado, seria saída externa."],
["Um sistema tem 2 ALI de complexidade baixa, 1 AIE baixa, 3 EE médias e 1 SE alta. Quantos pontos de função não ajustados?",["38","36","31","41","45"],0,"2 × 7 = 14, mais 5, mais 3 × 4 = 12, mais 7. Total: 38."],
["Uma organização tem processo padrão para todos os projetos, adaptado conforme o caso, mas ainda não decide com estatística. Em que nível do CMMI está?",["3, definido","1, inicial","2, gerenciado","4, gerenciado quantitativamente","5, em otimização"],0,"Padrão da organização é a marca do nível 3. A estatística viria no 4."],
["Um método tem dois if e um while, sem operadores lógicos compostos. Qual é a complexidade ciclomática?",["4","3","2","6","1"],0,"Três decisões mais 1."],
["Refatorar significa acrescentar funcionalidades enquanto se corrige a estrutura do código.",false,"Refatorar preserva o comportamento visível. Função nova é outra atividade."]]);
I("eng-qua",`<p>Duas empresas prometem o mesmo sistema. Como saber qual entrega melhor? Dá para olhar três coisas. O <b>tamanho</b>: quanto de sistema é isso? O <b>produto</b>: ele é rápido, seguro e fácil de mudar? E a <b>casa</b>: a empresa trabalha com método ou depende de um herói que vira a noite?</p>
<p>Cada pergunta tem uma régua. O ponto de função mede tamanho, como o metro quadrado mede uma casa sem perguntar a cor do tijolo. A ISO 25010 lista o que olhar no produto. CMMI e MPS.BR dão nota à maturidade de quem produz.</p>`,
[["Maturidade","O quanto a organização trabalha de forma planejada e repetível."],["Fronteira da aplicação","A linha que separa o sistema contado dos outros."],["Dívida técnica","Atalho no código que cobra juros depois."],["Refatorar","Melhorar por dentro sem mudar o que o usuário vê."],["Quality gate","Régua automática que o código precisa atingir."]],
["CMMI: inicial, gerenciado, definido, quantitativo e em otimização.","MPS.BR: G, F, E, D, C, B e A. O A é o topo.","ALI 7, AIE 5, EE 3, SE 4 e CE 3, na complexidade baixa.","Teve cálculo na saída? SE. Só mostrou? CE.","Complexidade ciclomática: decisões mais 1."]);
A("eng-qua",{
fig:[fig(206,"A fronteira decide a contagem. O cadastro que o sistema mantém é ALI. O que ele só lê de outro é AIE.",
 c(96,20,168,160,"",""),t(180,36,"sistema contado","m"),Fg.bd(134,52,92,46,"ALI","a"),c(134,120,92,36,"transações","a"),Fg.bd(286,60,66,44,"AIE","g"),
 s(20,128,132,128,"EE"),s(132,150,20,150,"SE ou CE"),s(284,84,228,128,"lê","d"),s(180,118,180,100))],
porque:`<p>Contratar software sem medir é comprar terreno sem saber a metragem. As réguas daqui servem para comparar, estimar e cobrar.</p>
<ul><li><b>Por que não medir por linhas de código?</b> Quem escreve pior escreve mais linhas. O ponto de função olha o que o usuário recebe.</li>
<li><b>Por que ALI vale mais que EE?</b> Manter um cadastro implica incluir, alterar, excluir e consultar. O peso reflete isso.</li>
<li><b>Por que o nível 3 vem antes do 4?</b> Só dá para usar estatística se todos trabalham do mesmo jeito. Sem padrão, os números não se comparam.</li>
<li><b>Por que a dívida técnica cobra juros?</b> Cada mudança passa pelo código ruim e demora um pouco mais. A soma supera o que o atalho poupou.</li></ul>`,
ex:{t:`<p>Conte os pontos de função, todos de complexidade baixa. O sistema de inscrições mantém o cadastro de candidatos e lê a tabela de cidades de outro sistema. Tem telas de incluir, alterar e excluir candidato, uma lista simples de candidatos e um relatório com o total arrecadado.</p>`,
p:["<b>Dados mantidos.</b> Candidatos: 1 ALI, 7 pontos.","<b>Dados de fora.</b> Cidades: 1 AIE, 5 pontos.","<b>Entradas.</b> Incluir, alterar e excluir: 3 EE, 3 × 3 = 9.","<b>Lista simples.</b> Só recupera: 1 CE, 3 pontos.","<b>Relatório com total.</b> Tem cálculo: 1 SE, 4 pontos.","<b>Some.</b> 7 + 5 + 9 + 3 + 4 = 28."],
r:"28 pontos de função não ajustados. O erro comum é contar o relatório como consulta: o total calculado o torna saída."},
conf:[["ALI","AIE","Mantido por mim ou mantido por outro."],["SE","CE","Com cálculo ou só recuperação."],["CMMI","MPS.BR","CMMI tem 5 níveis, em números. MPS.BR tem 7, em letras, e o começo é o G."],["ISO 25010","CMMI","A primeira avalia o produto. O segundo avalia o processo de trabalho."],["Métrica estática","Métrica dinâmica","Estática sai do código parado. Dinâmica sai do programa em uso."]],
casos:`<ul><li><b>Correção de defeito conta ponto?</b> Na contagem de melhoria, contam funções incluídas, alteradas e excluídas. Corrigir erro de quem entregou é garantia, conforme o contrato.</li>
<li><b>Tabela só técnica.</b> Uma tabela que o usuário não reconhece, criada por desempenho, não é ALI.</li>
<li><b>Security e safety.</b> Em português, as duas viram segurança. A primeira protege informação. A segunda protege vidas e bens.</li>
<li><b>CMMI hoje.</b> A versão atual é a 3.0, de 2023, mantida pela ISACA. Os cinco nomes de nível continuam.</li></ul>`,
reais:[["tcepe26","52","Ligar o serviço à medida: funcionalidade com ponto de função, catálogo com UST e suporte contínuo com nível de serviço."],["ibge16","49 e 58","Espiral é o modelo que olha o risco a cada volta. A fronteira da aplicação separa o que entra na contagem."],["tjap24","67 e 71","SNAP mede o não funcional. No processo unificado, requisitos têm pico na elaboração."],["tjrrgov24","43","Ligar sintoma e nível do CMMI: padrão da organização é 3, gestão por números é 4."],["tjro21","51","Erros relatados em uso são métrica dinâmica. As outras saem do código parado."]],
em:"24/12/2026",fon:[["ISO/IEC 25010:2023 explicada","https://www.sonarsource.com/resources/library/iso-iec-25010-explained/","Lista das nove características, em página da Sonar. O texto da norma é pago e não foi lido"],["ISO/IEC 25010 na ISO","https://www.iso.org/standard/78176.html","Página oficial"]],
lig:["eng-req","eng-test","ges-pmb"]});
J("eng-qua",{par:[[["ALI","Dados que o sistema mantém"],["AIE","Dados de outro sistema"],["SE","Saída com cálculo"],["CE","Só recupera e mostra"]],[["Nível 1","Inicial"],["Nível 2","Gerenciado"],["Nível 3","Definido"],["Nível 5","Em otimização"]]],
ord:[["MPS.BR, do primeiro nível ao topo",["G","F","E","D","C","B","A"]]],
lac:[["Melhorar a estrutura sem mudar o comportamento é {refatorar}.",["implantar","homologar"],"Nenhuma função nova entra."],["O modelo de processo guiado por risco é o {espiral}.",["cascata"],"Cada volta analisa os riscos."],["Um método com quatro decisões tem complexidade ciclomática {5}.",["4","8"],"Decisões mais 1."]]});
})();
