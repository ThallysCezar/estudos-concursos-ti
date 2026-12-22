/* CRONOGRAMA. ini e fim em AAAA-MM-DD. Itens: id de tópico, "prova:id" ou "disc:id". Texto livre em nota. */
window.PLANO={
 divisao:{comum:8,bacen:4,cofen:3},
 semanas:[
 {ini:"2026-12-22",fim:"2026-12-27",nome:"Diagnóstico",comum:["prova:bacen24","prova:cremese25","eng-agil"],bacen:[],cofen:[],nota:"Faça as duas provas sem estudar antes. Inscreva-se no COFEN e leia o edital."},
 {ini:"2026-12-28",fim:"2027-01-03",nome:"Processo de software",comum:["eng-req","eng-uml","eng-test","por-int","adm-ato"],bacen:["eng-web"],cofen:["leg-590","leg-944"],nota:"Se o edital do BACEN sair, use as horas dele para ler e ajustar o plano."},
 {ini:"2027-01-04",fim:"2027-01-10",nome:"Arquitetura e APIs",comum:["eng-arq","eng-gof","eng-api","por-sin"],bacen:["dad-ml","dad-met"],cofen:["con-dir"],nota:"A inscrição do COFEN termina em 11/01, às 23h."},
 {ini:"2027-01-11",fim:"2027-01-17",nome:"DevOps e contêineres",comum:["eng-devops","inf-k8s","log-pro","log-com"],bacen:["dad-llm","dad-mlo"],cofen:["ing-lei","ing-gra"],nota:"Pague a taxa do COFEN até 12/01."},
 {ini:"2027-01-18",fim:"2027-01-24",nome:"Banco de dados",comum:["bd-mod","bd-sql","bd-tra","bd-nos","por-pon"],bacen:["eco-mic","eco-mer"],cofen:["leg-507","leg-reg"]},
 {ini:"2027-01-25",fim:"2027-01-31",nome:"Redes, Linux e nuvem",comum:["inf-osi","inf-red","inf-lin","inf-nuv","log-est"],bacen:["eco-pib","eco-mon"],cofen:["con-est","con-sau"]},
 {ini:"2027-02-01",fim:"2027-02-07",nome:"Segurança",comum:["seg-cri","seg-owa","seg-nor","seg-lgpd","por-coe"],bacen:["seg-iam","inf-obs","eng-srv"],cofen:["eng-front","por-red"]},
 {ini:"2027-02-08",fim:"2027-02-14",nome:"Governança e direito",comum:["ges-iti","ges-cob","ges-pmb","ges-bpm","adm-pro","inf-ha"],bacen:["log-var","disc:devops"],cofen:["adm-imp","adm-lai","log-mat"]},
 {ini:"2027-02-15",fim:"2027-02-21",nome:"Simulado completo",comum:["prova:crfpr26","dad-big"],bacen:["eng-cod","disc:alimentos"],cofen:["adm-lic","adm-ant","disc:scrum"],nota:"Faça a prova do CRF PR em 4 horas seguidas, com a discursiva."},
 {ini:"2027-02-22",fim:"2027-02-28",nome:"Revisão e prova do COFEN",comum:[],bacen:[],cofen:["leg-590","leg-944"],nota:"Só revisão: caderno de erros, cartões vencidos e legislação. Prova em 28/02, à tarde, no DF."}
 ],
 depois:{itens:["adm-811","eng-ux","prova:dataprev26","prova:tcepe26"],nota:"A partir de 01/03, todas as horas vão para o BACEN. Refaça as datas quando o edital sair. Se a prova dele for marcada para março, antecipe esta parte já em janeiro."}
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
{id:"scrum",c:"cofen",real:true,t:"Scrum no desenvolvimento de software",o:"CFBio 2025, Quadrix, 20 a 30 linhas",
 r:"Texto dissertativo sobre a aplicação do Scrum. É a referência mais próxima do que a Quadrix pode pedir no COFEN.",
 k:["Os papéis do Scrum e as responsabilidades de cada um","As cerimônias e como contribuem para o projeto","Benefícios e desafios de implantar o Scrum em uma equipe"],
 l:[["Caderno do CFBio 2025","https://mapastatic.s3.amazonaws.com/681b8cf6aac3c9646607f95d/quadrix-2025-cfbio-analista-de-sistemas-prova.pdf"]],top:["eng-agil"]},
{id:"nuvem",c:"bacen",real:true,t:"IaaS, PaaS e SaaS em um plano de transformação digital",o:"TCE-PE 2026, FGV",
 r:"São dadas seis iniciativas: máquinas virtuais, banco gerenciado, plataforma de contêineres, e-mail pelo navegador, armazenamento para backup e sistema de processos como serviço. É preciso classificar e justificar.",
 k:["Diferença entre os três modelos","Quais iniciativas são IaaS, com justificativa","Quais são PaaS, com justificativa","Quais são SaaS, com justificativa"],
 l:[["Caderno do TCE-PE 2026","https://arquivos.qconcursos.com/prova/arquivo_prova/158311/fgv-2026-tce-pe-auditor-de-controle-externo-tecnologia-da-informacao-reaplicacao-prova.pdf"]],top:["inf-nuv"]},
{id:"i-lgpd",c:"cofen",t:"LGPD em um conselho profissional",o:"Proposta inédita, 20 a 30 linhas",
 r:"Um conselho profissional mantém cadastro com dados de milhares de inscritos e vai publicar um portal de consulta.",
 k:["Quem é o controlador e quais dados do cadastro pedem mais cuidado","Como conciliar transparência e proteção de dados","Medidas técnicas e administrativas para reduzir risco"],top:["seg-lgpd","adm-lai"]},
{id:"i-seg",c:"cofen",t:"Resposta a um ataque de ransomware",o:"Proposta inédita, 20 a 30 linhas",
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
["Ciclo de matérias","A Trilha Estratégica organiza o estudo em ciclo, para manter contato regular com todas as matérias, com tarefas de cerca de 1h30.","O cronograma mistura matéria comum, BACEN e COFEN em toda semana, com tópicos do tamanho de uma sessão.","https://concursos.estrategia.com/portal/como-um-aluno-iniciante-deve-seguir-a-trilha-estrategica/amp/"],
["Teoria mais questões comentadas","O pacote do Direção para TI do BACEN junta vídeo, PDF e questões resolvidas em 11 módulos.","Cada tópico traz resumo, pegadinhas, cartões e questões com explicação.","https://www.direcaoconcursos.com.br/cursos/pacote-analista-area-6-bacen"],
["Análise do que mais cai","O pacote do Estratégia inclui o Passo Estratégico, com relatórios por matéria e simulados.","A página O que mais cai conta item por item de sete provas reais.","https://concursos.estrategia.com/curso/pacotaco-pacote-teorico-pacote-passo-estrategico-para-bacen-analista-area-1-tecnologia-da-informacao/"],
["Discursiva treinada à parte","O mesmo pacote tem um curso de discursivas, com rodadas de temas de TI.","A página Discursivas traz temas reais, quesitos cobrados, cronômetro e espaço para escrever.","https://concursos.estrategia.com/curso/pacotaco-pacote-teorico-pacote-passo-estrategico-para-bacen-analista-area-1-tecnologia-da-informacao/"],
["Refazer o que errou","A orientação da Trilha é marcar e refazer as questões erradas ou acertadas por sorte.","Toda questão errada vai para o caderno de erros e só sai quando você acerta.","https://concursos.estrategia.com/portal/como-um-aluno-iniciante-deve-seguir-a-trilha-estrategica/amp/"],
["Fontes da própria banca","O Gran recomenda ler as resoluções no site do Cofen e usar provas da Quadrix para outros conselhos de enfermagem.","Os tópicos de legislação trazem o link do texto oficial.","https://blog.grancursosonline.com.br/concurso-cofen-conteudo-banca-quadrix-2026/"]
];
