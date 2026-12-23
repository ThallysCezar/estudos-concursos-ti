/* Aprofundamento de Dados e IA e de Segurança. Formato em fundo-eng.js. */
F("dad-ml",`
<h4>O caminho de um projeto</h4>
<ol><li>Definir a pergunta e a métrica de sucesso.</li><li>Separar treino, validação e teste <b>antes</b> de preparar os dados.</li><li>Tratar nulos, codificar categorias e ajustar escala, aprendendo os parâmetros só no treino.</li><li>Treinar e ajustar hiperparâmetros com a validação.</li><li>Medir uma única vez no teste.</li></ol>
<p>Se a média usada na padronização for calculada com todos os dados, informação do teste entra no treino. Isso é <b>vazamento de dados</b> (data leakage): o resultado parece ótimo e piora na vida real.</p>
<h4>Os algoritmos em uma frase</h4>
<table><tr><th>Algoritmo</th><th>Ideia</th><th>Atenção</th></tr><tr><td>Regressão linear</td><td>Ajusta uma reta que minimiza o erro quadrático</td><td>Prevê número</td></tr><tr><td>Regressão logística</td><td>Passa a soma ponderada por uma sigmoide</td><td>Apesar do nome, <b>classifica</b></td></tr><tr><td>Árvore de decisão</td><td>Divide os dados por perguntas, com Gini ou entropia</td><td>Fácil de explicar, tende ao overfitting</td></tr><tr><td>k-NN</td><td>Copia a classe dos k vizinhos mais próximos</td><td>Exige escala; lento para prever</td></tr><tr><td>Naive Bayes</td><td>Usa Bayes e supõe atributos independentes</td><td>Bom para texto</td></tr><tr><td>SVM</td><td>Busca a fronteira de maior margem</td><td>Kernel trata casos não lineares</td></tr></table>
<h4>Conjuntos de modelos</h4>
<table><tr><th></th><th>Bagging</th><th>Boosting</th></tr><tr><td>Treino</td><td>Em paralelo, com amostras sorteadas</td><td>Em sequência, corrigindo o erro anterior</td></tr><tr><td>Reduz</td><td>Variância</td><td>Principalmente viés</td></tr><tr><td>Exemplo</td><td>Random forest</td><td>AdaBoost, XGBoost</td></tr></table>
<h4>k-means passo a passo</h4>
<p>Dados: 1, 2, 9, 10, com k = 2 e centros iniciais 1 e 2.</p>
<ol><li>Mais perto de 1: {1}. Mais perto de 2: {2, 9, 10}.</li><li>Novos centros: 1 e (2 + 9 + 10) ÷ 3 = 7.</li><li>Reatribuir: {1, 2} e {9, 10}. Novos centros: 1,5 e 9,5.</li><li>Nada mais muda: fim.</li></ol>
<p>O k é escolhido antes, e o método do cotovelo ajuda. O resultado depende dos centros iniciais. O <b>DBSCAN</b> não pede k, aceita formas irregulares e marca ruído.</p>
<h4>Regularização</h4>
<p><b>L1 (Lasso)</b> pode zerar coeficientes e, assim, seleciona atributos. <b>L2 (Ridge)</b> encolhe todos sem zerar.</p>
<h4>Parâmetro e hiperparâmetro</h4>
<p>O modelo <b>aprende</b> parâmetros, como os pesos. Você <b>escolhe</b> hiperparâmetros, como k ou a profundidade da árvore. Busca em grade testa todas as combinações; busca aleatória sorteia algumas.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela descreve a situação e pede o tipo. "Agrupar clientes por comportamento, sem rótulos" é não supervisionado. "Prever o valor de um imóvel" é regressão. "Prever se o cliente vai cancelar" é classificação, mesmo que a saída seja uma probabilidade.</p></section>`,
[["Regressão logística serve para quê?","Classificação."],["O que é vazamento de dados?","Informação do teste, ou do futuro, entra no treino."],["Random forest é bagging ou boosting?","Bagging."],["Qual regularização pode zerar coeficientes?","L1 (Lasso)."]],
[["Calcular a média de padronização com toda a base, antes de separar o teste, é boa prática por usar mais dados.",false,"Causa vazamento. A média deve vir só do treino."],
["Um banco quer separar clientes em grupos semelhantes, sem categorias prévias. A técnica adequada é",["k-means","regressão logística","árvore de decisão supervisionada","k-NN","regressão linear"],0,"Sem rótulos, trata-se de agrupamento."],
["No boosting, os modelos são treinados em sequência e cada um dá mais atenção aos erros dos anteriores.",true,"No bagging, o treino é independente."]]);

