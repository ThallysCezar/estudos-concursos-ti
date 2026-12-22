/* Engenharia de Software. T(id, matéria, título, concursos, prioridade 1 a 3, direto, corpo, pegadinhas, flashcards, questões inéditas)
   Questão certo/errado: [enunciado, true|false, explicação]. Múltipla escolha: [enunciado, [alternativas], índice da correta, explicação]. */
T("eng-req","eng","Engenharia de requisitos","BC",2,
"Requisito funcional diz o que o sistema faz. Requisito não funcional diz com que qualidade ou sob qual restrição ele faz.",
`<p>O processo clássico tem quatro atividades: <b>elicitação</b> (descobrir), <b>análise e negociação</b> (resolver conflitos), <b>especificação</b> (documentar) e <b>validação</b> (conferir com quem pediu). A <b>gerência de requisitos</b> corre em paralelo e cuida de mudança e rastreabilidade.</p>
<table><tr><th>Tipo</th><th>Exemplo no sistema de inscrições</th></tr><tr><td>Funcional</td><td>Emitir o boleto da taxa</td></tr><tr><td>Não funcional de produto</td><td>Responder em até 2 segundos com 5 mil usuários</td></tr><tr><td>Não funcional organizacional</td><td>Usar a linguagem padrão do órgão</td></tr><tr><td>Não funcional externo</td><td>Cumprir a LGPD</td></tr></table>
<h4>Técnicas de elicitação</h4><p>Entrevista, questionário (muita gente, pouca profundidade), workshop e JAD (decisão em grupo), etnografia (observar o trabalho real), prototipação e brainstorming. A etnografia revela requisito implícito, mas não serve sozinha para descobrir inovação.</p>
<h4>Validar e verificar</h4><p><b>Validação</b>: estamos construindo o produto certo? <b>Verificação</b>: estamos construindo certo o produto?</p>`,
["Requisito não funcional pode ser obrigatório. Ele não é opcional nem menos importante.","Rastreabilidade liga o requisito à origem e também ao código e ao teste.","História de usuário não substitui critério de aceitação."],
[["Verificação ou validação: conferir se o produto atende à necessidade do cliente?","Validação."],["Que técnica observa o usuário no ambiente de trabalho?","Etnografia."],["Quais são os três grupos de requisitos não funcionais de Sommerville?","De produto, organizacionais e externos."]],
[["A exigência de que o sistema criptografe os dados em trânsito é um exemplo de requisito não funcional.",true,"Trata de uma qualidade (segurança), não de uma função de negócio."],
["A validação de requisitos verifica se o código foi escrito conforme o padrão de codificação da equipe.",false,"Isso é verificação de código. Validar requisito é conferir se ele representa a necessidade do cliente."],
["Uma equipe precisa descobrir práticas que os atendentes executam, mas não relatam em entrevistas. A técnica mais adequada é",["etnografia","questionário fechado","análise de pontos de função","teste de regressão","matriz RACI"],0,"A observação no ambiente de trabalho revela o que as pessoas fazem sem perceber."]]);

T("eng-uml","eng","UML e orientação a objetos","BC",2,
"A UML tem diagramas estruturais (o que existe) e comportamentais (o que acontece). A prova costuma trocar um pelo outro.",
`<table><tr><th>Estruturais</th><th>Comportamentais</th></tr><tr><td>Classes, objetos, componentes, implantação, pacotes, estrutura composta, perfil</td><td>Casos de uso, atividades, máquina de estados e os de interação: sequência, comunicação, tempo e visão geral de interação</td></tr></table>
<h4>Relações entre classes</h4><ul><li><b>Associação</b>: as classes se conhecem.</li><li><b>Agregação</b> (losango vazio): a parte vive sem o todo. Turma e Aluno.</li><li><b>Composição</b> (losango cheio): a parte morre com o todo. Pedido e ItemPedido.</li><li><b>Generalização</b>: herança. <b>Realização</b>: classe implementa interface. <b>Dependência</b>: uso temporário.</li></ul>
<h4>Casos de uso</h4><p><b>include</b>: o caso incluído sempre acontece. <b>extend</b>: o caso que estende acontece sob condição, e a seta aponta para o caso base.</p>
<h4>Os pilares em Java</h4><pre>abstract class Conta {
  private BigDecimal saldo = BigDecimal.ZERO;   // encapsulamento
  abstract BigDecimal tarifa();                 // abstração
}
class ContaPJ extends Conta {                   // herança
  @Override BigDecimal tarifa() { return new BigDecimal("30"); } // polimorfismo
}</pre><p><b>Sobrescrita</b> (override) muda o comportamento na subclasse e é resolvida em execução. <b>Sobrecarga</b> (overload) usa o mesmo nome com parâmetros diferentes e é resolvida em compilação.</p>`,
["Diagrama de sequência mostra a troca de mensagens no tempo. Fluxo de atividades é o diagrama de atividades.","Na composição a parte não sobrevive ao todo. Na agregação, sobrevive.","Java não tem herança múltipla de classes, mas uma classe pode implementar várias interfaces."],
[["include ou extend: qual é obrigatório?","include."],["Losango cheio representa o quê?","Composição."],["Override é resolvido quando?","Em tempo de execução."]],
[["O diagrama de componentes é um diagrama comportamental da UML.",false,"É estrutural: mostra partes do sistema e suas dependências."],
["Em Java, uma classe pode implementar mais de uma interface, embora só possa estender uma classe.",true,"Herança de classe é simples. Interfaces podem ser várias."],
["Um item de pedido deixa de existir quando o pedido é excluído. Na UML, essa relação é representada por",["composição","agregação","dependência","realização","associação reflexiva"],0,"O ciclo de vida da parte depende do todo."]]);

