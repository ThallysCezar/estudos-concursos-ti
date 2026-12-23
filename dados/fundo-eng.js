/* APROFUNDAMENTO. F(id do tópico, texto que entra depois do resumo, cartões a mais, questões inéditas a mais).
   Acrescente cartões e questões sempre no fim: o progresso é guardado pela posição. */
window.FUNDO = window.FUNDO || {};
window.F = function(id,h,f,q){ var t=TOPICOS.filter(function(x){return x.id===id;})[0]; if(!t) throw new Error("tópico "+id); FUNDO[id]=h; t.f=t.f.concat(f||[]); t.q=t.q.concat(q||[]); };

F("eng-agil",`
<h4>Como uma Sprint acontece</h4>
<p>Imagine um time que mantém o sistema de inscrições de um órgão, com Sprint de duas semanas.</p>
<ol><li><b>Planning.</b> O time responde três perguntas: por que esta Sprint tem valor (nasce a Meta da Sprint), o que pode ser feito (itens escolhidos do Product Backlog) e como será feito (o plano). O resultado é o Sprint Backlog.</li>
<li><b>Daily.</b> Todo dia, 15 minutos. É dos Developers e serve para ajustar o plano rumo à meta. O Guia de 2020 não traz mais as três perguntas ("o que fiz ontem" e companhia): elas viraram uma opção.</li>
<li><b>Review.</b> O time mostra o Incremento às partes interessadas e, juntos, decidem o que fazer a seguir. É uma conversa de trabalho, não um portão de aprovação. O Incremento pode ser entregue antes dela.</li>
<li><b>Retrospective.</b> Fecha a Sprint. O time escolhe as melhorias mais úteis na sua forma de trabalhar.</li></ol>
<p>Os tempos máximos (8h, 4h e 3h) valem para Sprint de um mês. Em Sprint menor, os eventos costumam ser mais curtos. O <b>refinamento</b> do backlog é uma atividade contínua, e não um evento.</p>
<h4>O que muda e o que não muda durante a Sprint</h4>
<table><tr><th>Pode</th><th>Não pode</th></tr><tr><td>Renegociar o escopo com o PO conforme o time aprende</td><td>Fazer mudança que ponha em risco a Meta da Sprint</td></tr><tr><td>Refinar o Product Backlog</td><td>Reduzir a qualidade para caber mais trabalho</td></tr><tr><td>Cancelar a Sprint, se a meta ficar obsoleta (decisão do PO)</td><td>Esticar a Sprint porque o trabalho não terminou</td></tr></table>
<p>Item que não atende à Definição de Pronto não entra no Incremento nem é apresentado na Review. Ele volta ao Product Backlog.</p>
<h4>Kanban com números</h4>
<p>A <b>Lei de Little</b> liga as três medidas do fluxo: <code>tempo médio de ciclo = trabalho em andamento ÷ vazão</code>. Um time com 12 itens abertos que conclui 3 por dia leva, em média, 4 dias por item. Se baixar o WIP para 6 e mantiver a vazão, o tempo cai para 2 dias. É por isso que limitar o trabalho em andamento acelera a entrega.</p>
<h4>Scrum e Kanban lado a lado</h4>
<table><tr><th></th><th>Scrum</th><th>Kanban</th></tr><tr><td>Ritmo</td><td>Sprints de duração fixa</td><td>Fluxo contínuo</td></tr><tr><td>Papéis</td><td>Três responsabilidades</td><td>Nenhum papel obrigatório</td></tr><tr><td>Limite de trabalho</td><td>O que cabe na Sprint</td><td>WIP por coluna do quadro</td></tr><tr><td>Entrada de item novo</td><td>Em geral, na próxima Sprint</td><td>Quando abre vaga na coluna</td></tr></table>
<h4>Os quatro valores do Manifesto Ágil</h4>
<ul><li>Indivíduos e interações mais que processos e ferramentas.</li><li>Software em funcionamento mais que documentação abrangente.</li><li>Colaboração com o cliente mais que negociação de contratos.</li><li>Responder a mudanças mais que seguir um plano.</li></ul><p>"Mais que" não significa "em vez de". O manifesto valoriza os dois lados, e o da esquerda mais.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "Na Sprint Review, o Scrum Master aprova o Incremento, que só então pode ser liberado." Há dois erros. O Scrum Master não aprova nada, e a entrega não depende da Review. Quando o item junta papel e evento, confira os dois separadamente.</p></section>`,
[["Qual é a fórmula da Lei de Little no Kanban?","Tempo médio de ciclo = trabalho em andamento ÷ vazão."],["Refinamento do backlog é um evento do Scrum?","Não. É uma atividade contínua."],["O que acontece com o item que não atinge a Definição de Pronto?","Volta ao Product Backlog e não é apresentado na Review."]],
[["No Scrum, o Incremento só pode ser entregue aos usuários depois da Sprint Review.",false,"O Incremento pode ser entregue antes do fim da Sprint. A Review não é um portão de liberação."],
["Um time Kanban tem 20 itens em andamento e conclui 5 por dia. O tempo médio de ciclo é",["4 dias","5 dias","15 dias","25 dias","100 dias"],0,"Lei de Little: 20 ÷ 5 = 4 dias."],
["O Manifesto Ágil recomenda eliminar a documentação para acelerar a entrega de software.",false,"Ele valoriza mais o software em funcionamento, sem dispensar documentação."]]);

