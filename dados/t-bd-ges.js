/* Banco de Dados */
T("bd-mod","bd","Modelo ER e normalização","BC",1,
"1FN elimina repetição dentro da célula. 2FN elimina dependência parcial da chave. 3FN elimina dependência entre atributos comuns.",
`<h4>Três níveis</h4><p><b>Conceitual</b>: entidades e relacionamentos. <b>Lógico</b>: tabelas e chaves. <b>Físico</b>: tipos, índices e armazenamento.</p>
<h4>ER</h4><p>Atributo <b>composto</b> se divide (endereço). <b>Multivalorado</b> tem vários valores (telefones). <b>Derivado</b> é calculado (idade). <b>Entidade fraca</b> depende de outra para existir e ser identificada. Relacionamento N:M vira tabela com as duas chaves estrangeiras.</p>
<h4>Normalização com exemplo</h4><p>Tabela <code>ITEM(pedido, produto, nome_produto, qtd, cliente, cidade_cliente)</code>, com chave (pedido, produto).</p>
<table><tr><th>Forma</th><th>Regra</th><th>Problema no exemplo</th></tr><tr><td>1FN</td><td>Valores atômicos</td><td>Já atende</td></tr><tr><td>2FN</td><td>1FN e nada depende só de parte da chave</td><td>nome_produto depende só de produto</td></tr><tr><td>3FN</td><td>2FN e nenhum atributo não chave depende de outro não chave</td><td>cidade_cliente depende de cliente</td></tr><tr><td>FNBC</td><td>Todo determinante é chave candidata</td><td></td></tr></table>
<p>Resultado: PRODUTO, PEDIDO, CLIENTE e ITEM separados.</p>
<h4>Chaves</h4><p><b>Superchave</b> identifica a linha. <b>Candidata</b> é a superchave mínima. <b>Primária</b> é a escolhida. <b>Estrangeira</b> referencia outra tabela. Integridade de entidade: chave primária não nula. Integridade referencial: a estrangeira aponta para valor existente ou é nula.</p>`,
["Tabela em 1FN com chave simples já está em 2FN.","Atributo composto não é o mesmo que multivalorado.","Desnormalizar pode ser decisão consciente de desempenho."],
[["Dependência transitiva viola qual forma?","3FN."],["Idade a partir do nascimento é atributo de que tipo?","Derivado."],["N:M no modelo relacional vira o quê?","Uma tabela associativa."]],
[["Uma relação em 1FN cuja chave primária tem um único atributo está, necessariamente, na 2FN.",true,"Sem chave composta não existe dependência parcial."],
["A terceira forma normal exige apenas que os atributos tenham valores atômicos.",false,"Isso é a 1FN. A 3FN elimina dependências transitivas."],
["Em MATRICULA(aluno, disciplina, nota, nome_disciplina), com chave (aluno, disciplina), o atributo nome_disciplina causa violação da",["2FN","1FN","4FN","5FN","integridade de entidade"],0,"Ele depende só de disciplina, que é parte da chave."]]);