T("eng-agil","eng","Scrum, Kanban e XP","BC",1,
"O Scrum trabalha em ciclos fixos com papéis definidos. O Kanban trabalha em fluxo contínuo com limite de trabalho em andamento.",
`<h4>Scrum (Guia de 2020)</h4><table><tr><th>Elemento</th><th>O que decorar</th></tr><tr><td>Três responsabilidades</td><td>Product Owner, Scrum Master e Developers. Time de até 10 pessoas, em geral.</td></tr><tr><td>Cinco eventos</td><td>Sprint (até 1 mês), Planning (até 8h), Daily (15 min), Review (até 4h), Retrospective (até 3h)</td></tr><tr><td>Três artefatos e compromissos</td><td>Product Backlog: Meta do Produto. Sprint Backlog: Meta da Sprint. Incremento: Definição de Pronto.</td></tr><tr><td>Três pilares</td><td>Transparência, inspeção e adaptação</td></tr></table>
<p>O <b>PO</b> ordena o Product Backlog e responde pelo valor. Os <b>Developers</b> decidem quanto cabe na Sprint e como fazer. Só o PO pode cancelar a Sprint. A <b>Review</b> inspeciona o produto; a <b>Retrospective</b> inspeciona a forma de trabalho.</p>
<h4>Kanban</h4><p>Visualizar o fluxo, limitar o trabalho em andamento (WIP), gerenciar o fluxo, explicitar políticas, ter ciclos de feedback e melhorar de forma colaborativa. Não exige papéis novos nem iterações. <b>Lead time</b>: do pedido à entrega. <b>Cycle time</b>: do início do trabalho à entrega.</p>
<h4>XP</h4><p>Práticas de engenharia: programação em par, TDD, integração contínua, refatoração, propriedade coletiva, releases pequenas.</p>`,
["Quem seleciona quanto entra na Sprint são os Developers, não o PO.","O Scrum Master não é gerente do time nem distribui tarefas.","No BACEN 2024, o gabarito do item 118 mudou: a banca aceitou o uso de Kanban para acompanhar o progresso da Sprint."],
[["Quem pode cancelar uma Sprint?","Somente o Product Owner."],["Compromisso do Incremento?","Definição de Pronto."],["O que é limitar o WIP?","Restringir quantos itens podem estar em andamento em cada etapa."]],
[["Na Sprint Retrospective, o time apresenta o incremento às partes interessadas para receber feedback do produto.",false,"Isso é a Sprint Review. A Retrospective trata da forma de trabalho."],
["No Kanban, o limite de WIP busca reduzir o excesso de tarefas simultâneas e expor gargalos.",true,"Com o limite, a etapa travada fica visível e o time para de puxar trabalho novo."],
["Durante a Sprint Planning, há divergência sobre quantos itens cabem na Sprint. Segundo o Guia do Scrum, a decisão cabe",["aos Developers","ao Product Owner","ao Scrum Master","ao patrocinador do projeto","ao gerente funcional"],0,"Os Developers selecionam os itens, em conversa com o PO."]]);