F("eng-req",`
<h4>Como escrever um requisito que dá para testar</h4>
<p>"O sistema deve ser rápido" não serve, porque ninguém consegue provar que foi atendido. "A consulta de inscrição responde em até 2 segundos para 95% das chamadas, com 5 mil usuários simultâneos" serve. Um bom requisito é completo, consistente com os outros, sem ambiguidade, verificável, rastreável e necessário.</p>
<h4>Níveis de requisito</h4>
<table><tr><th>Nível</th><th>Quem lê</th><th>Exemplo</th></tr><tr><td>De negócio</td><td>Direção</td><td>Reduzir em 30% as filas presenciais</td></tr><tr><td>De usuário</td><td>Cliente e gestor</td><td>O candidato acompanha a inscrição pela internet</td></tr><tr><td>De sistema</td><td>Desenvolvedor e testador</td><td>Exibir a situação do pagamento em até 1 hora após a compensação</td></tr></table>
<p><b>Regra de negócio</b> é diferente de requisito. Ela existe mesmo sem o sistema: "a inscrição custa R$ 100". O requisito diz como o sistema aplica a regra.</p>
<h4>Histórias de usuário</h4>
<p>Formato: <i>como</i> [papel], <i>quero</i> [ação], <i>para</i> [benefício]. A história é um convite à conversa, e os <b>critérios de aceitação</b> dizem quando ela está pronta. O acrônimo <b>INVEST</b> resume a boa história: independente, negociável, valiosa, estimável, pequena e testável. Uma história grande demais é um <b>épico</b> e precisa ser dividida.</p>
<h4>Priorização</h4>
<ul><li><b>MoSCoW</b>: precisa ter, deveria ter, poderia ter e não terá desta vez.</li><li><b>Kano</b>: requisitos básicos (a falta irrita), de desempenho (quanto mais, melhor) e atrativos (surpreendem).</li><li><b>Valor contra esforço</b>: começa pelo que entrega muito e custa pouco.</li></ul>
<h4>Mudança e rastreabilidade</h4>
<p>A <b>matriz de rastreabilidade</b> liga cada requisito à origem, ao projeto, ao código e ao teste. Quando alguém pede uma mudança, ela mostra o que será afetado. Rastrear <i>para trás</i> leva à origem do requisito. Rastrear <i>para a frente</i> leva ao que foi construído a partir dele.</p>
<p>O controle de mudança segue um caminho: pedido, análise de impacto e custo, decisão, implementação e atualização dos documentos.</p>
<h4>Validação na prática</h4>
<p>As técnicas são revisão por pares, prototipação e geração de casos de teste. A última é reveladora: se ninguém consegue escrever um teste para o requisito, ele está mal escrito.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela troca os nomes dos grupos de requisitos não funcionais. "O sistema deve seguir o padrão de desenvolvimento do órgão" nasce de uma política interna, então é <b>organizacional</b>. "O sistema deve cumprir a LGPD" vem de fora, então é <b>externo</b>. "O sistema deve ficar disponível 99,9% do tempo" descreve o produto, então é <b>de produto</b>.</p></section>`,
[["O que significa INVEST?","Independente, negociável, valiosa, estimável, pequena e testável."],["Regra de negócio depende do sistema para existir?","Não. Ela existe no negócio, com ou sem sistema."]],
[["A frase \"o sistema deve ser fácil de usar\" é um requisito não funcional verificável.",false,"Sem medida, não há como verificar. Seria preciso, por exemplo, um tempo máximo para concluir uma tarefa."],
["No método MoSCoW, um requisito classificado como \"não terá desta vez\" está descartado de forma definitiva do produto.",false,"Ele fica fora do período atual, mas pode voltar em outro."],
["Um requisito exige que o sistema use a linguagem definida na política interna de TI do órgão. Ele é não funcional",["organizacional","externo","de produto","de domínio funcional","de usuário"],0,"A origem é uma política da própria organização."]]);

F("eng-uml",`
<h4>Ler um diagrama de classes</h4>
<p>Cada classe tem três compartimentos: nome, atributos e operações. Os símbolos de visibilidade são <code>+</code> público, <code>-</code> privado, <code>#</code> protegido e <code>~</code> de pacote. Nome em itálico indica classe ou operação abstrata, e sublinhado indica membro estático.</p>
<p>A <b>multiplicidade</b> fica na ponta oposta à classe que você está lendo. Em <code>Candidato 1 —— 0..* Inscricao</code>, um candidato tem de zero a várias inscrições, e cada inscrição pertence a exatamente um candidato.</p>
<table><tr><th>Notação</th><th>Significa</th></tr><tr><td>1</td><td>Exatamente um</td></tr><tr><td>0..1</td><td>Opcional, no máximo um</td></tr><tr><td>* ou 0..*</td><td>Zero ou mais</td></tr><tr><td>1..*</td><td>Pelo menos um</td></tr></table>
<h4>Setas que confundem</h4>
<ul><li><b>Generalização</b>: linha cheia com triângulo vazio, apontando para a superclasse.</li><li><b>Realização</b>: linha tracejada com triângulo vazio, apontando para a interface.</li><li><b>Dependência</b>: linha tracejada com seta aberta, apontando para quem é usado.</li><li><b>Agregação e composição</b>: o losango fica do lado do todo.</li></ul>
<h4>Sequência e atividades</h4>
<p>No <b>diagrama de sequência</b>, o tempo corre de cima para baixo. A mensagem síncrona tem ponta cheia, e a assíncrona tem ponta aberta. Os fragmentos mais cobrados são <code>alt</code> (se e senão), <code>opt</code> (se), <code>loop</code> (repetição) e <code>par</code> (paralelo).</p>
<p>No <b>diagrama de atividades</b>, a barra que divide o fluxo é o <i>fork</i> e a que junta é o <i>join</i>. As raias (partições) mostram quem executa cada ação. O losango é decisão, com uma condição entre colchetes em cada saída.</p>
<h4>Princípios SOLID</h4>
<table><tr><th>Letra</th><th>Ideia</th><th>Sinal de violação</th></tr><tr><td>S, responsabilidade única</td><td>Uma classe tem um só motivo para mudar</td><td>Classe que calcula, grava e envia e-mail</td></tr><tr><td>O, aberto e fechado</td><td>Aberta para extensão, fechada para modificação</td><td>Um <code>if</code> novo a cada tipo novo</td></tr><tr><td>L, substituição de Liskov</td><td>A subclasse funciona onde a superclasse é esperada</td><td>Subclasse que lança erro em método herdado</td></tr><tr><td>I, segregação de interfaces</td><td>Interfaces pequenas, sob medida para o cliente</td><td>Classe obrigada a implementar método vazio</td></tr><tr><td>D, inversão de dependência</td><td>Depender de abstração, e não de classe concreta</td><td><code>new</code> do banco dentro da regra de negócio</td></tr></table>
<p><b>Coesão</b> alta e <b>acoplamento</b> baixo são o objetivo. Coesão é o quanto as partes de um módulo pertencem ao mesmo assunto. Acoplamento é o quanto um módulo depende dos outros.</p>
<h4>Classe abstrata ou interface em Java</h4>
<p>A classe abstrata pode ter estado (atributos de instância) e construtor. A interface não tem estado de instância, mas pode ter métodos <code>default</code>, <code>static</code> e, desde o Java 9, <code>private</code>. Uma classe estende uma só classe e implementa várias interfaces.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "No relacionamento <i>extend</i>, a seta parte do caso de uso base em direção ao caso que o estende." Errado. No <i>extend</i>, a seta sai do caso que estende e chega ao base. No <i>include</i>, ela sai do base e chega ao incluído. Nos dois, pense em quem conhece quem: a seta sai de quem conhece o outro.</p></section>`,
[["Qual fragmento do diagrama de sequência representa se e senão?","alt."],["Liskov, em uma frase?","A subclasse deve funcionar onde a superclasse é esperada."],["Para onde aponta a seta do extend?","Para o caso de uso base."]],
[["Uma interface em Java não pode conter método com implementação.",false,"Desde o Java 8 há métodos default e static. Desde o Java 9, também private."],
["Uma classe calcula o salário, grava no banco e envia e-mail. O princípio SOLID mais claramente violado é o",["da responsabilidade única","da substituição de Liskov","da segregação de interfaces","aberto e fechado","da herança múltipla"],0,"A classe tem três motivos diferentes para mudar."],
["Em um diagrama de classes, a multiplicidade 0..1 indica participação opcional e no máximo uma ocorrência.",true,"O zero permite a ausência, e o um limita a quantidade."]]);

