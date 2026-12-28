/* FATOS DOS CONCURSOS. É o arquivo a atualizar quando sair edital, data ou retificação.
   Datas no formato AAAA-MM-DD. Depois de editar, recarregue a página. */
window.CONCURSOS = {
  bacen: {
    nome: "BACEN", completo: "Banco Central do Brasil", cargo: "Auditor, perfil Inteligência de Dados",
    papel: "Objetivo principal", cor: "var(--purple)",
    editalPublicado: true,
    verificadoEm: "2026-12-28",          // última vez que alguém conferiu a situação
    prova: "2027-04-11",
    inscricaoDe: "2027-01-04", inscricaoAte: "2027-02-04", taxa: "R$ 100,00, pagar até 05/02/2027",
    banca: "FGV",
    situacao: "O edital saiu no Diário Oficial de 28/12/2026. Não há mais área de TI: o cargo é Auditor, dividido em quatro perfis.",
    aviso: "A trilha, os pesos e o cronograma seguem o perfil Inteligência de Dados. Na inscrição, confira se marcou esse perfil.",
    formato: [
      ["Inscrição", "De 04/01, às 16h, a 04/02/2027, às 18h, no horário de Brasília. O perfil é escolhido na inscrição"],
      ["Objetiva", "90 questões de múltipla escolha, com 5 alternativas, das 8h às 13h. Vale 90 pontos"],
      ["Mínimo na objetiva", "15 acertos nos conhecimentos gerais e 30 nos específicos. É preciso alcançar os dois"],
      ["Erro desconta?", "O edital não prevê desconto. Responda tudo"],
      ["Discursiva", "Duas questões do perfil, até 30 linhas e 20 pontos cada, das 16h às 20h. Mínimo de 10 pontos em cada uma"],
      ["O que a discursiva avalia", "Acerto das respostas, domínio do tema, fluência e coerência. Fugir do assunto ou encher linhas tira ponto"],
      ["Títulos", "Só classificam, até 10 pontos"],
      ["Vagas do perfil", "38: Brasília 26, São Paulo 7 e Rio de Janeiro 5"],
      ["Requisito", "Nível superior em qualquer área"],
      ["No dia", "Os portões fecham às 7h30 e às 15h30, no horário de Brasília. Leve caneta azul ou preta transparente e documento com foto. Relógio e calculadora são proibidos"]
    ],
    // pesos por matéria do site: calculados em dados/edital27.js
    pesos: {},
    pesoFonte: "Edital nº 1/2026, item 10.2",
    local: "As provas são em todas as capitais, o que inclui Recife. O trabalho, no perfil Inteligência de Dados, é em Brasília, São Paulo ou Rio de Janeiro.",
    regra: {certo:1, erro:0, tipo:"ME"},
    links: [
      ["Página oficial na FGV", "https://conhecimento.fgv.br/concursos/bcb26"],
      ["Edital completo, em PDF (cópia do Diário Oficial no Estratégia)", "https://dhg1h5j42swfq.cloudfront.net/2026/12/28061954/edital-concurso-bacen-auditor-2027-estrategia-concursos.pdf"],
      ["Edital de 2024, para comparar", "https://www.bcb.gov.br/content/acessoinformacao/analista_2024/Edital-n-1-de-Abertura-do-concurso.pdf"]
    ]
  }
};

/* Matérias: chave, nome, cor fixa no gráfico (a cor acompanha a matéria em todas as telas). */
window.MATERIAS = {
  eng:{cor:"#9887ef", n:"Engenharia de Software", s:"Processo, arquitetura, APIs, DevOps e código"},
  por:{cor:"#338ced", n:"Língua Portuguesa", s:"Ortografia, interpretação, sintaxe, pontuação e reescrita"},
  inf:{c:"Infra", cor:"#e76624", n:"Infraestrutura e Nuvem", s:"Redes, Linux, contêineres, nuvem e observabilidade"},
  dad:{c:"IA e dados", cor:"#00a888", n:"Ciência de Dados e IA", s:"Aprendizado de máquina, LLM, MLOps e big data"},
  log:{c:"Lógica", cor:"#0aac23", n:"Lógica, Matemática e Estatística", s:"Proposições, contagem, probabilidade e medidas"},
  eco:{c:"Economia", cor:"#d28e05", n:"Micro e Macroeconomia", s:"Oferta e demanda, PIB, inflação e política monetária"},
  seg:{c:"Segurança", cor:"#eb6263", n:"Segurança e LGPD", s:"Identidade, ataques, defesa, normas e proteção de dados"},
  adm:{c:"Direito", cor:"#e24d8b", n:"Direito Administrativo", s:"Atos, processo, improbidade, licitações e acesso à informação"},
  bd:{c:"Dados", cor:"#2aa5b8", n:"Banco de Dados", s:"Modelagem, SQL, SQL procedural, transações e NoSQL"},
  ges:{c:"Gestão", cor:"#a08bb0", n:"Gestão e Governança de TI", s:"ITIL, contratação de TI, COBIT, PMBOK e BPMN"},
  est:{c:"Estatística", cor:"#e0457b", n:"Estatística e Econometria", s:"Inferência, regressão, séries, sobrevivência e causa"},
  viz:{c:"Análise", cor:"#0f9f7a", n:"Análise e Visualização", s:"Análise exploratória, gráficos, Power BI e comunicação"},
  dec:{c:"Decisão", cor:"#a08bb0", n:"Decisão e Setor Público", s:"Cenários, otimização, políticas públicas e contexto do BC"},
  con:{cor:"#e24d8b", n:"Direito Constitucional", s:"Direitos fundamentais, Estado e saúde"},
  leg:{n:"Legislação de conselhos", s:"", fora:true},
  ing:{c:"Inglês", cor:"#d28e05", n:"Língua Inglesa", s:"Leitura, inferência e vocabulário"},
  ati:{n:"Atualidades e informática básica", s:"", fora:true},
  out:{n:"Outras áreas", s:"", fora:true}
};
window.TOPICOS = [];
window.T = function(id,m,t,c,p,d,h,pg,f,q){ window.TOPICOS.push({id:id,m:m,t:t,c:c,p:p,d:d,h:h,pg:pg,f:f,q:q}); };