T("eng-test","eng","Testes, TDD e BDD","BC",1,
"O TDD escreve o teste que falha antes do código. O BDD descreve o comportamento em linguagem que o negócio entende.",
`<h4>Níveis</h4><p><b>Unidade</b> (uma classe ou função), <b>integração</b> (a conversa entre partes), <b>sistema</b> (o todo contra os requisitos) e <b>aceitação</b> (o cliente aprova). <b>Regressão</b> repete testes depois de uma mudança.</p>
<h4>Técnicas</h4><table><tr><th>Caixa-preta (só entradas e saídas)</th><th>Caixa-branca (olha o código)</th></tr><tr><td>Partição de equivalência, valor limite, tabela de decisão, transição de estados</td><td>Cobertura de comandos, de decisões e de caminhos; complexidade ciclomática</td></tr></table>
<p>Complexidade ciclomática: <code>V(G) = arestas - nós + 2</code>, ou decisões + 1. É o número de caminhos independentes.</p>
<h4>Ciclo do TDD</h4><p><b>Vermelho</b> (teste falha), <b>verde</b> (código mínimo para passar), <b>refatorar</b> (melhorar sem mudar o comportamento).</p>
<pre>@Test
void naoAceitaIdadeMenorQue18() {
  assertThrows(IllegalArgumentException.class, () -> new Inscricao(17));
}</pre>
<h4>BDD</h4><p>Cenário em Gherkin: <b>Dado</b> um contexto, <b>quando</b> algo acontece, <b>então</b> espero um resultado. O nome do teste é uma frase sobre o comportamento.</p>`,
["Cobertura de 100% não prova ausência de defeito.","No TDD, a refatoração vem depois do teste verde, não antes.","Mock verifica interação. Stub só devolve resposta pronta."],
[["Ordem do ciclo TDD?","Vermelho, verde, refatorar."],["V(G) de um método com 3 ifs simples?","4 (decisões + 1)."],["Valor limite é caixa-preta ou branca?","Caixa-preta."]],
[["A cobertura total de comandos garante que o programa esteja livre de defeitos.",false,"Ela só mostra que todo comando foi executado, não que o resultado esteja certo em todos os casos."],
["No TDD, o teste automatizado é escrito antes do código de produção que o fará passar.",true,"É a etapa vermelha do ciclo."],
["Um campo aceita valores de 1 a 100. Pela análise de valor limite, o conjunto mais adequado de entradas é",["0, 1, 100 e 101","10, 20, 30 e 40","1, 50 e 60","25, 50 e 75","apenas 50"],0,"A técnica testa as bordas e os vizinhos imediatos."]]);

T("eng-arq","eng","Camadas, MVC, microsserviços e DDD","BC",1,
"Microsserviço troca simplicidade por independência: cada serviço tem o próprio deploy e, em geral, o próprio banco.",
`<table><tr><th>Estilo</th><th>Ideia</th><th>Custo</th></tr><tr><td>Monólito</td><td>Um deploy só, chamadas em memória</td><td>Escala e publica tudo junto</td></tr><tr><td>Camadas</td><td>Apresentação, negócio e dados</td><td>Mudança pode atravessar todas</td></tr><tr><td>SOA</td><td>Serviços corporativos reutilizáveis, muitas vezes com barramento (ESB)</td><td>Barramento vira ponto central</td></tr><tr><td>Microsserviços</td><td>Serviços pequenos por capacidade de negócio</td><td>Rede, consistência e observabilidade</td></tr><tr><td>Eventos</td><td>Produtor publica, consumidores reagem</td><td>Consistência eventual e rastreio difícil</td></tr></table>
<h4>MVC</h4><p><b>Model</b>: dados e regras. <b>View</b>: apresentação. <b>Controller</b>: recebe a entrada e coordena. Regra de negócio no controller é o desvio clássico.</p>
<h4>Peças de microsserviços</h4><ul><li><b>API Gateway</b>: entrada única, com autenticação, roteamento e limite de requisições.</li><li><b>Circuit breaker</b>: para de chamar um serviço que está falhando. Estados fechado, aberto e meio aberto.</li><li><b>Saga</b>: transação distribuída em passos com compensação, por orquestração (há um coordenador) ou coreografia (cada um reage a eventos).</li><li><b>Service discovery</b>: encontra as instâncias ativas.</li></ul>
<h4>DDD</h4><p><b>Entidade</b> tem identidade. <b>Objeto de valor</b> é definido pelos atributos. <b>Agregado</b> tem uma raiz que protege as regras. <b>Contexto delimitado</b> é a fronteira em que um modelo vale. <b>Linguagem ubíqua</b> é o vocabulário comum entre negócio e código.</p>`,
["Banco de dados compartilhado entre microsserviços aumenta o acoplamento.","Na coreografia não há coordenador central. Na orquestração, há.","Microsserviço não elimina complexidade: move parte dela para a rede e a operação."],
[["Estado do circuit breaker que testa a recuperação?","Meio aberto (half-open)."],["Entidade ou objeto de valor: CPF como tipo?","Objeto de valor."],["Saga com coordenador central?","Orquestração."]],
[["Em microsserviços, o compartilhamento de um único banco de dados entre todos os serviços favorece o baixo acoplamento.",false,"O banco comum acopla os serviços pelo esquema de dados."],
["No padrão MVC, o Controller trata as entradas do usuário e aciona o Model e a View.",true,"Ele coordena. Dados e regras ficam no Model."],
["Um serviço de pagamento está instável e as chamadas a ele esgotam as threads do serviço de pedidos. O padrão que interrompe temporariamente essas chamadas é",["Circuit Breaker","Singleton","Saga coreografada","Front Controller","Repository"],0,"O circuito abre após falhas seguidas e evita a falha em cascata."]]);