F("eng-test",`
<h4>Erro, defeito e falha</h4>
<p>O <b>erro</b> (engano) é humano. Ele deixa um <b>defeito</b> no código. Quando o defeito é executado, pode causar uma <b>falha</b>, que é o comportamento errado visto por quem usa. Um defeito pode existir por anos sem falhar. Teste mostra a presença de defeitos, mas não prova a ausência deles.</p>
<h4>Partição de equivalência e valor limite, resolvidos</h4>
<p>Regra: a idade para se inscrever vai de 18 a 75 anos.</p>
<ul><li><b>Partições</b>: menor que 18 (inválida), de 18 a 75 (válida) e maior que 75 (inválida). Um valor de cada já cobre a técnica: 10, 40 e 80.</li><li><b>Valor limite</b>, com dois valores por fronteira: 17, 18, 75 e 76. É nas bordas que mora o erro clássico de trocar <code>&gt;=</code> por <code>&gt;</code>.</li></ul>
<h4>Cobertura, com um exemplo</h4>
<pre>int desconto(boolean socio, int valor) {
  int d = 0;
  if (socio) d += 10;
  if (valor > 100) d += 5;
  return d;
}</pre>
<table><tr><th>Critério</th><th>Testes mínimos</th></tr><tr><td>Comandos</td><td>1: sócio com valor 200 passa por todas as linhas</td></tr><tr><td>Decisões</td><td>2: (sócio, 200) e (não sócio, 50) exercitam o verdadeiro e o falso de cada if</td></tr><tr><td>Caminhos</td><td>4: todas as combinações</td></tr></table>
<p>A complexidade ciclomática é 2 decisões + 1 = <b>3</b>. Cobertura de decisões inclui a de comandos, mas o contrário não vale.</p>
<h4>Dublês de teste</h4>
<table><tr><th>Dublê</th><th>Para que serve</th></tr><tr><td>Dummy</td><td>Só preenche um parâmetro</td></tr><tr><td>Stub</td><td>Devolve respostas prontas</td></tr><tr><td>Mock</td><td>Verifica se as chamadas esperadas aconteceram</td></tr><tr><td>Spy</td><td>Registra as chamadas feitas a um objeto</td></tr><tr><td>Fake</td><td>Funciona de verdade, de forma simplificada, como um banco em memória</td></tr></table>
<p>Na integração incremental, o <b>stub</b> substitui o módulo de baixo (integração descendente) e o <b>driver</b> substitui quem chama (integração ascendente).</p>
<h4>Testes não funcionais</h4>
<p><b>Carga</b> mede o comportamento no volume esperado. <b>Estresse</b> passa do limite para ver como o sistema quebra e se recupera. <b>Pico</b> aplica um salto súbito. <b>Resistência</b> mantém carga por muito tempo e revela vazamento de memória. Há ainda segurança, usabilidade e compatibilidade.</p>
<h4>Pirâmide de testes</h4>
<p>Muitos testes de unidade na base, menos de integração no meio e poucos de ponta a ponta no topo. Quanto mais alto, mais lento, caro e frágil é o teste. O <b>teste de fumaça</b> verifica rápido se o básico funciona após uma publicação.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela apresenta teste de regressão como sinônimo de reteste. <b>Reteste</b> repete o caso que falhou, para confirmar a correção. <b>Regressão</b> procura efeito colateral no que já funcionava. Também troca alfa e beta: o <b>alfa</b> é feito no ambiente de quem desenvolve, e o <b>beta</b>, no ambiente do usuário.</p></section>`,
[["Teste alfa e teste beta: onde ocorre cada um?","Alfa no ambiente do desenvolvedor. Beta no ambiente do usuário."],["Que dublê verifica se as chamadas esperadas aconteceram?","Mock."],["Cobertura de comandos garante a de decisões?","Não. O contrário é que vale."]],
[["Uma regra concede frete grátis a pedidos acima de R$ 200, em valores inteiros. Pela análise de valor limite, o par de testes que revela a troca de > por >= é",["200 e 201","100 e 300","0 e 200","201 e 500","199 e 300"],0,"Com o operador errado, o pedido de 200 ganharia frete. Só o valor exato da borda mostra o defeito."],
["O teste de estresse avalia o sistema além da carga prevista, enquanto o de carga avalia o volume esperado.",true,"O estresse busca o ponto de ruptura e a recuperação."],
["Em uma função com um único if sem else, um só teste pode cobrir todos os comandos e ainda deixar uma decisão sem cobrir.",true,"O teste que entra no if passa por todas as linhas, mas o caminho em que a condição é falsa não foi exercitado."]]);

