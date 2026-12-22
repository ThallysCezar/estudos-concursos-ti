/* Ciência de Dados e IA */
T("dad-ml","dad","Aprendizado de máquina: tipos e validação","B",1,
"Supervisionado aprende com rótulo. Não supervisionado procura estrutura sem rótulo. Por reforço aprende com recompensa.",
`<table><tr><th>Tipo</th><th>Tarefa</th><th>Algoritmos</th></tr><tr><td>Supervisionado</td><td>Classificação e regressão</td><td>Regressão linear e logística, árvore, random forest, SVM, k-NN, Naive Bayes</td></tr><tr><td>Não supervisionado</td><td>Agrupamento, associação, redução de dimensão</td><td>k-means, DBSCAN, Apriori, PCA</td></tr><tr><td>Reforço</td><td>Decisão em sequência</td><td>Q-learning</td></tr></table>
<h4>Overfitting e underfitting</h4><p><b>Overfitting</b>: vai bem no treino e mal no teste (variância alta). Trate com mais dados, regularização, poda, dropout ou parada antecipada. <b>Underfitting</b>: vai mal nos dois (viés alto). Trate com modelo mais expressivo ou atributos melhores.</p>
<h4>Validação cruzada k-fold</h4><p>Divide os dados em k partes. Treina em k-1 e valida na que sobrou. Repete k vezes e tira a média. Cada parte valida uma vez.</p>
<h4>Transferência</h4><p>Aproveita o que um modelo aprendeu em um domínio ou tarefa para outro. É a base do ajuste fino.</p>
<h4>Associação</h4><p><b>Suporte</b>: em quantas transações os itens aparecem juntos. <b>Confiança</b> de A→B: suporte(A e B) / suporte(A).</p>
<p>Se 100 compras têm 40 com café e 30 com café e pão, a regra café→pão tem suporte de 30% e confiança de 75%.</p>`,
["k-means é não supervisionado. k-NN é supervisionado.","Regressão logística é usada para classificação.","Dado de teste não pode influenciar o treino. Se influencia, há vazamento de dados."],
[["No k-fold com k = 5, quantos treinos são feitos?","5."],["Erro alto no treino e no teste?","Underfitting."],["Agrupar clientes sem rótulo?","Não supervisionado."]],
[["O algoritmo k-means exige que os dados de treino estejam previamente rotulados.",false,"É agrupamento, não supervisionado."],
["Na validação cruzada k-fold, cada subconjunto é usado exatamente uma vez como validação.",true,"Nas demais rodadas ele participa do treino."],
["Um modelo tem 99% de acerto no treino e 62% em dados novos. O problema e uma ação adequada são",["overfitting; aplicar regularização","underfitting; aumentar a complexidade","underfitting; treinar por mais épocas","overfitting; retirar os dados de validação","viés alto; remover registros"],0,"A distância entre treino e teste indica ajuste excessivo."]]);