F("dad-met",`
<h4>O limiar muda tudo</h4>
<p>O modelo devolve uma probabilidade, e você decide o corte. Baixar o limiar aponta mais casos: o <b>recall</b> não cai, e a <b>precisão</b> costuma cair. Subir o limiar faz o contrário.</p>
<table><tr><th>Caso</th><th>Probabilidade</th><th>Real</th></tr><tr><td>1</td><td>0,9</td><td>Fraude</td></tr><tr><td>2</td><td>0,7</td><td>Normal</td></tr><tr><td>3</td><td>0,6</td><td>Fraude</td></tr><tr><td>4</td><td>0,2</td><td>Normal</td></tr></table>
<p>Com corte em 0,8: VP = 1, FP = 0, FN = 1. Precisão de 100% e recall de 50%. Com corte em 0,5: VP = 2, FP = 1, FN = 0. Precisão de 67% e recall de 100%.</p>
<h4>ROC e AUC</h4>
<p>A curva <b>ROC</b> cruza a taxa de verdadeiros positivos (recall) com a de falsos positivos (1 − especificidade) em todos os limiares. A <b>AUC</b> resume em um número: 1 é perfeito, e 0,5 equivale a sortear. Em base muito desbalanceada, a curva precisão-recall mostra melhor o problema.</p>
<h4>Por que F1 e não a média comum</h4>
<p>Com precisão de 100% e recall de 2%, a média comum daria 51%. O F1 é a média <b>harmônica</b>: 2 × 1 × 0,02 ÷ 1,02 ≈ 3,9%. Ela castiga o desequilíbrio. O <b>F2</b> dá mais peso ao recall, e o F0,5, à precisão.</p>
<h4>Com várias classes</h4>
<p><b>Macro</b>: média simples entre classes, em que a classe rara pesa igual. <b>Micro</b>: soma todos os acertos e erros antes de calcular. <b>Ponderada</b>: pesa pelo tamanho da classe.</p>
<h4>Regressão com números</h4>
<p>Valores reais 10, 20 e 30. Previstos 12, 20 e 24. Erros: 2, 0 e 6.</p>
<table><tr><th>Métrica</th><th>Conta</th><th>Valor</th></tr><tr><td>MAE</td><td>(2 + 0 + 6) ÷ 3</td><td>2,67</td></tr><tr><td>MSE</td><td>(4 + 0 + 36) ÷ 3</td><td>13,33</td></tr><tr><td>RMSE</td><td>√13,33</td><td>3,65</td></tr></table>
<p>O RMSE é maior que o MAE porque eleva ao quadrado e pesa mais o erro grande. O <b>R²</b> diz quanto da variação o modelo explica. Pode ser negativo quando o modelo é pior que prever sempre a média.</p>
<h4>Agrupamento</h4>
<p>Sem rótulos, usa-se o coeficiente de <b>silhueta</b>, de −1 a 1. Perto de 1, os grupos estão compactos e separados.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela entrega a matriz de confusão e pede uma métrica. O erro comum é trocar os denominadores. <b>Precisão</b> olha para a coluna do que foi <i>previsto</i> positivo. <b>Recall</b> olha para a linha do que é <i>de fato</i> positivo.</p></section>`,
[["Precisão de 60% e recall de 60%: quanto vale o F1?","60%. Com valores iguais, a média harmônica é o próprio valor."],["Baixar o limiar costuma fazer o que com a precisão?","Diminuir. O recall sobe ou fica igual."],["Especificidade olha quais casos?","Os negativos reais: VN ÷ (VN + FP)."]],
[["Um filtro de spam não pode bloquear mensagem legítima. A métrica a priorizar é",["a precisão","o recall","a acurácia","o RMSE","a silhueta"],0,"Bloquear mensagem legítima é falso positivo, e a precisão cai quando ele cresce."],
["O F1 é a média aritmética entre precisão e recall.",false,"É a média harmônica."],
["Se o modelo não gera nenhum falso negativo, seu recall é de 100%.",true,"Recall = VP ÷ (VP + FN). Com FN igual a zero, a razão vale 1."]]);

F("dad-llm",`
<h4>Um neurônio com números</h4>
<p>Entradas 2 e 3, pesos 0,5 e −1, viés 1. A soma é 2 × 0,5 + 3 × (−1) + 1 = <b>−1</b>. Com ReLU, a saída é 0. Com sigmoide, cerca de 0,27. Sem função de ativação, várias camadas equivalem a uma só, linear.</p>
<table><tr><th>Função</th><th>Saída</th><th>Onde</th></tr><tr><td>ReLU</td><td>0 ou o próprio valor positivo</td><td>Camadas internas</td></tr><tr><td>Sigmoide</td><td>Entre 0 e 1</td><td>Saída binária</td></tr><tr><td>Softmax</td><td>Probabilidades que somam 1</td><td>Saída com várias classes</td></tr></table>
<p>A <b>taxa de aprendizado</b> é o tamanho do passo do gradiente descendente. Alta demais, diverge. Baixa demais, demora. Uma <b>época</b> é uma passada por todos os dados, dividida em <b>lotes</b>.</p>
<h4>Transformer por dentro</h4>
<p>Na <b>autoatenção</b>, cada token gera três vetores: consulta (Q), chave (K) e valor (V). A comparação de Q com K diz quanto cada palavra importa para a outra, e esse peso combina os V. Várias cabeças olham relações diferentes ao mesmo tempo. Como o processamento é paralelo, a <b>codificação posicional</b> informa a ordem.</p>
<table><tr><th>Tipo</th><th>Exemplo</th><th>Serve para</th></tr><tr><td>Só codificador</td><td>BERT</td><td>Entender: classificar, extrair entidades</td></tr><tr><td>Só decodificador</td><td>GPT</td><td>Gerar texto, um token por vez</td></tr><tr><td>Os dois</td><td>T5, Transformer original</td><td>Traduzir, resumir</td></tr></table>
<h4>RAG passo a passo</h4>
<ol><li><b>Preparar</b>: dividir documentos em trechos e gerar o embedding de cada um.</li><li><b>Guardar</b> em banco vetorial.</li><li><b>Buscar</b>: transformar a pergunta em vetor e achar os trechos mais próximos, em geral por similaridade de cosseno.</li><li><b>Gerar</b>: enviar pergunta e trechos ao modelo, com pedido de citar a fonte.</li></ol>
<table><tr><th>Situação</th><th>Escolha</th></tr><tr><td>Informação muda toda semana</td><td>RAG</td></tr><tr><td>Preciso citar a fonte</td><td>RAG</td></tr><tr><td>Quero tom ou formato constante</td><td>Ajuste fino</td></tr><tr><td>Tarefa simples, com poucos exemplos</td><td>Prompt com exemplos (few-shot)</td></tr></table>
<p><b>LoRA</b> faz ajuste fino barato: congela o modelo e treina poucas matrizes pequenas. <b>RLHF</b> usa a preferência humana para alinhar respostas.</p>
<h4>TF-IDF em conta</h4>
<p>Uma palavra aparece 5 vezes em 100 (TF = 0,05) e está em 10 de 1.000 documentos. IDF = log(1000 ÷ 10) = 2, na base 10. TF-IDF = 0,10. Se ela estivesse em todos, IDF = log(1) = 0, e não distinguiria nada.</p>
<h4>Outros termos</h4>
<p><b>NER</b> acha nomes, datas e lugares. <b>Análise de sentimentos</b> classifica a opinião. <b>Agente</b> é um modelo que planeja e usa ferramentas. <b>Injeção de prompt</b> pode vir escondida em um documento lido pelo sistema: trate conteúdo externo como dado e limite as permissões.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O RAG altera os pesos do modelo com os documentos da organização." Errado: ele só acrescenta contexto na hora da pergunta. Quem altera pesos é o ajuste fino. Outra: "RAG elimina alucinações." Ele reduz, sem eliminar.</p></section>`,
[["O que o RAG compara para achar os trechos?","Os vetores (embeddings) da pergunta e dos trechos."],["BERT é codificador ou decodificador?","Codificador."],["Para que serve a codificação posicional?","Informar a ordem dos tokens ao Transformer."],["Softmax devolve o quê?","Probabilidades que somam 1."]],
[["Um órgão quer que o modelo escreva sempre no formato e no tom dos seus pareceres. Os exemplos são muitos e quase não mudam. A técnica mais adequada é",["ajuste fino","RAG","aumento da temperatura","remoção de stop words","redução da janela de contexto"],0,"Estilo constante se aprende com exemplos, nos pesos. O RAG serve para informação que muda."],
["Uma palavra presente em todos os documentos da coleção tem IDF alto.",false,"O IDF é zero ou mínimo, porque ela não distingue documentos."],
["Os Transformers processam os tokens em paralelo e usam atenção para relacioná-los.",true,"As RNNs processam em sequência."]]);