F("eng-arq",`
<h4>Por que separar em camadas</h4>
<p>Cada camada só conversa com a vizinha e esconde seus detalhes. Trocar o banco não deveria mexer na tela. Na <b>arquitetura hexagonal</b> (portas e adaptadores), o domínio fica no centro e define interfaces, chamadas portas. Banco, tela e fila são adaptadores do lado de fora. A dependência sempre aponta para dentro, o que é a inversão de dependência aplicada ao sistema inteiro.</p>
<h4>Quando não usar microsserviços</h4>
<p>Um time pequeno, com domínio ainda instável, costuma ganhar mais com um <b>monólito modular</b>: um deploy só, com módulos bem separados. Dividir cedo demais cria o <b>monólito distribuído</b>, em que os serviços precisam ser publicados juntos e ainda pagam o custo da rede.</p>
<p>A <b>Lei de Conway</b> diz que a arquitetura tende a copiar a comunicação da organização. Por isso, microsserviço combina com times donos do serviço de ponta a ponta.</p>
<h4>Falha é normal: como o serviço se protege</h4>
<table><tr><th>Padrão</th><th>O que faz</th><th>Cuidado</th></tr><tr><td>Timeout</td><td>Desiste após um tempo</td><td>Sem ele, threads ficam presas</td></tr><tr><td>Retry com espera crescente</td><td>Tenta de novo, com intervalo maior a cada vez</td><td>Só em operação idempotente</td></tr><tr><td>Circuit breaker</td><td>Interrompe as chamadas após muitas falhas</td><td>Meio aberto testa a volta com poucas chamadas</td></tr><tr><td>Bulkhead</td><td>Isola recursos por dependência</td><td>Uma falha não consome tudo</td></tr></table>
<h4>Saga, passo a passo</h4>
<p>Uma compra passa por Pedido, Pagamento e Estoque, cada um com seu banco. Não há transação única. O Pedido é criado, o Pagamento é aprovado e o Estoque responde que acabou. A saga executa as <b>compensações</b> na ordem inversa: estorna o pagamento e cancela o pedido.</p>
<p>Na <b>orquestração</b>, um coordenador chama cada passo, o que facilita enxergar o fluxo. Na <b>coreografia</b>, cada serviço reage a eventos, o que reduz o acoplamento e dificulta o rastreio. A saga entrega consistência <b>eventual</b> e não oferece isolamento: outros podem ver estados intermediários.</p>
<h4>Outbox, CQRS e Event Sourcing</h4>
<ul><li><b>Outbox</b>: grava o dado e o evento na mesma transação local. Um processo publica o evento depois. Resolve o risco de gravar no banco e falhar ao avisar a fila.</li><li><b>CQRS</b>: separa o modelo que grava do modelo que lê.</li><li><b>Event Sourcing</b>: guarda a sequência de eventos, e o estado atual é calculado a partir deles. Não é o mesmo que CQRS, embora os dois apareçam juntos.</li></ul>
<h4>Filas e tópicos</h4>
<p>Na <b>fila</b>, cada mensagem é processada por um consumidor. No <b>tópico</b> (publicar e assinar), cada assinante recebe uma cópia. Como a entrega costuma ser "pelo menos uma vez", o consumidor precisa ser <b>idempotente</b>: processar a mesma mensagem duas vezes não muda o resultado. A <b>dead letter queue</b> guarda o que falhou repetidamente.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>O item costuma afirmar que microsserviços "reduzem a complexidade" ou que "compartilham um banco único por boa prática". Os dois estão errados. A complexidade sai do código e vai para a operação, e o padrão é um banco por serviço, para preservar a independência.</p></section>`,
[["Que padrão grava dado e evento na mesma transação local?","Outbox."],["Saga garante isolamento?","Não. Garante consistência eventual por compensação."],["O que diz a Lei de Conway?","A arquitetura tende a refletir a comunicação da organização."]],
[["Em uma saga, quando um passo falha, o banco desfaz sozinho as gravações já confirmadas nos outros serviços.",false,"Cada serviço já confirmou sua transação local. O desfazimento é feito por ações de compensação."],
["Um circuit breaker no estado meio aberto",["permite poucas chamadas para testar se o serviço voltou","bloqueia todas as chamadas por tempo indefinido","libera todas as chamadas sem contar falhas","desfaz as transações já confirmadas","reinicia o serviço que falhou"],0,"Se o teste der certo, ele fecha. Se falhar, volta a abrir."],
["Um consumidor idempotente produz o mesmo efeito final mesmo que receba a mesma mensagem mais de uma vez.",true,"É a proteção usual contra a entrega repetida."]]);

F("eng-gof",`
<h4>Padrões parecidos: o que separa um do outro</h4>
<table><tr><th>Dupla</th><th>Diferença que decide a questão</th></tr><tr><td>Strategy e State</td><td>No Strategy, o cliente escolhe o algoritmo. No State, o próprio objeto troca de comportamento quando muda de estado.</td></tr><tr><td>Strategy e Template Method</td><td>Strategy usa composição. Template Method usa herança.</td></tr><tr><td>Factory Method e Abstract Factory</td><td>O primeiro cria um produto, e a subclasse decide qual. O segundo cria famílias de produtos que combinam entre si.</td></tr><tr><td>Decorator e Proxy</td><td>Decorator acrescenta função. Proxy controla o acesso, com a mesma interface.</td></tr><tr><td>Adapter e Facade</td><td>Adapter faz uma interface existente servir a outra. Facade simplifica um conjunto de classes.</td></tr><tr><td>Adapter e Bridge</td><td>Adapter remenda depois de pronto. Bridge separa de propósito, desde o projeto.</td></tr><tr><td>Observer e Mediator</td><td>Observer avisa quem se inscreveu. Mediator centraliza a conversa entre objetos.</td></tr></table>
<h4>Decorator em código</h4>
<pre>interface Notificacao { void envia(String m); }

class Email implements Notificacao {
  public void envia(String m) { System.out.println("e-mail: " + m); }
}
class ComSms implements Notificacao {          // decorator
  private final Notificacao base;              // guarda o decorado
  ComSms(Notificacao base) { this.base = base; }
  public void envia(String m) { base.envia(m); System.out.println("sms: " + m); }
}
// uso: new ComSms(new Email()).envia("prova amanhã");</pre>
<p>O decorator implementa a mesma interface do objeto que embrulha, então dá para empilhar vários. A biblioteca <code>java.io</code> funciona assim: <code>new BufferedReader(new FileReader(arquivo))</code>.</p>
<h4>Singleton e seus problemas</h4>
<pre>enum Config { INSTANCIA; String url = "..."; }   // forma segura em Java</pre>
<p>O Singleton garante uma única instância e um ponto global de acesso. A versão ingênua, com <code>if (inst == null)</code>, falha com várias threads, porque duas podem passar pelo teste juntas. Ele também esconde dependência e atrapalha o teste, por isso é chamado de antipadrão em alguns contextos.</p>
<h4>Os demais em uma linha</h4>
<ul><li><b>Prototype</b>: cria por cópia de um objeto existente.</li><li><b>Flyweight</b>: compartilha partes iguais para economizar memória.</li><li><b>Chain of Responsibility</b>: passa o pedido por uma cadeia até alguém tratar. Filtros de requisição são o exemplo comum.</li><li><b>Command</b>: transforma o pedido em objeto, o que permite fila e desfazer.</li><li><b>Iterator</b>: percorre a coleção sem expor a estrutura.</li><li><b>Visitor</b>: acrescenta operação a uma estrutura sem mudar as classes dela.</li><li><b>Interpreter</b>: representa a gramática de uma linguagem simples.</li></ul>
<h4>Escopo: classe ou objeto</h4>
<p>Além do propósito, o livro classifica por escopo. São de <b>classe</b> (usam herança) o Factory Method, o Template Method, o Interpreter e uma versão do Adapter. Os demais são de <b>objeto</b> (usam composição).</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela descreve a situação sem citar o nome. "O sistema precisa oferecer frete por transportadora, com regra trocada em tempo de execução pelo usuário." A chave é a troca de algoritmo escolhida por quem chama: <b>Strategy</b>. Se dissesse "o pedido passa de aberto para pago e muda o que permite fazer", seria <b>State</b>.</p></section>`,
[["Strategy usa composição ou herança?","Composição. Template Method usa herança."],["Que padrão transforma um pedido em objeto e permite desfazer?","Command."],["Que padrão a java.io usa para acrescentar buffer a um leitor?","Decorator."]],
[["Um documento muda o que permite fazer conforme passa de rascunho a publicado, sem que o cliente escolha o comportamento. O padrão adequado é o",["State","Strategy","Bridge","Builder","Facade"],0,"A mudança decorre do estado interno do objeto."],
["O Abstract Factory é classificado como padrão estrutural.",false,"É de criação: cria famílias de objetos relacionados."],
["O Proxy mantém a mesma interface do objeto real e pode controlar o acesso, como em carregamento sob demanda.",true,"É a característica que o separa do Facade e do Adapter."]]);