T("dad-met","dad","Métricas de avaliação de modelos","B",2,
"Precisão olha o que o modelo marcou como positivo. Recall olha os positivos que existiam de verdade.",
`<table><tr><th></th><th>Previsto positivo</th><th>Previsto negativo</th></tr><tr><td>Real positivo</td><td>VP</td><td>FN</td></tr><tr><td>Real negativo</td><td>FP</td><td>VN</td></tr></table>
<ul><li><b>Acurácia</b> = (VP + VN) / total</li><li><b>Precisão</b> = VP / (VP + FP)</li><li><b>Recall</b> (sensibilidade) = VP / (VP + FN)</li><li><b>Especificidade</b> = VN / (VN + FP)</li><li><b>F1</b> = 2 × precisão × recall / (precisão + recall)</li></ul>
<h4>Caso</h4><p>De 1.000 transações, 20 são fraude. O modelo aponta 25 e acerta 15. VP = 15, FP = 10, FN = 5, VN = 970. Precisão = 15/25 = 60%. Recall = 15/20 = 75%. Acurácia = 985/1000 = 98,5%. Um modelo que nunca aponta fraude teria 98% de acurácia e seria inútil.</p>
<h4>Qual priorizar</h4><p>Se o erro caro é deixar passar (doença, fraude), priorize recall. Se o erro caro é o alarme falso (bloquear e-mail legítimo), priorize precisão.</p>
<h4>Regressão</h4><p><b>MAE</b>: erro absoluto médio. <b>RMSE</b>: pune mais os erros grandes. <b>R²</b>: parte da variação explicada pelo modelo.</p>
<p><b>Curva ROC</b>: recall contra taxa de falsos positivos. AUC de 0,5 equivale ao acaso.</p>`,
["Acurácia engana em base desbalanceada.","F1 é média harmônica, não aritmética.","Baixar o limiar de decisão tende a aumentar o recall e reduzir a precisão."],
[["VP/(VP+FN) é qual métrica?","Recall."],["AUC de 0,5 indica o quê?","Desempenho igual ao acaso."],["Que métrica de regressão pune mais o erro grande: MAE ou RMSE?","RMSE."]],
[["Em bases muito desbalanceadas, a acurácia sozinha pode indicar bom desempenho em um modelo inútil.",true,"Basta prever sempre a classe majoritária."],
["A precisão é a razão entre verdadeiros positivos e o total de casos realmente positivos.",false,"Essa é a definição de recall."],
["Um classificador produziu VP = 40, FP = 10, FN = 40 e VN = 110. A precisão e o recall são, respectivamente,",["80% e 50%","50% e 80%","75% e 50%","80% e 75%","50% e 75%"],0,"40/50 = 80% e 40/80 = 50%."]]);

T("dad-llm","dad","Redes neurais, NLP, LLM e RAG","B",1,
"Um LLM prevê o próximo token a partir do contexto. Ele não consulta uma base de fatos, a menos que você a forneça.",
`<h4>Redes</h4><ul><li><b>CNN</b>: imagem, com filtros convolucionais.</li><li><b>RNN</b>: sequência, com problema de gradiente que some.</li><li><b>LSTM</b>: RNN com portas de esquecimento, entrada e saída, que guarda dependência longa.</li><li><b>Transformer</b>: atenção (self-attention), processa em paralelo. É a base dos LLMs.</li></ul>
<p>Função de ativação dá não linearidade (ReLU, sigmoide, softmax). <b>Retropropagação</b> calcula os gradientes; o <b>gradiente descendente</b> ajusta os pesos.</p>
<h4>NLP</h4><p><b>Tokenização</b>, remoção de stop words, <b>stemming</b> (corta o sufixo), <b>lematização</b> (volta à forma do dicionário). <b>Bag of words</b> conta palavras e ignora a ordem. <b>TF-IDF</b> valoriza termo frequente no documento e raro na coleção. <b>Embedding</b> representa significado em vetor.</p>
<h4>Parâmetros de geração</h4><p><b>Temperature</b> baixa: resposta mais previsível. Alta: mais variada. <b>Top-p</b>: limita a escolha aos tokens mais prováveis. Janela de contexto: o quanto o modelo enxerga por vez.</p>
<h4>Reduzir alucinação</h4><p><b>RAG</b> busca trechos em uma base e os coloca no prompt. <b>Ajuste fino</b> muda os pesos com exemplos. Dar contexto, exigir fonte e permitir a resposta "não sei" também ajuda.</p>
<h4>Riscos</h4><p>Injeção de prompt, vazamento de dado sensível, viés e excesso de confiança no resultado.</p>`,
["Temperature não mede qualidade nem veracidade.","RAG não altera os pesos do modelo. Ajuste fino altera.","Bag of words não preserva a ordem das palavras."],
[["Arquitetura base dos LLMs?","Transformer."],["Técnica que ignora a ordem das palavras?","Bag of words."],["RAG altera os pesos?","Não. Altera o contexto."]],
[["Aumentar a temperature de um LLM torna as respostas mais determinísticas.",false,"Aumenta a variação. Valores baixos tornam a saída mais previsível."],
["Redes LSTM usam mecanismos de portas para lidar com dependências de longo prazo em sequências.",true,"As portas controlam o que guardar e o que esquecer."],
["Um órgão quer que o assistente responda com base em normas internas atualizadas toda semana, sem treinar o modelo de novo. A abordagem indicada é",["RAG","ajuste fino semanal","aumento da temperature","k-means","redução da janela de contexto"],0,"A busca traz a norma vigente para o contexto na hora da pergunta."]]);

