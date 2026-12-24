/* Aprofundamento de Gestão de TI, Lógica e Estatística e Economia. Formato em fundo-eng.js. */
F("ges-iti",`
<h4>Uma história com cinco práticas</h4>
<p>Na segunda, o sistema de protocolo cai. A central registra um <b>incidente</b> e reinicia o serviço: isso é <b>solução de contorno</b>. Na terceira, cai de novo. A equipe abre um <b>problema</b> para achar a causa: vazamento de memória. Com causa analisada e ainda sem solução, há um <b>erro conhecido</b>. A correção vai para a produção por uma <b>mudança</b> autorizada. Enquanto isso, um servidor pede acesso ao sistema: é uma <b>requisição de serviço</b>, porque nada quebrou.</p>
<table><tr><th>Prática</th><th>Objetivo</th></tr><tr><td>Incidente</td><td>Restaurar o serviço o mais rápido possível</td></tr><tr><td>Problema</td><td>Reduzir a chance e o impacto, tratando a causa</td></tr><tr><td>Habilitação de mudança</td><td>Autorizar com risco avaliado</td></tr><tr><td>Liberação</td><td>Tornar a versão disponível para uso</td></tr><tr><td>Implantação</td><td>Mover componente para o ambiente</td></tr><tr><td>Configuração</td><td>Manter informação confiável sobre os itens e suas relações</td></tr></table>
<h4>Tipos de mudança</h4>
<table><tr><th>Tipo</th><th>Aprovação</th><th>Exemplo</th></tr><tr><td>Padrão</td><td>Já autorizada, risco baixo</td><td>Trocar um teclado, aplicar atualização rotineira</td></tr><tr><td>Normal</td><td>Avaliada caso a caso</td><td>Migrar o banco</td></tr><tr><td>Emergencial</td><td>Via rápida</td><td>Corrigir falha explorada agora</td></tr></table>
<h4>Impacto e urgência</h4>
<p>A <b>prioridade</b> combina impacto (quantos e quais usuários são atingidos) e urgência (quanto tempo se pode esperar). Um defeito que atinge só o diretor pode ter impacto baixo e urgência alta.</p>
<h4>Valor, produto e serviço</h4>
<p>Serviço é um meio de permitir a <b>cocriação</b> de valor, sem que o cliente precise gerir custos e riscos específicos. <b>Utilidade</b> é o que o serviço faz (serve ao propósito). <b>Garantia</b> é como ele se comporta (disponível, seguro, com capacidade). É preciso ter as duas.</p>
<p><b>Saída</b> (output) é o entregável. <b>Resultado</b> (outcome) é o que o cliente alcança com ele.</p>
<h4>Acordos</h4>
<p><b>SLA</b> é o acordo com o cliente. <b>OLA</b> é entre áreas internas. O contrato de apoio é com fornecedor externo. O SLA "melancia" é verde por fora e vermelho por dentro: atinge as metas e o usuário está insatisfeito.</p>
<h4>O que mudou da v3 para a 4</h4>
<p>A v3 (2011) tinha ciclo de vida em 5 estágios e 26 processos. A 4 (2019) traz o sistema de valor, com 34 <b>práticas</b>. Melhoria contínua tem 7 passos, que começam por "qual é a visão?".</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O gerenciamento de incidentes busca a causa raiz." Errado, isso é problema. Também cai a contagem: 7 princípios, 4 dimensões, 6 atividades e 34 práticas.</p></section>`,
[["Utilidade ou garantia: o serviço está disponível?","Garantia."],["Mudança já autorizada e de baixo risco é de que tipo?","Padrão."],["Erro conhecido é o quê?","Problema já analisado e ainda não resolvido."],["Quais são as quatro dimensões da ITIL 4?","Organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos."]],
[["Um usuário solicita a instalação de um programa homologado em seu computador. Na ITIL 4, isso é",["requisição de serviço","incidente","problema","erro conhecido","mudança emergencial"],0,"Não houve interrupção nem queda de qualidade."],
["Um serviço que cumpre sua função, mas fica indisponível com frequência, tem utilidade e falha na garantia.",true,"Garantia trata de disponibilidade, capacidade, segurança e continuidade."],
["Na ITIL 4, os elementos do ciclo de vida da v3 permanecem como estrutura central.",false,"O centro passou a ser o sistema de valor de serviço."]]);

F("ges-cob",`
<h4>Governança e gestão, com exemplo</h4>
<p>O conselho define que a TI deve reduzir o risco de fraude e acompanha o resultado: <b>governança</b> (avaliar, dirigir, monitorar). O diretor de TI planeja, compra a ferramenta, opera e mede: <b>gestão</b> (planejar, construir, executar, monitorar).</p>
<h4>Cascata de objetivos</h4>
<ol><li>Necessidades das partes interessadas.</li><li>Objetivos corporativos (13).</li><li>Objetivos de alinhamento (13).</li><li>Objetivos de governança e gestão (40).</li></ol>
<p>A cascata traduz "o cidadão quer resposta rápida" em objetivos concretos de TI. No COBIT 5, a terceira camada se chamava objetivos de TI.</p>
<h4>Os cinco objetivos de governança</h4>
<table><tr><th>Código</th><th>Garante</th></tr><tr><td>EDM01</td><td>Estrutura de governança definida e mantida</td></tr><tr><td>EDM02</td><td>Entrega de benefícios</td></tr><tr><td>EDM03</td><td>Otimização do risco</td></tr><tr><td>EDM04</td><td>Otimização dos recursos</td></tr><tr><td>EDM05</td><td>Engajamento das partes interessadas</td></tr></table>
<h4>Como achar o domínio</h4>
<table><tr><th>Assunto</th><th>Domínio</th></tr><tr><td>Estratégia, orçamento, pessoas, fornecedores, risco, segurança (gestão)</td><td>APO</td></tr><tr><td>Requisitos, programas, projetos, mudanças, ativos</td><td>BAI</td></tr><tr><td>Operação, requisições, incidentes, problemas, continuidade</td><td>DSS</td></tr><tr><td>Desempenho, controle interno, conformidade</td><td>MEA</td></tr></table>
<h4>Capacidade</h4>
<p>O COBIT 2019 adota níveis de <b>0 a 5</b> por processo, inspirados no CMMI. Capacidade avalia um processo. Maturidade avalia um conjunto, a área de foco. No COBIT 5, a avaliação seguia a ISO/IEC 15504.</p>
<h4>Fatores de desenho</h4>
<p>São 11, entre eles estratégia, perfil de risco, tamanho da organização, papel da TI, modelo de fornecimento e cenário de ameaças. Eles ajustam o sistema à organização: não se implanta tudo de forma igual.</p>
<h4>Vizinhos do COBIT</h4>
<table><tr><th>Referência</th><th>Foco</th></tr><tr><td>ISO/IEC 38500</td><td>Governança de TI para a alta direção: avaliar, dirigir e monitorar</td></tr><tr><td>ITIL</td><td>Gestão de serviços</td></tr><tr><td>PETI</td><td>Plano estratégico de TI: para onde ir</td></tr><tr><td>PDTI</td><td>Plano diretor: que projetos e recursos, em que prazo</td></tr><tr><td>BSC</td><td>Estratégia em quatro perspectivas: financeira, clientes, processos internos, aprendizado e crescimento</td></tr></table>
<section class="caso"><h4>Como a banca cobra</h4><p>"Gerenciar mudanças pertence ao DSS." Errado, é BAI06. "O COBIT diz como configurar servidores." Errado: ele não é técnico nem descreve processos em detalhe operacional.</p></section>`,
[["Incidentes ficam em que domínio?","DSS."],["Qual objetivo trata de otimização do risco?","EDM03."],["Quantos fatores de desenho há?","11."],["Que norma trata de governança de TI para a direção?","ISO/IEC 38500."]],
[["No COBIT 2019, gerenciar mudanças de TI pertence ao domínio",["BAI","DSS","EDM","APO","MEA"],0,"É o BAI06. O DSS cuida da operação, como incidentes e requisições."],
["A cascata de objetivos traduz necessidades das partes interessadas em objetivos acionáveis.",true,"Vai das partes interessadas até os objetivos de governança e gestão."]]);