T("bd-sql","bd","SQL para prova","BC",1,
"WHERE filtra linhas antes de agrupar. HAVING filtra grupos depois.",
`<table><tr><th>Grupo</th><th>Comandos</th></tr><tr><td>DDL (estrutura)</td><td>CREATE, ALTER, DROP, TRUNCATE</td></tr><tr><td>DML (dados)</td><td>INSERT, UPDATE, DELETE, MERGE; SELECT costuma aparecer aqui ou como DQL</td></tr><tr><td>DCL (permissão)</td><td>GRANT, REVOKE</td></tr><tr><td>TCL (transação)</td><td>COMMIT, ROLLBACK, SAVEPOINT</td></tr></table>
<pre>SELECT d.nome, COUNT(*) AS qtd, AVG(s.salario) AS media
FROM servidor s
JOIN depto d ON d.id = s.depto_id
WHERE s.ativo = 1            -- 1º filtra linhas
GROUP BY d.nome              -- 2º agrupa
HAVING AVG(s.salario) > 9000 -- 3º filtra grupos
ORDER BY media DESC;         -- 4º ordena</pre>
<h4>Junções</h4><p><b>INNER</b>: só o que casa. <b>LEFT</b>: tudo da esquerda, com nulo onde falta. <b>FULL</b>: tudo dos dois. <b>CROSS</b>: produto cartesiano.</p>
<h4>NULL</h4><p>Comparar com <code>= NULL</code> não funciona: use <code>IS NULL</code>. <code>COUNT(coluna)</code> ignora nulos, <code>COUNT(*)</code> não. <code>NOT IN</code> com nulo na subconsulta não retorna linhas.</p>
<h4>Outros</h4><p><b>UNION</b> remove repetidas; <b>UNION ALL</b> mantém. <b>ON DELETE CASCADE</b> apaga os filhos. <b>View</b> é consulta salva. <b>Trigger</b> dispara sozinho. <b>Procedure</b> é chamada. <b>Function</b> devolve valor.</p>`,
["DELETE sem WHERE apaga todas as linhas, mas mantém a tabela. DROP remove a tabela.","Não se usa função de agregação no WHERE.","Subconsulta pode aparecer no SELECT, FROM, WHERE e HAVING."],
[["Filtrar grupos com média acima de 10: WHERE ou HAVING?","HAVING."],["GRANT é de qual grupo?","DCL."],["UNION mantém duplicadas?","Não. UNION ALL mantém."]],
[["A cláusula HAVING é usada para filtrar grupos formados pelo GROUP BY.",true,"WHERE age antes, sobre as linhas."],
["A condição coluna = NULL retorna as linhas em que a coluna está vazia.",false,"O resultado é desconhecido. Use IS NULL."],
["A tabela A tem 5 linhas e a tabela B tem 3. Só 2 linhas de A têm correspondência em B, cada uma com uma única linha. Quantas linhas retorna A LEFT JOIN B?",["5","2","3","8","15"],0,"Todas as 5 de A aparecem: 2 com par e 3 com nulos."]]);

T("bd-tra","bd","Transações, isolamento, bloqueio e índices","BC",2,
"ACID: tudo ou nada, regras preservadas, uma transação não atrapalha a outra e o que foi confirmado fica.",
`<p><b>Atomicidade</b>: tudo ou nada. <b>Consistência</b>: leva de um estado válido a outro. <b>Isolamento</b>: transações simultâneas não interferem. <b>Durabilidade</b>: o COMMIT sobrevive à queda.</p>
<table><tr><th>Nível</th><th>Leitura suja</th><th>Não repetível</th><th>Fantasma</th></tr><tr><td>Read uncommitted</td><td>Possível</td><td>Possível</td><td>Possível</td></tr><tr><td>Read committed</td><td>Não</td><td>Possível</td><td>Possível</td></tr><tr><td>Repeatable read</td><td>Não</td><td>Não</td><td>Possível</td></tr><tr><td>Serializable</td><td>Não</td><td>Não</td><td>Não</td></tr></table>
<h4>Bloqueio</h4><p><b>Pessimista</b>: trava antes de usar. <b>Otimista</b>: confere a versão ao gravar. <b>Deadlock</b>: espera circular; o SGBD detecta e desfaz uma das transações. <b>Bloqueio em duas fases</b> (2PL): fase de crescimento e fase de encolhimento.</p>
<h4>Índices</h4><p><b>B-tree</b>: igualdade e intervalo; é o padrão. <b>Hash</b>: só igualdade. <b>Bitmap</b>: colunas com poucos valores distintos. Índice acelera leitura e encarece escrita. Em índice composto (a, b), a busca só por b costuma aproveitar pouco.</p>
<h4>Recuperação</h4><p>O log é gravado antes do dado (WAL). <b>Redo</b> refaz o confirmado; <b>undo</b> desfaz o que não terminou.</p>
<h4>PostgreSQL</h4><p><code>pg_dump</code> copia um banco; <code>pg_dumpall</code> copia todos, com papéis. <code>shared_buffers</code> é o cache compartilhado; <code>work_mem</code> é a memória por operação de ordenação.</p>`,
["B-tree serve para igualdade e também para intervalo.","Bitmap é bom para baixa cardinalidade, não alta.","Durabilidade não é o mesmo que disponibilidade."],
[["Ler dado que outra transação não confirmou?","Leitura suja."],["Índice para coluna com poucos valores distintos?","Bitmap."],["Que propriedade o ROLLBACK preserva?","Atomicidade."]],
[["Deadlock ocorre quando transações esperam umas pelas outras em ciclo, sem que nenhuma avance.",true,"O SGBD costuma escolher uma vítima e desfazê-la."],
["Criar índices em todas as colunas melhora o desempenho de leitura e de escrita.",false,"Cada índice precisa ser mantido nas escritas."],
["Uma transferência debita uma conta, mas o sistema cai antes do crédito na outra. Ao reiniciar, o débito é desfeito. A propriedade evidenciada é",["atomicidade","durabilidade","disponibilidade","escalabilidade","redundância"],0,"A operação incompleta não deixa efeito parcial."]]);