T("eng-gof","eng","Padrões de projeto GoF","BC",1,
"São 23 padrões em três grupos: criação, estrutura e comportamento. A prova descreve o problema e pede o nome.",
`<table><tr><th>Criação (5)</th><th>Estrutura (7)</th><th>Comportamento (11)</th></tr><tr><td>Abstract Factory, Builder, Factory Method, Prototype, Singleton</td><td>Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy</td><td>Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor</td></tr></table>
<h4>Frases que identificam</h4><ul><li><b>Abstract Factory</b>: cria famílias de objetos relacionados.</li><li><b>Builder</b>: monta objeto complexo por etapas.</li><li><b>Adapter</b>: converte uma interface em outra.</li><li><b>Bridge</b>: separa abstração de implementação.</li><li><b>Composite</b>: trata parte e todo do mesmo jeito, em árvore.</li><li><b>Decorator</b>: acrescenta responsabilidade em execução.</li><li><b>Facade</b>: interface simples para um subsistema.</li><li><b>Proxy</b>: representante que controla o acesso.</li><li><b>Observer</b>: avisa os dependentes quando o estado muda.</li><li><b>Strategy</b>: algoritmos intercambiáveis.</li><li><b>State</b>: o comportamento muda com o estado interno.</li><li><b>Template Method</b>: esqueleto na superclasse, passos nas subclasses.</li><li><b>Memento</b>: guarda e restaura o estado sem expor os detalhes.</li></ul>
<pre>interface Desconto { BigDecimal aplicar(BigDecimal v); }        // Strategy
class Caixa {
  BigDecimal fechar(BigDecimal v, Desconto d) { return d.aplicar(v); }
}</pre>`,
["Adapter muda a interface. Decorator mantém a interface e acrescenta comportamento.","Strategy é escolhido por quem usa. State costuma trocar sozinho.","Facade simplifica o acesso, mas não proíbe usar o subsistema diretamente."],
[["Restaurar um estado anterior sem quebrar o encapsulamento?","Memento."],["Hierarquia parte-todo?","Composite."],["Famílias de objetos relacionados?","Abstract Factory."]],
[["O padrão Facade fornece uma interface unificada e mais simples para um conjunto de interfaces de um subsistema.",true,"É a definição do padrão estrutural Facade."],
["Composite é um padrão criacional destinado a clonar objetos.",false,"Composite é estrutural. Clonar é o Prototype."],
["Um sistema deve notificar automaticamente e-mail, SMS e auditoria quando uma inscrição é paga, sem que a inscrição conheça as classes concretas. O padrão indicado é",["Observer","Builder","Flyweight","Bridge","Prototype"],0,"O sujeito notifica assinantes por uma interface comum."]]);