T("dad-mlo","dad","MLOps e governança de IA","B",2,
"MLOps aplica práticas de DevOps ao modelo, com um elemento a mais: os dados também mudam e precisam de versão.",
`<h4>Ciclo</h4><p>Dados, treino, avaliação, registro do modelo, implantação, monitoramento e novo treino. A automação cobre <b>CI</b> (código e testes), <b>CD</b> (entrega do modelo) e <b>CT</b> (treino contínuo).</p>
<table><tr><th>Peça</th><th>Para que serve</th></tr><tr><td>Versionamento de dados e modelos</td><td>Reproduzir um resultado</td></tr><tr><td>Registro de experimentos</td><td>Comparar parâmetros e métricas</td></tr><tr><td>Feature store</td><td>Usar o mesmo atributo no treino e na produção</td></tr><tr><td>Registro de modelos</td><td>Saber qual versão está no ar</td></tr><tr><td>Monitoramento</td><td>Detectar queda de desempenho</td></tr></table>
<h4>Drift</h4><p><b>Data drift</b>: muda a distribuição das entradas. <b>Concept drift</b>: muda a relação entre entrada e resposta. Exemplo: uma nova modalidade de golpe muda o que é fraude.</p>
<h4>Governança e ética</h4><p>Transparência, explicabilidade, justiça, responsabilização, privacidade e supervisão humana. <b>SHAP</b> e <b>LIME</b> ajudam a explicar previsões. Viés pode vir dos dados, da rotulagem ou do uso.</p>
<h4>LGPD</h4><p>O titular pode pedir revisão de decisão tomada só por tratamento automatizado que afete seus interesses (art. 20).</p>`,
["Modelo em produção piora mesmo sem mudança no código: os dados mudam.","Reprodutibilidade exige versão de código, dados e ambiente.","Transparência não obriga a publicar todo o código-fonte."],
[["Mudança na distribuição das entradas?","Data drift."],["O que significa CT em MLOps?","Treino contínuo."],["Artigo da LGPD sobre decisão automatizada?","Art. 20."]],
[["No MLOps, basta versionar o código para garantir a reprodutibilidade do treinamento.",false,"Também é preciso versionar dados, parâmetros e ambiente."],
["O concept drift ocorre quando muda a relação entre as variáveis de entrada e o resultado previsto.",true,"O padrão aprendido deixa de valer."],
["Um modelo de crédito perdeu qualidade porque o perfil dos solicitantes mudou, embora a relação entre renda e inadimplência siga igual. Trata-se de",["data drift","concept drift","underfitting no treino","cold start","deadlock"],0,"Mudou a distribuição das entradas, não a relação."]]);