F("dad-mlo",`
<h4>Da máquina do cientista à produção</h4>
<p>Um modelo não é só código. O resultado depende de três coisas que mudam: <b>código, dados e parâmetros</b>. Para reproduzir uma previsão, é preciso versionar as três.</p>
<table><tr><th>Nível de maturidade</th><th>Como funciona</th></tr><tr><td>0: manual</td><td>Notebook, entrega à mão, sem monitoramento</td></tr><tr><td>1: pipeline automático</td><td>O treino roda sozinho com dados novos</td></tr><tr><td>2: CI/CD completo</td><td>O próprio pipeline é testado e entregue de forma automática</td></tr></table>
<h4>Formas de servir o modelo</h4>
<table><tr><th>Forma</th><th>Quando</th></tr><tr><td>Em lote</td><td>A resposta pode esperar: nota de crédito da madrugada</td></tr><tr><td>Online</td><td>A resposta é imediata: fraude em um Pix</td></tr><tr><td>Em fluxo</td><td>Eventos contínuos: sensor, clique</td></tr></table>
<h4>Trocar o modelo com segurança</h4>
<ul><li><b>Shadow</b>: o novo recebe as mesmas entradas, mas a resposta dele não é usada.</li><li><b>Canary</b>: o novo atende uma pequena parte.</li><li><b>Teste A/B</b>: divide o público para comparar resultado de negócio.</li></ul>
<h4>Diagnosticar a queda</h4>
<p>O modelo de crédito piorou. Investigue nesta ordem: a coleta quebrou? A distribuição das entradas mudou (<b>data drift</b>)? A relação com o resultado mudou (<b>concept drift</b>)? O PSI e o teste de Kolmogorov-Smirnov comparam distribuições. O data drift pode ser visto sem o resultado real. O concept drift, em geral, só aparece quando ele chega.</p>
<p><b>Training-serving skew</b> é a diferença entre o cálculo do atributo no treino e na produção. A <b>feature store</b> ajuda a evitá-lo.</p>
<h4>Explicar e auditar</h4>
<p><b>SHAP</b> reparte a previsão entre os atributos, com base na teoria dos jogos. <b>LIME</b> cria um modelo simples em torno de um caso. Os dois explicam previsão individual, e SHAP também resume o modelo inteiro. O <b>model card</b> registra finalidade, dados, limites e desempenho por grupo.</p>
<h4>Viés</h4>
<p>Tirar a coluna "raça" não basta, porque o CEP pode funcionar como substituto. Meça o erro por grupo, revise os dados e mantenha uma pessoa responsável em decisão de impacto. A LGPD dá ao titular o direito de pedir revisão de decisão tomada só por tratamento automatizado (art. 20).</p>
<section class="caso"><h4>Na discursiva</h4><p>Se o tema for IA no setor público, organize em três partes: benefício concreto, risco (viés, privacidade, falta de explicação) e controle (inventário de modelos, revisão humana, monitoramento, registro). Dê um exemplo em cada uma.</p></section>`,
[["No modo shadow, a resposta do modelo novo é usada?","Não. Só é registrada para comparar."],["Que drift muda a relação entre entrada e resposta?","Concept drift."],["Para que serve um model card?","Registrar finalidade, dados, limites e desempenho do modelo."]],
[["A remoção do atributo sensível da base garante que o modelo não discrimine.",false,"Outros atributos podem funcionar como substitutos."],
["Um novo tipo de golpe fez transações antes legítimas passarem a indicar fraude. Trata-se de",["concept drift","data leakage","underfitting","shadow deployment","normalização"],0,"Mudou a relação entre entrada e resultado."]]);