T("bd-nos","bd","NoSQL e teorema CAP","BC",2,
"NoSQL são quatro famílias, cada uma boa para um formato de acesso. Escolha pelo padrão de consulta.",
`<table><tr><th>Família</th><th>Formato</th><th>Exemplos</th><th>Uso</th></tr><tr><td>Chave-valor</td><td>Chave e valor opaco</td><td>Redis, DynamoDB</td><td>Cache, sessão</td></tr><tr><td>Documento</td><td>JSON ou BSON, estrutura flexível</td><td>MongoDB, CouchDB</td><td>Catálogo, cadastro variável</td></tr><tr><td>Colunar (família de colunas)</td><td>Colunas agrupadas</td><td>Cassandra, HBase</td><td>Grande volume de escrita</td></tr><tr><td>Grafo</td><td>Nós e arestas</td><td>Neo4j</td><td>Rede social, fraude</td></tr></table>
<h4>CAP</h4><p>Quando há <b>partição</b> de rede, o sistema distribuído escolhe entre <b>consistência</b> (todos leem o mesmo dado) e <b>disponibilidade</b> (todos respondem). Sem partição, pode oferecer as duas.</p>
<h4>BASE</h4><p>Basicamente disponível, estado flexível, consistência eventual. É o contraponto comum ao ACID, embora alguns bancos NoSQL ofereçam transações ACID.</p>
<h4>Escala</h4><p><b>Sharding</b>: divide os dados entre nós por uma chave. Chave ruim cria nó sobrecarregado. <b>Replicação</b>: copia os dados para leitura e tolerância a falhas.</p>
<h4>Caso</h4><p>Se todas as provas forem distribuídas por ano, o nó do ano atual recebe quase toda a carga. Uma chave com melhor distribuição, como o id do candidato, espalha o acesso.</p>`,
["NoSQL não quer dizer sem SQL em todos os casos: há bancos com linguagem parecida.","O C do CAP não é o C do ACID.","Sharding divide. Replicação copia."],
[["MongoDB é de qual família?","Documento."],["Dividir dados entre nós?","Sharding."],["Rede social com muitas ligações: que família?","Grafo."]],
[["Bancos de documentos exigem que todos os registros de uma coleção tenham exatamente os mesmos campos.",false,"A estrutura pode variar entre documentos."],
["O sharding distribui os dados entre vários nós, o que favorece a escala horizontal.",true,"Cada nó responde por uma parte dos dados."],
["Para identificar fraudes seguindo ligações entre pessoas, contas e aparelhos em vários níveis, a família mais adequada é",["grafo","chave-valor","documento","colunar","relacional sem índices"],0,"Percorrer relacionamentos é o ponto forte dos grafos."]]);