T("eng-api","eng","REST, SOAP, GraphQL, gRPC e WebSocket","BC",1,
"REST é um estilo arquitetural sobre recursos. SOAP é um protocolo baseado em XML. A escolha depende do contrato e do padrão de comunicação.",
`<table><tr><th>Opção</th><th>Marca</th><th>Quando usar</th></tr><tr><td>REST</td><td>Recursos com URI, métodos HTTP, sem estado no servidor</td><td>API pública e CRUD</td></tr><tr><td>SOAP</td><td>XML com envelope, contrato WSDL, WS-Security</td><td>Integração formal e legado</td></tr><tr><td>GraphQL</td><td>Um endpoint, o cliente escolhe os campos</td><td>Telas com dados variados</td></tr><tr><td>gRPC</td><td>HTTP/2 e Protocol Buffers, com streaming</td><td>Comunicação interna de baixa latência</td></tr><tr><td>WebSocket</td><td>Canal bidirecional sobre uma conexão TCP, iniciado por HTTP</td><td>Chat, cotação ao vivo</td></tr></table>
<h4>Restrições REST</h4><p>Cliente-servidor, sem estado (stateless), cacheável, interface uniforme, sistema em camadas e código sob demanda (opcional).</p>
<h4>Métodos</h4><p><b>Seguros</b>: GET, HEAD, OPTIONS. <b>Idempotentes</b>: os seguros mais PUT e DELETE. <b>POST</b> não é idempotente. <b>PATCH</b> não é idempotente por definição.</p>
<h4>Códigos</h4><p>201 criado, 204 sem conteúdo, 301 movido, 304 não modificado, 400 requisição inválida, 401 não autenticado, 403 sem permissão, 404 não encontrado, 409 conflito, <b>429 excesso de requisições</b>, 500 erro interno, 502 gateway inválido, 503 indisponível.</p>`,
["401 é falta de autenticação. 403 é falta de permissão.","gRPC usa HTTP/2 como transporte, não HTTP/1.1.","GraphQL não é banco de dados nem substitui SQL: é linguagem de consulta para APIs."],
[["Código para excesso de requisições?","429."],["PUT é idempotente?","Sim."],["Formato padrão de serialização do gRPC?","Protocol Buffers."]],
[["O método POST é idempotente, pois repetir a requisição produz sempre o mesmo estado no servidor.",false,"Repetir um POST pode criar vários recursos."],
["Em REST, cada requisição deve conter as informações necessárias ao seu processamento, sem depender de sessão guardada no servidor.",true,"É a restrição stateless."],
["Uma aplicação precisa enviar cotações do servidor ao navegador e receber ordens do usuário na mesma conexão persistente. A tecnologia mais adequada é",["WebSocket","SOAP","REST com cache","FTP","WSDL"],0,"WebSocket oferece comunicação bidirecional em conexão única."]]);

T("eng-web","eng","Arquitetura web: HTTP, proxy, cache e balanceamento","B",2,
"O HTTP/2 multiplexa várias requisições em uma conexão. O HTTP/3 troca o TCP pelo QUIC, sobre UDP.",
`<table><tr><th>Versão</th><th>Transporte</th><th>Novidade</th></tr><tr><td>HTTP/1.1</td><td>TCP</td><td>Conexão persistente por padrão</td></tr><tr><td>HTTP/2</td><td>TCP</td><td>Formato binário, multiplexação e compressão de cabeçalho</td></tr><tr><td>HTTP/3</td><td>QUIC sobre UDP</td><td>Evita que a perda de um pacote trave todos os fluxos</td></tr></table>
<h4>Quem fica na frente</h4><p><b>Proxy direto</b> representa o cliente. <b>Proxy reverso</b> representa o servidor e pode fazer TLS, cache e balanceamento. <b>CDN</b> entrega conteúdo perto do usuário.</p>
<h4>Balanceamento</h4><p><b>Round robin</b> distribui em rodízio. <b>Least connections</b> manda para quem tem menos conexões. <b>IP hash</b> mantém o cliente no mesmo servidor. Camada 4 olha IP e porta; camada 7 olha URL e cabeçalho. Em <b>ativo-ativo</b> todos atendem; em <b>ativo-passivo</b> um espera a falha do outro.</p>
<h4>Cache</h4><p><b>Cache-aside</b>: a aplicação consulta o cache e, se faltar, busca no banco e grava. <b>Write-through</b>: grava nos dois. <b>TTL</b> define a validade. <b>ETag</b> permite responder 304.</p>
<h4>TLS</h4><p>O handshake usa criptografia assimétrica para autenticar e combinar chaves. Os dados seguem com criptografia simétrica, que é mais rápida.</p>`,
["Conexão persistente já existia no HTTP/1.1.","No modo ativo-passivo, o nó de espera não divide a carga normal.","Escala horizontal acrescenta máquinas. Escala vertical aumenta a máquina."],
[["Transporte do HTTP/3?","QUIC, sobre UDP."],["Proxy que protege o servidor?","Proxy reverso."],["O que o TTL define?","Por quanto tempo o dado em cache vale."]],
[["O HTTP/2 permite que várias requisições e respostas trafeguem ao mesmo tempo na mesma conexão TCP.",true,"É a multiplexação."],
["No balanceamento ativo-passivo, todos os nós recebem tráfego de produção de forma simultânea.",false,"Isso é ativo-ativo."],
["Um balanceador encaminha /api para um grupo de servidores e /imagens para outro. Essa decisão exige balanceamento na camada",["7 (aplicação)","2 (enlace)","3 (rede)","4 (transporte)","1 (física)"],0,"O caminho da URL só é visível na camada de aplicação."]]);