F("ges-pmb",`
<h4>Caminho crítico resolvido</h4>
<table><tr><th>Atividade</th><th>Duração</th><th>Depende de</th></tr><tr><td>A</td><td>3</td><td>nenhuma</td></tr><tr><td>B</td><td>4</td><td>A</td></tr><tr><td>C</td><td>2</td><td>A</td></tr><tr><td>D</td><td>5</td><td>B e C</td></tr></table>
<p>Caminhos: A-B-D = 12 e A-C-D = 10. O crítico é <b>A-B-D, com 12 dias</b>. A atividade C tem folga de <b>2 dias</b>. Atrasar B atrasa o projeto.</p>
<p>Para encurtar: <b>crashing</b> põe mais recurso e aumenta o custo. <b>Fast tracking</b> faz em paralelo e aumenta o risco.</p>
<h4>Valor agregado resolvido</h4>
<p>A prova usa siglas em português ou em inglês: VP = PV (planejado), VA = EV (agregado), CR = AC (custo real), IDC = CPI (custo) e IDP = SPI (prazo).</p>
<p>Projeto de R$ 100 mil em 10 meses, com gasto uniforme. No mês 5, há 40% pronto e R$ 50 mil gastos.</p>
<table><tr><th>Medida</th><th>Conta</th><th>Leitura</th></tr><tr><td>VP</td><td>50 mil</td><td>O planejado até aqui</td></tr><tr><td>VA</td><td>40% de 100 = 40 mil</td><td>O que foi feito, em valor</td></tr><tr><td>CR</td><td>50 mil</td><td>O que foi gasto</td></tr><tr><td>Variação de custo</td><td>VA − CR = −10 mil</td><td>Acima do custo</td></tr><tr><td>Variação de prazo</td><td>VA − VP = −10 mil</td><td>Atrasado</td></tr><tr><td>IDC</td><td>VA ÷ CR = 0,8</td><td>Cada real rende 80 centavos</td></tr><tr><td>IDP</td><td>VA ÷ VP = 0,8</td><td>80% do ritmo</td></tr><tr><td>Estimativa no término</td><td>100 ÷ 0,8 = 125 mil</td><td>Se o ritmo de custo seguir</td></tr></table>
<p>Atalho: as contas começam com o <b>valor agregado</b>. Resultado negativo ou índice menor que 1 é ruim.</p>
<h4>PERT</h4>
<p>Otimista 4, mais provável 6, pessimista 14. Média = (4 + 4 × 6 + 14) ÷ 6 = <b>7</b>. Desvio = (14 − 4) ÷ 6 ≈ 1,67.</p>
<h4>Riscos</h4>
<table><tr><th>Ameaça</th><th>Oportunidade</th></tr><tr><td>Evitar, transferir, mitigar, aceitar, escalar</td><td>Explorar, compartilhar, melhorar, aceitar, escalar</td></tr></table>
<p><b>Reserva de contingência</b> cobre risco conhecido e está na linha de base. <b>Reserva gerencial</b> cobre o desconhecido e fica fora dela.</p>
<h4>Ciclos e escritórios</h4>
<p>Preditivo define o escopo no início. Iterativo repete para aprimorar. Incremental entrega em partes. Ágil combina os dois. <b>PMO</b> de suporte aconselha, de controle exige conformidade e diretivo conduz os projetos. <b>Programa</b> reúne projetos relacionados. <b>Portfólio</b> reúne o que atende à estratégia, mesmo sem relação entre si.</p>
<h4>Quantos canais?</h4>
<p>Com n pessoas, há <code>n(n − 1) ÷ 2</code> canais. De 5 para 8 pessoas, passam de 10 para 28.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela dá IDC 1,1 e IDP 0,9 e pede a situação: <b>abaixo do custo previsto e atrasado</b>. Lembre-se também de que projeto é temporário e gera resultado único. Rotina é operação.</p></section>`,
[["IDC de 0,8 indica o quê?","Custo acima do previsto para o que foi feito."],["Crashing aumenta custo ou risco, principalmente?","Custo. Fast tracking aumenta o risco."],["PERT: fórmula da média?","(O + 4M + P) ÷ 6."],["Estimativa no término, se o custo seguir no mesmo ritmo?","Orçamento total ÷ IDC."]],
[["Um projeto tem VA = 60, CR = 50 e VP = 80. Ele está",["abaixo do custo e atrasado","acima do custo e atrasado","abaixo do custo e adiantado","acima do custo e adiantado","dentro do custo e do prazo"],0,"IDC = 1,2 e IDP = 0,75."],
["A reserva gerencial faz parte da linha de base dos custos.",false,"Ela fica fora. Quem integra a linha de base é a de contingência."],
["Estimativas de 2, 5 e 8 dias, pela média PERT, resultam em 5 dias.",true,"(2 + 20 + 8) ÷ 6 = 5."]]);

