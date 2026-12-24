/* COMPLEMENTOS DA REVISÃO DE 24/12/2026 para aulas que já existiam. Cartões e questões novos entram só no fim,
   porque o progresso é guardado por posição. */
(function(){
function mais(id,h,f,q){FUNDO[id]=(FUNDO[id]||"")+h;TOPICOS.forEach(function(t){if(t.id===id){t.f=t.f.concat(f);t.q=t.q.concat(q);}});}
mais("adm-ato",`<h4>Organização: quem presta o serviço público</h4>
<p><b>Desconcentrar</b> é dividir tarefas dentro da mesma pessoa jurídica, criando órgãos, como um ministério e suas secretarias. <b>Descentralizar</b> é passar a tarefa a outra pessoa jurídica.</p>
<table><tr><th>Entidade</th><th>Direito</th><th>Como nasce</th></tr><tr><td>Autarquia, como o Banco Central</td><td>Público</td><td>A lei <b>cria</b></td></tr><tr><td>Fundação pública</td><td>Público ou privado</td><td>A lei cria ou autoriza, conforme o regime</td></tr><tr><td>Empresa pública</td><td>Privado, capital só público</td><td>A lei <b>autoriza</b></td></tr><tr><td>Sociedade de economia mista</td><td>Privado, sempre S.A., maioria do voto pública</td><td>A lei <b>autoriza</b></td></tr></table>
<p><b>Agência reguladora</b> é autarquia de regime especial: regula e fiscaliza um setor, com dirigentes de mandato fixo. <b>Agência executiva</b> não é entidade nova: é uma qualificação dada a autarquia ou fundação que assina contrato de gestão. <b>Consórcio público</b> é a união de entes federativos para um objetivo comum e pode ter personalidade de direito público (associação pública) ou privado.</p>
<h4>Delegar serviço público</h4>
<table><tr><th></th><th>Concessão</th><th>Permissão</th><th>Autorização</th></tr><tr><td>A quem</td><td>Pessoa jurídica ou consórcio de empresas</td><td>Pessoa física ou jurídica</td><td>Pessoa física ou jurídica</td></tr><tr><td>Licitação</td><td>Concorrência ou diálogo competitivo</td><td>Sim</td><td>Em regra, não</td></tr><tr><td>Vínculo</td><td>Contrato, com prazo</td><td>Contrato de adesão, precário</td><td>Ato precário</td></tr></table>
<p>Serviço adequado é regular, contínuo, eficiente, seguro, atual, geral, cortês e com tarifa módica. Interromper por falta de pagamento, com aviso prévio, não fere a continuidade.</p>`,
[["Desconcentrar e descentralizar?","Desconcentrar cria órgãos dentro da mesma pessoa. Descentralizar passa a outra pessoa jurídica."],["Lei cria ou autoriza empresa pública?","Autoriza. Só a autarquia é criada diretamente pela lei."],["Agência executiva é entidade nova?","Não. É qualificação de autarquia ou fundação com contrato de gestão."]],
[["O Banco Central, por ser autarquia, foi criado por desconcentração.",false,"Autarquia é outra pessoa jurídica: é descentralização. Desconcentração cria órgãos internos."],
["A concessão de serviço público pode ser dada a pessoa física, mediante concorrência.",false,"Concessão é para pessoa jurídica ou consórcio de empresas. A permissão é que admite pessoa física."]]);
mais("log-est",`<h4>População, amostra e gráficos de frequência</h4>
<p><b>População</b> é o conjunto todo. <b>Amostra</b> é a parte observada. O número da população é <b>parâmetro</b>, e o da amostra é <b>estatística</b>. Na amostra, a variância divide por n − 1, para corrigir o viés.</p>
<table><tr><th>Amostragem</th><th>Como escolhe</th></tr><tr><td>Aleatória simples</td><td>Sorteio, todos com a mesma chance</td></tr><tr><td>Sistemática</td><td>De tantos em tantos: o 7º, o 17º, o 27º</td></tr><tr><td>Estratificada</td><td>Sorteio dentro de cada grupo parecido por dentro</td></tr><tr><td>Por conglomerados</td><td>Sorteia grupos inteiros, como quarteirões</td></tr></table>
<p>O <b>histograma</b> mostra classes de valores com barras <b>encostadas</b>, e a <b>área</b> representa a frequência. Se as classes têm larguras diferentes, a altura é a densidade: frequência ÷ largura. O gráfico de barras é para categorias, com barras separadas. O <b>polígono de frequências</b> liga os pontos médios. A <b>ogiva</b> mostra a frequência <b>acumulada</b>: nela, a mediana está onde a curva cruza 50%.</p>
<p>Exemplo: classes 0 a 10 (8 pessoas), 10 a 20 (12) e 20 a 40 (20). As duas últimas têm densidade 1,2 e 1. A última tem mais gente, mas a barra é mais baixa.</p>`,
[["O que a área representa no histograma?","A frequência da classe."],["O que a ogiva mostra?","A frequência acumulada."],["Estratificada e conglomerados?","Estratificada sorteia dentro de cada grupo. Conglomerado sorteia grupos inteiros."]],
[["Em um histograma com classes de larguras diferentes, a barra mais alta é sempre a da classe com mais observações.",false,"A altura é a densidade. Quem mostra a quantidade é a área."],
["Para uma pesquisa, sorteiam-se 20 agências, e todos os empregados delas são ouvidos. A amostragem é:",["Por conglomerados","Estratificada","Sistemática","Aleatória simples de empregados","Por cotas"],0,"Sorteou-se o grupo inteiro. Na estratificada, haveria sorteio dentro de cada agência."]]);
mais("log-var",`<h4>Função de distribuição acumulada</h4>
<p>F(x) = P(X ≤ x). Ela nunca diminui, começa em 0 e termina em 1. Serve para achar qualquer intervalo: <b>P(a &lt; X ≤ b) = F(b) − F(a)</b>.</p>
<table><tr><th></th><th>Discreta</th><th>Contínua</th></tr><tr><td>Como é F</td><td>Escada: salta em cada valor</td><td>Curva sem saltos</td></tr><tr><td>Voltar à probabilidade</td><td>P(X = x) é o tamanho do salto</td><td>A densidade é a derivada de F</td></tr><tr><td>P(X = x)</td><td>Pode ser positiva</td><td>Zero</td></tr></table>
<p>Exemplo: X vale 0, 1 e 2 com chances 0,2, 0,5 e 0,3. Então F(0) = 0,2, F(1) = 0,7, F(1,5) = 0,7 e F(2) = 1. Em uma uniforme de 0 a 10, F(x) = x ÷ 10, e P(3 &lt; X ≤ 7) = 0,7 − 0,3 = 0,4.</p>`,
[["O que é F(x)?","A probabilidade de X ser menor ou igual a x."],["Como achar P(a < X ≤ b)?","F(b) − F(a)."]],
[["Se F(1) = 0,7 e F(2) = 1, em uma variável que só assume 0, 1 e 2, então P(X = 2) = 0,3.",true,"É o tamanho do salto entre 1 e 2."],
["Na uniforme de 0 a 20, qual é P(5 < X ≤ 12)?",["0,35","0,25","0,6","0,7","0,85"],0,"F(12) − F(5) = 0,60 − 0,25 = 0,35."]]);
mais("dad-ml",`<h4>Aprendizado semissupervisionado</h4>
<p>Rotular custa caro. No <b>semissupervisionado</b>, há poucos exemplos com rótulo e muitos sem. O modelo aprende com os primeiros e usa a estrutura dos outros para melhorar. Uma técnica comum é o <b>pseudorrótulo</b>: o modelo rotula os casos em que tem muita confiança e treina de novo com eles.</p>
<table><tr><th>Tipo</th><th>De onde vem o sinal</th><th>Exemplo</th></tr><tr><td>Semissupervisionado</td><td>Poucos rótulos mais muitos dados sem rótulo</td><td>100 fraudes confirmadas e 1 milhão de operações</td></tr><tr><td>Autossupervisionado</td><td>O próprio dado cria a tarefa</td><td>Esconder uma palavra e prever qual era</td></tr><tr><td>Por transferência</td><td>Um modelo já treinado em outra tarefa</td><td>Ajustar um modelo geral a laudos do órgão</td></tr></table>`,
[["Semissupervisionado?","Poucos exemplos rotulados e muitos sem rótulo."],["Autossupervisionado?","O próprio dado gera o alvo, como prever a palavra escondida."]],
[["Treinar com 200 documentos rotulados e 50 mil sem rótulo, usando os dois conjuntos, é aprendizado semissupervisionado.",true,"A marca é a mistura dos dois tipos de exemplo."]]);
mais("seg-nor",`<h4>O que estava no programa de 2024</h4>
<p>O programa de TI do BACEN de 2024 citava MITRE ATT&amp;CK, CIS Controls e NIST CSF. As normas ISO não apareciam pelo nome, mas caem muito nas provas da FGV. Estude primeiro o NIST CSF aqui e o ATT&amp;CK e o CIS na aula de defesa e resposta a incidentes. Depois, aprofunde as ISO.</p>`,[],[]);
mais("eng-web",`<h4>WebSocket e gRPC</h4>
<table><tr><th></th><th>WebSocket</th><th>gRPC</th></tr><tr><td>Base</td><td>Começa em HTTP e troca de protocolo. Depois roda sobre TCP</td><td>HTTP/2</td></tr><tr><td>Conversa</td><td>Os dois lados falam quando quiserem</td><td>Chamada de função remota, com fluxo opcional nos dois sentidos</td></tr><tr><td>Formato</td><td>Texto ou binário</td><td>Protocol Buffers, binário, com contrato no arquivo .proto</td></tr><tr><td>Uso</td><td>Chat, painel ao vivo</td><td>Conversa rápida entre serviços internos</td></tr></table>
<p>No WebSocket, a abertura usa o código <b>101</b>, de troca de protocolo. O endereço começa com <code>ws://</code>, ou <code>wss://</code> com TLS. O gRPC não funciona direto no navegador sem um intermediário.</p>`,
[["Que código abre o WebSocket?","101, troca de protocolos."],["Sobre o que roda o gRPC?","HTTP/2, com Protocol Buffers."]],
[["No WebSocket, o servidor só pode enviar dados depois de um pedido do cliente.",false,"Depois de aberta a conexão, os dois lados enviam quando quiserem."]]);
mais("inf-nuv",`<h4>Puppet e Ansible</h4>
<table><tr><th></th><th>Ansible</th><th>Puppet</th></tr><tr><td>Agente na máquina</td><td>Não. Usa SSH</td><td>Em geral, sim</td></tr><tr><td>Quem inicia</td><td>O controle envia (push)</td><td>O agente busca (pull), por padrão a cada 30 minutos</td></tr><tr><td>Arquivo</td><td>Playbook, em YAML</td><td>Manifesto, em linguagem própria, extensão .pp</td></tr><tr><td>Estilo</td><td>Tarefas em ordem</td><td>Declara o estado final</td></tr></table>`,
[["Ansible ou Puppet: quem usa agente?","Puppet, em geral. O Ansible usa SSH."]],
[["No modelo mais comum do Puppet, o agente busca a configuração no servidor de tempos em tempos.",true,"É o modelo pull. O Ansible empurra a configuração por SSH."]]);
mais("inf-obs",`<h4>Nagios e ELK</h4>
<p>O <b>Nagios</b> roda verificações, chamadas de plugins, e classifica cada serviço em OK, WARNING, CRITICAL ou UNKNOWN. O plugin responde pelo código de saída: 0, 1, 2 e 3, nessa ordem. O <b>NRPE</b> executa verificações dentro da máquina remota.</p>
<p>Na pilha <b>ELK</b>, o <b>Logstash</b> recebe e transforma, o <b>Elasticsearch</b> guarda e busca, e o <b>Kibana</b> mostra. Os <b>Beats</b> são coletores leves nas máquinas: o Filebeat lê arquivos de log.</p>`,
[["Função de cada peça do ELK?","Logstash transforma, Elasticsearch guarda e busca, Kibana mostra."],["Código 2 em um plugin do Nagios?","CRITICAL."]],
[["Na pilha ELK, o Kibana é responsável por indexar e armazenar os registros.",false,"Isso é do Elasticsearch. O Kibana é a tela."]]);
})();