T("eng-devops","eng","DevOps, CI/CD e Git","BC",1,
"Integração contínua junta e testa o código com frequência. Entrega contínua deixa pronto para publicar. Implantação contínua publica sozinha.",
`<p><b>Caiu na discursiva do BACEN em 2024</b>: a situação-problema pediu as etapas do DevOps e a relação com CI, entrega contínua, Ansible, Prometheus e shift-left.</p>
<table><tr><th>Prática</th><th>Vai até onde</th><th>Aprovação humana</th></tr><tr><td>Integração contínua (CI)</td><td>Build e testes a cada integração</td><td>Não</td></tr><tr><td>Entrega contínua (CD)</td><td>Artefato pronto para produção</td><td>Sim, para publicar</td></tr><tr><td>Implantação contínua (CD)</td><td>Produção</td><td>Não</td></tr></table>
<h4>As oito etapas</h4><p>Planejar, codificar, compilar (build), testar, lançar (release), implantar (deploy), operar e monitorar.</p>
<h4>Estratégias de publicação</h4><p><b>Blue-green</b>: dois ambientes e troca de tráfego. <b>Canary</b>: uma fatia pequena de usuários primeiro. <b>Rolling</b>: troca instância por instância. <b>Feature flag</b>: liga a função sem novo deploy.</p>
<h4>DevSecOps e shift-left</h4><p>Levar teste e segurança para o começo do ciclo. <b>SAST</b> lê o código parado. <b>DAST</b> ataca a aplicação rodando. <b>SCA</b> verifica dependências.</p>
<h4>Git</h4><pre>git fetch            # baixa as referências, não mexe no seu branch
git pull             # fetch + integração (merge ou rebase)
git merge feature    # une históricos; pode criar commit de merge
git rebase main      # reaplica seus commits sobre main, com novos hashes
git revert abc123    # cria um commit que desfaz outro</pre>`,
["Entrega contínua não é o mesmo que implantação contínua.","rebase reescreve histórico: evite em branch compartilhado.","Commit grava no repositório local. Quem envia ao remoto é o push."],
[["SAST ou DAST: analisa o sistema em execução?","DAST."],["git pull é a soma de quê?","fetch mais merge (ou rebase)."],["Publicar para 5% dos usuários primeiro?","Canary."]],
[["O comando git commit envia as alterações diretamente ao repositório remoto.",false,"Ele grava no repositório local. O envio é feito por git push."],
["Shift-left é antecipar atividades como testes e verificações de segurança no ciclo de desenvolvimento.",true,"Achar o problema cedo custa menos."],
["Após passar por build e testes automatizados, cada versão fica pronta, mas só vai à produção depois da aprovação de um gestor. A prática descrita é",["entrega contínua","implantação contínua","integração contínua apenas","blue-green","trunk-based development"],0,"Há automação até o fim, mas a publicação depende de decisão humana."]]);

T("eng-srv","eng","Serverless, FaaS e BaaS","B",2,
"No serverless ainda há servidores. A diferença é que o provedor cuida deles e cobra pelo uso.",
`<p><b>FaaS</b> (função como serviço): você entrega uma função que responde a eventos, em contêiner efêmero e sem estado. <b>BaaS</b> (backend como serviço): você consome serviço pronto por API, como autenticação e banco.</p>
<table><tr><th>Vantagem</th><th>Limite</th></tr><tr><td>Escala automática, inclusive até zero</td><td>Partida a frio (cold start)</td></tr><tr><td>Pagamento por execução</td><td>Tempo máximo de execução</td></tr><tr><td>Menos operação</td><td>Dependência do provedor (lock-in) e depuração mais difícil</td></tr></table>
<h4>Quando faz sentido</h4><p>Carga irregular, processamento de arquivo enviado, tarefa agendada, webhook. Carga alta e constante costuma ficar mais barata em contêiner ou máquina reservada.</p>
<h4>Estado</h4><p>A função não deve depender de memória local entre execuções. O estado vai para banco, cache ou armazenamento de objetos.</p>
<h4>Caso</h4><p>O candidato envia uma foto na inscrição. O upload dispara uma função, que reduz a imagem e grava o resultado. Se ninguém se inscreve à noite, nada roda e nada é cobrado pela execução.</p>`,
["Serverless não significa ausência de servidores.","FaaS é orientado a eventos e sem estado. BaaS é serviço de terceiro consumido por API.","Cold start é atraso na primeira execução, não falha."],
[["O que é cold start?","O atraso para preparar o ambiente quando não há instância pronta."],["Autenticação pronta por API é FaaS ou BaaS?","BaaS."],["Onde guardar o estado de uma função?","Em serviço externo, como banco ou cache."]],
[["Na computação serverless, a gestão da infraestrutura de servidores é do provedor de nuvem.",true,"O cliente cuida do código e da configuração."],
["No FaaS, recomenda-se manter o estado da sessão na memória local da função, pois a mesma instância atende todas as chamadas.",false,"A instância é efêmera e pode haver várias. O estado deve ficar fora."],
["Uma função pouco usada apresenta latência alta apenas na primeira chamada após período ocioso. O fenômeno é conhecido como",["cold start","deadlock","thrashing","split-brain","overfitting"],0,"O provedor precisa criar o ambiente antes de executar."]]);