T("dad-big","dad","Big data, data warehouse e ETL","BC",2,
"O data warehouse guarda dado tratado para análise. O data lake guarda dado bruto de qualquer formato.",
`<table><tr><th></th><th>OLTP</th><th>OLAP</th></tr><tr><td>Uso</td><td>Operação do dia</td><td>Análise</td></tr><tr><td>Modelo</td><td>Normalizado</td><td>Dimensional</td></tr><tr><td>Consulta</td><td>Curta, muitas escritas</td><td>Longa, muitas leituras</td></tr></table>
<h4>Modelo dimensional</h4><p><b>Fato</b> guarda medidas e chaves. <b>Dimensão</b> guarda o contexto (tempo, local, produto). <b>Estrela</b>: dimensões desnormalizadas. <b>Floco de neve</b>: dimensões normalizadas. <b>Granularidade</b>: o nível de detalhe do fato.</p>
<h4>Operações OLAP</h4><p><b>Drill down</b> detalha, <b>roll up</b> resume, <b>slice</b> fixa uma dimensão, <b>dice</b> filtra várias, <b>pivot</b> gira. ROLAP usa banco relacional, MOLAP usa cubo, HOLAP combina.</p>
<h4>ETL e ELT</h4><p><b>ETL</b> transforma antes de carregar. <b>ELT</b> carrega e transforma no destino, comum em nuvem e data lake.</p>
<h4>Características do DW (Inmon)</h4><p>Orientado a assunto, integrado, não volátil e variável no tempo.</p>
<h4>Hadoop</h4><p><b>HDFS</b>: NameNode guarda os metadados, DataNode guarda os blocos (três réplicas por padrão). O <b>Secondary NameNode</b> junta o log de edições à imagem do sistema (checkpoint). <b>YARN</b> gerencia recursos. <b>MapReduce</b> processa em lote. O <b>Spark</b> processa em memória.</p>
<h4>Qualidade de dados</h4><p>Completude, consistência, acurácia, validade, unicidade e atualidade.</p>`,
["O Secondary NameNode não é reserva automática do NameNode.","Floco de neve é normalizado. Estrela é desnormalizado.","Data lake sem catálogo e governança vira um pântano de dados."],
[["Detalhar de ano para mês?","Drill down."],["Tabela que guarda as medidas?","Fato."],["Quem guarda os metadados no HDFS?","NameNode."]],
[["No esquema estrela, as dimensões são normalizadas em várias tabelas.",false,"Isso é o floco de neve."],
["No ELT, os dados são carregados no destino antes de serem transformados.",true,"A transformação usa a capacidade do próprio destino."],
["Um gestor vê as vendas por ano e passa a vê-las por mês. A operação OLAP realizada é",["drill down","roll up","slice","pivot","dice"],0,"Ele aumentou o nível de detalhe."]]);

/* Segurança e LGPD */
T("seg-cri","seg","Tríade, criptografia e certificado digital","BC",1,
"Com a chave pública do destinatário você garante sigilo. Com a sua chave privada você assina.",
`<p><b>Confidencialidade</b>: só acessa quem pode. <b>Integridade</b>: não foi alterado sem autorização. <b>Disponibilidade</b>: está acessível quando preciso. Somam-se autenticidade e não repúdio.</p>
<table><tr><th></th><th>Simétrica</th><th>Assimétrica</th></tr><tr><td>Chaves</td><td>Uma, compartilhada</td><td>Par: pública e privada</td></tr><tr><td>Velocidade</td><td>Rápida</td><td>Lenta</td></tr><tr><td>Problema</td><td>Distribuir a chave</td><td>Custo de processamento</td></tr><tr><td>Exemplos</td><td>AES, ChaCha20, 3DES</td><td>RSA, ECC, Diffie-Hellman (troca de chave)</td></tr></table>
<p><b>Híbrida</b>: a assimétrica protege a chave de sessão e a simétrica cifra os dados. É o que o TLS faz.</p>
<h4>Hash</h4><p>Resumo de tamanho fixo, sem volta. SHA-256 é atual; MD5 e SHA-1 têm colisões conhecidas. Senha pede função lenta com sal: bcrypt, scrypt ou Argon2.</p>
<h4>Assinatura digital</h4><p>Calcula o hash da mensagem e assina com a chave <b>privada</b> do autor. Quem recebe confere com a <b>pública</b>. Garante autenticidade, integridade e não repúdio. Não garante sigilo.</p>
<h4>Certificado (ICP-Brasil)</h4><p>Liga uma chave pública a um titular e é assinado por uma <b>Autoridade Certificadora</b>. A <b>Autoridade de Registro</b> identifica o solicitante. <b>A1</b> fica em arquivo, com validade de até 1 ano. <b>A3</b> fica em token, cartão ou nuvem, com validade maior. Revogação: LCR ou OCSP.</p>`,
["Hash não é criptografia: não existe chave para voltar ao original.","Assinatura digital não dá confidencialidade.","Assinatura digitalizada é imagem, não assinatura digital."],
[["Assinar usa qual chave?","A privada do autor."],["Sigilo para Ana usa qual chave?","A pública de Ana."],["Quem emite o certificado: AC ou AR?","AC."]],
[["A assinatura digital garante, por si só, a confidencialidade do documento assinado.",false,"Garante autenticidade, integridade e não repúdio."],
["A criptografia simétrica usa a mesma chave para cifrar e decifrar.",true,"Por isso a distribuição segura da chave é o ponto crítico."],
["Bruno quer enviar um arquivo que só Carla possa ler. Ele deve cifrá-lo com",["a chave pública de Carla","a chave privada de Carla","a própria chave privada","a própria chave pública","o hash do arquivo"],0,"Só a chave privada de Carla decifra."]]);