F("ges-bpm",`
<h4>Ler um processo em BPMN</h4>
<figure class="fig"><svg viewBox="0 0 660 150" role="img" aria-label="Processo: pedido recebido, analisar pedido, decisão completo, responder ou pedir complemento"><circle class="b" cx="30" cy="50" r="15"/><path class="l" d="M45 50h45M210 50h50M320 50h60M290 80v40h90M500 50h70"/><rect class="b" x="90" y="25" width="120" height="50" rx="10"/><path class="b" d="M290 20l30 30-30 30-30-30z"/><rect class="b" x="380" y="25" width="120" height="50" rx="10"/><rect class="b" x="380" y="95" width="120" height="50" rx="10"/><circle class="b" cx="586" cy="50" r="15" style="stroke-width:5"/><text x="150" y="55">Analisar</text><text x="290" y="56">X</text><text x="350" y="42">sim</text><text x="335" y="112">não</text><text x="440" y="55">Responder</text><text x="440" y="125">Pedir dado</text></svg><figcaption>O pedido chega e é analisado. No gateway exclusivo, só um dos caminhos é seguido.</figcaption></figure>
<h4>Gateways na prática</h4>
<table><tr><th>Gateway</th><th>Ao dividir</th><th>Ao juntar</th></tr><tr><td>Exclusivo (X)</td><td>Segue um caminho</td><td>Passa quando um chega</td></tr><tr><td>Paralelo (+)</td><td>Segue todos</td><td>Espera todos</td></tr><tr><td>Inclusivo (O)</td><td>Segue um ou mais</td><td>Espera os que foram ativados</td></tr><tr><td>Baseado em evento</td><td>Segue o do evento que ocorrer primeiro</td><td>Não se aplica</td></tr></table>
<p>Erro de modelagem comum: dividir com exclusivo e juntar com paralelo. O processo trava, porque o paralelo espera caminho que nunca foi seguido.</p>
<h4>Tipos de tarefa e evento</h4>
<p>Tarefa de <b>usuário</b> é feita por pessoa com apoio de sistema. <b>Manual</b> não usa sistema. <b>De serviço</b> é automática. Eventos comuns: mensagem (envelope), tempo (relógio) e erro (raio). O evento na borda de uma atividade pode interrompê-la.</p>
<h4>Do estado atual ao futuro</h4>
<ol><li><b>AS-IS</b>: como é hoje, com quem executa.</li><li><b>Análise</b>: gargalos, retrabalho, esperas, aprovações sem valor.</li><li><b>TO-BE</b>: como será.</li><li>Implantação, medição e ajuste.</li></ol>
<table><tr><th>Tipo de processo</th><th>Papel</th><th>Exemplo em um órgão</th></tr><tr><td>Primário</td><td>Entrega valor ao cliente</td><td>Atender o cidadão</td></tr><tr><td>De apoio</td><td>Sustenta os outros</td><td>Compras, TI, pessoal</td></tr><tr><td>De gestão</td><td>Mede e controla</td><td>Planejamento estratégico</td></tr></table>
<h4>Melhorar ou refazer</h4>
<p><b>Melhoria</b> é gradual. <b>Redesenho</b> repensa o processo de ponta a ponta. <b>Reengenharia</b> é mudança radical, a partir do zero.</p>
<h4>Ferramentas de análise</h4>
<ul><li><b>Ishikawa</b>: causas possíveis de um problema.</li><li><b>Pareto</b>: poucas causas geram a maior parte dos efeitos.</li><li><b>5W2H</b>: o quê, por quê, onde, quando, quem, como e quanto.</li><li><b>SIPOC</b>: fornecedor, entrada, processo, saída e cliente.</li><li><b>Seis Sigma</b>: reduz variação com DMAIC (definir, medir, analisar, melhorar, controlar).</li></ul>
<section class="caso"><h4>Como a banca cobra</h4><p>"O fluxo de sequência liga atividades de piscinas diferentes." Errado: entre piscinas, só <b>fluxo de mensagem</b>. Entre raias da mesma piscina, o fluxo de sequência é permitido.</p></section>`,
[["Que gateway espera todos os caminhos?","O paralelo."],["AS-IS é o estado atual ou futuro?","Atual."],["O que diz o SIPOC?","Fornecedor, entrada, processo, saída e cliente."]],
[["Após um gateway exclusivo de divisão, a junção com gateway paralelo pode travar o processo.",true,"O paralelo espera por caminhos que não foram ativados."],
["Em um processo, a emissão do certificado e o envio do e-mail devem ocorrer ao mesmo tempo. Usa-se o gateway",["paralelo","exclusivo","baseado em evento","de erro","de mensagem"],0,"Todos os caminhos são seguidos."]]);

F("log-pro",`
<h4>Traduzir a frase</h4>
<table><tr><th>Frase</th><th>Símbolo</th></tr><tr><td>P, mas Q</td><td>p e q</td></tr><tr><td>Q, se P</td><td>p → q</td></tr><tr><td>P somente se Q</td><td>p → q</td></tr><tr><td>Quando P, Q</td><td>p → q</td></tr><tr><td>P é necessário para Q</td><td>q → p</td></tr><tr><td>Ou P ou Q</td><td>disjunção exclusiva</td></tr></table>
<p>Só é proposição a frase declarativa que pode ser verdadeira ou falsa. Pergunta, ordem, exclamação e sentença aberta ("x + 2 = 5") não são.</p>
<h4>Tabela-verdade resolvida</h4>
<p>Quantas linhas tornam verdadeira <code>(p → q) e ~q</code>?</p>
<table><tr><th>p</th><th>q</th><th>p → q</th><th>~q</th><th>Tudo</th></tr><tr><td>V</td><td>V</td><td>V</td><td>F</td><td>F</td></tr><tr><td>V</td><td>F</td><td>F</td><td>V</td><td>F</td></tr><tr><td>F</td><td>V</td><td>V</td><td>F</td><td>F</td></tr><tr><td>F</td><td>F</td><td>V</td><td>V</td><td><b>V</b></td></tr></table>
<p>Só uma linha: p falsa e q falsa. É a contrapositiva em ação.</p>
<h4>Argumento válido</h4>
<p>Um argumento é válido quando não há como as premissas serem verdadeiras e a conclusão, falsa. Validade não depende de as premissas serem verdade no mundo real.</p>
<table><tr><th>Forma</th><th>Estrutura</th><th>Válida?</th></tr><tr><td>Modus ponens</td><td>p → q; p; logo q</td><td>Sim</td></tr><tr><td>Modus tollens</td><td>p → q; ~q; logo ~p</td><td>Sim</td></tr><tr><td>Silogismo hipotético</td><td>p → q; q → r; logo p → r</td><td>Sim</td></tr><tr><td>Silogismo disjuntivo</td><td>p ou q; ~p; logo q</td><td>Sim</td></tr><tr><td>Afirmar o consequente</td><td>p → q; q; logo p</td><td><b>Não</b></td></tr><tr><td>Negar o antecedente</td><td>p → q; ~p; logo ~q</td><td><b>Não</b></td></tr></table>
<h4>Método para várias premissas</h4>
<p>"Se Ana viaja, Beto trabalha. Se Beto trabalha, Caio descansa. Caio não descansou."</p>
<ol><li>Comece pela premissa simples: Caio não descansou é V.</li><li>Logo, "Beto trabalha" é F, pela contrapositiva.</li><li>Logo, "Ana viaja" é F.</li></ol>
<p>Conclusão: Ana não viajou e Beto não trabalhou.</p>
<h4>Quantificadores</h4>
<p>De "Todo auditor é organizado" e "Algum organizado é músico" <b>não</b> se conclui que algum auditor é músico. Desenhe os conjuntos: o músico pode estar fora do grupo dos auditores.</p>
<h4>Lei de De Morgan com frase</h4>
<p>A negação de "O sistema é rápido e seguro" é "O sistema não é rápido <b>ou</b> não é seguro". A negação de "Se chove, a rua molha" é "Chove <b>e</b> a rua não molha": a negação do condicional não é outro condicional.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>O Cebraspe gosta de perguntar pela negação e de oferecer a recíproca (q → p) como se fosse equivalente. Só a <b>contrapositiva</b> equivale. Decore a frase: inverte e nega.</p></section>`,
[["\"P somente se Q\" vira o quê?","p → q."],["A recíproca equivale ao condicional?","Não. Só a contrapositiva."],["Negação de \"p → q\"?","p e ~q."],["Afirmar o consequente é válido?","Não."]],
[["\"Se o servidor cai, o alarme toca. O alarme tocou. Logo, o servidor caiu.\" O argumento é válido.",false,"Afirma o consequente. O alarme pode ter tocado por outro motivo."],
["A negação de \"O servidor é rápido e o banco é seguro\" é",["o servidor não é rápido ou o banco não é seguro","o servidor não é rápido e o banco não é seguro","o servidor é lento, mas o banco é seguro","se o servidor é rápido, o banco é seguro","o servidor é rápido ou o banco é seguro"],0,"Negar uma conjunção nega as duas partes e troca \"e\" por \"ou\"."],
["A proposição composta por quatro proposições simples distintas tem tabela-verdade com 16 linhas.",true,"2 elevado a 4."]]);