T("eng-cod","eng","Java e Python para prova","B",1,
"A prova mostra um trecho curto e pergunta o resultado. Treine leitura de recursão, coleções e exceções.",
`<h4>Recursão em Java</h4><pre>static int f(int n) {
  if (n <= 1) return 1;     // caso base
  return n * f(n - 1);      // f(4) = 4*3*2*1 = 24
}</pre><p>Sem caso base alcançável, ocorre <code>StackOverflowError</code>.</p>
<h4>Java que cai</h4><ul><li><b>Checked</b> (IOException) exige tratar ou declarar. <b>Unchecked</b> (RuntimeException) não exige.</li><li>Lambda só usa variável local <b>effectively final</b>.</li><li><code>==</code> compara referência em objetos. <code>equals</code> compara conteúdo.</li><li><b>List</b> aceita repetidos e tem ordem. <b>Set</b> não aceita repetidos. <b>Map</b> guarda chave e valor.</li><li>JPA é a especificação. Hibernate é uma implementação. Carregamento <b>LAZY</b> adia a busca; <b>EAGER</b> traz junto.</li></ul>
<h4>Python que cai</h4><pre>x = [1, 2, 3, 4]
print(len(x))                      # 4
print(x[1:3])                      # [2, 3]
print([n*n for n in x if n % 2])   # [1, 9]
print(sum(n*n for n in x))         # 30, com gerador</pre><p>Lista é mutável, tupla é imutável. Bloco é definido por indentação. <code>map(lambda a, b: a*b, [1,2,3], [4,5])</code> para no menor iterável.</p>
<h4>Assíncrono e threads</h4><p><code>asyncio</code> usa uma thread com laço de eventos: bom para espera de rede. Threads no CPython tradicional sofrem com o GIL em tarefa pesada de CPU, em que processos costumam render mais.</p>`,
["asyncio não é multithreading.","len em Python é função, não método: len(x), e não x.len().","Fatiamento exclui o índice final: x[1:3] traz as posições 1 e 2."],
[["x = 'BACEN'; x[-1]?","'N'."],["JPA é framework ou especificação?","Especificação."],["O que é effectively final?","Variável que não muda de valor depois de atribuída."]],
[["Em Python, a expressão len([10, 20, 30]) resulta em 3.",true,"len devolve a quantidade de elementos."],
["Em Java, comparar duas strings com o operador == verifica se o conteúdo delas é igual.",false,"Compara referências. O conteúdo é comparado com equals."],
["Considere f(n) = 0 se n = 0, e f(n) = n + f(n-1) nos demais casos. O valor de f(5) é",["15","5","10","20","120"],0,"5 + 4 + 3 + 2 + 1 + 0 = 15."]]);