F("eng-api",`
<h4>Desenhar uma API REST</h4>
<p>O recurso é um substantivo, e o verbo vem do método HTTP. <code>POST /inscricoes</code> cria, <code>GET /inscricoes/42</code> lê e <code>DELETE /inscricoes/42</code> remove. Evite <code>/criarInscricao</code>.</p>
<table><tr><th>Método</th><th>Uso</th><th>Seguro</th><th>Idempotente</th></tr><tr><td>GET</td><td>Ler</td><td>Sim</td><td>Sim</td></tr><tr><td>POST</td><td>Criar ou processar</td><td>Não</td><td>Não</td></tr><tr><td>PUT</td><td>Substituir por completo</td><td>Não</td><td>Sim</td></tr><tr><td>PATCH</td><td>Alterar parte</td><td>Não</td><td>Não por definição</td></tr><tr><td>DELETE</td><td>Remover</td><td>Não</td><td>Sim</td></tr></table>
<p>Idempotente quer dizer que o <b>efeito no servidor</b> é o mesmo com uma ou várias chamadas. A resposta pode mudar: o segundo DELETE pode devolver 404, e a operação continua idempotente.</p>
<h4>Níveis de maturidade de Richardson</h4>
<ol start="0"><li>HTTP só como transporte, com um endereço para tudo.</li><li>Recursos com endereços próprios.</li><li>Uso correto dos métodos e dos códigos HTTP.</li><li><b>HATEOAS</b>: a resposta traz links para os próximos passos.</li></ol>
<h4>Detalhes que aparecem em prova</h4>
<ul><li><b>Paginação</b>: por deslocamento (<code>?page=3&amp;size=20</code>) ou por cursor, mais estável quando os dados mudam.</li><li><b>Versionamento</b>: no caminho (<code>/v2/</code>) ou em cabeçalho.</li><li><b>CORS</b>: o <i>navegador</i> bloqueia a leitura entre origens diferentes, a menos que o servidor autorize com <code>Access-Control-Allow-Origin</code>. Não protege contra chamadas feitas fora do navegador.</li><li><b>OpenAPI</b> descreve a API REST. <b>WSDL</b> descreve o serviço SOAP.</li><li><b>Webhook</b>: o servidor chama você quando algo acontece, em vez de você perguntar toda hora.</li></ul>
<h4>SOAP por dentro</h4>
<p>A mensagem é um <b>Envelope</b> XML com <b>Header</b> opcional e <b>Body</b> obrigatório. Erros vão no elemento <b>Fault</b>. O SOAP não depende de HTTP: pode usar SMTP, por exemplo. O <b>UDDI</b> é o antigo catálogo de serviços.</p>
<h4>GraphQL: ganho e custo</h4>
<p>Resolve o <b>over-fetching</b> (vem campo demais) e o <b>under-fetching</b> (falta campo e exige outra chamada). Tem <i>query</i> para ler, <i>mutation</i> para alterar e <i>subscription</i> para receber eventos. O custo é o cache HTTP mais difícil e o problema <b>N+1</b> no servidor, em que cada item da lista dispara uma nova consulta.</p>
<h4>gRPC</h4>
<p>O contrato fica em um arquivo <code>.proto</code>, do qual se gera o código do cliente e do servidor. Oferece quatro modos: unário, streaming do servidor, streaming do cliente e bidirecional. Como o formato é binário, a mensagem é menor, mas não dá para ler a olho nu.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>401 e 403 são a troca favorita. <b>401</b> quer dizer "não sei quem você é": falta autenticar. <b>403</b> quer dizer "sei quem você é e não pode". Outra troca comum é a dos códigos 502 e 504: no <b>502</b>, o gateway recebeu resposta inválida; no <b>504</b>, ele não recebeu resposta a tempo.</p></section>`,
[["O que é HATEOAS?","A resposta traz links para as próximas ações possíveis."],["Que elemento do SOAP carrega o erro?","Fault."],["502 e 504: qual é o de tempo esgotado?","504."]],
[["Se a segunda chamada DELETE ao mesmo recurso devolve 404, o método deixa de ser idempotente.",false,"A idempotência trata do efeito no servidor, e não do código devolvido."],
["A política CORS impede que um programa executado no terminal acesse a API de outra origem.",false,"Quem aplica CORS é o navegador."],
["Uma tela precisa de três campos, mas a API devolve quarenta. O problema e a tecnologia que o ataca diretamente são",["over-fetching e GraphQL","under-fetching e SOAP","N+1 e WebSocket","cold start e gRPC","deadlock e REST"],0,"No GraphQL, o cliente pede só os campos que precisa."]]);

F("eng-web",`
<h4>O caminho de uma requisição</h4>
<ol><li>O navegador procura o endereço no cache e, se não achar, consulta o <b>DNS</b>.</li><li>Abre a conexão <b>TCP</b> (três passos) e negocia o <b>TLS</b>. No HTTP/3, o QUIC junta as duas etapas.</li><li>Envia a requisição, que chega à CDN ou ao balanceador.</li><li>O proxy reverso escolhe um servidor de aplicação.</li><li>A aplicação consulta o cache e, se preciso, o banco.</li><li>A resposta volta com código, cabeçalhos e corpo.</li></ol>
<h4>Cabeçalhos de cache</h4>
<table><tr><th>Diretiva</th><th>Efeito</th></tr><tr><td><code>Cache-Control: max-age=3600</code></td><td>Vale por uma hora sem perguntar de novo</td></tr><tr><td><code>no-cache</code></td><td>Pode guardar, mas precisa revalidar antes de usar</td></tr><tr><td><code>no-store</code></td><td>Não pode guardar</td></tr><tr><td><code>private</code></td><td>Só o navegador guarda; CDN e proxy, não</td></tr><tr><td><code>ETag</code> com <code>If-None-Match</code></td><td>Se nada mudou, o servidor responde 304 sem corpo</td></tr></table>
<p>O nome engana: <code>no-cache</code> não proíbe guardar. Quem proíbe é <code>no-store</code>.</p>
<h4>Estratégias de escrita no cache</h4>
<p><b>Write-through</b> grava no cache e no banco na mesma operação: seguro e mais lento. <b>Write-behind</b> (ou write-back) grava no cache e leva ao banco depois: rápido, com risco de perda. <b>Cache-aside</b> deixa a aplicação cuidar de tudo. Para liberar espaço, <b>LRU</b> descarta o usado há mais tempo, e <b>LFU</b>, o menos usado.</p>
<p>Um problema clássico é a <b>avalanche</b>: muitas chaves vencem ao mesmo tempo e todas as consultas caem no banco. A defesa é variar o TTL de cada chave.</p>
<h4>Sessão em vários servidores</h4>
<p>Se a sessão fica na memória de um servidor, o usuário perde o login ao cair em outro. Há três saídas: <b>sessão persistente</b> no balanceador, que prende o usuário a uma máquina; <b>armazenamento central</b>, como Redis; ou <b>token assinado</b> no cliente.</p>
<h4>Escala vertical e horizontal</h4>
<p>Vertical é uma máquina maior: simples, com teto. Horizontal é mais máquinas: exige aplicação sem estado local, mas cresce e tolera falhas.</p>
<h4>Cookies com segurança</h4>
<p><code>Secure</code> só envia por HTTPS. <code>HttpOnly</code> impede a leitura por JavaScript e reduz o dano de XSS. <code>SameSite</code> limita o envio em requisições vindas de outro site e ajuda contra CSRF.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "O HTTP/3 usa UDP, portanto não garante a entrega dos dados." Errado. O UDP não garante, mas o <b>QUIC</b>, que roda sobre ele, implementa confirmação, retransmissão e criptografia. O ganho é que a perda de um pacote só atrasa o fluxo dele.</p></section>`,
[["no-cache impede guardar a resposta?","Não. Obriga a revalidar. Quem impede é no-store."],["Que atributo do cookie impede a leitura por JavaScript?","HttpOnly."]],
[["A diretiva Cache-Control: no-cache proíbe que o navegador armazene a resposta.",false,"Ela permite armazenar, mas exige revalidação. A proibição é no-store."],
["Para que uma aplicação escale horizontalmente sem prender o usuário a um servidor, é indicado",["guardar a sessão em armazenamento central","aumentar a memória de um único servidor","desligar o balanceador","gravar a sessão em variável local da instância","usar somente HTTP/1.0"],0,"Com o estado fora da instância, qualquer servidor atende."]]);