F("log-com",`
<h4>Que fórmula usar</h4>
<ol><li>Todos os elementos entram? <b>Permutação</b>.</li><li>Escolho alguns e a ordem importa? <b>Arranjo</b>.</li><li>Escolho alguns e a ordem não importa? <b>Combinação</b>.</li></ol>
<p>Teste da ordem: troque dois escolhidos de lugar. Mudou o resultado? A ordem importa. Senha e pódio: sim. Comissão e aperto de mão: não.</p>
<h4>Resolvidos de contagem</h4>
<p><b>Senhas</b> de 4 dígitos sem repetição: 10 × 9 × 8 × 7 = <b>5.040</b>. Com repetição: 10⁴ = 10.000.</p>
<p><b>Pessoas juntas</b>: 5 pessoas em fila, com Ana e Beto lado a lado. Trate os dois como um bloco: 4! × 2! = <b>48</b>. Separados: 120 − 48 = 72.</p>
<p><b>Números pares</b> de 3 algarismos distintos com {1, 2, 3, 4, 5}: comece pela restrição. Final: 2 opções (2 ou 4). Depois, 4 e 3. Total: <b>24</b>.</p>
<p><b>Roda</b>: n pessoas em círculo, (n − 1)! modos. Com 5, são 24.</p>
<h4>Conjuntos</h4>
<p>De 100 pessoas, 60 estudam Java, 50 Python e 20 as duas. Estudam ao menos uma: 60 + 50 − 20 = <b>90</b>. Nenhuma: 10. Só Java: 40.</p>
<h4>Probabilidade com e sem reposição</h4>
<p>Urna com 3 azuis e 2 verdes, duas retiradas. Chance de duas azuis:</p>
<ul><li>Com reposição: 3/5 × 3/5 = <b>9/25 = 36%</b>.</li><li>Sem reposição: 3/5 × 2/4 = <b>3/10 = 30%</b>.</li></ul>
<h4>Bayes sem decorar fórmula</h4>
<p>1% das transações é fraude. O alerta pega 90% das fraudes e dispara em 5% das normais. Disparou: qual a chance de ser fraude?</p>
<p>Imagine 10.000 transações.</p>
<table><tr><th></th><th>Total</th><th>Com alerta</th></tr><tr><td>Fraude</td><td>100</td><td>90</td></tr><tr><td>Normal</td><td>9.900</td><td>495</td></tr></table>
<p>Resposta: 90 ÷ (90 + 495) = 90 ÷ 585 ≈ <b>15,4%</b>. É pouco porque a fraude é rara.</p>
<h4>Independente e exclusivo</h4>
<p>Eventos <b>mutuamente exclusivos</b> não ocorrem juntos: P(A e B) = 0. <b>Independentes</b> não se influenciam: P(A e B) = P(A) × P(B). Se os dois têm chance maior que zero, não podem ser as duas coisas ao mesmo tempo.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela usa "pelo menos um". Vá pelo complementar. Três moedas: a chance de pelo menos uma cara é 1 − (1/2)³ = <b>7/8</b>.</p></section>`,
[["Comissão: arranjo ou combinação?","Combinação, porque a ordem não importa."],["Dois eventos independentes de chance 0,5: qual a chance de ocorrer pelo menos um?","0,75: 1 − 0,5 × 0,5."],["Permutação circular de n?","(n − 1)!"],["Eventos exclusivos com chance positiva podem ser independentes?","Não."]],
[["De 6 homens e 4 mulheres, forma-se comissão com 2 homens e 1 mulher. O número de comissões é",["60","120","24","19","90"],0,"C(6,2) × 4 = 15 × 4 = 60."],
["Se P(A) = 0,4 e P(B) = 0,5 e os eventos são independentes, P(A ou B) = 0,7.",true,"0,4 + 0,5 − 0,2 = 0,7."],
["Há 24 modos de 4 pessoas se sentarem em torno de uma mesa redonda, considerando apenas a posição relativa.",false,"São (4 − 1)! = 6."]]);