/* Gestão e Governança */
T("ges-iti","ges","ITIL 4","BC",1,
"A ITIL 4 fala em cocriação de valor e em práticas. O ciclo de vida em cinco fases é da ITIL v3.",
`<h4>Sistema de Valor de Serviço (SVS)</h4><p>Princípios orientadores, governança, cadeia de valor de serviço, práticas e melhoria contínua.</p>
<table><tr><th>Grupo</th><th>Itens</th></tr><tr><td>Sete princípios</td><td>Foco no valor; comece de onde está; avance de forma iterativa com feedback; colabore e dê visibilidade; pense e trabalhe de forma holística; mantenha simples e prático; otimize e automatize</td></tr><tr><td>Quatro dimensões</td><td>Organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos</td></tr><tr><td>Seis atividades da cadeia</td><td>Planejar, melhorar, engajar, desenhar e transicionar, obter e construir, entregar e suportar</td></tr></table>
<p>São <b>34 práticas</b>: 14 gerais, 17 de serviço e 3 técnicas.</p>
<h4>Os que mais se confundem</h4><ul><li><b>Incidente</b>: interrupção não planejada ou queda de qualidade. Objetivo: restaurar rápido.</li><li><b>Problema</b>: causa, conhecida ou não, de um ou mais incidentes.</li><li><b>Erro conhecido</b>: problema analisado e ainda não resolvido.</li><li><b>Requisição de serviço</b>: pedido normal do usuário.</li><li><b>Mudança</b>: padrão (pré-autorizada), normal ou emergencial.</li></ul>
<h4>Acordos</h4><p><b>SLA</b>: com o cliente. <b>OLA</b>: entre áreas internas. <b>Contrato de apoio</b>: com fornecedor.</p>
<h4>ITIL v3 (ainda aparece)</h4><p>Estratégia, desenho, transição, operação e melhoria contínua de serviço.</p>`,
["Incidente restaura o serviço. Problema busca a causa.","ITIL 4 tem práticas. Processo é só uma parte delas.","Service desk é ponto de contato; não resolve tudo sozinho."],
[["Quantas práticas há na ITIL 4?","34."],["Acordo entre áreas internas?","OLA."],["Troca de senha é incidente?","Não. É requisição de serviço."]],
[["A gestão de incidentes busca restaurar a operação normal do serviço o mais rápido possível.",true,"A investigação da causa cabe à gestão de problemas."],
["A cadeia de valor de serviço da ITIL 4 é composta por estratégia, desenho, transição, operação e melhoria contínua.",false,"Essas são as fases do ciclo de vida da ITIL v3."],
["Após cinco quedas do mesmo sistema em um mês, a equipe investiga a causa comum. Essa atividade pertence à prática de gestão de",["problemas","incidentes","requisições de serviço","níveis de serviço","ativos"],0,"O foco passou a ser a causa dos incidentes."]]);