T("eng-front","eng","HTML, CSS, JavaScript e XML/JSON","C",3,
"HTML estrutura, CSS apresenta e JavaScript dá comportamento. A Quadrix troca essas funções entre si.",
`<table><tr><th>Tecnologia</th><th>Papel</th><th>Não faz</th></tr><tr><td>HTML</td><td>Marcação e semântica: header, nav, main, section, article, footer</td><td>Lógica condicional</td></tr><tr><td>CSS</td><td>Cor, fonte e layout (flexbox, grid)</td><td>Acesso a banco de dados</td></tr><tr><td>JavaScript</td><td>Comportamento no navegador e, com Node.js, no servidor</td><td></td></tr></table>
<h4>CSS que cai</h4><p><b>position</b>: static (padrão), relative (em relação a si), absolute (ao ancestral posicionado), fixed (à janela) e sticky. Especificidade: estilo inline, depois id, depois classe, depois elemento.</p>
<h4>JavaScript</h4><pre>const url = "/api/provas";
fetch(url).then(r => r.json()).then(d => console.log(d));
console.log(1 === "1");   // false: compara valor e tipo
console.log(1 == "1");    // true: converte antes</pre><p><code>let</code> e <code>const</code> têm escopo de bloco. <code>var</code> tem escopo de função. O <b>DOM</b> é a árvore da página que o JavaScript manipula.</p>
<h4>JSON e XML</h4><p><b>JSON</b>: texto leve, com string, número, booleano, nulo, objeto e lista. Não tem tipo data nem comentário. <b>XML</b>: marcação hierárquica com tags próprias, validada por DTD ou XSD.</p>
<h4>PWA</h4><p>Aplicação web instalável, com manifesto e service worker, que pode funcionar offline.</p>`,
["Java e JavaScript são linguagens diferentes.","HTML não é linguagem de programação.","JSON é independente de linguagem, apesar do nome."],
[["Que recurso permite a um PWA funcionar offline?","Service worker."],["=== compara o quê?","Valor e tipo."],["position: fixed é relativo a quê?","À janela de visualização."]],
[["O CSS permite consultar diretamente um banco de dados para preencher elementos da página.",false,"CSS cuida só da apresentação."],
["O JSON é um formato de texto usado para troca de dados entre aplicações escritas em linguagens diferentes.",true,"Ele é independente de linguagem."],
["O JavaScript pode ser executado tanto no navegador quanto no servidor.",true,"No servidor, por exemplo, com Node.js."]]);

T("eng-ux","eng","UX, UI e blockchain","B",3,
"UI é a tela. UX é a experiência inteira. No blockchain, cada bloco guarda o hash do anterior, e por isso alterar o passado aparece.",
`<p>São assuntos de poucos itens, mas os dois apareceram na prova de TI do BACEN em 2024.</p>
<h4>UX e UI</h4><table><tr><th>UX (experiência)</th><th>UI (interface)</th></tr><tr><td>Pesquisa, jornada, arquitetura da informação, teste de usabilidade</td><td>Cor, tipografia, botões, componentes, estados</td></tr><tr><td>Pergunta: a pessoa resolve o que veio fazer?</td><td>Pergunta: a tela é clara e consistente?</td></tr></table>
<p><b>Heurísticas de Nielsen</b> (10), entre elas: visibilidade do estado do sistema, linguagem do usuário, controle e liberdade, consistência, prevenção de erros, reconhecer em vez de lembrar, ajuda para se recuperar de erros. <b>Wireframe</b> é o esqueleto; <b>protótipo</b> simula o uso. <b>WCAG</b> trata de acessibilidade: perceptível, operável, compreensível e robusto.</p>
<h4>DLT e blockchain</h4><p><b>DLT</b> é o registro distribuído entre participantes. <b>Blockchain</b> é um tipo de DLT com blocos encadeados por hash. Nem toda DLT é blockchain.</p>
<ul><li>A transação é <b>assinada</b> com a chave privada e conferida com a pública.</li><li><b>Consenso</b>: prova de trabalho (custo computacional), prova de participação (valor em garantia) ou algoritmos tolerantes a falhas em redes com permissão.</li><li><b>Pública</b>: qualquer um participa. <b>Permissionada</b>: participantes autorizados.</li><li><b>Contrato inteligente</b>: código executado na rede quando a condição ocorre.</li></ul>`,
["UI faz parte de UX, mas não a resume.","Blockchain não cifra os dados por padrão: garante integridade, não sigilo.","Assinatura usa a chave privada, não a pública."],
[["Teste de usabilidade é mais ligado a UX ou UI?","UX."],["O que liga um bloco ao anterior?","O hash do bloco anterior."],["Toda DLT é blockchain?","Não. O contrário é que vale."]],
[["O design de interface (UI) abrange toda a experiência do usuário, inclusive o atendimento fora do sistema.",false,"Isso é UX. A UI trata da interface."],
["Em um blockchain, alterar uma transação antiga muda o hash do bloco e quebra o encadeamento com os seguintes.",true,"É o que torna a adulteração detectável."],
["Em uma rede DLT, a autoria de uma transação é comprovada por",["assinatura feita com a chave privada do emissor","cifra com a chave pública do emissor","senha compartilhada entre os nós","endereço IP do emissor","ordem de chegada ao nó"],0,"Os demais conferem a assinatura com a chave pública."]]);