T("seg-iam","seg","Autenticação, OAuth 2.0, OIDC, SAML e MFA","B",1,
"OAuth 2.0 trata de autorização. OpenID Connect acrescenta autenticação. SAML faz autenticação federada em XML.",
`<p><b>Autenticação</b>: quem é você? <b>Autorização</b>: o que pode fazer? <b>Auditoria</b>: o que fez?</p>
<table><tr><th></th><th>Para quê</th><th>Formato</th></tr><tr><td>OAuth 2.0</td><td>Delegar acesso a recurso</td><td>Token de acesso, muitas vezes JWT</td></tr><tr><td>OpenID Connect</td><td>Login, sobre o OAuth 2.0</td><td>ID token em JWT</td></tr><tr><td>SAML 2.0</td><td>SSO corporativo</td><td>Asserção em XML</td></tr></table>
<h4>Papéis no OAuth 2.0</h4><p>Dono do recurso, cliente, servidor de autorização e servidor de recursos. O fluxo recomendado para aplicações é o <b>authorization code com PKCE</b>. <b>Client credentials</b> serve de sistema para sistema.</p>
<h4>Papéis no SAML</h4><p><b>IdP</b> (provedor de identidade) autentica. <b>SP</b> (provedor de serviço) confia na asserção. O usuário é o <i>principal</i>.</p>
<h4>MFA</h4><p>Exige fatores de <b>categorias diferentes</b>: algo que sei (senha), que tenho (token) e que sou (biometria). <b>MFA adaptativa</b> pede mais prova conforme o risco: local, dispositivo, horário.</p>
<h4>Controle de acesso</h4><p><b>DAC</b>: o dono decide. <b>MAC</b>: rótulos do sistema. <b>RBAC</b>: por papel. <b>ABAC</b>: por atributo. Princípio do menor privilégio em todos.</p>
<h4>JWT</h4><p>Cabeçalho, carga e assinatura, separados por ponto. A carga é só codificada: não coloque segredo nela.</p>`,
["Senha e PIN são da mesma categoria. Juntos não formam MFA.","OAuth 2.0 puro não é protocolo de autenticação.","No SAML, quem autentica é o IdP, não o SP."],
[["O que o OIDC acrescenta ao OAuth 2.0?","Autenticação, com o ID token."],["Quem emite a asserção SAML?","O IdP."],["Acesso por cargo ou função?","RBAC."]],
[["A combinação de senha e pergunta secreta caracteriza autenticação multifator.",false,"As duas são algo que a pessoa sabe."],
["No SAML, o provedor de serviço confia na asserção emitida pelo provedor de identidade.",true,"É essa confiança que permite o single sign-on."],
["Um aplicativo precisa acessar a agenda de um usuário em outro serviço sem conhecer a senha dele. O padrão projetado para isso é",["OAuth 2.0","LDAP","RAID","SMTP","IPsec"],0,"Ele delega acesso por token, com escopo limitado."]]);