F("eng-devops",`
<h4>Uma esteira de ponta a ponta</h4>
<pre># GitLab CI, simplificado
stages: [build, test, seguranca, publicar]
build:     { stage: build,     script: [mvn package] }
unitarios: { stage: test,      script: [mvn test] }
sast:      { stage: seguranca, script: [./analisa-codigo.sh] }
producao:
  stage: publicar
  script: [kubectl apply -f k8s/]
  when: manual          # entrega contínua: alguém aprova
  only: [main]</pre>
<p>Tire a linha <code>when: manual</code> e a mesma esteira passa de <b>entrega</b> contínua para <b>implantação</b> contínua. É exatamente essa a diferença que a prova cobra.</p>
<h4>As métricas DORA</h4>
<table><tr><th>Métrica</th><th>Mede</th></tr><tr><td>Frequência de implantação</td><td>Velocidade</td></tr><tr><td>Tempo de espera para mudanças (do commit à produção)</td><td>Velocidade</td></tr><tr><td>Taxa de falha das mudanças</td><td>Estabilidade</td></tr><tr><td>Tempo de recuperação de implantação com falha</td><td>Velocidade</td></tr><tr><td>Taxa de retrabalho de implantação (correções não planejadas)</td><td>Estabilidade</td></tr></table><p>Por anos foram quatro, e a recuperação contava como estabilidade. A lista atual do DORA tem cinco, com a recuperação no grupo da velocidade. Prova que siga o livro <i>Accelerate</i> vai falar em quatro.</p>
<h4>Infraestrutura como código</h4>
<p>O ambiente é descrito em arquivos versionados. <b>Declarativo</b> diz o estado final, como no Terraform. <b>Imperativo</b> diz os passos. O <b>Ansible</b> é voltado à configuração, não exige agente nas máquinas (usa SSH) e organiza as tarefas em playbooks YAML. O <b>Terraform</b> é voltado ao provisionamento e guarda um arquivo de estado.</p>
<p><b>Idempotência</b> aqui significa rodar o playbook duas vezes e obter o mesmo resultado. <b>Desvio de configuração</b> (drift) é quando alguém muda o servidor à mão e ele deixa de bater com o código. <b>GitOps</b> usa o repositório como fonte da verdade, e um agente aplica no cluster o que está nele.</p>
<h4>Ferramentas e papéis</h4>
<table><tr><th>Função</th><th>Exemplos</th></tr><tr><td>Esteira</td><td>Jenkins, GitLab CI, GitHub Actions</td></tr><tr><td>Configuração</td><td>Ansible, Puppet, Chef</td></tr><tr><td>Provisionamento</td><td>Terraform</td></tr><tr><td>Qualidade do código</td><td>SonarQube</td></tr><tr><td>Métricas e painéis</td><td>Prometheus e Grafana</td></tr></table>
<h4>Fluxos de Git</h4>
<p><b>Gitflow</b> usa branches longas: <code>main</code>, <code>develop</code>, <code>feature</code>, <code>release</code> e <code>hotfix</code>. <b>Trunk-based</b> integra todo dia em uma branch principal, com branches curtas e feature flags. O segundo combina melhor com integração contínua.</p>
<table><tr><th>Comando</th><th>Efeito</th></tr><tr><td><code>git reset --soft HEAD~1</code></td><td>Desfaz o commit e mantém as mudanças preparadas</td></tr><tr><td><code>git reset --hard HEAD~1</code></td><td>Desfaz o commit e descarta as mudanças</td></tr><tr><td><code>git revert</code></td><td>Cria um commit inverso, seguro em branch compartilhada</td></tr><tr><td><code>git stash</code></td><td>Guarda as mudanças para depois</td></tr><tr><td><code>git cherry-pick</code></td><td>Traz um commit específico</td></tr></table>
<section class="caso"><h4>Na discursiva</h4><p>Quando o tema for DevOps, monte um parágrafo por quesito: conceito e objetivo, etapas do ciclo, CI e entrega contínua com a diferença entre elas, papel de cada ferramenta citada e shift-left com exemplo. Ligue sempre a prática ao ganho: "testes a cada integração reduzem o custo de corrigir, porque o defeito aparece perto de quando foi criado".</p></section>`,
[["Quais são as quatro métricas DORA clássicas?","Frequência de implantação, tempo de espera para mudanças, taxa de falha e tempo de restauração. A lista atual acrescenta a taxa de retrabalho."],["Ansible exige agente no servidor gerenciado?","Não. Costuma usar SSH."],["Que comando desfaz com segurança em branch compartilhada?","git revert."]],
[["Na implantação contínua, cada mudança aprovada nos testes automáticos chega à produção sem intervenção humana.",true,"Se houver aprovação manual antes da produção, trata-se de entrega contínua."],
["Rodar duas vezes o mesmo playbook, com o servidor já configurado, e não haver nova mudança é exemplo de",["idempotência","elasticidade","desvio de configuração","shift-left","canary"],0,"O estado desejado já foi atingido, então nada muda."],
["O comando git rebase preserva os hashes originais dos commits reaplicados.",false,"Os commits são recriados, com novos hashes. Por isso se evita fazer rebase de branch compartilhada."]]);

