/* Aulas de Infraestrutura e de Segurança. Formato em figuras.js. */
(function(){var F=Fg,c=F.c,s=F.s,t=F.t,p=F.p,ar=F.ar,o=F.o,bd=F.bd,fig=F.fig;

A("inf-k8s",{
fig:[fig(258,"Quem fala com quem. Tudo passa pelo apiserver, e só ele conversa com o etcd.",
  c(4,4,352,104,"",""),t(180,18,"Plano de controle: decide","n"),c(10,32,90,34,"scheduler",""),c(10,70,90,34,"controladores",""),c(142,42,86,46,"kube-\napiserver","a"),bd(282,38,64,52,"etcd","g"),
  s(100,49,142,58),s(100,87,142,74),s(228,65,282,65,"","g"),
  s(170,150,170,88,"","o"),t(178,124,"kubelet busca as tarefas","i"),
  c(4,132,352,122,"",""),t(290,146,"Nó: executa","n"),c(130,152,86,32,"kubelet","o"),s(173,184,173,204),c(120,206,106,36,"containerd\nou CRI-O",""),
  c(12,170,92,72,"",""),t(58,184,"Pod"),c(18,196,38,34,"app","a"),c(60,196,38,34,"log","a"),s(120,224,104,224),c(256,196,88,46,"kube-proxy\nrede",""))],
porque:`<p>Contêiner resolve "na minha máquina funciona": leva junto tudo de que o programa precisa. Kubernetes resolve o problema seguinte: <b>quem cuida de trezentos contêineres às três da manhã?</b></p>
<ul><li><b>Por que contêiner é leve?</b> Ele não tem sistema operacional próprio. É um processo comum, com a visão limitada por namespaces e o consumo limitado por cgroups.</li>
<li><b>Por que declarar em vez de mandar?</b> Você escreve "quero 3 cópias". Se uma morre, há 2, e o controlador cria outra. Ninguém precisou dar a ordem de novo.</li>
<li><b>Por que existe o Pod?</b> Às vezes, dois contêineres precisam viver colados, com a mesma rede e o mesmo disco. O Pod é essa moradia comum.</li>
<li><b>Por que existe o Service?</b> O Pod nasce e morre, e o IP muda. O Service é o endereço que não muda.</li></ul>`,
ex:{t:`<p>Um Deployment pede 4 réplicas. A CPU média está em 90%, e o HPA tem alvo de 60%, mínimo 2 e máximo 10. Quantas réplicas ele vai pedir? E se não couber nos nós?</p>`,
p:["<b>Fórmula do HPA.</b> Réplicas desejadas = réplicas atuais × métrica atual ÷ alvo, arredondando para cima.",
"<b>Conta.</b> 4 × 90 ÷ 60 = 6.",
"<b>Limites.</b> 6 está entre 2 e 10. O HPA muda o número de réplicas para 6.",
"<b>Quem cria?</b> O controlador nota que faltam 2 Pods e os cria no papel. Eles ficam <b>Pending</b>.",
"<b>Quem escolhe o lugar?</b> O scheduler, um nó para cada Pod, olhando os <code>requests</code>.",
"<b>E se não couber?</b> Os Pods continuam Pending. O Cluster Autoscaler vê isso e pede um nó novo ao provedor."],
r:"6 réplicas. HPA decide a quantidade, scheduler decide o lugar e Cluster Autoscaler cuida dos nós."},
conf:[["scheduler","HPA","O scheduler escolhe <b>onde</b>. O HPA escolhe <b>quantos</b>."],
["Service","Deployment","Deployment cria e mantém Pods. Service dá endereço a eles. Num YAML, leia o campo <code>kind</code>."],
["Imagem","Contêiner","Imagem é o molde parado e em camadas. Contêiner é a imagem rodando."],
["Liveness","Readiness","Liveness falhou: reinicia. Readiness falhou: para de receber tráfego e continua vivo."]],
casos:`<ul><li><b>Kubernetes sem Docker.</b> Funciona. Ele fala com o runtime pela interface CRI, e containerd e CRI-O bastam. As imagens feitas com Docker continuam valendo, porque seguem o padrão OCI.</li>
<li><b>Pod "sempre em um nó".</b> Certo. O nó pode ser máquina física ou virtual.</li>
<li><b>Secret não é cofre.</b> Por padrão, o valor vai em Base64, que é codificação, e não cifra. A cifra no etcd precisa ser ligada.</li></ul>`,
reais:[["bacen24","96","Mostrava um YAML com tipo Service e dizia que ele criava os Pods. Quem cria é o Deployment. Errado."],
["bacen24","98","Dava ao scheduler a tarefa de aumentar e reduzir Pods. É do HPA. Errado."],
["bacen24","82 e 99","Pod roda em um nó. Kubernetes opera sem Docker. Certos."],
["stninf24","67 e 68","cgroups limitam CPU e memória. O scheduler escolhe o nó de Pods ainda sem lugar."],
["tcepe26","60","Máquina virtual tem sistema completo. Contêiner divide o kernel."]],
fon:[["Versões mantidas do Kubernetes","https://kubernetes.io/releases/","A mais nova é a 1.38, de dezembro de 2026"]],
lig:["inf-nuv","eng-arq","inf-obs"]});

A("inf-obs",{
fig:[fig(214,"O caminho de um problema. A métrica avisa, o rastro aponta onde, o log diz por quê.",
  c(6,20,92,48,"aplicação\n/metrics","a"),s(134,44,98,44,"","g"),c(134,20,92,48,"Prometheus\nbusca (pull)","g"),s(226,44,262,44),c(262,20,92,48,"Grafana\npainel","o"),
  s(180,68,180,96),c(134,98,92,34,"Alertmanager","b"),
  c(6,156,104,42,"1. Métrica\nerros subiram","g"),s(110,177,128,177),c(128,156,104,42,"2. Rastro\nno pagamento","a"),s(232,177,250,177),c(250,156,104,42,"3. Log\nsenha expirou","o"))],
porque:`<p>Com um servidor, você entra nele e olha. Com duzentos que nascem e morrem, isso não existe. Duas ideias tomam o lugar: <b>descrever o ambiente em arquivo</b> e <b>fazer o sistema contar o que sente</b>.</p>
<ul><li><b>Por que infraestrutura em código?</b> Porque o arquivo pode ser revisado, comparado e refeito. A configuração feita à mão só existe na memória de quem fez.</li>
<li><b>Por que o Prometheus busca em vez de receber?</b> Porque, se a busca falha, ele já sabe que o alvo caiu. Quem espera receber não distingue silêncio de saúde.</li>
<li><b>Por que contador só sobe?</b> O valor absoluto não interessa. Interessa a velocidade: <code>rate()</code> calcula quanto subiu por segundo e lida com o reinício.</li>
<li><b>Por que percentil e não média?</b> Se 99 respostas levam 0,1 s e uma leva 10 s, a média é 0,2 s e parece ótima.</li></ul>`,
ex:{t:`<p>O SLO é de 99,9% de respostas corretas em 30 dias. O serviço recebe 10 milhões de requisições no período. Uma publicação ruim gerou 6.000 erros no dia 10. Pode publicar de novo?</p>`,
p:["<b>Orçamento de erro.</b> 0,1% de 10 milhões = 10.000 erros permitidos.",
"<b>Gasto.</b> 6.000, ou 60% do orçamento em um terço do mês.",
"<b>Sobra.</b> 4.000 erros para 20 dias.",
"<b>Decisão.</b> Dá para publicar, com cuidado: canary com 5% dos usuários e volta automática.",
"<b>Se o orçamento zerar.</b> A regra comum é parar novidades e trabalhar em estabilidade até o período virar."],
r:"Pode, com risco menor. O orçamento de erro transforma \"pode ou não pode\" em conta."},
conf:[["Counter","Gauge","Total de chamadas só cresce: counter. Memória em uso sobe e desce: gauge."],
["Terraform","Ansible","Terraform cria a infraestrutura e guarda o estado. Ansible configura o que já existe, sem agente."],
["SLO","SLA","SLO é meta interna. SLA é contrato, com consequência. O SLO costuma ser mais rígido."],
["Monitorar","Observar","Monitorar responde perguntas feitas antes. Observar permite fazer pergunta nova."]],
casos:`<ul><li><b>Tarefa que dura 5 segundos.</b> O Prometheus pode passar e não achá-la. Nesse caso, ela envia ao Pushgateway. É exceção, e não a regra.</li>
<li><b>Grafana guarda dados?</b> Em geral, não. Ele consulta fontes, transforma e mostra.</li>
<li><b>Alguém mudou o servidor à mão.</b> É o drift. O <code>terraform plan</code> mostra a diferença, e o <code>apply</code> desfaz a mudança manual.</li></ul>`,
reais:[["bacen24","97 e 100","Infraestrutura como código e as funções do Grafana. Certos."],
["bacen24","101","Dava ao gauge o papel do counter. O item foi anulado, mas a distinção é a primeira desta aula."],
["bacen24","102","APM captura rastros e taxa de erro, como as respostas 500. Certo."],
["stninf24","60 e 66","Vocabulário do Ansible (inventory, playbook, play, task, module) e ferramentas livres de monitoramento."]],
lig:["eng-devops","inf-k8s","inf-ha"]});

A("inf-ha",{
fig:[fig(212,"Quatro arranjos RAID. <b>A1</b> e <b>A2</b> são dados, <b>P</b> e <b>Q</b> são paridade. Risque um disco com o dedo e veja se dá para refazer.",
  t(44,14,"RAID 0","n"),c(10,24,32,60,"A1\nA3","a"),c(46,24,32,60,"A2\nA4","a"),t(44,102,"nada sobra","m"),
  t(134,14,"RAID 1","n"),c(100,24,32,60,"A1\nA2","a"),c(136,24,32,60,"A1\nA2","o"),t(134,102,"cópia","m"),
  t(268,14,"RAID 5","n"),c(200,24,42,60,"A1\nB1\nP","a"),c(247,24,42,60,"A2\nP\nC1","a"),c(294,24,42,60,"P\nB2\nC2","a"),t(268,102,"perde 1","m"),
  t(100,128,"RAID 10","n"),c(18,138,38,46,"A1","a"),c(58,138,38,46,"A1","o"),c(106,138,38,46,"A2","a"),c(146,138,38,46,"A2","o"),t(100,200,"1 por par","m"),
  t(280,128,"RAID 6","n"),c(206,138,34,46,"A1","a"),c(244,138,34,46,"A2","a"),c(282,138,34,46,"P","g"),c(320,138,34,46,"Q","g"),t(280,200,"perde 2","m"))],
porque:`<p>Tudo quebra. Disponibilidade não é evitar a quebra, é <b>fazer com que ninguém perceba</b>. Para isso existem três perguntas.</p>
<ul><li><b>Há outro para assumir?</b> É a redundância. Em paralelo, o serviço só cai se todos caírem.</li>
<li><b>Quem percebe e troca?</b> É o failover. Sem detecção, o reserva fica parado olhando.</li>
<li><b>Quanto do passado eu perco?</b> É o backup, e o RPO é a resposta.</li></ul>
<p><b>Por que RAID não é backup?</b> Se alguém apaga um arquivo, o RAID apaga nos dois discos com perfeição. Ele protege do disco, e não do erro humano nem do ransomware.</p>
<p><b>Como a paridade refaz um disco?</b> Ela guarda o XOR dos dados. Se A1 = 1 e A2 = 0, P = 1. Perdeu A2? 1 XOR 1 = 0. Voltou.</p>`,
ex:{t:`<p>Um servidor de aplicação tem 99% de disponibilidade e o banco, 99,5%. O gestor quer 99,4% no conjunto. Basta duplicar a aplicação? Depois: backup completo às 0h e incremental a cada 6 horas. O disco falha às 17h50. Quanto se perde?</p>`,
p:["<b>Hoje, em série.</b> 0,99 × 0,995 = 0,985. São 98,5%.",
"<b>Duas aplicações em paralelo.</b> 1 − (0,01 × 0,01) = 0,9999.",
"<b>Conjunto novo.</b> 0,9999 × 0,995 = 0,9949. Dá 99,49%, acima dos 99,4%. Basta.",
"<b>O teto.</b> O conjunto nunca passa do banco, 99,5%. O próximo real vai nele.",
"<b>Backup.</b> Incrementais às 6h, 12h e 18h. O último antes da falha foi o das 12h. Perde-se 5h50 de dados.",
"<b>RPO.</b> É o pior caso: falha logo antes do próximo backup, 6 horas."],
r:"Duplicar a aplicação basta. A perda foi de 5h50, com RPO de 6 horas."},
conf:[["Failover","Failback","Failover é ir para o reserva. Failback é voltar ao principal, depois do conserto."],
["RPO","RTO","RPO olha para trás: dados perdidos. RTO olha para a frente: tempo parado."],
["Tipo 1","Tipo 2","Tipo 1 roda direto no hardware. Tipo 2 roda como programa sobre um sistema operacional."],
["Alta disponibilidade","Tolerância a falhas","A primeira aceita uma interrupção curta. A segunda não aceita nenhuma, e custa mais."]],
casos:`<ul><li><b>Migração ao vivo com pré-cópia.</b> A memória é copiada com a máquina ligada. O que mudou durante a cópia é copiado de novo, em rodadas cada vez menores. No fim, há uma pausa curta.</li>
<li><b>Dois nós que se acham principais.</b> É o split-brain. Resolve-se com quórum: só atua quem tem a maioria dos votos. Por isso, clusters têm número ímpar.</li>
<li><b>RAID 5 com disco grande.</b> Reconstruir leva muitas horas. Se outro disco falha nesse tempo, perde-se tudo. É o motivo do RAID 6.</li></ul>`,
reais:[["bacen24","108","Chamava de failback a troca para o reserva. É failover. Errado."],
["bacen24","105, 107 e 110","Migração ao vivo com pré-cópia, conceito de alta disponibilidade e Windows Admin Center no navegador. Certos."],
["stninf24","6 e 7","Tipos de backup e cálculo de RPO. Use sempre o pior caso."],
["stninf24","64","Hipervisor direto no hardware: tipo 1."]],
lig:["inf-nuv","eng-web","inf-obs"]});

A("inf-osi",{
fig:[fig(262,"Descubra a camada pela pergunta que ela responde. O equipamento atua na camada mais alta que ele entende.",
  [["7 Aplicação","O que o programa quer?","HTTP, DNS",""],["6 Apresentação","Em que formato?","cifra",""],["5 Sessão","Quem fala agora?","diálogo",""],["4 Transporte","Para que programa?","TCP, porta","a"],["3 Rede","Para que rede?","IP, roteador","a"],["2 Enlace","Para que vizinho?","MAC, switch","a"],["1 Física","Que sinal?","cabo, hub",""]].map(function(l,i){var y=4+i*36;return c(2,y,108,32,l[0],l[3])+c(114,y,150,32,l[1],"")+t(270,y+16,l[2],"i");}).join(""))],
porque:`<p>Redes foram divididas em camadas pelo mesmo motivo que um programa é dividido em módulos: <b>trocar uma parte sem mexer nas outras</b>. O navegador não sabe se há cabo ou Wi-Fi.</p>
<ul><li><b>Por que dois endereços, IP e MAC?</b> O IP diz o destino final. O MAC diz o próximo passo. Numa viagem, o IP é a cidade, e o MAC é a placa do ônibus de cada trecho. A cada roteador, o MAC muda, e o IP fica.</li>
<li><b>Por que três mensagens para abrir o TCP?</b> Os dois lados precisam provar que <b>enviam e recebem</b>. Com duas, o servidor não saberia se a resposta dele chegou.</li>
<li><b>Por que usar UDP, se ele perde?</b> Numa ligação, pacote atrasado não serve mais. Melhor pular do que esperar.</li></ul>`,
ex:{t:`<p>O computador 10.0.0.5 quer abrir um site em 200.10.20.30. A máscara é /24 e o gateway é 10.0.0.1. Descreva os endereços IP e MAC em cada trecho.</p>`,
p:["<b>Mesma rede?</b> A rede local é 10.0.0.0/24. O destino está fora. O pacote tem de ir ao gateway.",
"<b>Que MAC usar?</b> O do gateway, e não o do site. Se ele não está na tabela, sai um ARP em broadcast: \"quem tem 10.0.0.1?\".",
"<b>Primeiro quadro.</b> MAC origem: computador. MAC destino: roteador. IP origem: 10.0.0.5. IP destino: 200.10.20.30.",
"<b>No roteador.</b> Ele abre o quadro, lê o IP, diminui o TTL em 1 e escolhe a rota. Com NAT, troca o IP de origem pelo público.",
"<b>Segundo quadro.</b> MACs novos: do roteador para o próximo. O IP de destino continua 200.10.20.30."],
r:"O IP de destino atravessa a viagem inteira. O MAC é trocado a cada trecho."},
conf:[["ARP","DNS","ARP vai de IP para MAC, na rede local. DNS vai de nome para IP."],
["Controle de fluxo","Controle de congestionamento","Fluxo protege <b>quem recebe</b>. Congestionamento protege <b>a rede</b> no meio."],
["Domínio de colisão","Domínio de broadcast","Switch separa colisão. Roteador e VLAN separam broadcast."],
["SMTP","IMAP e POP3","SMTP envia. IMAP e POP3 leem. O IMAP deixa a mensagem no servidor."]],
casos:`<ul><li><b>Em que camada fica o TLS?</b> Não há resposta única. Entre transporte e aplicação é a mais segura. Se a questão obrigar a escolher no OSI, a 6 é a mais usada.</li>
<li><b>Switch de camada 3.</b> Ele roteia entre VLANs. Se a questão diz só "switch", pense em camada 2.</li>
<li><b>LAN e WAN.</b> A prova aceitou LAN como rede em um mesmo local e WAN como a que liga LANs a distância.</li></ul>`,
reais:[["bacen24","103","Dizia que o HTTP envia e recebe e-mail falando com o servidor de correio. Isso é de SMTP, IMAP e POP3. Errado."],
["bacen24","104 e 111","LDAP em serviço de diretório. LAN e WAN. Certos."],
["stninf24","19, 53, 54 e 55","Ordem dos comandos do SMTP (EHLO, MAIL FROM, RCPT TO, DATA, QUIT), camada de IP e TCP, ARP e ponte na camada 2."]],
lig:["inf-red","eng-web","seg-cri"]});

A("inf-red",{
fig:[fig(230,"SDN tira o cérebro de cada equipamento e o põe em um lugar só. O equipamento passa a obedecer.",
  t(86,14,"Rede tradicional","n"),c(6,26,48,60,"decide\nenvia","g"),c(62,26,48,60,"decide\nenvia","g"),c(118,26,48,60,"decide\nenvia","g"),t(86,106,"configurados\num a um","m"),
  t(272,14,"SDN","n"),c(196,26,152,30,"aplicações","" ),s(272,56,272,72),c(196,74,152,34,"controlador decide","a"),s(222,108,222,136,"","a"),s(272,108,272,136,"","a"),s(322,108,322,136,"","a"),c(200,138,44,32,"envia",""),c(250,138,44,32,"envia",""),c(300,138,44,32,"envia",""),
  t(272,190,"norte: API para aplicações\nsul: OpenFlow, NETCONF","m")),
 fig(120,"A rede 192.168.10.0/24 cortada em /26. Cada pedaço tem 64 endereços, e as bordas de cada um não são de host.",
  c(6,30,84,44,".0 a .63","a"),c(94,30,84,44,".64 a .127","o"),c(182,30,84,44,".128 a .191","g"),c(270,30,84,44,".192 a .255","b"),t(180,16,"2 bits emprestados: 4 sub-redes","n"),t(180,96,"primeiro endereço: rede. Último: broadcast.","m"))],
porque:`<p>Este tópico reúne os serviços que fazem a rede parecer simples para quem usa. Cada um resolve um incômodo.</p>
<ul><li><b>DNS:</b> ninguém decora número. A hierarquia existe para que nenhuma máquina precise saber tudo.</li>
<li><b>DHCP:</b> ninguém quer digitar IP em mil máquinas. O endereço é emprestado por um prazo.</li>
<li><b>NAT:</b> os endereços IPv4 acabaram. Muitos dividem um, e a porta diz de quem é a resposta.</li>
<li><b>VLAN:</b> separar departamentos sem comprar outro switch.</li>
<li><b>SDN:</b> mudar a política da rede inteira em um lugar, em vez de entrar em cada equipamento.</li></ul>`,
ex:{t:`<p>A rede 172.20.8.0/22 deve atender quatro setores: 400, 200, 100 e 50 máquinas. Divida sem desperdício.</p>`,
p:["<b>Tamanho total.</b> /22 deixa 10 bits: 1.024 endereços, de 172.20.8.0 a 172.20.11.255.",
"<b>Comece pelo maior.</b> 400 máquinas pedem 512 endereços: /23. Rede 172.20.8.0/23, até 172.20.9.255.",
"<b>200 máquinas.</b> 256 endereços, 254 úteis: /24. Rede 172.20.10.0/24.",
"<b>100 máquinas.</b> 128 endereços: /25. Rede 172.20.11.0/25, até .127.",
"<b>50 máquinas.</b> 64 endereços: /26. Rede 172.20.11.128/26, até .191.",
"<b>Sobra.</b> 172.20.11.192/26, para crescer. Se você começasse pelo menor, os blocos grandes não encaixariam."],
r:"/23, /24, /25 e /26, nessa ordem. O método tem nome: VLSM, máscara de tamanho variável."},
conf:[["CNAME","A","CNAME aponta nome para nome. A aponta nome para IPv4."],
["Consulta recursiva","Consulta iterativa","Recursiva: \"me traga a resposta\". Iterativa: \"me diga a quem perguntar\"."],
["AH","ESP","AH garante integridade e origem. ESP também cifra."],
["VLAN","Sub-rede","VLAN separa na camada 2. Sub-rede separa na camada 3. Costumam andar em par, e são coisas diferentes."]],
casos:`<ul><li><b>/31 e /32.</b> /31 serve a ligação ponto a ponto, com 2 endereços usáveis. /32 é uma máquina só.</li>
<li><b>DNS só usa UDP?</b> Não. Usa a porta 53 em UDP e em TCP. TCP entra em respostas grandes e na transferência de zona.</li>
<li><b>172.32.0.1 é privado?</b> Não. A faixa privada vai de 172.16 a 172.31. É a pegadinha da /12.</li></ul>`,
reais:[["bacen24","109","Listava como desvantagens da SDN justamente as vantagens: flexibilidade, escala e gerência central. Errado."],
["stninf24","8","Faixas privadas e tamanho de bloco. A quantidade é 2 elevado a (32 − prefixo)."],
["stninf24","13","DNS: porta 53 em UDP e TCP, hierarquia e nomes sem diferença entre maiúscula e minúscula."]],
lig:["inf-osi","eng-web","inf-nuv"]});

A("inf-lin",{
fig:[fig(196,"Leia a permissão em blocos de três e some. Aqui, 750.",
  c(6,30,36,40,"-",""),c(48,30,100,40,"r w x","a"),c(152,30,100,40,"r - x","o"),c(256,30,98,40,"- - -","b"),t(24,18,"tipo","m"),t(98,18,"dono","n"),t(202,18,"grupo","n"),t(305,18,"outros","n"),
  s(98,70,98,98),s(202,70,202,98),s(305,70,305,98),c(48,100,100,34,"4 + 2 + 1 = 7","a"),c(152,100,100,34,"4 + 0 + 1 = 5","o"),c(256,100,98,34,"0","b"),t(180,162,"chmod 750 arquivo","n"),t(180,182,"r = 4, w = 2, x = 1","m"))],
porque:`<p>O Linux tem uma filosofia curta: <b>tudo é arquivo, e cada programa faz uma coisa só</b>. Daí vêm o poder e a estranheza.</p>
<ul><li><b>Por que 4, 2 e 1?</b> São posições de um número binário. Cada soma de 0 a 7 corresponde a uma única combinação. Não há ambiguidade.</li>
<li><b>Por que o pipe?</b> Se cada programa faz uma coisa, você precisa ligá-los. A saída de um é a entrada do próximo.</li>
<li><b>Por que dpkg e apt?</b> O dpkg instala o arquivo que você deu. O apt consulta o catálogo, descobre do que ele depende e baixa tudo.</li>
<li><b>Por que não usar kill -9 de saída?</b> O 15 pede para sair, e o programa salva o que precisa. O 9 mata na hora, sem despedida.</li></ul>`,
ex:{t:`<p>O log tem linhas como <code>10.0.0.7 GET /login 401</code>. Descubra os três IPs com mais respostas 401. Depois, crie uma pasta em que todos do grupo <code>ti</code> gravem e ninguém de fora entre.</p>`,
p:["<b>Filtrar.</b> <code>grep ' 401$' acessos.log</code>. O cifrão exige que 401 esteja no fim da linha.",
"<b>Pegar a coluna.</b> <code>| awk '{print $1}'</code> deixa só o IP.",
"<b>Contar.</b> <code>| sort | uniq -c</code>. O sort vem antes porque o uniq só junta linhas vizinhas.",
"<b>Ordenar e cortar.</b> <code>| sort -rn | head -3</code>. O r inverte e o n compara como número.",
"<b>Pasta.</b> <code>mkdir /srv/ti; chgrp ti /srv/ti; chmod 2770 /srv/ti</code>.",
"<b>Leia o 2770.</b> 770: dono e grupo com tudo, outros sem nada. O 2 é o SGID: o que for criado ali herda o grupo ti."],
r:"Quatro comandos ligados por pipe e um chmod com SGID."},
conf:[["dpkg","apt","dpkg trabalha com o arquivo .deb e não resolve dependência. apt resolve."],
["&gt;","&gt;&gt;","Um sobrescreve o arquivo. Dois acrescentam no fim."],
["x em arquivo","x em diretório","Em arquivo, executar. Em diretório, entrar."],
["DROP","REJECT","No iptables, DROP descarta em silêncio. REJECT descarta e avisa."]],
casos:`<ul><li><b>Apagar arquivo sem permissão nele.</b> É possível. Quem manda na remoção é a permissão de escrita do <b>diretório</b>. O sticky bit existe para limitar isso.</li>
<li><b>Dono sem leitura e grupo com leitura.</b> O sistema usa a primeira categoria que se aplica. O dono fica sem ler, mesmo sendo do grupo.</li>
<li><b>Ordem no iptables.</b> A primeira regra que casa decide. Um ACCEPT antes do DROP libera. <code>-A</code> põe no fim, <code>-I</code> no começo.</li></ul>`,
reais:[["bacen24","112","Dizia que o dpkg instala as dependências sozinho. Quem faz isso é o apt. Errado."],
["stninf24","15","Sintaxe de regra no iptables: chain, protocolo, porta, origem e ação."],
["stninf24","62 e 63","Juntar arquivos com cat e redirecionamento, e ler permissão em octal."]],
lig:["inf-k8s","seg-owa"]});

A("inf-nuv",{
fig:[fig(214,"Quem é responsável. A linha sobe conforme o modelo, mas dados e acessos nunca passam ao provedor.",
  t(74,14,"","n"),t(148,14,"IaaS","n"),t(230,14,"PaaS","n"),t(312,14,"SaaS","n"),
  [["Dados, acesso",1,1,1],["Aplicação",1,1,0],["Runtime",1,0,0],["Sistema op.",1,0,0],["Hardware",0,0,0]].map(function(l,i){var y=26+i*34;return t(100,y+15,l[0],"f")+[1,2,3].map(function(k){return c(110+(k-1)*82,y,76,29,l[k]?"cliente":"provedor",l[k]?"a":"");}).join("");}).join(""),t(180,206,"cor forte: é com você","m"))],
porque:`<p>Nuvem não é o lugar onde o computador está. É <b>a forma de contratar</b>: pedir sozinho, usar na hora, pagar pelo uso e devolver.</p>
<ul><li><b>Por que elasticidade é mais que escala?</b> Escalar é crescer. Elasticidade é crescer <b>e encolher</b> conforme a demanda, de preferência sem ninguém mexer.</li>
<li><b>Por que duas zonas?</b> Zona é um prédio, com energia e rede próprias. Um incêndio leva um prédio, e não a região inteira.</li>
<li><b>Por que a responsabilidade é dividida?</b> O provedor não sabe quem deveria ver o seu arquivo. Grande parte dos vazamentos em nuvem é configuração do cliente, e não invasão do provedor.</li></ul>`,
ex:{t:`<p>Classifique e justifique: (1) o órgão aluga máquinas e instala o banco; (2) contrata banco gerenciado; (3) usa correio eletrônico pronto; (4) mantém dados sigilosos no próprio data center e usa a nuvem pública nos picos.</p>`,
p:["<b>Pergunta-chave.</b> Eu cuido do sistema operacional?",
"<b>(1)</b> Sim, e ainda instala o banco. IaaS.",
"<b>(2)</b> Não. O provedor instala, corrige e faz cópia. O órgão cuida das tabelas e dos acessos. PaaS.",
"<b>(3)</b> Não, e nem código há. Só uso e configuração. SaaS.",
"<b>(4)</b> A pergunta mudou: é modelo de <b>implantação</b>. Privada e pública integradas: híbrida. O uso no pico se chama <i>cloud bursting</i>."],
r:"IaaS, PaaS, SaaS e nuvem híbrida. Modelo de serviço e modelo de implantação são eixos diferentes."},
conf:[["Híbrida","Multicloud","Híbrida junta tipos diferentes, como privada e pública, que trabalham ligadas. Multicloud usa vários provedores."],
["Região","Zona","Região é geográfica. Zona é um centro de dados isolado dentro dela."],
["Bloco","Objeto","Bloco parece disco e serve a banco de dados. Objeto se acessa por HTTP e serve a arquivo que não muda."],
["Comunitária","Pública","Comunitária é dividida por organizações com interesse comum. Pública é aberta a qualquer um."]],
casos:`<ul><li><b>Definição trocada.</b> IaaS "para desenvolver aplicações, middleware e banco" é a descrição do PaaS. É a troca mais cobrada.</li>
<li><b>Privada não é sinônimo de local.</b> A nuvem privada pode ficar na casa de um terceiro. O que importa é o uso exclusivo.</li>
<li><b>Dado do governo.</b> A norma federal restringe o que pode ir para a nuvem conforme o grau de sigilo. Informação classificada tem regra própria.</li></ul>`,
reais:[["bacen24","106","Dava ao IaaS a descrição do PaaS. Errado."],
["tcepe26","54","Divisão de responsabilidades nos três modelos, segundo o NIST."],
["stninf24","26 e 33","Capacidade e elasticidade, e regras de contratação de nuvem no governo federal."]],
lig:["eng-srv","inf-k8s","inf-ha"]});

A("seg-iam",{
fig:[fig(250,"Authorization code com PKCE. O código que passa pelo navegador não serve sem o segredo que ficou no aplicativo.",
  c(4,6,72,34,"Usuário",""),c(96,6,78,34,"Aplicativo","a"),c(194,6,84,34,"Autorização","g"),c(298,6,58,34,"API","o"),
  p("M40 40V240M135 40V240M236 40V240M327 40V240","d"),
  s(135,66,236,66,"hash do segredo","a"),s(236,96,40,96,"login e consentimento","g"),s(40,122,236,122,"senha e aceite"),s(236,152,135,152,"código","g"),s(135,184,236,184,"código + segredo","a"),s(236,210,135,210,"token","g"),s(135,236,327,236,"","a"),t(280,226,"token"))],
porque:`<p>São três perguntas em sequência. <b>Quem é?</b> autenticação. <b>Pode?</b> autorização. <b>O que fez?</b> auditoria. Confundir a primeira com a segunda é o erro de quase toda questão.</p>
<ul><li><b>Por que o OAuth existe?</b> Antes, para um aplicativo ler sua agenda, você dava a sua senha. Ele podia tudo, para sempre. Com token, ele pode uma coisa, por um tempo.</li>
<li><b>Por que OAuth não prova quem você é?</b> O token diz "o portador pode ler a agenda". Não diz quem é o portador, nem para quem foi feito. O OpenID Connect acrescenta o ID token, que diz.</li>
<li><b>Por que fatores de tipos diferentes?</b> Um vazamento leva todas as senhas de uma vez. Ele não leva o seu celular.</li>
<li><b>Por que adaptativa?</b> Pedir o segundo fator sempre cansa. O sistema pede mais quando o risco cresce: lugar novo, muitas tentativas.</li></ul>`,
ex:{t:`<p>Um órgão tem 20 sistemas internos, um aplicativo de celular que consulta uma API e uma rotina noturna que envia dados a outro órgão. Que protocolo e que fluxo usar em cada caso?</p>`,
p:["<b>20 sistemas, um login.</b> É SSO. SAML 2.0 ou OpenID Connect. Se são sistemas antigos de mercado, é comum falarem SAML.",
"<b>Papéis no SAML.</b> O servidor é o sujeito. O diretório do órgão é o IdP. Cada sistema é um SP, que confia na asserção.",
"<b>Aplicativo de celular.</b> Precisa saber quem é (OpenID Connect) e chamar a API (OAuth 2.0). Fluxo authorization code com PKCE, porque aplicativo não guarda segredo fixo.",
"<b>Rotina noturna.</b> Não há pessoa. Fluxo client credentials: o sistema se identifica como ele mesmo.",
"<b>MFA.</b> Fica no IdP. Assim, os 20 sistemas ganham o segundo fator sem mudar uma linha."],
r:"SSO com SAML ou OIDC, code com PKCE no celular e client credentials entre sistemas."},
conf:[["SAML","OAuth 2.0","SAML autentica e leva asserção em XML. OAuth autoriza e leva token. Um não é implementação do outro."],
["Access token","ID token","Access token é para a API. ID token é para o aplicativo saber quem entrou. Não troque os destinos."],
["RBAC","ABAC","RBAC pergunta o cargo. ABAC pergunta cargo, hora, lugar e o que mais importar."],
["Identificação","Autenticação","Digitar o usuário é identificar-se. Digitar a senha é provar."]],
casos:`<ul><li><b>MFA não cifra a senha.</b> Uso de chave pública pode existir em um dos fatores, como no FIDO2. Não é o que define MFA.</li>
<li><b>Duas senhas ou senha e PIN.</b> Continuam sendo um fator só. São duas coisas que se sabe.</li>
<li><b>Token roubado.</b> Quem tem o access token entra. Por isso, ele dura minutos, e o refresh token é que permite renovar.</li></ul>`,
reais:[["bacen24","65","Dizia que o OAuth 2.0 é a implementação do SAML. São padrões separados, com fins diferentes. Errado."],
["bacen24","66 e 69","As três partes do SAML e a MFA adaptativa. Certos."],
["bacen24","70","Definia MFA como transformação da senha por chave pública. Errado."],
["dataprev26","43","SSO e OAuth: quem autentica é o provedor de identidade."],
["tcepe26","53","Contar fatores por categoria, e não por quantidade de telas."]],
fon:[["OAuth 2.1 na IETF","https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/","Ainda é rascunho, na revisão 18, de dezembro de 2026. O OAuth 2.0 segue valendo"]],
lig:["seg-cri","seg-owa","eng-api"]});

A("seg-owa",{
fig:[fig(226,"Três ataques e quem é enganado em cada um. Ache a vítima e você acha o nome.",
  t(60,14,"XSS","n"),c(8,24,104,36,"site com script\ndo atacante","b"),s(60,60,60,86,"","b"),c(8,88,104,36,"navegador\nda vítima","g"),t(60,146,"o script roda\nna vítima"),
  t(180,14,"CSRF","n"),c(128,24,104,36,"página do\natacante","b"),s(180,60,180,86,"","b"),c(128,88,104,36,"navegador\ncom sessão","g"),s(180,124,180,148,"","b"),c(128,150,104,36,"site confia\nno pedido",""),
  t(300,14,"SSRF","n"),c(248,24,104,36,"atacante\nmanda endereço","b"),s(300,60,300,86,"","b"),c(248,88,104,36,"servidor\nbusca","g"),s(300,124,300,148,"","b"),c(248,150,104,36,"rede interna\nexposta",""),t(180,208,"codificar a saída / token e SameSite / lista de destinos","m"))],
porque:`<p>Quase toda falha de aplicação nasce de uma confiança indevida. O sistema <b>acreditou</b> em algo que veio de fora: um texto, um endereço, um número na URL.</p>
<ul><li><b>Por que a consulta parametrizada resolve?</b> O comando é enviado primeiro, já compilado. O valor chega depois, num lugar que só aceita dado. Não importa o que esteja escrito nele.</li>
<li><b>Por que codificar a saída, se já filtrei a entrada?</b> O mesmo texto é inofensivo num relatório e perigoso no meio do HTML. O perigo depende de onde ele aparece.</li>
<li><b>Por que controle de acesso lidera a lista?</b> Porque nenhuma ferramenta sabe que Ana não deveria ver o processo de Beto. É regra de negócio, e alguém tem de escrevê-la.</li></ul>`,
ex:{t:`<p>Um sistema tem: (a) <code>/boleto?id=1050</code>, que mostra o boleto do número pedido; (b) comentário exibido como foi digitado; (c) tela "baixe a imagem deste endereço", feita pelo servidor; (d) senha padrão no painel de administração. Nomeie a falha, a categoria de 2025 e a correção.</p>`,
p:["<b>(a)</b> Trocar o número mostra o boleto alheio: IDOR. Categoria A01, quebra de controle de acesso. Correção: conferir no servidor se o boleto é de quem está logado.",
"<b>(b)</b> XSS armazenado. Categoria A05, injeção. Correção: codificar a saída e aplicar CSP.",
"<b>(c)</b> SSRF: o servidor pode ser mandado para um endereço interno. Correção: lista de destinos permitidos e bloqueio da rede interna. Na edição de 2025, o SSRF passou a fazer parte da A01, quebra de controle de acesso.",
"<b>(d)</b> Categoria A02, configuração insegura. Correção: trocar a senha padrão e tirar o painel da internet.",
"<b>Por que não esconder o id?</b> Um número difícil de adivinhar ajuda, mas não substitui a conferência."],
r:"IDOR, XSS, SSRF e configuração insegura."},
conf:[["Vulnerabilidade","Controle","XSS e XXE são falhas. Validação de entrada e MFA são controles. A prova já trocou os dois."],
["DoS","DDoS","DDoS usa muitas máquinas, em geral uma botnet."],
["Sniffing","Spoofing","Sniffing escuta. Spoofing finge ser outro."],
["IDS","IPS","IDS avisa. IPS bloqueia."]],
casos:`<ul><li><b>Fuzzing.</b> São <b>muitos</b> dados, aleatórios ou malformados. Um item que diga "poucos dados não aleatórios" inverte a ideia.</li>
<li><b>Edição da lista.</b> Na de 2021, configuração insegura é a quinta. Na de 2025, é a segunda. Veja o ano no enunciado.</li>
<li><b>XSS com HttpOnly.</b> O cookie fica protegido da leitura, mas o script ainda age na página em nome da vítima. HttpOnly reduz o dano e não elimina a falha.</li></ul>
<h4>OWASP Top 10 de 2025</h4><ol><li>Quebra de controle de acesso</li><li>Configuração insegura</li><li>Falhas na cadeia de suprimentos de software</li><li>Falhas criptográficas</li><li>Injeção</li><li>Design inseguro</li><li>Falhas de autenticação</li><li>Falhas de integridade de software ou dados</li><li>Falhas de registro e alerta</li><li>Tratamento incorreto de condições excepcionais</li></ol>`,
reais:[["bacen24","67","Descrevia o fuzzing ao contrário, com poucos dados e nada aleatórios. Errado."],
["bacen24","68","XSS e prevenção por sanitização. Certo."],
["bacen24","79","Chamava XSS e XXE de controles de segurança. São vulnerabilidades. Errado."],
["dataprev26","44 e 45","Exemplos de configuração insegura na edição de 2025, e SAST contra DAST."],
["stninf24","11, 12 e 17","Spoofing, DDoS e hardening."]],
fon:[["OWASP Top 10 de 2025","https://top10.owasp.org/2025/"]],
lig:["eng-test","seg-iam","eng-devops"]});

A("seg-nor",{
fig:[fig(230,"As seis funções do NIST CSF 2.0. Governar fica no centro porque orienta as outras cinco.",
  o(180,112,96,""),o(180,112,40,"a","Governar"),
  c(140,2,80,30,"Identificar","g"),c(252,62,80,30,"Proteger","g"),c(228,166,80,30,"Detectar","g"),c(52,166,80,30,"Responder","g"),c(28,62,80,30,"Recuperar","g"),t(180,222,"antes: identificar e proteger. Depois: responder e recuperar.","m"))],
porque:`<p>Norma de segurança não diz que tecnologia comprar. Ela diz <b>como decidir</b>, para que a decisão não dependa de quem está na cadeira.</p>
<ul><li><b>Por que tudo começa no risco?</b> Não há dinheiro para proteger tudo. O risco ordena a fila.</li>
<li><b>Por que uma certifica e a outra não?</b> A 27001 usa "deve": dá para auditar. A 27002 usa "convém": é conselho.</li>
<li><b>Por que Governar entrou no CSF?</b> Porque a segurança falhava por falta de dono, e não de ferramenta. A função trata de estratégia, papéis, política e fornecedores.</li></ul>`,
ex:{t:`<p>Um sistema vale R$ 500 mil. Um ataque comprometeria 60% desse valor e ocorre, em média, uma vez a cada 4 anos. Uma proteção de R$ 40 mil por ano reduz a frequência para uma vez a cada 20 anos. Vale a pena?</p>`,
p:["<b>Perda por evento (SLE).</b> 500.000 × 0,6 = R$ 300.000.",
"<b>Frequência atual (ARO).</b> 1 ÷ 4 = 0,25.",
"<b>Perda anual hoje (ALE).</b> 300.000 × 0,25 = R$ 75.000.",
"<b>Perda anual com a proteção.</b> 300.000 × 0,05 = R$ 15.000.",
"<b>Ganho.</b> 75.000 − 15.000 = R$ 60.000 por ano, por um custo de R$ 40.000.",
"<b>Risco residual.</b> Os R$ 15.000 por ano que sobraram. Alguém com autoridade aceita e registra."],
r:"Vale: sobra um ganho de R$ 20 mil por ano. O tratamento é modificar o risco."},
conf:[["Ameaça","Vulnerabilidade","Ameaça é o que pode acontecer (ladrão). Vulnerabilidade é a fraqueza (porta aberta). Risco é a combinação com o dano."],
["Análise de riscos","Avaliação de riscos","Análise estima o tamanho. Avaliação compara com o critério e decide se precisa tratar."],
["Compartilhar","Evitar","Seguro compartilha: a atividade continua. Evitar é desistir da atividade."],
["Cláusulas 4 a 10","Anexo A","As cláusulas são obrigatórias. Os controles do anexo podem ser excluídos, com justificativa na Declaração de Aplicabilidade."]],
casos:`<ul><li><b>Função que falta na lista.</b> O item cita três funções do CSF como se fossem todas. São seis: decore por ordem de tempo, com Governar por cima.</li>
<li><b>27001 com emenda.</b> A edição de 2022 recebeu em 2024 uma emenda que pede considerar mudança climática no contexto. Os 93 controles não mudaram.</li>
<li><b>Transferir a responsabilidade.</b> Contratar um fornecedor divide o risco. A responsabilidade perante o cidadão continua com o órgão.</li></ul>`,
reais:[["bacen24","71","Dizia que o núcleo do CSF 2.0 tem três funções. São seis. Errado."],
["tcepe26","46","Perda anual esperada: impacto vezes frequência. É a conta do exemplo."],
["tcepe26","45, 57 e 58","27001 contra 27002, opções de tratamento e proteção de registros de log."],
["stninf24","2, 3, 4, 5 e 18","Normas do GSI sobre gestão de riscos e política de segurança, e em que tema da ISO 27001 cada controle entra."]],
fon:[["NIST CSF 2.0","https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"],["ISO/IEC 27001:2022, emenda 1 de 2024","https://www.iso.org/standard/88435.html","Trata de mudança climática"]],
lig:["seg-owa","ges-cob","inf-ha"]});

A("seg-lgpd",{
fig:[fig(212,"Quem decide, quem executa e quem conversa. Agentes de tratamento são só os dois de cor forte.",
  c(4,72,94,44,"Titular\npessoa natural",""),c(134,72,96,44,"Controlador\ndecide","a"),c(272,72,82,44,"Operador\nexecuta","a"),s(230,94,272,94,"","a"),s(98,94,134,94),
  c(134,8,96,38,"Encarregado\ncanal","g"),p("M182 46V72","g"),c(134,150,96,44,"ANPD\nfiscaliza","o"),s(182,150,182,116,"","o"),t(251,62,"ordem"),t(240,170,"recebe o aviso\nde incidente","i m"),p("M134 27H49V72","g d"),t(48,16,"atende o titular","m"))],
porque:`<p>A LGPD não proíbe usar dados. Ela exige <b>um motivo previsto e o mínimo necessário</b>. O dado continua sendo da pessoa, mesmo guardado no seu banco.</p>
<ul><li><b>Por que consentimento não é a regra?</b> Porque, muitas vezes, a pessoa não tem escolha. A Receita não pede permissão para tratar sua renda: cumpre lei.</li>
<li><b>Por que alguns dados são sensíveis?</b> São os que geram discriminação quando vazam: saúde, religião, política, biometria.</li>
<li><b>Por que separar controlador de operador?</b> Para que a culpa siga a decisão. Quem só executa responde quando desobedece a ordem ou a lei.</li></ul>`,
ex:{t:`<p>Um hospital público contrata uma empresa de nuvem para guardar prontuários. Um invasor copia os dados numa terça-feira. O hospital descobre na quarta. Quem é quem, qual a base legal, quem avisa, quem e até quando?</p>`,
p:["<b>Papéis.</b> Paciente: titular. Hospital: controlador. Empresa de nuvem: operador.",
"<b>Tipo de dado.</b> Saúde: sensível. Vale o art. 11, e não o 7º.",
"<b>Base.</b> Tutela da saúde, em procedimento feito por profissional de saúde. Não precisa de consentimento.",
"<b>O incidente é relevante?</b> Afeta direitos de forma significativa e envolve dado sensível, talvez em larga escala. Sim.",
"<b>Quem avisa?</b> O controlador, à ANPD <b>e</b> aos titulares.",
"<b>Prazo.</b> Três dias úteis, contados de quando o hospital soube que o incidente atingiu dados pessoais. Soube na quarta: quinta, sexta e segunda, se não houver feriado.",
"<b>Depois.</b> Guardar o registro do incidente por pelo menos cinco anos, mesmo dos que não foram comunicados."],
r:"O hospital avisa a ANPD e os pacientes até segunda-feira."},
conf:[["Anonimizado","Pseudonimizado","Anonimizado não volta à pessoa com esforço razoável, e sai da lei. Pseudonimizado volta com uma chave, e continua dentro."],
["Controlador","Operador","Quem decide para quê e como: controlador. Quem segue instrução: operador."],
["Adequação","Necessidade","Adequação: o uso combina com o que foi informado. Necessidade: só o mínimo."],
["Legítimo interesse","Consentimento","Legítimo interesse dispensa permissão, mas exige ponderação. E não serve para dado sensível."]],
casos:`<ul><li><b>Foto é dado biométrico?</b> A foto comum é dado pessoal. Vira biométrico quando é tratada para identificar a pessoa, como no reconhecimento facial.</li>
<li><b>Lista de aprovados.</b> Publicar nome e nota atende à transparência. CPF completo passa do necessário: use máscara.</li>
<li><b>Pessoa falecida e empresa.</b> A lei protege a pessoa natural. CNPJ fica de fora, mas o e-mail do sócio, não.</li></ul>`,
reais:[["bacen24","39","Dado de saúde pode ser tratado para fins sanitários, nas hipóteses da lei. Certo."],
["dataprev26","39","LGPD em concurso: dado sensível, minimização, máscara e o papel do encarregado."],
["dataprev26","40","Boas práticas, ANPD e o que atenua a sanção."],
["tcepe26","59","Ligar cada situação à base legal. É o segundo e o terceiro passo do exemplo."]],
fon:[["Lei 13.709/2018, texto compilado","https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"],["Resolução CD/ANPD 15/2024, incidentes","https://www.legisweb.com.br/legislacao/?id=458235","Lida em repositório de legislação, e não no Diário Oficial. Prazo de três dias úteis nos arts. 6º e 9º, em dobro para agente de pequeno porte, e guarda de cinco anos no art. 10"]],
lig:["adm-lai","seg-nor","seg-iam"]});

A("seg-cri",{
fig:[fig(244,"A mesma dupla de chaves, usada em sentidos opostos. Sigilo usa as chaves de quem <b>recebe</b>. Assinatura usa as de quem <b>envia</b>.",
  t(8,14,"Sigilo: Ana escreve a Beto","i n"),c(6,26,78,40,"mensagem",""),s(84,46,134,46,"","a"),c(134,26,92,40,"cifrada","b"),s(226,46,276,46,"","o"),c(276,26,78,40,"mensagem",""),t(109,84,"pública\nde Beto"),t(251,84,"privada\nde Beto"),
  p("M8 108H352","d"),t(8,126,"Assinatura: Ana assina","i n"),c(6,138,78,40,"hash da\nmensagem",""),s(84,158,134,158,"","a"),c(134,138,92,40,"assinatura","g"),s(226,158,276,158,"","o"),c(276,138,78,40,"confere\no hash","o"),t(109,196,"privada\nde Ana"),t(251,196,"pública\nde Ana"),t(180,232,"a mensagem segue legível: assinar não esconde","m"))],
porque:`<p>Criptografia responde a quatro perguntas diferentes. Alguém leu? Alguém mudou? Foi mesmo você? Vai negar depois? Cada técnica cobre algumas, e nenhuma cobre todas sozinha.</p>
<ul><li><b>Por que duas famílias?</b> A simétrica é rápida, mas exige combinar a chave antes, em segredo. A assimétrica resolve o encontro, mas é lenta. A solução é usar a lenta só para combinar a chave da rápida.</li>
<li><b>Por que assinar o hash, e não o texto?</b> Porque assinar é lento. O hash resume um arquivo de 1 GB em 32 bytes. Se uma vírgula mudar, o hash muda inteiro.</li>
<li><b>Por que o certificado existe?</b> A chave pública não diz de quem é. Alguém de confiança precisa assinar embaixo: a autoridade certificadora.</li>
<li><b>Por que sal na senha?</b> Sem ele, duas pessoas com a mesma senha têm o mesmo hash, e uma tabela pronta quebra as duas.</li></ul>`,
ex:{t:`<p>Ana precisa enviar a Beto um contrato de 200 MB, que ninguém mais leia e que ela não possa negar depois. Monte o envio e a conferência.</p>`,
p:["<b>Assine.</b> Ana calcula o hash SHA-256 do contrato e o assina com a <b>chave privada dela</b>.",
"<b>Cifre o conteúdo.</b> Gera uma chave AES aleatória e cifra o contrato junto com a assinatura. Rápido, mesmo com 200 MB.",
"<b>Proteja a chave.</b> Cifra a chave AES com a <b>chave pública de Beto</b>. Só ele consegue abrir. É o envelope digital.",
"<b>Beto abre.</b> Usa a <b>privada dele</b> para obter a chave AES e decifra o pacote.",
"<b>Beto confere.</b> Calcula o hash do contrato e o compara com a assinatura, usando a <b>pública de Ana</b>, tirada do certificado dela.",
"<b>E o certificado?</b> Antes de confiar, confere a cadeia até a raiz, a validade e se não foi revogado (LCR ou OCSP)."],
r:"Assinatura com a privada de Ana, conteúdo em AES e chave AES protegida pela pública de Beto."},
conf:[["A1","A3","A1 fica em arquivo no computador. A3 fica em cartão, token ou serviço que não deixa a chave sair."],
["AC","AR","A autoridade de registro confere quem você é e encaminha. A certificadora emite e assina."],
["LCR","OCSP","LCR é a lista inteira de revogados, publicada de tempos em tempos. OCSP pergunta por um certificado na hora."],
["Cifra de bloco","Cifra de fluxo","Bloco trabalha em pedaços fixos: AES, DES. Fluxo cifra continuamente: RC4, ChaCha20."]],
casos:`<ul><li><b>Cifrar com a própria privada.</b> Não dá sigilo, porque qualquer um tem a pública. Dá autoria.</li>
<li><b>Disponibilidade caiu.</b> Ransomware tira a disponibilidade. Se também vaza, tira a confidencialidade. Leia o que o caso conta.</li>
<li><b>Certificado do site.</b> O cadeado prova que você fala com aquele domínio, com cifra. Não prova que o dono é honesto.</li></ul>`,
reais:[["stninf24","14 e 16","Tipos de algoritmo e o papel da autoridade de registro na ICP-Brasil."],
["tcepe26","55","Criptografia híbrida: assimétrica para a chave de sessão, simétrica para os dados."],
["tcepe26","56","A1 contra A3 e verificação de revogação."],
["dataprev26","41","Dizer qual pilar foi ferido em cada incidente."]],
fon:[["Padrões pós-quânticos do NIST","https://csrc.nist.gov/projects/post-quantum-cryptography","FIPS 203, 204 e 205 são finais desde agosto de 2024. O 206 ainda está em elaboração"]],
lig:["seg-iam","eng-ux","seg-nor"]});

})();
