/* CONCURSOS DE TI PREVISTOS. Conferido em 28/12/2026. Datas em AAAA-MM-DD.
   recife: "sim", "previsto", "sim na última" ou "não encontrado". */
window.PREVISTOS = {
 verificadoEm: "2026-12-28",
 perto: [
  {n:"Banco Central", sig:"BC", alvo:"Seu objetivo principal", cor:"#bd93f9", situacao:"Edital publicado em 28/12/2026", banca:"FGV", vagas:"Inteligência de Dados: 38 (Brasília 26, São Paulo 7, Rio 5). Segurança Cibernética: 15, em Brasília", requisito:"Nível superior em qualquer área", salario:"R$ 20.000,00", taxa:"R$ 100, pagar até 05/02/2027",
   recife:"sim", recifeT:"Prova em todas as capitais.", rota:"#/bacen",
   fonte:"https://conhecimento.fgv.br/concursos/bcb26",
   datas:[["2027-01-04","Abrem as inscrições, às 16h"],["2027-02-04","Último dia de inscrição, até 18h"],["2027-02-05","Último dia para pagar"],["2027-04-05","Sai o local de prova"],["2027-04-11","Prova"]]},
  {n:"ANPD", sig:"AN", alvo:"Sugestão de segundo concurso", cor:"#8be9fd", situacao:"Inscrições abertas até 25/01/2027", banca:"Cebraspe", vagas:"Dados e Regulação: 10. Tecnologia da Informação: 5", requisito:"Dados e Regulação: graduação em qualquer área. TI: só os cursos listados no edital, como bacharelado em Computação ou Sistemas de Informação, ou licenciatura em Computação", salario:"R$ 17.726,42", taxa:"R$ 160, pagar até 19/02/2027",
   recife:"sim", recifeT:"Prova nas 27 capitais.", 
   fonte:"https://cdn.cebraspe.org.br/concursos/anpd_26/arquivos/377D9A2E4AD60C674546E6DD5AA50A1989AFE4FCADDB7868CEB38F4B39233F02.pdf",
   datas:[["2026-12-28","Abrem as inscrições"],["2027-01-25","Último dia de inscrição"],["2027-04-18","Prova"]]}
 ],
 // sem autorização. rec: 1 teve prova em Recife na última, 2 provável, 0 não encontrado
 semData: [
  {n:"Tesouro Nacional, áreas de TI",sit:"Pedido de 120 vagas para 2027.",sal:"R$ 18.033,52 no pedido",prova:"Última em 2024, da FGV, nas 27 capitais. Taxa de R$ 160",req:"Em 2024, qualquer graduação",rec:1,f:["https://folha.qconcursos.com/n/concurso-stn-pedido-2027","https://blog.grancursosonline.com.br/concurso-stn/"]},
  {n:"Senado, Analista de Informática Legislativa",sit:"O orçamento de 2027 prevê 50 vagas para todo o Senado. O concurso atual vale até junho de 2027.",sal:"R$ 25.897,76",prova:"Última em 2022, da FGV, nas capitais. Taxa de R$ 73",req:"Não confirmado",rec:1,f:["https://concursos.estrategia.com/portal/concurso-senado-federal/"]},
  {n:"ANS, Especialista em Regulação",sit:"Pedido de 174 vagas no cargo, sem área própria de TI.",sal:"R$ 17.726,42",prova:"Última no CNU de 2024, da Cesgranrio. Taxa de R$ 90",req:"Qualquer graduação",rec:2,f:["https://folha.qconcursos.com/n/concursos-agencias-reguladoras","https://blog.grancursosonline.com.br/concurso-ans/"]},
  {n:"CNU 3",sit:"Ainda não confirmado.",sal:"Depende do órgão",prova:"Em 2025, teve 72 locais em Pernambuco. Taxa de R$ 70",req:"Depende do cargo",rec:2,f:["https://www.gov.br/gestao/pt-br/concursonacional/cpnu-2/informacoes-gerais/presskit_cpnu2.pdf"]},
  {n:"Polícia Federal, Perito em Informática Forense",sit:"Só expectativa.",sal:"R$ 27.831,70",prova:"Última em 2025. Cidade de prova não encontrada",req:"Em 2025, uma lista de cursos de TI",rec:0,f:["https://blog.grancursosonline.com.br/concurso-policia-federal/"]}
 ],
 fora: [
  ["COFEN","As provas são só no Distrito Federal","https://www.cofen.gov.br/wp-content/uploads/2026/11/Edital-01-2026-Concurso-Cofen.pdf"],
  ["TRT 23 (MT)","Provas em Cuiabá, em 16/05/2027","https://www.direcaoconcursos.com.br/noticias/edital-concurso-trt-mt-publicado"],
  ["TCU","Em 2025, as provas foram em Brasília","https://www.direcaoconcursos.com.br/noticias/concurso-tcu-auditor-ti-edital-publicado-2025"],
  ["Sefaz BA","Em 2019, as provas foram em Salvador","https://www.acheconcursos.com.br/concursos-bahia/concurso-sefaz-ba-2019-edital-e-inscricao"],
  ["Receita Federal","Tem prova nas capitais em 21/03/2027, mas sem área de TI","https://www.direcaoconcursos.com.br/noticias/edital-concurso-receita-federal-publicado"],
  ["Banestes","As inscrições acabaram em 11/12/2026","https://www.direcaoconcursos.com.br/noticias/edital-concurso-banestes-publicado-2026"],
  ["Dataprev","A prova já foi aplicada, em 11/10/2026","https://www.direcaoconcursos.com.br/noticias/edital-concurso-dataprev-publicado"],
  ["CRC PE","Salário inicial de R$ 4.908,39","https://www.direcaoconcursos.com.br/noticias/edital-concurso-crc-pe-publicado"],
  ["TRF 5","Previsto só para Técnico de TI, com R$ 9.776,71 no total","https://blog.grancursosonline.com.br/concurso-trf-5-edital-publicado-2024/"],
  ["Tribunais federais, Analista de TI","Total de R$ 16.040,88, mas com vencimento básico de R$ 6.683,70",""],
  ["Banco do Nordeste, URB e EMLURB Recife, TJ ES","Salário inicial abaixo de R$ 15 mil",""],
  ["CGU","A prova já foi aplicada, em 13/12/2026","https://blog.grancursosonline.com.br/concurso-cgu/"],
  ["Abin","O pedido de concurso foi negado","https://blog.grancursosonline.com.br/concurso-abin/"]
 ]
};