F("log-est",`
<h4>Média ponderada e tabela de frequência</h4>
<table><tr><th>Nota</th><th>Quantidade</th><th>Acumulada</th></tr><tr><td>5</td><td>2</td><td>2</td></tr><tr><td>6</td><td>5</td><td>7</td></tr><tr><td>8</td><td>2</td><td>9</td></tr><tr><td>10</td><td>1</td><td>10</td></tr></table>
<p>Média = (10 + 30 + 16 + 10) ÷ 10 = <b>6,6</b>. Moda = <b>6</b>. São 10 dados: a mediana é a média do 5º e do 6º, ambos 6, então <b>6</b>. O erro comum é tirar a média de 5, 6, 8 e 10 sem os pesos.</p>
<h4>Variância por atalho</h4>
<p><code>Var = média dos quadrados − quadrado da média</code>. Para 1, 3 e 5: média dos quadrados = 35 ÷ 3 ≈ 11,67; quadrado da média = 9. Variância ≈ <b>2,67</b>. Esse atalho dá a variância populacional.</p>
<h4>Coeficiente de variação</h4>
<table><tr><th>Turma</th><th>Média</th><th>Desvio</th><th>CV</th></tr><tr><td>A</td><td>50</td><td>10</td><td>20%</td></tr><tr><td>B</td><td>80</td><td>12</td><td>15%</td></tr></table>
<p>B tem desvio maior, mas é <b>mais homogênea</b>, porque a dispersão relativa é menor.</p>
<h4>Quartis e valores atípicos</h4>
<p>Dados: 2, 4, 5, 7, 8, 9, 30. Mediana = 7. Q1 = 4 (centro de 2, 4, 5). Q3 = 9 (centro de 8, 9, 30). IQR = 5. Limite superior: Q3 + 1,5 × IQR = <b>16,5</b>. Logo, 30 é atípico. Há mais de um método para calcular quartis: siga o do enunciado.</p>
<p>O <b>boxplot</b> desenha Q1, mediana e Q3 na caixa. A linha dentro dela é a mediana, e não a média.</p>
<h4>O que resiste a valor extremo</h4>
<p>Mediana e IQR resistem. Média, variância e amplitude não. Trocar 30 por 300 no exemplo não muda a mediana, mas dispara a média.</p>
<h4>Correlação e reta</h4>
<p>Correlação = covariância ÷ (desvio de X × desvio de Y). Não tem unidade. Na regressão simples, a inclinação é covariância ÷ variância de X, e a reta sempre passa pelo ponto das médias. O <b>R²</b> é o quadrado da correlação: r = 0,8 explica 64% da variação.</p>
<h4>Amostra</h4>
<p><b>Aleatória simples</b>: todos com a mesma chance. <b>Estratificada</b>: sorteia dentro de grupos homogêneos. <b>Conglomerados</b>: sorteia grupos inteiros. <b>Sistemática</b>: um a cada k. O erro padrão da média é desvio ÷ √n: para cair à metade, a amostra precisa ser <b>quatro vezes</b> maior.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Se todos os salários recebem aumento de R$ 200, o desvio padrão aumenta 200." Errado: somar constante não muda a dispersão. Já com reajuste de 10%, média e desvio sobem 10%, e o coeficiente de variação <b>não muda</b>.</p></section>`,
[["Para comparar dispersão de médias diferentes, usa-se o quê?","Coeficiente de variação."],["r = 0,8 explica quanto da variação?","64%."],["Que medida resiste a valor extremo?","A mediana."],["Para reduzir o erro padrão à metade?","Quadruplicar a amostra."]],
[["Um reajuste de 10% em todos os salários altera o coeficiente de variação.",false,"Desvio e média sobem na mesma proporção."],
["Os dados 3, 3, 4, 6 e 14 têm média, mediana e moda iguais, respectivamente, a",["6, 4 e 3","6, 3 e 4","4, 6 e 3","5, 4 e 3","6, 6 e 3"],0,"Soma 30, dividida por 5. O centro é 4. O mais frequente é 3."],
["No boxplot, a linha dentro da caixa representa a média.",false,"Representa a mediana."]]);

F("log-var",`
<h4>Binomial resolvida</h4>
<p>Uma prova tem 5 itens certo ou errado e você chuta todos. Qual a chance de acertar exatamente 3?</p>
<p>P(X = 3) = C(5,3) × 0,5³ × 0,5² = 10 × 1/32 = <b>31,25%</b>. Média = 5 × 0,5 = 2,5 acertos. Variância = 1,25.</p>
<p>Use a binomial quando há número fixo de tentativas, dois resultados, chance constante e independência.</p>
<h4>Vale a pena chutar?</h4>
<p>Com +1 por acerto e −1 por erro, o ganho esperado do chute puro é 0,5 × 1 + 0,5 × (−1) = <b>0</b>. Se você tem 70% de segurança, é 0,7 − 0,3 = <b>+0,4</b> por item. A conta mostra quando marcar e quando deixar em branco. Na regra do BACEN de 2024, o erro tirava só 0,5: o chute puro valia 0,5 − 0,25 = <b>+0,25</b> por item, então compensava responder tudo. Confira a regra do edital novo.</p>
<h4>Poisson resolvida</h4>
<p>Uma central recebe em média 2 chamados por hora. A chance de não receber nenhum em uma hora é e⁻² ≈ <b>13,5%</b>. Em duas horas, a média passa a 4: ajuste o λ ao intervalo pedido. Na Poisson, média e variância são iguais.</p>
<h4>Exponencial</h4>
<p>Se os eventos seguem Poisson, o tempo entre eles é exponencial. Ela <b>não tem memória</b>: se um equipamento já durou 5 anos, a chance de durar mais 1 é a mesma de um novo, segundo o modelo.</p>
<h4>Normal e padronização</h4>
<p><code>z = (x − média) ÷ desvio</code>. Notas com média 60 e desvio 10: quem tirou 80 está em z = 2. Acima de 2 desvios ficam cerca de <b>2,5%</b>, pela regra dos 95%.</p>
<h4>Densidade resolvida</h4>
<p>f(x) = 2x, para x entre 0 e 1. A área total é 1, então é densidade válida. P(X ≤ 0,5) = 0,5² = <b>25%</b>. Média = integral de x · 2x = <b>2/3</b>. Mediana: x² = 0,5, logo x ≈ 0,71. A moda é 1, onde a densidade é maior.</p>
<p>A densidade pode passar de 1 em um ponto. O que não passa de 1 é a <b>área</b>.</p>
<h4>Covariância</h4>
<p><code>Var(X + Y) = Var(X) + Var(Y) + 2Cov(X, Y)</code>. Independência implica covariância zero. O contrário não vale sempre.</p>
<h4>Dois teoremas</h4>
<p><b>Lei dos grandes números</b>: a média da amostra se aproxima da verdadeira. <b>Teorema central do limite</b>: a distribuição da média da amostra tende à normal quando n cresce, mesmo que os dados não sejam normais (com variância finita).</p>
<h4>Teste de hipótese</h4>
<table><tr><th></th><th>H0 verdadeira</th><th>H0 falsa</th></tr><tr><td>Rejeito H0</td><td>Erro tipo I (α)</td><td>Acerto (poder)</td></tr><tr><td>Não rejeito</td><td>Acerto</td><td>Erro tipo II (β)</td></tr></table>
<p>Rejeita-se H0 quando o <b>valor-p</b> é menor ou igual ao nível de significância. O valor-p <b>não</b> é a probabilidade de H0 ser verdadeira.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Se X e Y são independentes, Var(X − Y) = Var(X) − Var(Y)." Errado: as variâncias se <b>somam</b>, porque o sinal é elevado ao quadrado.</p></section>`,
[["Poisson com média de 3 por hora: qual é o λ de 20 minutos?","1. O λ acompanha o tamanho do intervalo."],["Rejeitar H0 verdadeira é erro de que tipo?","Tipo I."],["Covariância zero garante independência?","Não."],["Qual distribuição não tem memória, entre as contínuas?","A exponencial."]],
[["Em uma binomial com n = 100 e p = 0,2, a média e a variância são",["20 e 16","20 e 4","80 e 16","20 e 20","16 e 20"],0,"np = 20 e np(1 − p) = 16."],
["O valor-p é a probabilidade de a hipótese nula ser verdadeira.",false,"É a chance de resultado tão ou mais extremo, supondo H0 verdadeira."],
["Se Var(X) = 4, então Var(3X + 5) = 36.",true,"3² × 4 = 36. A constante somada não conta."]]);