F("dad-big",`
<h4>Os Vs</h4>
<p><b>Volume</b>, <b>velocidade</b> e <b>variedade</b> são os três primeiros. Somam-se <b>veracidade</b> e <b>valor</b>. Se o enunciado fala de confiança no dado, é veracidade.</p>
<h4>Um modelo estrela</h4>
<pre>FATO_VENDA(tempo_id, produto_id, loja_id, quantidade, valor)
DIM_TEMPO(tempo_id, dia, mes, trimestre, ano)
DIM_PRODUTO(produto_id, nome, categoria)
DIM_LOJA(loja_id, cidade, estado)

-- roll up: de cidade para estado
SELECT l.estado, SUM(f.valor)
FROM fato_venda f JOIN dim_loja l ON l.loja_id = f.loja_id
GROUP BY l.estado;</pre>
<p>Se a categoria virasse outra tabela, seria <b>floco de neve</b>. Várias tabelas fato com dimensões em comum formam <b>constelação</b>.</p>
<table><tr><th>Medida</th><th>Pode somar?</th><th>Exemplo</th></tr><tr><td>Aditiva</td><td>Em todas as dimensões</td><td>Valor vendido</td></tr><tr><td>Semiaditiva</td><td>Em algumas, mas não no tempo</td><td>Saldo de conta, estoque</td></tr><tr><td>Não aditiva</td><td>Em nenhuma</td><td>Percentual, preço unitário</td></tr></table>
<h4>Dimensão que muda com o tempo (SCD)</h4>
<p>Um cliente muda de cidade. <b>Tipo 1</b>: sobrescreve e perde o histórico. <b>Tipo 2</b>: cria linha nova, com vigência, e guarda tudo. <b>Tipo 3</b>: cria coluna com o valor anterior e guarda pouco.</p>
<h4>Onde guardar</h4>
<table><tr><th></th><th>Data warehouse</th><th>Data lake</th><th>Lakehouse</th></tr><tr><td>Dado</td><td>Tratado</td><td>Bruto, de qualquer tipo</td><td>Ambos</td></tr><tr><td>Esquema</td><td>Na escrita</td><td>Na leitura</td><td>Aplicado por camada de tabela</td></tr><tr><td>Risco</td><td>Rígido e caro</td><td>Virar pântano sem catálogo</td><td>Mais complexo</td></tr></table>
<p><b>Data mart</b> é o recorte de uma área. Inmon parte do DW corporativo para os data marts. Kimball começa pelos data marts com dimensões comuns. Em <b>data mesh</b>, cada domínio cuida de seus dados como produto.</p>
<h4>Processamento distribuído</h4>
<p>O <b>Hadoop</b> reúne HDFS (armazena), YARN (gerencia recursos) e MapReduce (processa). No HDFS, o NameNode guarda metadados e os DataNodes guardam blocos, com três cópias por padrão. O <b>Spark</b> trabalha em memória e costuma ser mais rápido. Suas transformações são <b>preguiçosas</b>: só executam quando há uma ação, como contar ou gravar.</p>
<p>O <b>Kafka</b> transporta eventos. Cada tópico tem <b>partições</b>, e a ordem só é garantida dentro de uma partição. Em um grupo, cada partição é lida por um só consumidor.</p>
<h4>Governança</h4>
<p><b>Catálogo</b> diz o que existe. <b>Linhagem</b> mostra de onde veio e por onde passou. <b>Dono</b> decide; o <i>steward</i> cuida da qualidade no dia a dia. O <b>DAMA-DMBOK</b> organiza o tema em áreas, com a governança no centro.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela troca as operações do cubo. <b>Drill down</b> desce ao detalhe, de ano para mês. <b>Roll up</b> sobe. <b>Slice</b> fixa um valor de uma dimensão. <b>Dice</b> filtra em duas ou mais.</p></section>`,
[["Que SCD guarda o histórico completo?","Tipo 2."],["Saldo de conta é medida de que tipo?","Semiaditiva: não se soma no tempo."],["No Kafka, a ordem vale em que escopo?","Dentro de uma partição."],["Esquema na leitura é típico de quê?","Data lake."]],
[["Um analista fixa o ano de 2025 no cubo de vendas e examina as demais dimensões. A operação é",["slice","dice","drill down","roll up","pivot"],0,"Fixou um valor de uma só dimensão. Com filtro em duas ou mais, seria dice."],
["Na SCD tipo 1, o valor antigo do atributo é preservado em nova linha.",false,"O tipo 1 sobrescreve. Quem cria linha é o tipo 2."],
["As transformações do Spark são executadas imediatamente quando declaradas.",false,"A avaliação é preguiçosa: uma ação dispara a execução."]]);

