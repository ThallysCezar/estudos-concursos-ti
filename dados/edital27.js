/* EDITAL Nº 1/2026 DO BACEN (cargo de Auditor), publicado no DOU de 28/12/2026. Lido por inteiro, com o Anexo I.
   blocos: k chave, n nome no edital, q questões, m matéria (ícone), cor, d o que o edital cita, tp {tópico: parte do bloco}, falta: o que ainda não tem aula.
   PERFIL é o perfil que o site usa para pesos, trilha e cronograma. Escolhido em 28/12/2026. "sc" é Segurança Cibernética, só para comparar. */
(function () {
  var G = [
    {k:"por",n:"Língua Portuguesa",q:10,m:"por",cor:"#338ced",d:"Interpretação, tipos de texto, ortografia, coesão, tempos verbais, sintaxe, pontuação, concordância, regência, crase, colocação pronominal e reescrita.",tp:{"por-int":3,"por-coe":2.5,"por-sin":2.5,"por-pon":1,"por-ort":1}},
    {k:"ing",n:"Língua Inglesa",q:8,m:"ing",cor:"#d28e05",d:"Compreensão de textos: vocabulário, ideia principal, informação explícita e implícita, inferência e relação entre textos.",tp:{"ing-lei":3,"ing-inf":3,"ing-gra":2}},
    {k:"log",n:"Raciocínio Lógico Matemático",q:6,m:"log",cor:"#0aac23",d:"Lógica, conjuntos, porcentagem e juros, proporção, medidas, geometria básica, contagem, probabilidade, estatística básica, plano cartesiano e problemas de dedução.",tp:{"log-pro":1.3,"log-con":1.3,"log-mat":1.2,"log-geo":1.2,"log-com":.6,"log-est":.4}},
    {k:"leg",n:"Legislação e Ética",q:6,m:"adm",cor:"#e24d8b",d:"Princípios da administração, conflito de interesses, deveres e processo disciplinar, Leis 8.429, 12.846 e 8.112.",tp:{"adm-811":2,"adm-imp":1.6,"adm-ant":1.4,"adm-ato":1}}
  ];
  var ID = [
    {k:"b1",n:"Fundamentos, modelagem e bancos de dados",c:"Bancos de dados",q:10,m:"bd",cor:"#2aa5b8",d:"Ciclo de vida, metadados, data warehouse, lake, lakehouse e mesh, modelo relacional e dimensional, NoSQL, transações, índices e SQL completo.",tp:{"bd-sql":3,"bd-mod":2,"dad-fun":1.6,"bd-tra":1.3,"bd-nos":1.1,"bd-proc":1}},
    {k:"b2",n:"Programação e engenharia de software para dados",c:"Programação",q:6,m:"eng",cor:"#9887ef",d:"Algoritmos, estruturas de dados, Python e R para dados, Git, testes, ambientes, integração contínua, Docker e Kubernetes.",tp:{"dad-min":1.4,"dad-r":1.3,"eng-alg":1.1,"eng-cod":.8,"eng-devops":.6,"eng-test":.4,"inf-k8s":.4}},
    {k:"b3",n:"Engenharia, integração e processamento de dados",c:"Engenharia de dados",q:8,m:"dad",cor:"#e76624",d:"ETL e ELT, captura de alterações, Airflow, Kafka, formatos, Spark, Hadoop, observabilidade, DataOps e nuvem.",tp:{"dad-pip":2.3,"dad-spa":1.6,"dad-big":1.3,"inf-nuv":1.2,"eng-asy":.7,"inf-obs":.4,"eng-api":.3,"eng-srv":.2}},
    {k:"b4",n:"Probabilidade, estatística, econometria e inferência",c:"Estatística",q:10,m:"est",cor:"#e0457b",d:"Descritiva, probabilidade, distribuições, amostragem, testes, regressão, dados em painel, séries temporais, sobrevivência, inferência causal e valores extremos.",tp:{"est-inf":2.3,"est-reg":1.9,"log-var":1.4,"est-cau":1.1,"est-ser":1,"log-com":.7,"log-est":.6,"est-sob":.6,"est-ext":.4}},
    {k:"b5",n:"Análise, inteligência de negócios e visualização",c:"Análise e BI",q:6,m:"viz",cor:"#0f9f7a",d:"Análise exploratória, limpeza, indicadores, escolha de gráficos, Power BI e DAX, painéis e comunicação de resultados.",tp:{"viz-eda":2,"viz-gra":2,"viz-pbi":2}},
    {k:"b6",n:"Aprendizado de máquina, ciência de dados e IA",c:"Aprendizado e IA",q:8,m:"dad",cor:"#00a888",d:"Modelos clássicos, métricas, validação, explicabilidade, MLOps, redes neurais, linguagem natural, LLM, RAG, prompts e agentes.",tp:{"dad-ml":1.4,"dad-mod":1.6,"dad-met":1.2,"dad-red":1,"dad-llm":1,"dad-rag":1.2,"dad-mlo":.6}},
    {k:"b7",n:"Qualidade, governança, privacidade, segurança e IA responsável",c:"Governança",q:6,m:"seg",cor:"#eb6263",d:"Dimensões de qualidade, DAMA, papéis, risco de modelos, LGPD, criptografia, acessos, ISO 27001 e 27002, Zero Trust e ética em IA.",tp:{"dad-gov":1.5,"seg-lgpd":1.5,"dad-res":1.1,"seg-cri":.6,"seg-iam":.6,"seg-nor":.4,"seg-def":.3}},
    {k:"b8",n:"Inteligência de decisão, setor público e contexto institucional",c:"Decisão",q:6,m:"dec",cor:"#a08bb0",d:"Estruturação de problemas, cenários, multicritério, otimização, simulação, avaliação de impacto, políticas públicas, governo digital, projetos e processos.",tp:{"dec-pro":1.4,"dec-oti":1.4,"dec-pub":1.4,"ges-cti":.5,"ges-pmb":.5,"ges-bpm":.5,"adm-lai":.3}}
  ];
  var SC = [
    {k:"s1",n:"Gestão de ameaças, vulnerabilidades e riscos",q:8,tp:["seg-nor","seg-owa","seg-def"],falta:"priorização de vulnerabilidades, indicadores de risco e superfície de ataque"},
    {k:"s2",n:"Defesa, inteligência de ameaças e resposta a incidentes",q:8,tp:["seg-def","seg-owa"],falta:"times Red, Blue e Purple, inteligência de ameaças, SOAR, XDR e NDR em profundidade"},
    {k:"s3",n:"Segurança de aplicações, DevSecOps e IA",q:8,tp:["seg-owa","eng-test","eng-devops","dad-rag","dad-llm"],falta:"SAST com SonarQube e CodeQL, e ataques a sistemas de IA"},
    {k:"s4",n:"Segurança de nuvem, contêineres e orquestração",q:8,tp:["inf-nuv","inf-k8s","seg-def","seg-iam"],falta:"Entra ID, OpenShift, imagens e políticas de rede"},
    {k:"s5",n:"Segurança de redes, identidades e sistemas",q:8,tp:["inf-red","inf-osi","inf-win","inf-lin","inf-wif","seg-iam"],falta:"proteção do Active Directory, Windows 11 e RHEL"},
    {k:"s6",n:"Criptografia, chaves e acessos privilegiados",q:8,tp:["seg-cri","seg-iam","seg-def"],falta:"criptografia pós-quântica e HSM"},
    {k:"s7",n:"Arquitetura e avaliação de controles",q:6,tp:["seg-nor","inf-ha","seg-def"],falta:"análise de impacto nos negócios e escolha de investimentos"},
    {k:"s8",n:"Governança, normas e maturidade",q:6,tp:["seg-nor","seg-lgpd","ges-cti"],falta:"o Programa de Privacidade e Segurança da Informação (PPSI)"}
  ];
  var PERFIL = "id", ok = {};
  TOPICOS.forEach(function (t) { ok[t.id] = t; });
  var B = window.EDITAL27 = {perfil:PERFIL, nome:"Inteligência de Dados", gerais:G, id:ID, sc:SC, peso:{}, onde:{}};
  /* questões esperadas por tópico: o número do bloco dividido pelas partes. É estimativa nossa; o edital só dá o total do bloco. */
  G.concat(ID).forEach(function (b) {
    var s = 0, i; for (i in b.tp) s += b.tp[i];
    b.l = Object.keys(b.tp).filter(function (i) { return ok[i]; });
    b.prep = Object.keys(b.tp).length - b.l.length;
    for (i in b.tp) if (ok[i]) { B.peso[i] = (B.peso[i] || 0) + b.q * b.tp[i] / s; (B.onde[i] = B.onde[i] || []).push(b); }
  });
  /* dentro ou fora do programa: vale o edital novo, e não a marca antiga de cada tópico */
  var pm = {};
  TOPICOS.forEach(function (t) { t.c = B.peso[t.id] ? "B" : "C"; if (B.peso[t.id]) { pm[t.m] = (pm[t.m] || 0) + B.peso[t.id]; t.p = B.peso[t.id] >= 1.4 ? 1 : B.peso[t.id] >= .7 ? 2 : 3; } });
  Object.keys(pm).forEach(function (m) { pm[m] = Math.max(1, Math.round(pm[m])); });
  CONCURSOS.bacen.pesos = pm;
  /* o cronograma e a revisão podem citar aula ainda não publicada: ela só aparece quando existir */
  var fica = function (i) { return i.indexOf("disc:") === 0 ? DISCURSIVAS.some(function (d) { return d.id === i.slice(5); }) : i.indexOf(":") > 0 || ok[i]; };
  PLANO.semanas.forEach(function (s) { ["ti", "base", "treino"].forEach(function (x) { s[x] = s[x].filter(fica); }); });
  PLANO.depois.itens = PLANO.depois.itens.filter(fica);
  SEMREV.forEach(function (r) {
    r.fio = r.fio.map(function (p) { return p.replace(/\[\[([^\]]+)\]\]\(([^)]+)\)/g, function (a, t, i) { return ok[i] ? a : t; }); });
    r.tr = r.tr.filter(function (x) { return ok[x[3]]; });
  });
})();