F("eco-mic",`
<h4>Equilíbrio em conta</h4>
<p>Demanda: Qd = 100 − 2P. Oferta: Qo = 20 + 2P. Iguale: 100 − 2P = 20 + 2P, logo P = <b>20</b> e Q = <b>60</b>.</p>
<p>Se o governo fixa preço máximo de 15: Qd = 70 e Qo = 50. <b>Falta de 20</b>. Um preço máximo de 25 não teria efeito, por estar acima do equilíbrio.</p>
<h4>Ao longo da curva ou deslocamento?</h4>
<p>Mudança no preço do próprio bem anda <b>ao longo</b> da curva: muda a quantidade demandada. Qualquer outra causa <b>desloca</b> a curva: muda a demanda. O item que troca os dois está errado.</p>
<h4>Quando as duas curvas se movem</h4>
<table><tr><th>Demanda</th><th>Oferta</th><th>Preço</th><th>Quantidade</th></tr><tr><td>Sobe</td><td>Sobe</td><td>Indefinido</td><td>Sobe</td></tr><tr><td>Sobe</td><td>Cai</td><td>Sobe</td><td>Indefinida</td></tr><tr><td>Cai</td><td>Sobe</td><td>Cai</td><td>Indefinida</td></tr></table>
<h4>As outras elasticidades</h4>
<table><tr><th>Tipo</th><th>Sinal</th><th>Leitura</th></tr><tr><td>Renda</td><td>Negativo</td><td>Bem inferior</td></tr><tr><td>Renda</td><td>Entre 0 e 1</td><td>Normal, necessário</td></tr><tr><td>Renda</td><td>Maior que 1</td><td>Bem de luxo</td></tr><tr><td>Cruzada</td><td>Positivo</td><td>Substitutos</td></tr><tr><td>Cruzada</td><td>Negativo</td><td>Complementares</td></tr></table>
<p>A demanda é mais elástica quando há substitutos, quando o bem pesa no orçamento e quando há mais tempo para se adaptar. Em uma demanda <b>linear</b>, a elasticidade muda ao longo da reta. No ponto médio vale 1, onde a receita é máxima.</p>
<h4>Quem paga o imposto</h4>
<p>Não importa quem recolhe: a carga recai mais sobre o lado <b>menos elástico</b>. Cigarro tem demanda pouco elástica, então o consumidor paga a maior parte. O imposto reduz a quantidade e cria <b>peso morto</b>, a perda que não vai para ninguém.</p>
<h4>Excedentes</h4>
<p>Excedente do <b>consumidor</b> é o que ele pagaria menos o que paga. Do <b>produtor</b>, o que recebe menos o mínimo que aceitaria. No equilíbrio competitivo, sem falhas de mercado, a soma é máxima.</p>
<h4>Escolha do consumidor</h4>
<p>A <b>curva de indiferença</b> une cestas de mesma satisfação. A <b>restrição orçamentária</b> mostra o que cabe na renda. O melhor ponto é onde as duas se tangenciam. O <b>efeito substituição</b> troca o que encareceu; o <b>efeito renda</b> reflete a perda de poder de compra. No <b>bem de Giffen</b>, inferior, o efeito renda supera o outro, e a demanda sobe com o preço.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Uma geada reduz a safra de café. O preço sobe e a demanda por café diminui." Errado no final: a <b>quantidade demandada</b> diminui, ao longo da mesma curva. Já a demanda por chá, substituto, aumenta.</p></section>`,
[["Elasticidade cruzada negativa indica o quê?","Bens complementares."],["Quem arca mais com o imposto?","O lado menos elástico."],["Demanda e oferta sobem: o que se sabe?","A quantidade sobe. O preço é indefinido."],["O que é bem de Giffen?","Bem inferior cuja demanda sobe com o preço."]],
[["Com Qd = 80 − P e Qo = 3P, o preço de equilíbrio é",["20","60","40","80","26"],0,"80 = 4P. A quantidade é 60."],
["O preço de um bem sobe de 10 para 11 e a quantidade cai de 100 para 80. Pela variação simples, a demanda é elástica.",true,"A quantidade caiu 20% e o preço subiu 10%: elasticidade 2, em módulo."],
["Um bem cujo consumo cai 4% quando a renda sobe 10% é inferior.",true,"A elasticidade-renda é −0,4."]]);