F("seg-cri",`
<h4>Quem usa qual chave</h4>
<table><tr><th>Objetivo</th><th>Ana usa</th><th>Beto usa</th></tr><tr><td>Sigilo: só Beto lê</td><td>Pública de Beto</td><td>Privada de Beto</td></tr><tr><td>Assinatura: provar que foi Ana</td><td>Privada de Ana</td><td>Pública de Ana</td></tr></table>
<p>Regra: para sigilo, use a chave do <b>destinatário</b>. Para assinatura, a do <b>remetente</b>. A chave privada nunca sai do dono.</p>
<h4>O que cada técnica garante</h4>
<table><tr><th>Técnica</th><th>Sigilo</th><th>Integridade</th><th>Autenticidade</th><th>Não repúdio</th></tr><tr><td>Hash</td><td>Não</td><td>Sim, se o hash for confiável</td><td>Não</td><td>Não</td></tr><tr><td>HMAC</td><td>Não</td><td>Sim</td><td>Sim</td><td>Não</td></tr><tr><td>Assinatura digital</td><td>Não</td><td>Sim</td><td>Sim</td><td>Sim</td></tr><tr><td>Cifra simétrica simples</td><td>Sim</td><td>Não</td><td>Não</td><td>Não</td></tr><tr><td>AES-GCM</td><td>Sim</td><td>Sim</td><td>Sim</td><td>Não</td></tr></table>
<p>O HMAC não dá não repúdio porque os dois lados têm a mesma chave: qualquer um pode ter gerado o código.</p>
<h4>Quantas chaves?</h4>
<p>Para n pessoas falarem em pares, a cifra simétrica exige <code>n(n − 1) ÷ 2</code> chaves. Com 10 pessoas, são 45. Na assimétrica, bastam 10 pares, ou seja, 20 chaves.</p>
<h4>AES e modos de operação</h4>
<p>O AES usa blocos de 128 bits e chaves de 128, 192 ou 256 bits, com 10, 12 ou 14 rodadas. O modo <b>ECB</b> cifra blocos iguais de forma igual e revela padrões: evite. O <b>CBC</b> encadeia blocos com um vetor inicial. O <b>GCM</b> cifra e autentica.</p>
<h4>TLS 1.3 em quatro passos</h4>
<ol><li>O cliente envia versões, algoritmos e sua parte do acordo de chaves.</li><li>O servidor responde com sua parte, o certificado e a assinatura.</li><li>O cliente confere a cadeia, o nome e a validade.</li><li>Os dois derivam a mesma chave simétrica e passam a cifrar os dados.</li></ol>
<p>A versão 1.3 fecha em uma ida e volta e usa só trocas com <b>sigilo futuro</b>: roubar a chave privada depois não abre conversas antigas.</p>
<h4>Certificado e ICP-Brasil</h4>
<p>O certificado liga uma chave pública a um titular e é assinado por uma autoridade certificadora (AC). No Brasil, a <b>AC Raiz</b> é operada pelo ITI. A <b>AR</b> confere a identidade e encaminha o pedido, mas não emite. A revogação é consultada em <b>LCR</b> (lista) ou <b>OCSP</b> (na hora). O tipo <b>A1</b> fica em arquivo, com validade de até 1 ano. O <b>A3</b> fica em mídia ou nuvem protegida, com validade maior.</p>
<h4>Computação quântica</h4>
<p>O algoritmo de Shor ameaça RSA e curvas elípticas. O de Grover só enfraquece a simétrica, e AES-256 segue adequado. Em 2024, o NIST publicou padrões pós-quânticos, como ML-KEM e ML-DSA.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Para enviar mensagem sigilosa a Beto, Ana cifra com sua própria chave privada." Errado: qualquer um com a pública de Ana abriria. E "a assinatura digital garante confidencialidade" também é errado: ela não esconde o conteúdo.</p></section>`,
[["De quantas chaves simétricas 10 pessoas precisam para falar em pares?","45: 10 × 9 ÷ 2."],["HMAC garante não repúdio?","Não, pois a chave é compartilhada."],["LCR ou OCSP: qual consulta um certificado na hora?","OCSP. A LCR é uma lista publicada de tempos em tempos."],["Por que evitar ECB?","Blocos iguais geram cifras iguais e revelam padrões."]],
[["Quantas chaves simétricas são necessárias para que 6 pessoas se comuniquem em pares, com sigilo entre cada par?",["15","6","12","30","36"],0,"6 × 5 ÷ 2 = 15."],
["Ana assina um documento com a chave pública de Beto.",false,"Assina-se com a própria chave privada."],
["No TLS, a criptografia assimétrica apoia o acordo de chaves e a autenticação, e a simétrica cifra os dados.",true,"É o esquema híbrido."]]);

F("seg-iam",`
<h4>Authorization code com PKCE, passo a passo</h4>
<ol><li>O aplicativo cria um segredo aleatório (<i>code verifier</i>) e envia só o hash dele (<i>code challenge</i>).</li><li>O usuário entra no servidor de autorização e consente.</li><li>O aplicativo recebe um <b>código</b> de uso único.</li><li>Troca o código por tokens e envia o segredo original.</li><li>O servidor confere o hash e entrega o <b>access token</b>.</li></ol>
<p>Quem intercepta o código não consegue usá-lo, porque não tem o segredo. O OAuth 2.1, ainda em elaboração na última verificação, exige PKCE e abandona os fluxos <i>implicit</i> e <i>password</i>.</p>
<h4>Os três tokens</h4>
<table><tr><th>Token</th><th>Para quem</th><th>Serve para</th></tr><tr><td>Access</td><td>API</td><td>Acessar o recurso, por pouco tempo</td></tr><tr><td>Refresh</td><td>Servidor de autorização</td><td>Obter novo access token</td></tr><tr><td>ID token</td><td>Aplicação cliente</td><td>Dizer quem entrou (só no OIDC)</td></tr></table>
<h4>JWT aberto</h4>
<pre>cabeçalho.carga.assinatura
{"alg":"RS256"} . {"sub":"42","exp":1790000000,"scope":"leitura"} . ...</pre>
<p>As partes são codificadas em Base64URL, e não cifradas: qualquer um lê a carga. A assinatura só garante integridade e origem. Valide assinatura, emissor (<code>iss</code>), público (<code>aud</code>) e validade (<code>exp</code>), e rejeite <code>alg: none</code>.</p>
<h4>Modelos de controle de acesso</h4>
<table><tr><th>Modelo</th><th>Quem decide</th><th>Exemplo</th></tr><tr><td>DAC</td><td>O dono do recurso</td><td>Permissão de arquivo comum</td></tr><tr><td>MAC</td><td>O sistema, por rótulos</td><td>Documento secreto e credencial secreta</td></tr><tr><td>RBAC</td><td>O papel</td><td>Analista, gerente</td></tr><tr><td>ABAC</td><td>Atributos e contexto</td><td>Só em horário útil e na rede interna</td></tr></table>
<p><b>Menor privilégio</b>: só o necessário. <b>Segregação de funções</b>: quem pede não aprova.</p>
<h4>Força dos fatores</h4>
<p>SMS é fraco, por causa do golpe de troca de chip. Código temporário (<b>TOTP</b>) é melhor, mas pode ser digitado em site falso. <b>FIDO2 e passkeys</b> resistem a phishing, porque a chave só responde ao domínio verdadeiro. Senha e pergunta secreta não são MFA: ambas são algo que se sabe.</p>
<h4>Biometria</h4>
<p><b>FAR</b> é a taxa de aceitar quem não devia. <b>FRR</b> é a de recusar quem devia entrar. Endurecer o critério reduz a FAR e aumenta a FRR. O ponto em que se igualam é o <b>EER</b>: quanto menor, melhor.</p>
<h4>Kerberos e LDAP</h4>
<p>O <b>Kerberos</b> usa tíquetes. O cliente se autentica no AS, recebe um TGT, e com ele pede ao TGS um tíquete para cada serviço. A senha não trafega. O <b>LDAP</b> consulta o diretório de usuários (porta 389, ou 636 com TLS).</p>
<h4>Zero trust</h4>
<p>Estar na rede interna não dá confiança. Cada acesso é verificado por identidade, dispositivo e contexto, com o menor privilégio e supondo que já houve invasão.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O OAuth 2.0 é um protocolo de autenticação." Errado: é de <b>autorização</b>. A autenticação vem do OpenID Connect, construído sobre ele. Outra: "o JWT cifra os dados do usuário". O JWT assinado não cifra.</p></section>`,
[["O que o PKCE impede?","Que um código interceptado seja trocado por token."],["O conteúdo de um JWT assinado é secreto?","Não. Está só codificado."],["Que modelo usa rótulos de sigilo?","MAC."],["Que fator resiste melhor a phishing?","FIDO2 ou passkey."]],
[["Em um sistema, o acesso ao relatório depende do cargo, do horário e do local da conexão. O modelo é",["ABAC","DAC","MAC","Kerberos","RBAC puro"],0,"A decisão usa atributos do usuário e do contexto."],
["O ID token, definido pelo OpenID Connect, destina-se à aplicação cliente e informa a identidade do usuário.",true,"Para a API, usa-se o access token."],
["Tornar o critério biométrico mais rigoroso reduz ao mesmo tempo a FAR e a FRR.",false,"A FAR cai, mas a FRR sobe."]]);