F("eng-srv",`
<h4>Dentro de uma partida a frio</h4>
<p>Quando chega um evento e não há instância pronta, o provedor cria o ambiente, carrega o código, inicia o runtime e só então executa a função. Isso é a <b>partida a frio</b>. Se outro evento chega logo depois, a mesma instância é reaproveitada: é a <b>partida a quente</b>.</p>
<p>Para reduzir o efeito: pacote pequeno, runtime leve, abrir conexões fora da função principal e, se necessário, pagar por instâncias sempre prontas (concorrência provisionada).</p>
<pre>conexao = abre_banco()        # roda uma vez por instância

def handler(evento, contexto):  # roda a cada evento
    foto = evento["arquivo"]
    grava(conexao, reduz(foto))
    return {"status": 200}</pre>
<h4>Quem cuida do quê</h4>
<table><tr><th>Modelo</th><th>Você cuida</th><th>Unidade de cobrança</th></tr><tr><td>Máquina virtual</td><td>Sistema, runtime e aplicação</td><td>Tempo ligada</td></tr><tr><td>Contêiner gerenciado</td><td>Imagem e aplicação</td><td>Recursos reservados por tempo</td></tr><tr><td>Função</td><td>Código e configuração</td><td>Número e duração das execuções</td></tr></table>
<p>"Sem servidor" não quer dizer que o servidor não existe. Quer dizer que você não o administra. A segurança do código, das permissões e dos dados continua sua.</p>
<h4>Gatilhos comuns</h4>
<p>Requisição HTTP por um API Gateway, arquivo novo no armazenamento, mensagem em fila, alteração no banco e agendamento.</p>
<h4>Cuidados de projeto</h4>
<ul><li><b>Idempotência</b>: o provedor pode repetir o evento após erro.</li><li><b>Conexões com banco</b>: mil funções simultâneas podem abrir mil conexões. Usa-se um proxy de conexões ou uma fila para controlar o ritmo.</li><li><b>Fluxo longo</b>: divide-se em etapas, coordenadas por um orquestrador de funções.</li><li><b>Permissão mínima</b>: cada função recebe só o acesso de que precisa.</li></ul>
<h4>BaaS na prática</h4>
<p>Um aplicativo que usa autenticação, banco em tempo real e notificação prontos do Firebase tem quase todo o backend como serviço. O ganho é velocidade. O risco é a dependência do fornecedor, porque trocar depois custa caro.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "Em FaaS, o desenvolvedor deve provisionar a quantidade de servidores para o pico." Errado: a escala é automática. Outro item comum diz que o serverless é sempre mais barato. Também errado: em carga alta e constante, o preço por execução pode passar o de uma máquina reservada.</p></section>`,
[["O que é partida a quente?","O reaproveitamento de uma instância já iniciada."],["Por que a função deve ser idempotente?","Porque o provedor pode repetir o evento após falha."]],
[["No modelo serverless, o cliente deixa de ter responsabilidade sobre permissões e dados.",false,"O provedor cuida da infraestrutura. Código, permissões e dados seguem com o cliente."],
["Uma função abre uma conexão nova com o banco a cada evento e esgota o limite em horário de pico. A medida mais adequada é",["usar um proxy de conexões ou enfileirar os eventos","aumentar o tempo máximo da função","guardar o estado na memória local","trocar JSON por XML","desativar a escala automática do provedor de DNS"],0,"As duas medidas limitam as conexões simultâneas."]]);

F("eng-cod",`
<h4>Rastrear código: o método da tabela</h4>
<p>Não tente resolver de cabeça. Escreva uma coluna por variável e uma linha por passo.</p>
<pre>int s = 0;
for (int i = 1; i <= 5; i++) {
  if (i % 2 == 0) continue;
  s += i;
}
System.out.println(s);</pre>
<table><tr><th>i</th><th>i % 2 == 0</th><th>s</th></tr><tr><td>1</td><td>não</td><td>1</td></tr><tr><td>2</td><td>sim, pula</td><td>1</td></tr><tr><td>3</td><td>não</td><td>4</td></tr><tr><td>4</td><td>sim, pula</td><td>4</td></tr><tr><td>5</td><td>não</td><td>9</td></tr></table><p>Saída: <b>9</b>.</p>
<h4>Armadilhas de Java</h4>
<pre>String a = "bacen", b = "bacen", c = new String("bacen");
a == b        // true: mesmo objeto no pool de strings
a == c        // false: c é outro objeto
a.equals(c)   // true: mesmo conteúdo

int x = 5;
int y = x++ + ++x;   // 5 + 7 = 12, e x termina em 7

7 / 2      // 3, divisão inteira
7 / 2.0    // 3.5
-7 % 3     // -1, o sinal acompanha o dividendo</pre>
<ul><li><code>&amp;&amp;</code> e <code>||</code> param assim que o resultado está definido. <code>&amp;</code> e <code>|</code> avaliam os dois lados.</li><li><b>String é imutável</b>: <code>s.toUpperCase()</code> não muda <code>s</code>. Para montar texto em laço, use <code>StringBuilder</code>.</li><li><code>final</code> em variável impede nova atribuição, mas o objeto apontado ainda pode mudar.</li><li>O bloco <code>finally</code> executa com ou sem exceção.</li><li>Java passa tudo <b>por valor</b>. Em objetos, o valor copiado é a referência.</li></ul>
<h4>Coleções e custo</h4>
<table><tr><th>Estrutura</th><th>Busca</th><th>Observação</th></tr><tr><td>ArrayList</td><td>O(1) por posição, O(n) por valor</td><td>Inserir no meio custa O(n)</td></tr><tr><td>LinkedList</td><td>O(n)</td><td>Inserir nas pontas custa O(1)</td></tr><tr><td>HashMap, HashSet</td><td>O(1) em média</td><td>Sem ordem garantida; exige equals e hashCode coerentes</td></tr><tr><td>TreeMap, TreeSet</td><td>O(log n)</td><td>Mantém as chaves ordenadas</td></tr></table>
<h4>Streams</h4>
<pre>List.of(3, 8, 5, 10).stream()
    .filter(n -> n > 4)     // 8, 5, 10
    .map(n -> n * 2)        // 16, 10, 20
    .reduce(0, Integer::sum);   // 46</pre><p><code>filter</code> e <code>map</code> são intermediárias e só executam quando chega uma operação terminal, como <code>reduce</code>, <code>collect</code> ou <code>forEach</code>.</p>
<h4>Armadilhas de Python</h4>
<pre>def add(v, lista=[]):   # o padrão é criado uma única vez
    lista.append(v); return lista
add(1); print(add(2))   # [1, 2]

a = [1, 2]; b = a; b.append(3)
print(a)                # [1, 2, 3], a e b são a mesma lista

print("python"[::-1])   # nohtyp
print(7 // 2, -7 // 2)  # 3 -4, arredonda para baixo
print({1, 2} & {2, 3})  # {2}
print([0] * 3)          # [0, 0, 0]</pre>
<h4>Algoritmos de ordenação e busca</h4>
<table><tr><th>Algoritmo</th><th>Médio</th><th>Pior</th><th>Estável</th></tr><tr><td>Bolha, inserção</td><td>O(n²)</td><td>O(n²)</td><td>Sim</td></tr><tr><td>Seleção</td><td>O(n²)</td><td>O(n²)</td><td>Não, na forma usual</td></tr><tr><td>Merge sort</td><td>O(n log n)</td><td>O(n log n)</td><td>Sim</td></tr><tr><td>Quick sort</td><td>O(n log n)</td><td>O(n²)</td><td>Não</td></tr><tr><td>Heap sort</td><td>O(n log n)</td><td>O(n log n)</td><td>Não</td></tr></table><p>A <b>busca binária</b> custa O(log n) e exige dados ordenados. <b>Pilha</b> é o último a entrar, primeiro a sair. <b>Fila</b> é o primeiro a entrar, primeiro a sair.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela põe código curto e pergunta a saída, ou afirma algo sobre o comportamento. Antes de calcular, procure as três fontes de pegadinha: tipo da divisão, incremento antes ou depois e comparação de objeto com <code>==</code>.</p></section>`,
[["Em Java, quanto é 7 / 2?","3. Divisão entre inteiros."],["Em Python, quanto é -7 // 2?","-4. Arredonda para baixo."],["Que algoritmo de ordenação tem pior caso O(n²) e médio O(n log n)?","Quick sort."],["HashMap garante ordem?","Não. TreeMap mantém as chaves ordenadas."]],
[["Em Java, a expressão new String(\"ti\") == \"ti\" resulta em true.",false,"O operador compara referências, e new cria outro objeto."],
["O código Python print([x for x in range(6) if x % 3 == 0]) exibe",["[0, 3]","[3]","[0, 3, 6]","[3, 6]","[1, 2, 4, 5]"],0,"range(6) vai de 0 a 5. Os múltiplos de 3 são 0 e 3."],
["Dado f(n) = 1 se n <= 1, senão f(n-1) + f(n-2), o valor de f(5) é",["8","5","13","3","6"],0,"f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5 e f(5)=8."],
["A busca binária funciona corretamente em um vetor desordenado, embora fique mais lenta.",false,"Sem ordenação, ela pode descartar a metade em que o valor está."]]);