F("eco-mer",`
<h4>Custos em tabela</h4>
<table><tr><th>Quantidade</th><th>Custo total</th><th>Custo médio</th><th>Custo marginal</th></tr><tr><td>0</td><td>100</td><td>não há</td><td>não há</td></tr><tr><td>1</td><td>150</td><td>150</td><td>50</td></tr><tr><td>2</td><td>180</td><td>90</td><td>30</td></tr><tr><td>3</td><td>240</td><td>80</td><td>60</td></tr><tr><td>4</td><td>340</td><td>85</td><td>100</td></tr></table>
<p>O custo fixo é 100, pago mesmo sem produzir. Enquanto o marginal fica abaixo do médio, o médio cai. Quando passa acima, o médio sobe. É como a nota nova que puxa a sua média.</p>
<h4>Regra do lucro máximo</h4>
<p>Toda empresa produz até <b>receita marginal = custo marginal</b>. Em concorrência perfeita, a receita marginal é o próprio preço. No monopólio, ela é menor que o preço, porque vender mais exige baratear todas as unidades.</p>
<h4>Monopólio resolvido</h4>
<p>Demanda P = 100 − Q e custo marginal constante de 20. Receita total = 100Q − Q². Receita marginal = 100 − 2Q. Iguale a 20: Q = <b>40</b> e P = <b>60</b>. Em concorrência, P = 20 e Q = 80. O monopólio cobra mais, produz menos e gera peso morto.</p>
<h4>Escala</h4>
<p><b>Economia de escala</b>: o custo médio cai quando a produção cresce, no longo prazo. <b>Economia de escopo</b>: é mais barato produzir dois bens juntos. <b>Monopólio natural</b>: uma empresa atende todo o mercado com custo menor, como em rede de água. <b>Rendimentos marginais decrescentes</b> são outra ideia, de curto prazo: com um fator fixo, cada trabalhador a mais acaba acrescentando menos.</p>
<h4>Discriminação de preços</h4>
<p>Primeiro grau: cada um paga o máximo que aceita. Segundo: preço por quantidade. Terceiro: preço por grupo, como meia-entrada.</p>
<h4>Oligopólio</h4>
<table><tr><th>Modelo</th><th>Competem por</th></tr><tr><td>Cournot</td><td>Quantidade, ao mesmo tempo</td></tr><tr><td>Stackelberg</td><td>Quantidade, com um líder</td></tr><tr><td>Bertrand</td><td>Preço; com produto igual, chega ao custo marginal</td></tr><tr><td>Cartel</td><td>Combinam e agem como monopólio</td></tr></table>
<h4>Dilema dos prisioneiros</h4>
<table><tr><th></th><th>B coopera</th><th>B trai</th></tr><tr><td>A coopera</td><td>3, 3</td><td>0, 5</td></tr><tr><td>A trai</td><td>5, 0</td><td>1, 1</td></tr></table>
<p>Trair é melhor para A em qualquer caso: 5 é maior que 3, e 1 é maior que 0. É <b>estratégia dominante</b>. O mesmo vale para B. O equilíbrio é (1, 1), pior que (3, 3). É por isso que cartéis são instáveis.</p>
<h4>Corrigir falhas</h4>
<table><tr><th>Falha</th><th>Remédio</th></tr><tr><td>Externalidade negativa</td><td>Imposto de Pigou, licença negociável, regra</td></tr><tr><td>Externalidade positiva</td><td>Subsídio</td></tr><tr><td>Seleção adversa</td><td>Sinalização, triagem, informação obrigatória</td></tr><tr><td>Risco moral</td><td>Franquia de seguro, monitoramento</td></tr></table>
<p>O <b>teorema de Coase</b> diz que, com direitos de propriedade definidos e custo de negociação muito baixo, as partes resolvem a externalidade sozinhas.</p>
<table><tr><th></th><th>Excludente</th><th>Não excludente</th></tr><tr><td>Rival</td><td>Privado: roupa</td><td>Recurso comum: peixe no mar</td></tr><tr><td>Não rival</td><td>De clube: TV por assinatura</td><td>Público: defesa nacional</td></tr></table>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela descreve o caso e pede o nome. "Após fazer o seguro, o motorista dirige com menos cuidado": <b>risco moral</b>, depois do contrato. "Quem tem mais doença procura mais o plano": <b>seleção adversa</b>, antes.</p></section>`,
[["No monopólio, a receita marginal é maior ou menor que o preço?","Menor, porque vender mais exige baratear todas as unidades."],["Bertrand compete por quê?","Preço."],["Peixe no mar é que tipo de bem?","Recurso comum: rival e não excludente."],["Imposto de Pigou corrige o quê?","Externalidade negativa."]],
[["Um monopolista enfrenta P = 50 − Q e tem custo marginal de 10. A quantidade que maximiza o lucro é",["20","40","10","50","30"],0,"Receita marginal: 50 − 2Q = 10, logo Q = 20 e P = 30."],
["A sala de cinema com lugares vagos é exemplo de bem público puro.",false,"É excludente, porque se cobra ingresso. É bem de clube."],
["Com o custo marginal abaixo do custo médio, o custo médio está caindo.",true,"O marginal puxa o médio para baixo."]]);

F("eco-pib",`
<h4>Valor adicionado, passo a passo</h4>
<p>O agricultor vende trigo por 100. O moinho vende farinha por 180. A padaria vende pão por 300.</p>
<table><tr><th>Etapa</th><th>Venda</th><th>Compra</th><th>Valor adicionado</th></tr><tr><td>Trigo</td><td>100</td><td>0</td><td>100</td></tr><tr><td>Farinha</td><td>180</td><td>100</td><td>80</td></tr><tr><td>Pão</td><td>300</td><td>180</td><td>120</td></tr></table>
<p>Soma: <b>300</b>, igual ao valor do bem final. Somar 100 + 180 + 300 = 580 contaria o trigo três vezes.</p>
<h4>PIB pela despesa</h4>
<p>C = 600, I = 200, G = 250, X = 100 e M = 150. PIB = 600 + 200 + 250 + 100 − 150 = <b>1.000</b>. As importações são subtraídas porque já estão dentro de C, I e G e não foram produzidas aqui.</p>
<p><b>Investimento</b> é formação bruta de capital fixo mais variação de estoques. Comprar ação não é investimento nas contas nacionais: é aplicação financeira. Imóvel novo entra em I. Aposentadoria não entra em G, por ser transferência.</p>
<h4>Nominal, real e deflator</h4>
<table><tr><th>Ano</th><th>Preço</th><th>Quantidade</th><th>PIB nominal</th><th>PIB real (base: ano 1)</th></tr><tr><td>1</td><td>10</td><td>100</td><td>1.000</td><td>1.000</td></tr><tr><td>2</td><td>12</td><td>110</td><td>1.320</td><td>1.100</td></tr></table>
<p>Crescimento real: <b>10%</b>. Deflator do ano 2: 1.320 ÷ 1.100 × 100 = <b>120</b>, ou seja, preços 20% maiores. Confira: 1,10 × 1,20 = 1,32.</p>
<h4>Deflator e índice ao consumidor</h4>
<p>O deflator cobre tudo o que é produzido no país e a composição muda a cada período. O IPCA cobre o que as famílias consomem, <b>inclusive importados</b>, com cesta de referência.</p>
<h4>PIB e PNB</h4>
<p>O PIB conta o que se produz <b>no território</b>, por qualquer um. O PNB (hoje, renda nacional bruta) conta a renda <b>dos residentes</b>. País que envia mais renda do que recebe tem PNB menor que o PIB. É o caso do Brasil.</p>
<h4>Poupança e investimento</h4>
<p>Em economia fechada, investimento é igual à poupança privada mais a pública. Em economia aberta, soma-se a <b>poupança externa</b>, que é o déficit em transações correntes. Com I = 200, poupança privada de 180 e pública de −30, a externa é <b>50</b>.</p>
<h4>Balanço de pagamentos</h4>
<table><tr><th>Conta</th><th>Exemplos</th></tr><tr><td>Transações correntes</td><td>Balança comercial, serviços, juros, lucros, remessas de pessoas</td></tr><tr><td>Conta capital</td><td>Transferência de capital, marcas e patentes</td></tr><tr><td>Conta financeira</td><td>Investimento direto, em carteira, empréstimos, reservas</td></tr></table>
<h4>Contas públicas</h4>
<p>Resultado <b>primário</b> exclui juros. <b>Nominal</b> inclui. Governo com superávit primário de 20 e juros de 70 tem déficit nominal de <b>50</b>.</p>
<h4>Desemprego</h4>
<p>Taxa = desocupados ÷ <b>força de trabalho</b> (ocupados mais desocupados). Quem não procura emprego fica fora da força de trabalho. Por isso a taxa pode cair só porque pessoas desistiram de procurar.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"A venda de um carro usado aumenta o PIB em seu valor." Errado: ele já foi contado quando novo. Só a <b>comissão</b> da loja entra, por ser serviço produzido agora.</p></section>`,
[["Compra de ações entra no I do PIB?","Não. É aplicação financeira."],["Resultado que inclui juros é qual?","O nominal."],["PNB menor que PIB indica o quê?","O país envia mais renda ao exterior do que recebe."],["Desemprego: divide-se por quê?","Pela força de trabalho."]],
[["O PIB nominal cresceu de 500 para 660 e o deflator passou de 100 para 120. O crescimento real foi de",["10%","32%","12%","20%","5%"],0,"660 ÷ 1,2 = 550, 10% acima de 500."],
["O aumento de importações de bens de consumo, por si só, reduz o PIB pela ótica da despesa.",false,"O valor entra em C e sai em M: o efeito contábil é nulo."],
["As três óticas de cálculo levam ao mesmo valor do PIB.",true,"São três formas de medir o mesmo fluxo."]]);