F("seg-owa",`
<h4>SQL Injection no código</h4>
<pre>// vulnerável: o texto do usuário vira comando
String q = "SELECT * FROM usuario WHERE login = '" + login + "'";
// se login = ' OR '1'='1  a condição é sempre verdadeira

// correto: o valor nunca é interpretado como comando
PreparedStatement p = con.prepareStatement(
    "SELECT * FROM usuario WHERE login = ?");
p.setString(1, login);</pre>
<p>Tipos: <b>na própria resposta</b> (erro ou UNION), <b>às cegas</b> (deduz por verdadeiro ou falso, ou pelo tempo) e <b>fora de banda</b>. Dar ao usuário do banco só o necessário limita o estrago.</p>
<h4>XSS em três formas</h4>
<table><tr><th>Tipo</th><th>Onde está o script</th></tr><tr><td>Armazenado</td><td>Gravado no servidor, como em um comentário. Atinge todos que abrem.</td></tr><tr><td>Refletido</td><td>No link que a vítima clica</td></tr><tr><td>DOM</td><td>No próprio JavaScript da página, sem passar pelo servidor</td></tr></table>
<p>Defesa: codificar a saída conforme o contexto, usar CSP e marcar o cookie como <code>HttpOnly</code>.</p>
<h4>CSRF, SSRF e IDOR</h4>
<table><tr><th>Ataque</th><th>Quem é enganado</th><th>Defesa</th></tr><tr><td>CSRF</td><td>O <b>navegador</b> da vítima, que envia pedido com a sessão dela</td><td>Token por formulário e cookie SameSite</td></tr><tr><td>SSRF</td><td>O <b>servidor</b>, que acessa endereço interno a pedido do atacante</td><td>Lista de destinos permitidos</td></tr><tr><td>IDOR</td><td>A autorização: trocar <code>?id=10</code> por <code>?id=11</code> mostra dado alheio</td><td>Conferir o dono do recurso no servidor</td></tr></table>
<h4>Programas maliciosos</h4>
<table><tr><th>Tipo</th><th>Marca</th></tr><tr><td>Vírus</td><td>Precisa de arquivo hospedeiro e de execução</td></tr><tr><td>Worm</td><td>Espalha-se sozinho pela rede</td></tr><tr><td>Trojan</td><td>Parece legítimo</td></tr><tr><td>Ransomware</td><td>Cifra e cobra resgate; muitas vezes também vaza</td></tr><tr><td>Rootkit</td><td>Esconde a presença do invasor</td></tr><tr><td>Botnet</td><td>Rede de máquinas controladas, usada em DDoS</td></tr></table>
<h4>Engenharia social</h4>
<p><b>Phishing</b> é em massa. <b>Spear phishing</b> mira uma pessoa. <b>Whaling</b> mira a alta direção. <b>Smishing</b> usa SMS e <b>vishing</b>, a voz. <b>Pharming</b> desvia o endereço correto para site falso, por exemplo com DNS adulterado.</p>
<h4>Testes na esteira</h4>
<p><b>Fuzzing</b> envia entradas malformadas ou aleatórias para provocar falha. Pode entrar junto do DAST.</p>
<table><tr><th>Teste</th><th>Olha</th><th>Quando</th></tr><tr><td>SAST</td><td>Código parado</td><td>No commit</td></tr><tr><td>SCA</td><td>Bibliotecas de terceiros</td><td>No build</td></tr><tr><td>DAST</td><td>Aplicação em execução, por fora</td><td>Em homologação</td></tr><tr><td>IAST</td><td>Aplicação em execução, por dentro</td><td>Durante testes funcionais</td></tr></table>
<p><b>Pentest</b> pode ser caixa preta (sem informação), cinza (parcial) ou branca (total). <b>Red team</b> ataca, <b>blue team</b> defende e <b>purple team</b> integra os dois.</p>
<h4>Defesas de rede</h4>
<p>O <b>IDS</b> detecta e avisa. O <b>IPS</b> fica no caminho e bloqueia. O <b>WAF</b> entende HTTP e filtra ataques a aplicações. O <b>SIEM</b> reúne e correlaciona registros. O <b>SOAR</b> automatiza a resposta. O <b>EDR</b> vigia o computador.</p>
<h4>CVE, CVSS e CWE</h4>
<p><b>CVE</b> identifica uma vulnerabilidade específica. <b>CVSS</b> dá nota de gravidade de 0 a 10. <b>CWE</b> classifica o tipo de fraqueza. Uma falha ainda sem correção conhecida é <b>zero-day</b>.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>A troca preferida é CSRF por XSS. No <b>XSS</b>, o código do atacante roda no navegador. No <b>CSRF</b>, nenhum código precisa rodar no site atacado: o navegador só envia um pedido legítimo que a vítima não quis fazer.</p></section>`,
[["CSRF engana quem? E o SSRF?","CSRF engana o navegador da vítima. SSRF engana o servidor."],["O que é IDOR?","Acessar dado alheio trocando o identificador, porque o servidor não confere o dono."],["Que teste analisa bibliotecas de terceiros?","SCA."],["IDS bloqueia?","Não. Quem bloqueia é o IPS."]],
[["Alterando o parâmetro da URL de pedido=100 para pedido=101, um usuário vê o pedido de outra pessoa. A falha é",["quebra de controle de acesso","injeção de SQL","falha criptográfica","negação de serviço","XSS armazenado"],0,"É IDOR: o servidor não confere o dono do recurso."],
["Marcar o cookie de sessão como HttpOnly elimina a vulnerabilidade de XSS.",false,"O script não lê o cookie, mas ainda age na página em nome da vítima. A correção é codificar a saída."],
["O pharming pode levar a vítima a um site falso mesmo que ela digite o endereço correto.",true,"A resolução do nome foi adulterada."]]);