T("seg-owa","seg","OWASP, ataques e testes de segurança","BC",1,
"Injeção acontece quando o dado do usuário vira comando. A defesa é separar dado de comando.",
`<h4>OWASP Top 10 de 2021</h4><ol><li>Quebra de controle de acesso</li><li>Falhas criptográficas</li><li>Injeção (inclui XSS)</li><li>Design inseguro</li><li>Configuração insegura</li><li>Componentes vulneráveis e desatualizados</li><li>Falhas de identificação e autenticação</li><li>Falhas de integridade de software e dados</li><li>Falhas de registro e monitoramento</li><li>SSRF</li></ol><p>Há uma edição de 2025, que mantém o controle de acesso em primeiro, sobe a configuração insegura para segundo e cria itens para cadeia de suprimentos de software e tratamento de condições excepcionais. Confira qual edição o edital ou o enunciado cita.</p>
<table><tr><th>Ataque</th><th>O que faz</th><th>Defesa</th></tr><tr><td>SQL Injection</td><td>Insere comando na consulta</td><td>Consulta parametrizada</td></tr><tr><td>XSS</td><td>Roda script no navegador da vítima</td><td>Codificar a saída, CSP</td></tr><tr><td>CSRF</td><td>Usa a sessão da vítima para enviar uma ação</td><td>Token anti-CSRF, SameSite</td></tr><tr><td>XXE</td><td>Abusa de entidade externa em XML</td><td>Desativar entidades externas</td></tr><tr><td>Credential stuffing</td><td>Testa senhas vazadas em outros sites</td><td>MFA e limite de tentativas</td></tr><tr><td>Man-in-the-middle</td><td>Intercepta a comunicação</td><td>TLS bem configurado</td></tr></table>
<pre>// Java: o parâmetro nunca vira comando
PreparedStatement ps = con.prepareStatement(
  "SELECT id FROM usuario WHERE email = ?");
ps.setString(1, email);</pre>
<h4>Testes</h4><p><b>SAST</b>: código parado. <b>DAST</b>: aplicação no ar. <b>IAST</b>: instrumentado durante o teste. <b>Fuzzing</b>: entradas malformadas ou aleatórias para provocar falha.</p>
<h4>Malware</h4><p><b>Vírus</b> precisa de hospedeiro. <b>Worm</b> se espalha sozinho. <b>Trojan</b> se disfarça. <b>Ransomware</b> cifra e pede resgate. <b>Rootkit</b> se esconde.</p>`,
["Na edição de 2021, XSS está dentro de Injeção.","Worm não precisa de arquivo hospedeiro.","CSRF explora a confiança do site no navegador do usuário. XSS explora a confiança do usuário no site."],
[["Melhor defesa contra SQL Injection?","Consulta parametrizada."],["Entradas aleatórias para achar falhas?","Fuzzing."],["Malware que se propaga sozinho?","Worm."]],
[["O uso de consultas parametrizadas reduz o risco de SQL Injection.",true,"O valor é tratado como dado, não como parte do comando."],
["O DAST analisa o código-fonte sem executar a aplicação.",false,"Isso é SAST. O DAST testa a aplicação em execução."],
["Um comentário publicado em um fórum contém script que é executado no navegador de todos os visitantes. O ataque é",["XSS armazenado","CSRF","SQL Injection cega","ARP spoofing","XSS refletido"],0,"O script fica gravado no servidor e atinge quem abre a página."]]);

T("seg-nor","seg","ISO 27001, 27002, 27005 e NIST CSF 2.0","BC",2,
"A ISO 27001 traz requisitos e certifica. A 27002 orienta como aplicar os controles e não certifica.",
`<table><tr><th>Norma</th><th>Papel</th></tr><tr><td>ISO/IEC 27001</td><td>Requisitos do SGSI. Certificável.</td></tr><tr><td>ISO/IEC 27002</td><td>Guia de controles</td></tr><tr><td>ISO/IEC 27005</td><td>Gestão de riscos de segurança da informação</td></tr><tr><td>ISO/IEC 27701</td><td>Privacidade</td></tr><tr><td>ISO 22301</td><td>Continuidade de negócios</td></tr></table>
<h4>Edição de 2022</h4><p>São <b>93 controles</b> em quatro temas: organizacionais (37), pessoas (8), físicos (14) e tecnológicos (34). A edição anterior tinha 114 controles em 14 seções.</p>
<h4>Cláusulas da 27001</h4><p>De 4 a 10: contexto, liderança, planejamento, apoio, operação, avaliação de desempenho e melhoria. A <b>Declaração de Aplicabilidade</b> lista os controles necessários e justifica inclusões e exclusões.</p>
<h4>Risco</h4><p>Ameaça explora vulnerabilidade e causa impacto. Tratamentos: <b>modificar</b> (mitigar), <b>evitar</b>, <b>compartilhar</b> (seguro, terceirização) e <b>reter</b> (aceitar). Risco que sobra é o <b>residual</b>.</p>
<p>Cálculo quantitativo: <code>SLE = valor do ativo × fator de exposição</code> e <code>ALE = SLE × ARO</code>. Ativo de R$ 200 mil, exposição de 25% e uma ocorrência a cada 2 anos: SLE de R$ 50 mil, ARO de 0,5 e ALE de R$ 25 mil por ano.</p>
<h4>NIST CSF 2.0</h4><p>Seis funções: <b>Governar</b>, Identificar, Proteger, Detectar, Responder e Recuperar. Governar é a novidade da versão 2.0. O framework é voluntário e serve a organizações de qualquer porte.</p>`,
["Organização não se certifica na 27002.","Contratar seguro compartilha o risco financeiro, não elimina a ameaça.","O CSF 2.0 tem seis funções, não cinco."],
[["Quantos controles há na edição de 2022?","93."],["Que função entrou no CSF 2.0?","Governar."],["ALE é igual a?","SLE × ARO."]],
[["A certificação do sistema de gestão de segurança da informação é feita com base na ISO/IEC 27002.",false,"A base é a ISO/IEC 27001."],
["A Declaração de Aplicabilidade documenta os controles necessários e as justificativas para inclusão e exclusão.",true,"É exigência da ISO/IEC 27001."],
["Um ativo vale R$ 400 mil. Um incidente comprometeria 10% do valor e ocorre, em média, duas vezes por ano. A expectativa anual de perda é de",["R$ 80 mil","R$ 40 mil","R$ 20 mil","R$ 400 mil","R$ 800 mil"],0,"SLE = 40 mil. ARO = 2. ALE = 80 mil."]]);