T("ges-cob","ges","COBIT 2019 e governança de TI","BC",2,
"Governança avalia, direciona e monitora. Gestão planeja, constrói, executa e monitora.",
`<table><tr><th>Domínio</th><th>Tipo</th><th>Objetivos</th></tr><tr><td>EDM: Avaliar, Dirigir e Monitorar</td><td>Governança</td><td>5</td></tr><tr><td>APO: Alinhar, Planejar e Organizar</td><td>Gestão</td><td>14</td></tr><tr><td>BAI: Construir, Adquirir e Implementar</td><td>Gestão</td><td>11</td></tr><tr><td>DSS: Entregar, Servir e Suportar</td><td>Gestão</td><td>6</td></tr><tr><td>MEA: Monitorar, Avaliar e Analisar</td><td>Gestão</td><td>4</td></tr></table><p>Total: <b>40 objetivos</b>. O COBIT 5 tinha 37 processos.</p>
<h4>Seis princípios do sistema de governança</h4><p>Entregar valor às partes interessadas; abordagem holística; sistema dinâmico; governança distinta da gestão; adaptado às necessidades da organização; sistema de ponta a ponta.</p>
<h4>Sete componentes</h4><p>Processos; estruturas organizacionais; princípios, políticas e procedimentos; informação; cultura, ética e comportamento; pessoas, habilidades e competências; serviços, infraestrutura e aplicações.</p>
<h4>Outros pontos</h4><p><b>Fatores de desenho</b> adaptam o sistema à organização (estratégia, porte, risco, ameaças). A <b>cascata de objetivos</b> liga a necessidade das partes ao objetivo de TI. O desempenho usa níveis de capacidade de 0 a 5.</p>
<h4>ISO/IEC 38500</h4><p>Governança corporativa de TI: tarefas de avaliar, dirigir e monitorar, a cargo da direção.</p>`,
["Só o domínio EDM é de governança.","COBIT diz o que alcançar. ITIL detalha o gerenciamento de serviços.","MEA monitora como gestão. EDM monitora como governança."],
[["Quantos objetivos tem o COBIT 2019?","40."],["Domínio de governança?","EDM."],["Quem responde pela governança?","A alta direção, em geral o conselho."]],
[["No COBIT 2019, o domínio APO reúne os objetivos de governança.",false,"APO é de gestão. Governança é EDM."],
["O COBIT distingue governança de gestão, com estruturas e finalidades diferentes.",true,"É um dos princípios do sistema de governança."],
["Definir a direção por meio de priorização e tomada de decisão, avaliando as necessidades das partes interessadas, é atribuição",["da governança","da operação de serviços","do service desk","do escritório de projetos","da gestão de incidentes"],0,"Corresponde a avaliar, dirigir e monitorar."]]);

T("ges-pmb","ges","PMBOK e gestão de projetos","BC",2,
"Projeto é temporário e gera resultado único. Confira qual edição do PMBOK o edital ou o enunciado cita.",
`<table><tr><th>Edição</th><th>Organização</th></tr><tr><td>6ª (2017)</td><td>5 grupos de processos, 10 áreas de conhecimento e 49 processos</td></tr><tr><td>7ª (2021)</td><td>12 princípios e 8 domínios de desempenho</td></tr><tr><td>8ª (2025)</td><td>Reduz os princípios e volta a detalhar processos: confira no guia antes de decorar números</td></tr></table>
<h4>Cinco grupos</h4><p>Iniciação, planejamento, execução, monitoramento e controle, encerramento. O <b>termo de abertura</b> autoriza o projeto e nasce na iniciação.</p>
<h4>Dez áreas (6ª edição)</h4><p>Integração, escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições e partes interessadas.</p>
<h4>Ferramentas</h4><p><b>EAP</b>: decompõe as entregas até o pacote de trabalho. <b>Caminho crítico</b>: a sequência mais longa, que define a duração mínima; folga zero. <b>Restrição</b>: limite imposto. <b>Premissa</b>: suposição tida como verdadeira.</p>
<h4>Valor agregado</h4><p><code>CV = EV - AC</code>, <code>SV = EV - PV</code>, <code>CPI = EV/AC</code>, <code>SPI = EV/PV</code>. Índice abaixo de 1 é ruim. Com PV = 100, EV = 80 e AC = 90: CPI de 0,89 (gastando mais) e SPI de 0,80 (atrasado).</p>
<h4>Riscos</h4><p>Ameaça: prevenir, transferir, mitigar, aceitar ou escalar. Oportunidade: explorar, compartilhar, melhorar, aceitar ou escalar.</p>
<h4>PMO</h4><p>De suporte (orienta), de controle (exige conformidade) e diretivo (gerencia os projetos).</p>`,
["Risco pode ser positivo (oportunidade).","Grupo de processos não é fase do projeto.","Definir escopo pertence ao planejamento, não à iniciação."],
[["CPI de 1,2 indica o quê?","Custo abaixo do previsto para o que foi entregue."],["Que documento autoriza o projeto?","Termo de abertura."],["Folga total do caminho crítico?","Zero, em regra."]],
[["O termo de abertura do projeto é elaborado no grupo de processos de encerramento.",false,"É da iniciação."],
["O caminho crítico é a sequência de atividades que determina a menor duração possível do projeto.",true,"Atraso em atividade crítica atrasa o projeto."],
["Um projeto tem EV = 200, AC = 250 e PV = 200. É correto afirmar que está",["no prazo e acima do custo","atrasado e abaixo do custo","adiantado e no custo","no prazo e abaixo do custo","atrasado e acima do custo"],0,"SPI = 1 e CPI = 0,8."]]);

