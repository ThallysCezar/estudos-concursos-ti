/* CRONOGRAMA. ini e fim em AAAA-MM-DD. Itens: id de tópico, "prova:id" ou "disc:id". Texto livre em nota.
   A data da prova do BACEN ainda não existe. O conteúdo fecha em 14/02 e o resto é revisão e simulado. */
window.PLANO={
 divisao:{ti:8,base:4,treino:3},
 semanas:[
 {ini:"2026-12-22",fim:"2026-12-27",nome:"Diagnóstico",ti:["eng-agil","eng-req"],base:["por-int"],treino:["prova:bacen24"],nota:"Faça a prova de 2024 antes de estudar. O resultado mostra por onde começar."},
 {ini:"2026-12-28",fim:"2027-01-03",nome:"APIs, arquitetura e testes",ti:["eng-api","eng-arq","eng-gof","eng-test"],base:["log-var","log-com"],treino:[],nota:"O edital é esperado até 30/12. Quando sair, use 3 horas para ler o programa, a data e a cidade de prova."},
 {ini:"2027-01-04",fim:"2027-01-10",nome:"Código, web e DevOps",ti:["eng-cod","eng-devops","eng-web","eng-srv"],base:["por-coe","por-sin"],treino:["disc:devops"]},
 {ini:"2027-01-11",fim:"2027-01-17",nome:"Dados e IA",ti:["dad-ml","dad-met","dad-llm","dad-mlo","dad-big"],base:["eco-mon","eco-pib"],treino:["prova:me20"]},
 {ini:"2027-01-18",fim:"2027-01-24",nome:"Contêineres, nuvem e redes",ti:["inf-k8s","inf-nuv","inf-obs","inf-osi","inf-red"],base:["log-pro","log-est"],treino:["disc:nuvem"]},
 {ini:"2027-01-25",fim:"2027-01-31",nome:"Segurança e disponibilidade",ti:["seg-iam","seg-owa","seg-cri","seg-nor","seg-lgpd","inf-ha","inf-lin"],base:["por-pon"],treino:["prova:dataprev26"],nota:"A Dataprev 2026 mostra o estilo atual da FGV em TI."},
 {ini:"2027-02-01",fim:"2027-02-07",nome:"Banco de dados",ti:["bd-mod","bd-sql","bd-tra","bd-nos","eng-uml"],base:["eco-mic","eco-mer"],treino:["disc:alimentos"]},
 {ini:"2027-02-08",fim:"2027-02-14",nome:"Governança e direito",ti:["ges-iti","ges-cob","ges-pmb","ges-bpm","eng-ux"],base:["adm-ato","adm-811","adm-pro","adm-imp","adm-lai"],treino:["disc:i-ia"]},
 {ini:"2027-02-15",fim:"2027-02-21",nome:"Simulado no estilo FGV",ti:[],base:[],treino:["prova:tcepe26","disc:i-micro"],nota:"Faça a prova de uma vez, com tempo, e a discursiva à tarde, como em 2024. No resto da semana, estude os assuntos que você errou."},
 {ini:"2027-02-22",fim:"2027-02-28",nome:"Revisão geral",ti:[],base:[],treino:["prova:bacen13"],nota:"Revise o caderno de erros, os cartões vencidos e os tópicos de prioridade 1. Depois refaça a prova de 2024 e compare com o diagnóstico."}
 ],
 depois:{itens:["prova:tjam19","prova:sedf17","prova:crefito21","prova:cremese25"],nota:"Até a prova, repita o ciclo: uma prova inteira por semana, uma discursiva e revisão do que errou. Refaça as datas quando o edital sair. Se a prova for antes de março, corte primeiro os tópicos de prioridade 3."}
};
/* DISCURSIVAS. real: caiu em prova. ineditas: propostas deste site. */
window.DISCURSIVAS=[
{id:"devops",c:"bacen",real:true,t:"Implantação de DevOps",o:"BACEN 2024, situação-problema de TI (50 pontos)",
 r:"O caso descreve um gestor que adotou DevOps, mas recusou a entrega contínua e escolheu o Ansible para resolver um problema que ele não resolve. A prova pede para avaliar cada decisão e justificar.",
 k:["A decisão de adotar DevOps e a justificativa","As oito etapas: planejar, codificar, compilar, testar, lançar, implantar, operar e monitorar","A necessidade da integração contínua, a relação dela com o DevOps e as etapas que ela cobre","A decisão de não aplicar entrega contínua e o objetivo dela","Implantação contínua: cabe no caso?","Ansible: a escolha serve ao problema? Para que ele serve?","Prometheus: problema que resolve, aplicações e funções","Shift-left: problema que resolve, vantagens e objetivos"],
 l:[["Caderno da discursiva","https://cdn.cebraspe.org.br/concursos/BCB_24/arquivos/BCB_PROVA_DISCURSIVA_CARGO_2.PDF"],["Padrão de resposta definitivo","https://cdn.cebraspe.org.br/concursos/BCB_24/arquivos/BCB_24_PADRO_DE_RESPOSTA_DEFINITIVO_CARGO_2.PDF"]],top:["eng-devops","inf-obs"]},
{id:"alimentos",c:"bacen",real:true,t:"Desperdício de alimentos",o:"BACEN 2024, dissertação de atualidades (30 pontos)",
 r:"Tema de atualidades: o desperdício de alimentos como problema econômico, ambiental e de segurança alimentar.",
 k:["Panorama do problema, da colheita ao consumidor","Dois ou mais impactos na economia global, cada um explicado","Duas ou mais formas de reverter o quadro no Brasil, cada uma detalhada"],
 l:[["Padrão de resposta definitivo","https://cdn.cebraspe.org.br/concursos/BCB_24/arquivos/BCB_24_PADRO_DE_RESPOSTA_DEFINITIVO_CARGO_2.PDF"]],top:[]},
{id:"scrum",c:"bacen",real:true,t:"Scrum no desenvolvimento de software",o:"CFBio 2025, Quadrix, 20 a 30 linhas",
 r:"Texto dissertativo sobre a aplicação do Scrum. Bom treino para uma situação-problema de TI.",
 k:["Os papéis do Scrum e as responsabilidades de cada um","As cerimônias e como contribuem para o projeto","Benefícios e desafios de implantar o Scrum em uma equipe"],
 l:[["Caderno do CFBio 2025","https://mapastatic.s3.amazonaws.com/681b8cf6aac3c9646607f95d/quadrix-2025-cfbio-analista-de-sistemas-prova.pdf"]],top:["eng-agil"]},
{id:"nuvem",c:"bacen",real:true,t:"IaaS, PaaS e SaaS em um plano de transformação digital",o:"TCE-PE 2026, FGV",
 r:"São dadas seis iniciativas: máquinas virtuais, banco gerenciado, plataforma de contêineres, e-mail pelo navegador, armazenamento para backup e sistema de processos como serviço. É preciso classificar e justificar.",
 k:["Diferença entre os três modelos","Quais iniciativas são IaaS, com justificativa","Quais são PaaS, com justificativa","Quais são SaaS, com justificativa"],
 l:[["Caderno do TCE-PE 2026","https://arquivos.qconcursos.com/prova/arquivo_prova/158311/fgv-2026-tce-pe-auditor-de-controle-externo-tecnologia-da-informacao-reaplicacao-prova.pdf"]],top:["inf-nuv"]},
{id:"i-lgpd",c:"bacen",t:"LGPD em um órgão público",o:"Proposta inédita, 20 a 30 linhas",
 r:"Um órgão público mantém cadastro com dados de milhares de cidadãos e vai publicar um portal de consulta.",
 k:["Quem é o controlador e quais dados do cadastro pedem mais cuidado","Como conciliar transparência e proteção de dados","Medidas técnicas e administrativas para reduzir risco"],top:["seg-lgpd","adm-lai"]},
{id:"i-seg",c:"bacen",t:"Resposta a um ataque de ransomware",o:"Proposta inédita, 20 a 30 linhas",
 r:"Os servidores de arquivos de uma autarquia foram cifrados em um fim de semana.",
 k:["Como o ataque costuma acontecer","Primeiras ações de contenção e comunicação","Backup e controles que evitariam a repetição"],top:["seg-owa","inf-ha"]},
{id:"i-micro",c:"bacen",t:"Do monólito aos microsserviços",o:"Proposta inédita, situação-problema",
 r:"Um sistema de pagamentos monolítico cai inteiro quando um módulo secundário falha. A direção quer dividi-lo em microsserviços em três meses.",
 k:["Avalie se a decisão resolve o problema","Riscos do prazo e uma estratégia de migração gradual","Como garantir consistência entre serviços","Observabilidade e resiliência necessárias"],top:["eng-arq","inf-obs"]},
{id:"i-ia",c:"bacen",t:"Inteligência artificial no serviço público",o:"Proposta inédita, dissertação de atualidades",
 r:"Órgãos públicos passaram a usar IA generativa no atendimento e na análise de documentos.",
 k:["Panorama do uso","Dois riscos, explicados","Duas medidas de governança, detalhadas"],top:["dad-llm","dad-mlo"]}
];
/* MÉTODO: o que os cursos fazem (com fonte) e como este site aplica. */
window.METODO=[
["Ciclo de matérias","A Trilha Estratégica organiza o estudo em ciclo, para manter contato regular com todas as matérias, com tarefas de cerca de 1h30.","O cronograma mistura TI, matérias básicas e treino em toda semana, com tópicos do tamanho de uma sessão.","https://concursos.estrategia.com/portal/como-um-aluno-iniciante-deve-seguir-a-trilha-estrategica/amp/"],
["Teoria mais questões comentadas","O pacote do Direção para TI do BACEN junta vídeo, PDF e questões resolvidas em 11 módulos.","Cada tópico traz resumo, pegadinhas, cartões e questões com explicação.","https://www.direcaoconcursos.com.br/cursos/pacote-analista-area-6-bacen"],
["Análise do que mais cai","O pacote do Estratégia inclui o Passo Estratégico, com relatórios por matéria e simulados.","A página O que mais cai conta item por item das provas reais.","https://concursos.estrategia.com/curso/pacotaco-pacote-teorico-pacote-passo-estrategico-para-bacen-analista-area-1-tecnologia-da-informacao/"],
["Discursiva treinada à parte","O mesmo pacote tem um curso de discursivas, com rodadas de temas de TI.","A página Discursivas traz temas reais, quesitos cobrados, cronômetro e espaço para escrever.","https://concursos.estrategia.com/curso/pacotaco-pacote-teorico-pacote-passo-estrategico-para-bacen-analista-area-1-tecnologia-da-informacao/"],
["Refazer o que errou","A orientação da Trilha é marcar e refazer as questões erradas ou acertadas por sorte.","Toda questão errada vai para o caderno de erros e só sai quando você acerta.","https://concursos.estrategia.com/portal/como-um-aluno-iniciante-deve-seguir-a-trilha-estrategica/amp/"]
];