T("seg-lgpd","seg","LGPD (Lei 13.709/2018)","BC",1,
"Controlador decide. Operador executa em nome dele. Encarregado faz a ponte com titulares e ANPD.",
`<p><b>Dado pessoal</b>: identifica ou pode identificar pessoa natural. <b>Sensível</b>: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou organização religiosa, filosófica ou política, saúde, vida sexual, genético e biométrico. <b>Anonimizado</b>: não é dado pessoal, salvo se o processo puder ser revertido com esforços razoáveis. <b>Pseudonimizado</b> continua sendo dado pessoal.</p>
<h4>Dez princípios (art. 6º)</h4><p>Finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização.</p>
<h4>Bases legais (art. 7º)</h4><p>São dez: consentimento; obrigação legal; políticas públicas; estudos por órgão de pesquisa; contrato; exercício de direitos em processo; proteção da vida; tutela da saúde; legítimo interesse; proteção do crédito. <b>Não há hierarquia entre elas.</b> Legítimo interesse e proteção do crédito não valem para dado sensível.</p>
<h4>Onde não se aplica (art. 4º)</h4><p>Uso particular e não econômico por pessoa natural; fins jornalísticos, artísticos; segurança pública, defesa nacional, segurança do Estado e investigação penal.</p>
<h4>Direitos do titular (art. 18)</h4><p>Confirmação, acesso, correção, anonimização ou bloqueio do excesso, portabilidade, eliminação do que foi tratado com consentimento, informação sobre compartilhamento e revogação do consentimento.</p>
<h4>Sanções (art. 52)</h4><p>Advertência; multa simples de até 2% do faturamento no Brasil, limitada a R$ 50 milhões por infração; multa diária; publicização; bloqueio e eliminação de dados; suspensão e proibição de atividades. A multa não se aplica a órgão público.</p>`,
["Consentimento é uma das bases, não a regra obrigatória.","CNPJ de empresa não é dado pessoal. A lei protege pessoa natural.","A multa é por infração e tem teto de R$ 50 milhões."],
[["Quem toma as decisões sobre o tratamento?","O controlador."],["Teto da multa simples?","2% do faturamento, até R$ 50 milhões por infração."],["Biometria é dado sensível?","Sim, quando vinculada a pessoa natural."]],
[["O tratamento de dados pessoais depende sempre do consentimento do titular.",false,"Há outras nove bases legais no art. 7º."],
["Operador é quem realiza o tratamento de dados pessoais em nome do controlador.",true,"Definição do art. 5º."],
["Dado que, com meios próprios e esforços razoáveis, pode voltar a identificar o titular é considerado",["dado pessoal","dado anonimizado","dado público","segredo industrial","metadado irrelevante"],0,"Se a anonimização é reversível com esforço razoável, a LGPD se aplica."]]);