F("seg-nor",`
<h4>O SGSI no ciclo PDCA</h4>
<table><tr><th>Fase</th><th>O que se faz</th><th>Cláusulas da 27001</th></tr><tr><td>Planejar</td><td>Contexto, política, avaliação de riscos, objetivos</td><td>4 a 7</td></tr><tr><td>Fazer</td><td>Executar o tratamento dos riscos</td><td>8</td></tr><tr><td>Checar</td><td>Medir, auditar, análise crítica pela direção</td><td>9</td></tr><tr><td>Agir</td><td>Corrigir não conformidades e melhorar</td><td>10</td></tr></table>
<p>As cláusulas 4 a 10 são obrigatórias para certificar. Já os controles do Anexo A podem ser excluídos, com justificativa na <b>Declaração de Aplicabilidade</b>.</p>
<h4>Risco com números</h4>
<p>Um servidor vale R$ 100.000. Um incêndio destruiria 40% do valor e ocorre uma vez a cada 10 anos.</p>
<ul><li>Perda por evento (SLE): 100.000 × 0,4 = <b>R$ 40.000</b>.</li><li>Frequência anual (ARO): <b>0,1</b>.</li><li>Perda anual esperada (ALE): <b>R$ 4.000</b>.</li></ul>
<p>Um controle de R$ 10.000 por ano para esse risco custa mais que a perda esperada. Essa é a análise <b>quantitativa</b>. A <b>qualitativa</b> usa escalas como baixo, médio e alto.</p>
<h4>Etapas da gestão de riscos</h4>
<p>Estabelecer o contexto, <b>identificar</b>, <b>analisar</b>, <b>avaliar</b> e <b>tratar</b>. Comunicação e monitoramento acontecem o tempo todo. As três do meio formam o <i>processo de avaliação de riscos</i>. Analisar é estimar o nível. Avaliar é comparar com o critério e decidir a prioridade.</p>
<table><tr><th>Tratamento</th><th>Exemplo</th></tr><tr><td>Modificar (mitigar)</td><td>Instalar MFA</td></tr><tr><td>Compartilhar (transferir)</td><td>Contratar seguro</td></tr><tr><td>Evitar</td><td>Desistir da atividade</td></tr><tr><td>Reter (aceitar)</td><td>Registrar e conviver com o risco</td></tr></table>
<p><b>Risco residual</b> é o que sobra depois do tratamento. Alguém com autoridade precisa aceitá-lo.</p>
<h4>Atributos da ISO 27002:2022</h4>
<p>Cada controle recebe marcas: tipo (<b>preventivo, detectivo, corretivo</b>), propriedade protegida, conceito de cibersegurança, capacidade operacional e domínio. Entre os controles novos estão inteligência de ameaças, uso de nuvem, mascaramento de dados, prevenção de vazamento e codificação segura.</p>
<h4>NIST CSF 2.0</h4>
<p>É voluntário e serve a organizações de qualquer porte. São <b>seis</b> funções.</p>
<table><tr><th>Função</th><th>Pergunta</th></tr><tr><td>Governar</td><td>Qual é a estratégia e quem responde? (nova na 2.0)</td></tr><tr><td>Identificar</td><td>O que tenho e quais os riscos?</td></tr><tr><td>Proteger</td><td>Que barreiras uso?</td></tr><tr><td>Detectar</td><td>Como percebo o ataque?</td></tr><tr><td>Responder</td><td>O que faço durante?</td></tr><tr><td>Recuperar</td><td>Como volto ao normal?</td></tr></table>
<h4>Resposta a incidentes</h4>
<p>O modelo clássico do NIST tem quatro fases: preparação; detecção e análise; contenção, erradicação e recuperação; e atividades pós-incidente. Contenha antes de erradicar e preserve evidências.</p>
<h4>Continuidade</h4>
<p>A <b>BIA</b> (análise de impacto nos negócios) vem antes: aponta processos críticos, RTO e RPO. Só depois se escreve o plano. O <b>PCN</b> mantém o negócio, e o <b>plano de recuperação de desastres</b> restaura a TI.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"A organização se certifica na ISO 27002." Errado: a certificável é a <b>27001</b>. A 27002 orienta. Outra troca: dizer que contratar seguro é evitar o risco. É compartilhar.</p></section>`,
[["Quais são os quatro temas dos controles de 2022?","Organizacionais, pessoas, físicos e tecnológicos."],["Um evento a cada 5 anos: qual é o ARO?","0,2."],["Contratar seguro é que tratamento?","Compartilhar o risco."],["O que a BIA define?","Processos críticos, RTO e RPO."]],
[["Um ativo de R$ 50.000 sofre perda de 20% por evento, que ocorre duas vezes ao ano. A perda anual esperada é de",["R$ 20.000","R$ 10.000","R$ 5.000","R$ 100.000","R$ 2.000"],0,"50.000 × 0,2 × 2."],
["Para obter a certificação ISO/IEC 27001, a organização deve implantar todos os controles do Anexo A.",false,"Pode excluir controles, com justificativa na Declaração de Aplicabilidade."],
["O risco residual é o que permanece depois do tratamento.",true,"Ele deve ser aceito por quem tem autoridade."]]);

