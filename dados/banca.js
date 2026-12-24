/* COMO A BANCA MONTA AS QUESTÕES.
   fmt: formato de cada questão de TI das provas da FGV, a partir da leitura dos cadernos. [primeira, última, {formato: questões}]. O que não está listado é pergunta direta.
        neg marca as que pedem a alternativa errada. Uma questão tem um formato só, e neg pode somar a qualquer um.
   erro: por que cada item falso do Cebraspe é falso. Itens sem motivo claro ficaram de fora.
   As duas classificações são nossas e aproximadas. Nenhum enunciado foi copiado. */
window.BANCA={
fmt:{
 dataprev26:[33,70,{caso:"36-37,39,41,50,54-55",cod:"47,51,59,61",itens:"33,40,44,48,67-68,70",vf:"35,43",par:"62",conta:"63-64",neg:"58"}],
 tcepe26:[45,76,{caso:"47-48,52,57-59,65-66,68-69,75",cod:"71",itens:"50-51,62,76",par:"70,72-74",conta:"46"}],
 tcerr25:[57,80,{caso:"72,74-75",cod:"70",itens:"57,59-60,76,79-80",vf:"69",par:"63,78"}],
 stninf24:[1,70,{caso:"6-7,23",cod:"15,36-38,41,44,47-48,50,56,62-63",itens:"24-25,31,33-34,39,43,49",vf:"30,35",conta:"8,52",neg:"20"}],
 stntd24:[1,70,{caso:"12,14,45,49,65",cod:"56-59,62",itens:"19,23-24,41,47-48,54-55,68-69",vf:"2,4,6,8,11,18,25,44,53",par:"5,22,52",conta:"63",neg:"61"}],
 dtpdev24:[41,70,{caso:"45,53-54,61,68-69",cod:"49",itens:"52,57",neg:"56,61,67"}],
 dtpseg24:[41,70,{caso:"47,50,52-58,60,62-70",neg:"42,46,59"}],
 dtparq24:[41,70,{caso:"54-57,64-67",cod:"47-51,69",itens:"53",par:"70",neg:"42,59"}],
 dtpint24:[51,70,{caso:"56",cod:"57,63-65,70",conta:"62"}],
 niteroi24:[41,80,{caso:"64,73,77",itens:"41,43,46,56-57,67,71,75",vf:"55,58,80",par:"44,63,66",conta:"42,59,78"}],
 trf124:[41,76,{caso:"41,43,49,61-62,69,71,74-75"}],
 tjap24:[41,80,{caso:"58,61,63-64,66-67,71,73-76,80",cod:"41-47,49-50,52,59,65,79",conta:"53"}],
 dpers23:[41,70,{caso:"41-42,44-46,56-57,61,64-65,68,70",cod:"47-48,50-51,54-55",itens:"52",conta:"43"}],
 tjdft22:[26,60,{caso:"33-35,38,44,47-50,53-57",cod:"26,32",itens:"27-28,30-31",conta:"37,46"}],
 tceto22:[36,70,{caso:"51-53,62-64,70",cod:"40-45",conta:"65",neg:"50"}],
 tjro21:[31,65,{caso:"50,56,58,62-63,65",cod:"31,36-38,40",itens:"32",par:"41",conta:"35,64",neg:"47"}],
 banestes21:[36,60,{caso:"38,57-60",cod:"39,44,47-51,53-56",par:"52",conta:"43",neg:"41"}],
 alero18:[41,80,{caso:"78-79",cod:"45,50-52,59-60,62-63,66,68",itens:"49,54,65,70,72-73",vf:"44",par:"46,77",conta:"64",neg:"55,62"}],
 mpeal18:[31,80,{caso:"33-34,73",cod:"38,43,45,48-49,53-56,58-65,68,72,77-78",itens:"40,46,69",conta:"76",neg:"66,68"}]
},
nf:{direta:["Pergunta direta","Um conceito, uma definição, uma sigla."],caso:["Caso com personagem","Uma empresa ou pessoa com um problema, e o conceito que resolve."],cod:["Código ou SQL para ler","Diga o que sai, ou o que falta."],itens:["Afirmativas I, II e III","Diga quais estão certas."],vf:["Sequência de V e F","Marque cada frase e ache a ordem."],par:["Associar colunas","Ligue o nome à descrição."],conta:["Conta","Sub-rede, base numérica, métrica."]},
erro:{
 bacen24:{troca:"51,60,65,70,72,79,83,87,89,91-93,96,98,106,108,112,115,117",inv:"54,58,81",extra:"71,103",nega:"64,109",conta:"94"},
 dtp23:{troca:"55,61,70-71,83,87,91,94,96,99,114-115",abs:"51,77,105,107,116",inv:"73",extra:"65,68,78,102,111",nega:"52,69,76,82,93,101,108"},
 serpro23:{troca:"51,62,68,84,100-101,103-104,113,115",abs:"53,69,95,112,118-119",extra:"55-56,70,97",nega:"57,65,85-86,109",conta:"81-82"}
},
ne:{troca:["Troca de conceito","O nome é de uma coisa e a descrição é de outra, quase sempre vizinha."],nega:["Nega o que é verdade","Diz que algo não existe, não serve ou não é preciso."],extra:["Parte falsa acrescentada","A frase começa certa e ganha um trecho falso."],abs:["Palavra absoluta","Só, sempre, nunca, qualquer, garante, sem risco."],inv:["Relação invertida","A ordem ou o papel de cada lado está trocado."],conta:["Conta ou comando errado","O resultado ou a sintaxe não bate."]},
/* padrões: [título, como aparece, como se defender, [[prova, questão, o que ela faz]]] */
fgv:[
 ["A história é longa e a pergunta é curta","A FGV põe uma empresa e um personagem, e no fim pede só o nome do conceito.","Leia a última linha primeiro. Depois volte à história procurando a palavra que decide, como \"sem reescrever\", \"aprovação manual\" ou \"terceiro de confiança\".",[["trf124",62,"descreve o que a organização fez com um risco e pede a opção de tratamento"],["dtpseg24",54,"conta um ataque e pede a categoria do STRIDE"],["tcepe26",68,"diferencia entrega e implantação contínua por um detalhe da história"]]],
 ["As alternativas são vizinhas","As cinco opções vêm da mesma família. Saber mais ou menos não basta: é preciso saber a diferença entre as duas finalistas.","Estude em pares. A parte \"O que a banca confunde\" de cada aula serve para isso. Na prova, escreva em três palavras o que separa as duas que sobraram.",[["tjdft22",35,"esconder uma mensagem não é o mesmo que cifrar"],["dtpseg24",44,"dois protocolos de gerência de rede parecidos"],["dtparq24",55,"o que é infraestrutura como código e o que é só um script"]]],
 ["I, II e III","Três frases, e basta errar uma para perder a questão.","Comece pela afirmativa de que você tem certeza e corte alternativas. Muitas vezes, duas certezas já resolvem.",[["tcerr25",57,"modelos de desenvolvimento de software"],["stntd24",48,"elicitação, histórias de usuário e MVP"],["niteroi24",71,"princípios do COBIT 2019"]]],
 ["Código curto para executar de cabeça","Poucas linhas de Python, Java, JavaScript ou SQL, com um detalhe que muda a saída: índice, escopo, NULL ou tipo.","Faça a tabela de variáveis no papel, linha por linha. Em SQL, desenhe as linhas que sobram depois do JOIN e só então aplique o WHERE.",[["tjap24",45,"índice negativo em lista Python"],["banestes21",51,"comparação com NULL"],["mpeal18",56,"divisão por zero em JavaScript não gera exceção"]]],
 ["V e F em sequência","A alternativa é uma ordem, como V, F, V. Uma dúvida só costuma deixar duas opções.","Resolva as frases fáceis e elimine. Não releia as que já marcou com certeza.",[["stntd24",8,"tipos de inteligência artificial"],["dataprev26",43,"SSO e OAuth"],["niteroi24",80,"árvores de decisão"]]],
 ["Norma pelo artigo","Em prova federal, a FGV cobra instrução normativa, decreto e norma ISO com detalhe.","Quando o edital sair, liste as normas citadas pelo número e leia cada uma. É ponto de quem leu.",[["stninf24",31,"contratação de TI no governo federal"],["stntd24",40,"finalidade do sistema federal de TI"],["trf124",57,"classificação da informação na ISO 27002"]]],
 ["Português é sentido, não decoreba","A FGV pergunta o efeito de uma troca, o tipo de argumento e o que se pode concluir.","Teste cada alternativa dentro da frase e veja se o sentido muda. Treine reescrita e conectivos.",[["tjap24",18,"relação lógica entre dois trechos"],["banestes21",11,"\"ou\" com valor de soma"],["trf124",3,"argumento com generalização exagerada"]]]
],
ceb:[
 ["O nome de um, a definição do outro","A descrição está perfeita, só que é do conceito vizinho.","Leia a descrição, diga de que conceito ela é e só depois confira o nome que está na frase.",[["bacen24",91,"padrão de projeto trocado por outro"],["bacen24",108,"failover e failback"],["serpro23",113,"suporte e confiança em regras de associação"]]],
 ["Tudo certo até a vírgula","A primeira parte é verdadeira e baixa a sua guarda. O erro está no fim.","Divida o item em pedaços e julgue cada um. Um pedaço falso derruba o item todo.",[["dtp23",65,"critério de desempenho no meio dos requisitos funcionais"],["bacen24",103,"HTTP com uma função que é de outro protocolo"],["serpro23",97,"padrões de criação com outros no meio"]]],
 ["A palavra que não deixa saída","Somente, sempre, qualquer, garante. O conceito está certo, mas o alcance é grande demais.","Procure uma exceção. Achou uma, o item é errado. Mas cuidado: há item certo com palavra absoluta, quando a própria definição é absoluta.",[["serpro23",118,"big data só pelo volume"],["serpro23",119,"ganho perfeito com mais processadores"],["dtp23",107,"ferramentas de big data e bancos relacionais"]]],
 ["Os papéis trocados","Treino e teste, antes e depois, quem chama e quem responde.","Desenhe uma seta no rascunho: quem faz o quê, para quem e em que ordem.",[["bacen24",54,"partes de treino e de teste na validação cruzada"],["bacen24",81,"a ordem entre teste e código no TDD"]]],
 ["A negação que passa batida","A frase nega algo que existe ou diz que algo é dispensável.","Tire o \"não\" e leia de novo. Se a frase positiva é verdadeira, a do item é falsa.",[["bacen24",109,"vantagem apresentada como desvantagem"],["serpro23",85,"armazenamento de eventos no Kafka"],["dtp23",101,"o que a terceira forma normal admite"]]]
],
/* detector de pegadinhas: [frase, tipo, explicação, tópico]. Frases nossas. Tipo: 0 certa, 1 troca, 2 absoluta, 3 invertida, 4 parte falsa. Novas só no fim. */
tipos:["Está certa","Troca de conceito","Palavra absoluta","Relação invertida","Parte falsa acrescentada"],
det:[
 ["A assinatura digital é feita com a chave privada do remetente e conferida com a chave pública dele.",0,"É isso mesmo: só o dono da chave privada assina, e qualquer um confere com a pública.","seg-cri"],
 ["Para mandar uma mensagem que só o destinatário leia, o remetente cifra com a chave privada do destinatário, que decifra com a pública.",3,"É o contrário: cifra com a pública do destinatário, e ele decifra com a privada.","seg-cri"],
 ["A função de hash transforma o texto em um valor que, com a chave correta, volta ao texto original.",1,"Isso descreve a cifra. O hash não tem volta nem chave de volta.","seg-cri"],
 ["O uso de HTTPS garante que qualquer site acessado é honesto.",2,"HTTPS protege o tráfego e autentica o domínio. Um site de golpe também pode ter certificado.","seg-cri"],
 ["O OAuth 2.0 é um protocolo de autenticação que informa quem é o usuário por meio do ID Token.",1,"ID Token é do OpenID Connect. O OAuth 2.0 trata de autorização.","seg-iam"],
 ["Usar senha e pergunta secreta é usar dois fatores de tipos diferentes, porque são duas informações.",4,"As duas são algo que a pessoa sabe. São duas etapas do mesmo fator.","seg-iam"],
 ["No SAML, o provedor de identidade autentica o usuário e o provedor de serviço confia na asserção recebida.",0,"Esses são os papéis: o IdP autentica e emite a asserção, e o SP a aceita.","seg-iam"],
 ["Consultas parametrizadas reduzem o risco de injeção de SQL porque separam o comando dos dados.",0,"O valor enviado nunca é lido como parte do comando.","seg-owa"],
 ["No XSS, o código malicioso roda no servidor de banco de dados da vítima.",1,"No XSS, o script roda no navegador. O que atinge o banco é a injeção de SQL.","seg-owa"],
 ["A ISO 27001 traz os requisitos do sistema de gestão, e a 27002 orienta a implantação dos controles.",0,"A 27001 é a certificável. A 27002 é o guia.","seg-nor"],
 ["Contratar um seguro contra incidentes é um exemplo de evitar o risco.",1,"Seguro é compartilhar ou transferir. Evitar é desistir da atividade que gera o risco.","seg-nor"],
 ["Pela LGPD, todo tratamento de dados pessoais depende do consentimento do titular.",2,"O consentimento é uma das bases legais. Há outras, como cumprir obrigação legal.","seg-lgpd"],
 ["Na LGPD, o operador decide sobre o tratamento, e o controlador executa em nome dele.",3,"É o contrário: o controlador decide, e o operador executa.","seg-lgpd"],
 ["Dado anonimizado deixa de ser pessoal, salvo se for possível reverter o processo com esforço razoável.",0,"É a regra da LGPD: vale enquanto a reversão não for possível com meios razoáveis.","seg-lgpd"],
 ["No TDD, escreve-se o código, depois o teste que o confirma e, por fim, refatora-se.",3,"O teste vem primeiro, e falha. Depois vêm o código e a refatoração.","eng-test"],
 ["Teste de regressão verifica se uma mudança quebrou o que já funcionava.",0,"Essa é a finalidade dele.","eng-test"],
 ["Na entrega contínua, toda mudança aprovada nos testes vai para a produção sem ação humana.",1,"Isso é implantação contínua. Na entrega contínua, a versão fica pronta e alguém decide publicar.","eng-devops"],
 ["O comando git fetch baixa as novidades do repositório remoto e as une ao ramo atual.",4,"O fetch só baixa. Quem baixa e une é o git pull.","eng-devops"],
 ["O padrão Observer avisa os interessados quando o estado de um objeto muda.",0,"É a definição do Observer.","eng-gof"],
 ["O Decorator oferece uma interface simples para um conjunto complexo de classes.",1,"Essa é a Facade. O Decorator acrescenta responsabilidades a um objeto.","eng-gof"],
 ["No Scrum, o Product Owner ordena o Product Backlog e define as tarefas diárias de cada desenvolvedor.",4,"A primeira parte está certa. Quem organiza o trabalho da Sprint são os próprios desenvolvedores.","eng-agil"],
 ["O limite de trabalho em andamento do Kanban ajuda a mostrar gargalos.",0,"Com limite, a fila cresce onde o fluxo trava, e o time enxerga.","eng-agil"],
 ["Microsserviços sempre são mais rápidos que um sistema monolítico.",2,"Chamadas pela rede podem até deixar mais lento. O ganho é de independência e de escala por parte.","eng-arq"],
 ["PUT é idempotente: repetir a mesma requisição deixa o recurso no mesmo estado.",0,"Idempotente é isso: repetir não muda o resultado final.","eng-api"],
 ["O código HTTP 401 indica falha de autenticação, e o 403, que o acesso foi negado mesmo com o usuário identificado.",0,"401 pede credencial válida. 403 diz que a pessoa não tem permissão.","eng-api"],
 ["Requisito não funcional descreve uma função que o sistema deve executar, como emitir boleto.",1,"Emitir boleto é requisito funcional. O não funcional trata de qualidade, como tempo de resposta.","eng-req"],
 ["No Kubernetes, o kubelet escolhe em qual nó cada Pod vai rodar.",1,"Quem escolhe é o kube-scheduler. O kubelet cuida dos Pods dentro do nó.","inf-k8s"],
 ["Um contêiner compartilha o kernel do hospedeiro, e uma máquina virtual tem o próprio sistema operacional.",0,"Essa é a diferença principal entre os dois.","inf-k8s"],
 ["No IaaS, o provedor cuida do sistema operacional, do banco e da aplicação do cliente.",1,"Isso está mais perto do SaaS. No IaaS, o cliente cuida do sistema operacional para cima.","inf-nuv"],
 ["RAID 1 espelha os dados e, por isso, dispensa backup.",4,"Espelha, sim. Mas apagar um arquivo apaga nas duas cópias, então backup continua necessário.","inf-ha"],
 ["O RPO indica quanto tempo o serviço pode ficar parado, e o RTO, quanto dado se pode perder.",3,"Está trocado: RPO é o dado que se aceita perder, e RTO, o tempo para voltar.","inf-ha"],
 ["O UDP não confirma a entrega, o que o torna útil quando a rapidez importa mais que a perda de um pacote.",0,"Por isso aparece em voz e vídeo ao vivo e em consultas de DNS.","inf-osi"],
 ["No aprendizado supervisionado, o modelo descobre grupos sem receber exemplos rotulados.",1,"Isso é agrupamento, não supervisionado. O supervisionado aprende com rótulos.","dad-ml"],
 ["Um modelo com ótimo resultado no treino e ruim no teste sofre de sobreajuste.",0,"Ele decorou o treino e não generaliza.","dad-ml"],
 ["Precisão é a parte dos casos positivos reais que o modelo encontrou.",1,"Essa é a revocação. Precisão é quanto do que ele apontou como positivo era mesmo positivo.","dad-met"],
 ["O uso de RAG elimina qualquer resposta inventada por um modelo de linguagem.",2,"Reduz o problema ao dar documentos de apoio, mas o modelo ainda pode errar.","dad-llm"],
 ["No ELT, os dados são transformados antes de serem carregados no destino.",3,"Essa é a ordem do ETL. No ELT, carrega primeiro e transforma no destino.","dad-big"],
 ["A chave estrangeira pode aceitar nulo, se a coluna não tiver a restrição NOT NULL.",0,"Nulo ali significa que não há ligação, e isso é permitido.","bd-mod"],
 ["Em SQL, a condição coluna = NULL retorna as linhas em que a coluna está vazia.",4,"Comparar com = NULL dá desconhecido e não traz linha. O certo é IS NULL.","bd-sql"],
 ["O HAVING filtra as linhas antes do agrupamento, e o WHERE filtra os grupos.",3,"É o contrário: WHERE filtra linhas antes, e HAVING filtra grupos depois.","bd-sql"],
 ["Criar um índice sempre melhora o desempenho do banco.",2,"Acelera leituras, mas cada gravação precisa atualizar o índice.","bd-tra"],
 ["No ITIL 4, um problema é a causa, conhecida ou não, de um ou mais incidentes.",0,"Incidente é a interrupção. Problema é o que está por trás.","ges-iti"],
 ["No COBIT 2019, a gestão avalia, dirige e monitora, e a governança planeja, constrói e executa.",3,"Está trocado: avaliar, dirigir e monitorar é da governança.","ges-cob"],
 ["Quando o Copom sobe a Selic para conter a inflação, o crédito tende a ficar mais caro.",0,"Juro maior encarece o crédito e segura o consumo.","eco-mon"]
],
/* do básico ao avançado: ordem de estudo em cada matéria */
niveis:{
 eng:[["eng-req","eng-uml","eng-agil","eng-web"],["eng-api","eng-front","eng-cod","eng-test","eng-gof"],["eng-arq","eng-devops","eng-srv","eng-ux"]],
 inf:[["inf-osi","inf-lin"],["inf-red","inf-nuv","inf-ha"],["inf-k8s","inf-obs"]],
 dad:[["dad-big","dad-ml"],["dad-met","dad-llm"],["dad-mlo"]],
 seg:[["seg-cri","seg-lgpd"],["seg-iam","seg-owa"],["seg-nor"]],
 bd:[["bd-mod"],["bd-sql"],["bd-tra","bd-nos"]],
 ges:[["ges-pmb","ges-bpm"],["ges-iti"],["ges-cob"]],
 por:[["por-sin","por-pon"],["por-coe","por-int"],["por-red"]],
 log:[["log-pro","log-mat"],["log-com","log-est"],["log-var"]],
 eco:[["eco-mic"],["eco-mer","eco-pib"],["eco-mon"]],
 ing:[["ing-gra"],["ing-lei"],[]],
 adm:[["adm-ato"],["adm-pro","adm-lai","adm-811"],["adm-imp","adm-lic","adm-ant"]],
 con:[["con-dir"],["con-est"],["con-sau"]]
}};
