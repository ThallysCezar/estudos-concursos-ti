/* FATOS DOS CONCURSOS. É o arquivo a atualizar quando sair edital, data ou retificação.
   Datas no formato AAAA-MM-DD. Depois de editar, recarregue a página. */
window.CONCURSOS = {
  bacen: {
    nome: "BACEN", completo: "Banco Central do Brasil", cargo: "Analista, área de Tecnologia da Informação",
    papel: "Objetivo principal", cor: "var(--purple)",
    editalPublicado: false,              // mude para true quando o edital sair
    verificadoEm: "2026-12-23",          // última vez que alguém conferiu a situação
    prova: null,                         // ex.: "2027-05-16"
    inscricaoAte: null, taxa: "R$ 150,00 em 2024 (referência)",
    banca: "FGV (contratada). A prova de 2024 foi do Cebraspe.",
    situacao: "O edital novo ainda não tinha sido publicado na última verificação. O Banco Central prevê a publicação até 30/12/2026.",
    aviso: "Tudo o que aparece aqui sobre formato, pesos e disciplinas vem do edital de 2024, do Cebraspe. A banca agora é a FGV: o formato e os pesos podem mudar.",
    formato: [
      ["Objetiva de 2024", "120 itens de certo ou errado: 50 básicos e 70 específicos"],
      ["Pontuação de 2024", "Acerto vale 1 ponto, erro desconta 0,5 e item em branco vale 0"],
      ["Duração em 2024", "Objetiva de 3h30 pela manhã e discursivas de 4 horas à tarde"],
      ["Mínimos de 2024", "10 pontos nos básicos, 21 nos específicos e 36 no total"],
      ["Discursivas de 2024", "Dissertação de atualidades (30 pontos) e situação-problema de TI (50 pontos), com mínimo de 40 dos 80"],
      ["Concorrência de 2024", "13.979 inscritos em TI para 50 vagas"],
      ["O que esperar da FGV", "Suposição, pelas provas recentes de TI: múltipla escolha com 5 alternativas"]
    ],
    // pesos: itens por disciplina no edital de 2024
    pesos: {por:25, eng:24, inf:17, dad:14, log:10, eco:10, seg:7, adm:5, bd:4, ges:4},
    pesoFonte: "Edital nº 1 BCB, 2024",
    // cidade de prova. Atualize quando o edital novo sair.
    local: "O Banco Central informou que a prova será nas capitais, o que inclui Recife. Falta o edital novo confirmar. Em 2024 também foi assim (item 1.3 do edital), e o trabalho era em Brasília.",
    regra: {certo:1, erro:-0.5, tipo:"CE"},
    links: [
      ["Situação do concurso (Estratégia)", "https://concursos.estrategia.com/portal/concurso-bacen/"],
      ["Situação do concurso (Gran)", "https://blog.grancursosonline.com.br/concurso-bacen/"],
      ["Contrato com a FGV (Direção)", "https://www.direcaoconcursos.com.br/noticias/concurso-bacen-contrato-fgv"],
      ["Provas nas capitais (Degrau Cultural)", "https://degraucultural.com.br/noticia/concurso-bacen-provas-serao-aplicadas-em-todas-as-capitais"],
      ["Edital de 2024", "https://www.bcb.gov.br/content/acessoinformacao/analista_2024/Edital-n-1-de-Abertura-do-concurso.pdf"]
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
  con:{cor:"#e24d8b", n:"Direito Constitucional", s:"Direitos fundamentais, Estado e saúde"},
  leg:{n:"Legislação de conselhos", s:"", fora:true},
  ing:{cor:"#d28e05", n:"Língua Inglesa", s:"Leitura de texto técnico"},
  ati:{n:"Atualidades e informática básica", s:"", fora:true},
  out:{n:"Outras áreas", s:"", fora:true}
};
window.TOPICOS = [];
window.T = function(id,m,t,c,p,d,h,pg,f,q){ window.TOPICOS.push({id:id,m:m,t:t,c:c,p:p,d:d,h:h,pg:pg,f:f,q:q}); };