F("seg-lgpd",`
<h4>Quem é quem</h4>
<table><tr><th>Figura</th><th>Papel</th><th>Exemplo</th></tr><tr><td>Titular</td><td>Pessoa natural a quem os dados se referem</td><td>O cidadão</td></tr><tr><td>Controlador</td><td>Decide sobre o tratamento</td><td>O órgão público</td></tr><tr><td>Operador</td><td>Trata em nome do controlador</td><td>A empresa de nuvem contratada</td></tr><tr><td>Encarregado</td><td>Canal entre controlador, titulares e ANPD</td><td>O DPO</td></tr></table>
<p><b>Agentes de tratamento</b> são só o controlador e o operador. O encarregado não é. O servidor do órgão, no exercício da função, também não é operador.</p>
<h4>Consentimento</h4>
<ul><li>Deve ser livre, informado, inequívoco e para finalidade determinada.</li><li>Autorização genérica é <b>nula</b>.</li><li>O <b>controlador</b> prova que o obteve.</li><li>Pode ser revogado a qualquer momento, de forma gratuita e fácil. O que foi tratado antes continua válido, até haver pedido de eliminação.</li></ul>
<h4>Dado sensível (art. 11)</h4>
<p>Exige consentimento <b>específico e destacado</b>. Sem ele, só quando indispensável para: obrigação legal, políticas públicas, pesquisa, exercício de direitos, proteção da vida, tutela da saúde e <b>prevenção à fraude</b> na identificação em sistemas eletrônicos. Compartilhar dado de saúde para obter vantagem econômica é vedado, com exceções ligadas ao próprio atendimento.</p>
<h4>Crianças e adolescentes (art. 14)</h4>
<p>O tratamento segue o <b>melhor interesse</b>. Para criança, a lei prevê consentimento específico e em destaque de <b>pelo menos um</b> dos pais ou do responsável.</p>
<h4>Poder público</h4>
<p>O órgão trata dados para cumprir finalidade pública e deve informar hipóteses, base legal e práticas, de preferência no site. Também indica encarregado. Passar dados de base pública a empresa privada é <b>vedado em regra</b>. As exceções incluem execução descentralizada que exija, dado já público, previsão legal ou em contrato, e prevenção a fraudes.</p>
<h4>Decisão automatizada (art. 20)</h4>
<p>O titular pode pedir revisão de decisão tomada <b>unicamente</b> por tratamento automatizado, como negar crédito. A lei <b>não</b> diz que a revisão deve ser feita por pessoa: esse trecho foi vetado. O controlador informa os critérios, respeitado o segredo de negócio.</p>
<h4>Responsabilidade</h4>
<p>O operador responde de forma solidária quando descumpre a lei ou as instruções lícitas do controlador. O juiz pode <b>inverter o ônus da prova</b> em favor do titular. O agente se livra se provar que não tratou os dados, que não violou a lei ou que a culpa foi só do titular ou de terceiro.</p>
<h4>Incidente e sanções</h4>
<p>O controlador comunica à ANPD e ao titular o incidente que possa causar risco ou dano relevante. A lei fala em prazo razoável, a ser definido pela ANPD, que o fixou em regulamento em 3 dias úteis. A suspensão do banco de dados dura até <b>6 meses</b>, prorrogáveis por igual período. Aos órgãos públicos não se aplicam as multas, mas cabem as demais sanções.</p>
<h4>ANPD</h4>
<p>O texto em vigor traz a <b>Agência</b> Nacional de Proteção de Dados, autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública. Material antigo fala em <i>Autoridade</i>, ligada à Presidência.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Itens com "sempre", "somente" e "em qualquer caso" pedem cuidado. "O tratamento de dado sensível exige sempre consentimento": errado, há as hipóteses do art. 11, II. "Pessoa jurídica é titular de dados pessoais": errado, só pessoa natural.</p></section>
<p>Fonte conferida: <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" target="_blank" rel="noopener">Lei 13.709/2018 no site do Planalto</a>, em 22/12/2026. O prazo de 3 dias úteis vem da Resolução CD/ANPD 15/2024, lida em 23/12/2026 em um repositório de normas, e não no site da ANPD.</p>`,
[["O encarregado é agente de tratamento?","Não. Só controlador e operador."],["Quem prova que o consentimento foi obtido?","O controlador."],["A lei exige revisão humana da decisão automatizada?","Não. Exige revisão, sem dizer que é por pessoa."],["Multa da LGPD vale para órgão público?","Não. As demais sanções podem valer."]],
[["O operador responde solidariamente pelos danos quando descumpre as instruções lícitas do controlador.",true,"Art. 42, § 1º, I."],
["Um órgão contrata uma empresa para hospedar e processar sua folha, sob suas instruções. Na LGPD, a empresa é",["operadora","controladora","encarregada","titular","autoridade nacional"],0,"Ela trata os dados em nome do controlador."],
["A revogação do consentimento torna ilícito o tratamento realizado antes dela.",false,"O tratamento anterior continua válido."]]);