T("ges-bpm","ges","BPM e BPMN","BC",2,
"No gateway exclusivo só um caminho segue. No paralelo, todos seguem. No inclusivo, um ou mais.",
`<table><tr><th>Elemento</th><th>Símbolo</th><th>Leitura</th></tr><tr><td>Evento de início</td><td>Círculo de borda fina</td><td>Dispara o processo</td></tr><tr><td>Evento intermediário</td><td>Círculo de borda dupla</td><td>Acontece no meio</td></tr><tr><td>Evento de fim</td><td>Círculo de borda grossa</td><td>Encerra o fluxo</td></tr><tr><td>Atividade</td><td>Retângulo arredondado</td><td>Trabalho: tarefa ou subprocesso</td></tr><tr><td>Gateway exclusivo</td><td>Losango, vazio ou com X</td><td>Um caminho</td></tr><tr><td>Gateway paralelo</td><td>Losango com +</td><td>Todos os caminhos</td></tr><tr><td>Gateway inclusivo</td><td>Losango com círculo</td><td>Um ou mais</td></tr></table>
<h4>Piscina e raia</h4><p><b>Pool</b>: um participante, como uma organização. <b>Lane</b>: divisão interna, como uma área. O <b>fluxo de sequência</b> (linha contínua) não sai da piscina. O <b>fluxo de mensagem</b> (linha tracejada) liga piscinas diferentes.</p>
<h4>BPM</h4><p>Disciplina de gestão dos processos de ponta a ponta. Ciclo comum: planejar, analisar (<b>AS-IS</b>), desenhar (<b>TO-BE</b>), implementar, monitorar e refinar. Tipos de processo: <b>primários</b> (entregam valor ao cliente), <b>de suporte</b> e <b>de gerenciamento</b>.</p>
<h4>Caso</h4><p>Na inscrição, depois do envio dos dados, o sistema gera o boleto e envia o e-mail ao mesmo tempo: gateway paralelo. Se o candidato pediu isenção, segue por um caminho; se não, por outro: gateway exclusivo.</p>`,
["BPM é a disciplina. BPMN é a notação.","Fluxo de sequência não cruza a fronteira da piscina.","O gateway paralelo não avalia condição."],
[["Fluxo entre duas piscinas?","Fluxo de mensagem."],["Mapa do processo atual?","AS-IS."],["Losango com sinal de mais?","Gateway paralelo."]],
[["Na BPMN, o fluxo de sequência é usado para ligar atividades de piscinas diferentes.",false,"Entre piscinas usa-se fluxo de mensagem."],
["O gateway paralelo ativa todos os caminhos de saída, sem avaliar condições.",true,"Na junção, ele espera todos chegarem."],
["Após a análise de um pedido, segue-se para aprovação ou para reprovação, nunca para as duas. O elemento adequado é o gateway",["exclusivo","paralelo","inclusivo","complexo de sincronização","de evento de fim"],0,"Somente um caminho é escolhido."]]);