F("eco-mon",`
<h4>Por que a moeda se multiplica</h4>
<p>Deposito 100. Com encaixe de 20%, o banco guarda 20 e empresta 80. Os 80 viram novo depósito: guarda 16 e empresta 64. No limite, o total de depósitos chega a 100 ÷ 0,2 = <b>500</b>. O multiplicador simples é 1 ÷ encaixe. Se o público guarda parte em papel-moeda, o multiplicador fica menor.</p>
<table><tr><th>Agregado</th><th>Inclui</th></tr><tr><td>Base monetária</td><td>Papel-moeda emitido e reservas bancárias</td></tr><tr><td>M1</td><td>Papel-moeda em poder do público e depósitos à vista</td></tr><tr><td>M2</td><td>M1, poupança, depósitos a prazo e outros títulos de instituições de depósito</td></tr><tr><td>M3</td><td>M2, cotas de fundos e compromissadas com títulos federais e privados</td></tr><tr><td>M4</td><td>M3 e títulos públicos de alta liquidez</td></tr></table>
<h4>Da Selic ao preço da feira</h4>
<ol><li>O Copom sobe a meta da Selic.</li><li>O crédito encarece, e consumo e investimento caem.</li><li>O real tende a se valorizar, o que barateia importados.</li><li>As expectativas de inflação se ajustam.</li><li>Com atraso de alguns trimestres, a inflação cede.</li></ol>
<p>A <b>Selic meta</b> é decidida pelo Copom. A <b>Selic over</b> é a taxa efetiva dos negócios de um dia com títulos federais. O Banco Central faz operações compromissadas para manter a segunda perto da primeira.</p>
<h4>Metas de inflação hoje</h4>
<table><tr><th>Ponto</th><th>Regra</th></tr><tr><td>Quem fixa</td><td>CMN</td></tr><tr><td>Quem executa</td><td>Banco Central</td></tr><tr><td>Índice</td><td>IPCA em 12 meses, verificado todo mês</td></tr><tr><td>Meta</td><td>3%, com tolerância de 1,5 ponto: de 1,5% a 4,5%</td></tr><tr><td>Descumprimento</td><td>Seis meses seguidos fora do intervalo</td></tr><tr><td>Consequência</td><td>Nota no relatório e carta aberta ao Ministro da Fazenda, com causas, medidas e prazo</td></tr></table>
<p>Desde 2025, o antigo Relatório de Inflação se chama <b>Relatório de Política Monetária</b>.</p>
<h4>Juro real</h4>
<p>Selic de 14% e inflação de 5%: 1,14 ÷ 1,05 − 1 ≈ <b>8,57%</b>. Subtrair dá 9%, que é só aproximação. <b>Ex ante</b> usa a inflação esperada. <b>Ex post</b> usa a ocorrida.</p>
<h4>Curva de Phillips</h4>
<p>No curto prazo, menos desemprego vem com mais inflação. No longo prazo, com expectativas ajustadas, não há essa troca, e o desemprego volta à taxa natural.</p>
<h4>Teoria quantitativa</h4>
<p><code>M × V = P × Y</code>. Com velocidade e produto constantes, moeda 10% maior leva a preços 10% maiores.</p>
<h4>Demanda por moeda</h4>
<p>Keynes aponta três motivos: <b>transação</b>, <b>precaução</b> e <b>especulação</b>. O último cai quando os juros sobem. Na <b>armadilha da liquidez</b>, com juro muito baixo, mais moeda não estimula a economia.</p>
<h4>IS-LM e câmbio</h4>
<p>Com mobilidade perfeita de capital, no modelo Mundell-Fleming: câmbio <b>flutuante</b> torna forte a política monetária e ineficaz a fiscal. Câmbio <b>fixo</b> faz o contrário. A <b>trindade impossível</b> diz que não se pode ter ao mesmo tempo câmbio fixo, capital livre e política monetária autônoma.</p>
<h4>O Sistema Financeiro Nacional</h4>
<p>O <b>CMN</b> normatiza. O <b>Banco Central</b> executa e supervisiona. A <b>CVM</b> cuida do mercado de valores mobiliários. O Banco Central também emite moeda, é banco dos bancos, guarda as reservas internacionais e regula o Pix. A Constituição proíbe que ele financie o Tesouro (art. 164, § 1º).</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O Banco Central define a meta de inflação." Errado: quem define é o <b>CMN</b>. "A venda de títulos pelo Banco Central expande a moeda." Errado: ele entrega títulos e <b>recolhe</b> dinheiro.</p></section>
<p>Regra da meta conferida no <a href="https://www.bcb.gov.br/content/ri/relatorioinflacao/202612/rpm202612p.pdf" target="_blank" rel="noopener">Relatório de Política Monetária de dezembro de 2026</a>, do Banco Central.</p>`,
[["Com encaixe de 25%, qual o multiplicador simples?","4."],["Fora do intervalo por quanto tempo há descumprimento?","Seis meses seguidos."],["Para quem vai a carta aberta?","Para o Ministro da Fazenda."],["Câmbio flutuante com capital livre: qual política é forte?","A monetária."]],
[["A meta para a inflação é definida pelo Copom.",false,"É fixada pelo CMN. O Copom define a meta da taxa Selic."],
["Com encaixe de 10%, um depósito inicial de R$ 1.000 pode gerar, no multiplicador simples, depósitos totais de",["R$ 10.000","R$ 1.100","R$ 9.000","R$ 1.000","R$ 100.000"],0,"1.000 ÷ 0,1."],
["O aumento do depósito compulsório reduz a capacidade de empréstimo dos bancos.",true,"Uma parte maior dos depósitos fica retida."]]);