F("eng-ux",`
<h4>As dez heurísticas de Nielsen</h4>
<ol><li>Visibilidade do estado do sistema</li><li>Correspondência com o mundo real</li><li>Controle e liberdade do usuário</li><li>Consistência e padrões</li><li>Prevenção de erros</li><li>Reconhecer em vez de lembrar</li><li>Flexibilidade e eficiência de uso</li><li>Estética e design minimalista</li><li>Ajudar a reconhecer, diagnosticar e recuperar-se de erros</li><li>Ajuda e documentação</li></ol>
<p>Exemplos que a banca usa: barra de progresso é a 1; botão desfazer é a 3; desabilitar data inválida no calendário é a 5; atalho de teclado é a 7.</p>
<p>A <b>avaliação heurística</b> é feita por especialistas, sem usuários. O <b>teste de usabilidade</b> observa pessoas reais fazendo tarefas. Teste A/B compara duas versões com público real e mede o resultado.</p>
<h4>Acessibilidade</h4>
<p>A WCAG tem três níveis de conformidade: A, AA e AAA. Contraste de texto normal no nível AA é de pelo menos 4,5 para 1. No governo brasileiro, a referência é o <b>eMAG</b>. Boas práticas: texto alternativo em imagem, navegação por teclado, rótulo em cada campo e informação que não dependa só de cor.</p>
<h4>Como um bloco se liga ao outro</h4>
<figure class="fig"><svg viewBox="0 0 660 130" role="img" aria-label="Três blocos ligados: cada um guarda o hash do anterior"><g><rect class="b" x="10" y="20" width="180" height="90" rx="14"/><rect class="b" x="240" y="20" width="180" height="90" rx="14"/><rect class="b" x="470" y="20" width="180" height="90" rx="14"/><path class="l" d="M240 85H192M470 85H422"/><text x="100" y="48">Bloco 1</text><text x="330" y="48">Bloco 2</text><text x="560" y="48">Bloco 3</text><text class="t" x="100" y="70">transações</text><text class="t" x="330" y="70">transações</text><text class="t" x="560" y="70">transações</text><text class="t" x="100" y="92">hash anterior: 000</text><text class="t" x="330" y="92">hash do bloco 1</text><text class="t" x="560" y="92">hash do bloco 2</text></g></svg><figcaption>Mudar uma transação do bloco 1 muda o hash dele, e o bloco 2 deixa de bater. Por isso a alteração fica evidente.</figcaption></figure>
<p>O bloco guarda também a <b>raiz de Merkle</b>, um resumo de todas as transações, que permite provar que uma transação está no bloco sem baixar tudo.</p>
<h4>Consenso comparado</h4>
<table><tr><th>Mecanismo</th><th>Quem propõe o bloco</th><th>Uso típico</th></tr><tr><td>Prova de trabalho</td><td>Quem resolve primeiro o desafio computacional</td><td>Bitcoin</td></tr><tr><td>Prova de participação</td><td>Validador sorteado conforme o valor em garantia</td><td>Ethereum, desde 2022</td></tr><tr><td>Tolerância a falhas bizantinas</td><td>Validadores conhecidos, por votação</td><td>Redes permissionadas</td></tr></table>
<p>No <b>ataque de 51%</b>, quem controla a maioria do poder de validação consegue reorganizar blocos recentes. Ele não consegue gastar o dinheiro dos outros, porque não tem as chaves privadas.</p>
<h4>Ligação com o Banco Central</h4>
<p>O BACEN testou o <b>Drex</b>, com moeda digital e ativos tokenizados, em uma rede de registro distribuído (Hyperledger Besu). Em novembro de 2025, a imprensa noticiou que ele desligou essa plataforma, porque ela não atendeu aos requisitos de privacidade e segurança. Material antigo ainda trata o Drex como projeto em andamento. <b>Tokenizar</b> é representar um ativo por um registro digital negociável. O <b>Pix</b> não usa blockchain: roda em infraestrutura centralizada do próprio Banco Central.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "Os dados gravados em blockchain são criptografados e, por isso, sigilosos." Errado. Em rede pública, as transações são visíveis. O hash garante integridade, e a assinatura garante autoria. Nenhum dos dois garante sigilo.</p></section>`,
[["Botão de desfazer atende a qual heurística?","Controle e liberdade do usuário."],["O que garante o hash em uma blockchain?","Integridade, e não sigilo."],["O Pix usa blockchain?","Não. Usa infraestrutura centralizada do Banco Central."]],
[["A avaliação heurística exige a participação de usuários finais executando tarefas.",false,"Ela é feita por especialistas. Quem envolve usuários é o teste de usabilidade."],
["Em uma blockchain pública, um ataque de 51% permite ao atacante assinar transações em nome de qualquer usuário.",false,"Ele pode reorganizar blocos recentes, mas não tem as chaves privadas dos usuários."]]);
