/* Infraestrutura e Nuvem */
T("inf-osi","inf","Modelo OSI, TCP/IP e equipamentos","BC",1,
"O OSI tem 7 camadas e serve de referência. O TCP/IP tem 4 e é o que a Internet usa.",
`<table><tr><th>OSI</th><th>Unidade</th><th>Exemplos</th></tr><tr><td>7 Aplicação</td><td>Dados</td><td>HTTP, DNS, SMTP, SSH, LDAP</td></tr><tr><td>6 Apresentação</td><td>Dados</td><td>Codificação, compressão, cifra</td></tr><tr><td>5 Sessão</td><td>Dados</td><td>Controle de diálogo</td></tr><tr><td>4 Transporte</td><td>Segmento (TCP) ou datagrama (UDP)</td><td>TCP, UDP, portas</td></tr><tr><td>3 Rede</td><td>Pacote</td><td>IP, ICMP, OSPF, roteador</td></tr><tr><td>2 Enlace</td><td>Quadro</td><td>Ethernet, MAC, VLAN, switch</td></tr><tr><td>1 Física</td><td>Bit</td><td>Cabo, sinal, hub</td></tr></table>
<h4>TCP e UDP</h4><p><b>TCP</b>: orientado a conexão, com handshake de três vias (SYN, SYN-ACK, ACK), entrega ordenada, controle de fluxo e de congestionamento. <b>UDP</b>: sem conexão e sem garantia, com menos atraso. DNS usa UDP 53 na maioria das consultas e TCP em transferências de zona e respostas grandes.</p>
<h4>Portas</h4><p>FTP 20 e 21, SSH 22, SMTP 25 (envio autenticado 587), DNS 53, HTTP 80, POP3 110, IMAP 143, LDAP 389, HTTPS 443, LDAPS 636, RDP 3389.</p>
<h4>Equipamentos</h4><p><b>Hub</b> repete para todos. <b>Switch</b> encaminha por MAC e separa domínios de colisão. <b>Roteador</b> liga redes por IP e separa domínios de broadcast.</p>`,
["Switch comum não separa domínio de broadcast. Quem separa é roteador ou VLAN.","ICMP pertence à camada de rede, não ao transporte.","O IP pode mudar. O MAC identifica a interface na rede local."],
[["Unidade da camada de enlace?","Quadro."],["Ordem do handshake TCP?","SYN, SYN-ACK, ACK."],["Porta do LDAP?","389."]],
[["O UDP garante a entrega ordenada dos datagramas por meio de confirmação e retransmissão.",false,"Isso é do TCP. O UDP não garante entrega nem ordem."],
["O switch encaminha quadros com base no endereço MAC de destino.",true,"Ele aprende em qual porta está cada endereço MAC."],
["O HTTP é um protocolo que, no modelo OSI, atua na camada de",["aplicação","sessão","transporte","rede","enlace"],0,"HTTP, DNS e SMTP são protocolos de aplicação."]]);

T("inf-red","inf","DNS, DHCP, NAT, VLAN, VPN e SDN","BC",1,
"DNS traduz nome em IP. DHCP entrega configuração de rede. NAT traduz endereço. VLAN separa redes no mesmo switch.",
`<h4>DNS</h4><p>Registros: <b>A</b> (IPv4), <b>AAAA</b> (IPv6), <b>CNAME</b> (apelido), <b>MX</b> (e-mail), <b>NS</b> (servidor da zona), <b>PTR</b> (IP para nome), <b>TXT</b> (texto, usado por SPF e DKIM).</p>
<h4>DHCP</h4><p>Quatro mensagens, na sigla DORA: Discover, Offer, Request, Acknowledge. Entrega IP, máscara, gateway e DNS.</p>
<h4>NAT</h4><p><b>Estático</b>: um para um. <b>Dinâmico</b>: usa um conjunto de IPs. <b>PAT</b>: muitos para um, diferenciando pela porta.</p>
<h4>Sub-rede</h4><p>Um /26 deixa 6 bits para hosts: 2<sup>6</sup> = 64 endereços e 62 utilizáveis. Faixas privadas: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16.</p>
<h4>VLAN</h4><p>Cada VLAN é um domínio de broadcast. Porta <b>access</b> leva uma VLAN; porta <b>trunk</b> leva várias, com a etiqueta IEEE 802.1Q. VLANs só conversam por roteamento.</p>
<h4>VPN</h4><p><b>IPsec</b> atua na camada de rede: <b>AH</b> autentica e garante integridade; <b>ESP</b> também cifra. Modo <b>transporte</b> protege a carga; modo <b>túnel</b> protege o pacote inteiro. OpenVPN usa TLS.</p>
<h4>SDN</h4><p>Separa plano de controle (decide) do plano de dados (encaminha). A programação fica central, e o controlador passa a ser ponto crítico: precisa de redundância e proteção.</p>`,
["AH do IPsec não cifra. Quem cifra é o ESP.","CNAME aponta para nome, não para IP.","NAT não é firewall, embora esconda endereços internos."],
[["Hosts utilizáveis em um /27?","30 (2 elevado a 5, menos 2)."],["Registro DNS de e-mail?","MX."],["Padrão da etiqueta de VLAN?","IEEE 802.1Q."]],
[["Dispositivos em VLANs distintas do mesmo switch comunicam-se diretamente, sem necessidade de roteamento.",false,"É preciso roteamento entre VLANs."],
["No modo túnel do IPsec, o pacote IP original é encapsulado em um novo pacote.",true,"O pacote inteiro é protegido e recebe um novo cabeçalho."],
["Uma rede precisa acomodar 50 hosts com o menor desperdício de endereços. A máscara adequada é",["/26","/24","/25","/27","/28"],0,"/26 oferece 62 hosts. /27 oferece só 30."]]);

T("inf-lin","inf","Linux: comandos, permissões e serviços","BC",2,
"Quase toda questão de Linux é leitura de comando. Saiba o que cada opção faz e qual ferramenta pertence a qual família.",
`<h4>Permissões</h4><p>Leitura 4, escrita 2, execução 1. A ordem é dono, grupo e outros. <code>chmod 754</code> resulta em <code>rwxr-xr--</code>. <code>chown</code> muda o dono.</p>
<h4>Diretórios</h4><p><code>/etc</code> configuração, <code>/var/log</code> registros, <code>/home</code> usuários, <code>/proc</code> processos e kernel (virtual), <code>/dev</code> dispositivos. <code>/etc/fstab</code> define as montagens automáticas. <code>/etc/passwd</code> lista usuários; <code>/etc/shadow</code> guarda o hash das senhas.</p>
<pre>ps aux | grep java           # processos com "java"
find /dados -type f -name "*.log" -mtime +7
du -sh /home/ana             # tamanho do diretório
df -h                        # espaço por sistema de arquivos
systemctl enable --now nginx # inicia agora e no boot
journalctl -u nginx -f       # logs do serviço em tempo real
tail -n 50 app.log > fim.txt # > sobrescreve, >> acrescenta</pre>
<h4>Pacotes</h4><p>Debian e Ubuntu: <b>dpkg</b> instala um arquivo .deb e não resolve dependências; <b>apt</b> resolve. Red Hat e Fedora: <b>rpm</b> e <b>dnf</b>.</p>
<h4>Processos</h4><p><code>kill -15</code> pede o encerramento (SIGTERM). <code>kill -9</code> força (SIGKILL).</p>
<h4>SELinux</h4><p><b>Enforcing</b> bloqueia e registra. <b>Permissive</b> só registra. <b>Disabled</b> desliga.</p>`,
["dpkg não baixa nem resolve dependências sozinho.","du mede diretório. df mede sistema de arquivos.","Swap é área de troca da memória, não local de configuração do kernel."],
[["chmod 640 em letras?","rw-r-----"],["Modo do SELinux que só registra?","Permissive."],["Comando para ver logs do systemd?","journalctl."]],
[["O comando dpkg resolve e baixa automaticamente as dependências de um pacote a partir dos repositórios.",false,"Isso é feito pelo apt."],
["No Linux, o operador >> acrescenta a saída ao final do arquivo, sem apagar o conteúdo existente.",true,"O operador > é que sobrescreve."],
["Um arquivo deve permitir leitura, escrita e execução ao dono, leitura e execução ao grupo e nada aos outros. O comando é",["chmod 750 arquivo","chmod 755 arquivo","chmod 640 arquivo","chmod 770 arquivo","chmod 570 arquivo"],0,"7 = rwx, 5 = r-x, 0 = nenhuma permissão."]]);

T("inf-k8s","inf","Docker e Kubernetes","BC",1,
"O contêiner compartilha o kernel do host. O Kubernetes decide onde cada contêiner roda e mantém o estado que você declarou.",
`<table><tr><th></th><th>Contêiner</th><th>Máquina virtual</th></tr><tr><td>Isolamento</td><td>Namespaces e cgroups</td><td>Hipervisor</td></tr><tr><td>Sistema operacional</td><td>Compartilha o kernel</td><td>Tem o próprio</td></tr><tr><td>Início</td><td>Segundos ou menos</td><td>Mais lento</td></tr></table>
<h4>Plano de controle do Kubernetes</h4><ul><li><b>kube-apiserver</b>: porta de entrada de tudo.</li><li><b>etcd</b>: banco chave-valor com o estado do cluster.</li><li><b>kube-scheduler</b>: escolhe o nó de cada Pod novo.</li><li><b>kube-controller-manager</b>: aproxima o estado real do desejado.</li></ul>
<h4>Nos nós</h4><p><b>kubelet</b> garante os contêineres dos Pods. <b>kube-proxy</b> cuida das regras de rede. O <b>runtime</b> (containerd, CRI-O) executa os contêineres.</p>
<h4>Objetos</h4><p><b>Pod</b>: menor unidade; um ou mais contêineres que dividem rede e volumes, sempre no mesmo nó. <b>Deployment</b>: réplicas e atualização gradual. <b>StatefulSet</b>: identidade estável. <b>DaemonSet</b>: um Pod por nó. <b>Service</b>: endereço estável (ClusterIP, NodePort, LoadBalancer). <b>Ingress</b>: rota HTTP. <b>ConfigMap</b> e <b>Secret</b>: configuração. <b>HPA</b>: escala o número de Pods.</p>
<pre>apiVersion: v1
kind: Service
metadata: { name: provas }
spec:
  selector: { app: provas }     # liga aos Pods com esta label
  ports: [ { port: 80, targetPort: 8080 } ]</pre>
<h4>Sondas</h4><p><b>Liveness</b>: reinicia se falhar. <b>Readiness</b>: tira do tráfego se falhar. <b>Startup</b>: protege quem demora a iniciar.</p>`,
["O scheduler escolhe o nó, mas não executa o contêiner. Quem garante a execução é o kubelet.","Secret vem apenas codificado em base64 por padrão. Isso não é criptografia.","Um Pod não se divide entre dois nós."],
[["Onde fica o estado do cluster?","No etcd."],["Sonda que reinicia o contêiner?","Liveness."],["Objeto que garante um Pod por nó?","DaemonSet."]],
[["O kube-scheduler é o componente que armazena o estado do cluster Kubernetes.",false,"O estado fica no etcd. O scheduler escolhe o nó dos Pods."],
["Os contêineres de um mesmo Pod são executados sempre no mesmo nó.",true,"O Pod é a unidade de agendamento."],
["Um contêiner está em execução, mas ainda carrega dados e não deve receber requisições. A sonda que o retira do balanceamento até ficar pronto é",["readiness","liveness","ingress","rollout","affinity"],0,"A falha de readiness tira o Pod dos endpoints do Service."]]);

T("inf-nuv","inf","Computação em nuvem","BC",1,
"Em IaaS você cuida do sistema operacional para cima. Em PaaS, da aplicação e dos dados. Em SaaS, só do uso e dos dados.",
`<p><b>Caiu na discursiva do TCE-PE em 2026 (FGV)</b>: diferenciar IaaS, PaaS e SaaS e classificar seis iniciativas.</p>
<table><tr><th>Camada</th><th>IaaS</th><th>PaaS</th><th>SaaS</th></tr><tr><td>Aplicação</td><td>Cliente</td><td>Cliente</td><td>Provedor</td></tr><tr><td>Runtime e middleware</td><td>Cliente</td><td>Provedor</td><td>Provedor</td></tr><tr><td>Sistema operacional</td><td>Cliente</td><td>Provedor</td><td>Provedor</td></tr><tr><td>Virtualização e hardware</td><td>Provedor</td><td>Provedor</td><td>Provedor</td></tr><tr><td>Exemplo</td><td>Máquina virtual, disco</td><td>Banco gerenciado, plataforma de deploy</td><td>E-mail pelo navegador</td></tr></table>
<h4>Cinco características do NIST</h4><p>Autosserviço sob demanda, amplo acesso pela rede, agrupamento de recursos, elasticidade rápida e serviço medido.</p>
<h4>Quatro modelos de implantação</h4><p>Pública, privada, comunitária e híbrida. <b>Multicloud</b> é usar mais de um provedor, conceito que não está entre os quatro do NIST.</p>
<h4>Responsabilidade compartilhada</h4><p>O provedor protege a nuvem. O cliente protege o que põe nela: dados, identidades e configuração. No SaaS, dados e acessos ainda são do cliente.</p>
<h4>Elasticidade e escalabilidade</h4><p><b>Escalabilidade</b> é poder crescer. <b>Elasticidade</b> é crescer e encolher conforme a demanda.</p>`,
["Em SaaS, o cliente não gerencia o sistema operacional, mas responde por seus dados e acessos.","Nuvem privada pode ficar no provedor ou dentro da organização.","Elasticidade inclui reduzir recursos."],
[["Banco de dados gerenciado: qual modelo?","PaaS."],["Quais são os modelos de implantação do NIST?","Pública, privada, comunitária e híbrida."],["Quem corrige o sistema operacional no IaaS?","O cliente."]],
[["No modelo PaaS, cabe ao cliente instalar e atualizar o sistema operacional dos servidores.",false,"Isso é do provedor. O cliente cuida da aplicação e dos dados."],
["A cobrança conforme o uso medido é uma das características essenciais da computação em nuvem.",true,"É o serviço medido, segundo o NIST."],
["Um órgão migra um sistema legado para máquinas virtuais em nuvem e mantém sob sua gestão o sistema operacional e o middleware. O modelo contratado é",["IaaS","PaaS","SaaS","FaaS","DaaS"],0,"O cliente ainda gerencia do sistema operacional para cima."]]);

T("inf-obs","inf","Infraestrutura como código e observabilidade","B",1,
"Infraestrutura como código descreve o ambiente em arquivo versionado. Observabilidade se apoia em métricas, logs e traces.",
`<h4>Infraestrutura como código</h4><table><tr><th>Ferramenta</th><th>Foco</th><th>Como age</th></tr><tr><td>Terraform</td><td>Provisionar recursos</td><td>Declarativo, guarda arquivo de estado</td></tr><tr><td>Ansible</td><td>Configurar máquinas</td><td>YAML, sem agente, por SSH ou WinRM</td></tr><tr><td>Puppet e Chef</td><td>Configurar máquinas</td><td>Em geral com agente</td></tr></table>
<p><b>Declarativo</b>: diz o resultado desejado. <b>Imperativo</b>: diz os passos. <b>Idempotência</b>: rodar de novo não muda o que já está certo. <b>Drift</b>: diferença entre o código e o ambiente real.</p>
<h4>Três pilares</h4><p><b>Métrica</b>: número no tempo. <b>Log</b>: registro de evento. <b>Trace</b>: caminho de uma requisição entre serviços.</p>
<h4>Prometheus</h4><p>Coleta por <b>pull</b> em endpoints <code>/metrics</code>, guarda séries temporais e consulta com PromQL. Tipos: <b>counter</b> (só sobe ou zera no reinício), <b>gauge</b> (sobe e desce), <b>histogram</b> e <b>summary</b>. O <b>Alertmanager</b> envia os alertas.</p>
<h4>Grafana</h4><p>Mostra painéis a partir de várias fontes de dados. Em geral não armazena as métricas: consulta a fonte.</p>
<h4>APM</h4><p>Acompanha desempenho da aplicação, com tempo de resposta, erros e traces. OpenTelemetry padroniza a coleta.</p>
<h4>SRE</h4><p><b>SLI</b> é a medida, <b>SLO</b> é a meta, <b>SLA</b> é o acordo com consequência.</p>`,
["Ansible não exige agente instalado no nó gerenciado.","Counter não diminui, salvo ao reiniciar. Uso de memória é gauge.","Prometheus coleta e armazena. Grafana visualiza."],
[["Temperatura de um servidor: counter ou gauge?","Gauge."],["O que é drift?","Diferença entre o ambiente real e o descrito em código."],["Linguagem de consulta do Prometheus?","PromQL."]],
[["O Ansible exige a instalação de um agente em cada servidor gerenciado.",false,"Ele é agentless: usa SSH ou WinRM."],
["No Prometheus, a métrica do tipo gauge representa valor que pode aumentar ou diminuir.",true,"Exemplos: memória em uso e temperatura."],
["Executar duas vezes o mesmo playbook e obter o mesmo estado final, sem alterações indevidas na segunda execução, é uma propriedade chamada",["idempotência","elasticidade","atomicidade","multiplexação","redundância"],0,"O resultado não muda com a repetição."]]);

T("inf-ha","inf","Alta disponibilidade, virtualização, RAID e backup","BC",2,
"Failover passa a carga para o reserva. Failback devolve ao principal depois do conserto.",
`<h4>Disponibilidade</h4><p><code>Disponibilidade = MTBF / (MTBF + MTTR)</code>. Com 99,9% ao ano, a parada é de cerca de 8 horas e 46 minutos. Em série, multiplique as disponibilidades. Em paralelo: <code>1 - (1-a)(1-b)</code>.</p>
<p><b>RPO</b>: quanto dado aceito perder. <b>RTO</b>: quanto tempo aceito ficar parado.</p>
<h4>Virtualização</h4><p><b>Tipo 1</b> (bare-metal): ESXi, Hyper-V, KVM. <b>Tipo 2</b> (sobre um sistema operacional): VirtualBox, VMware Workstation. <b>Migração ao vivo</b> move a máquina virtual ligada, com interrupção mínima.</p>
<h4>RAID</h4><table><tr><th>Nível</th><th>Mínimo</th><th>Tolera</th><th>Capacidade útil</th></tr><tr><td>0</td><td>2</td><td>Nenhum disco</td><td>100%</td></tr><tr><td>1</td><td>2</td><td>1 disco no par</td><td>50%</td></tr><tr><td>5</td><td>3</td><td>1 disco</td><td>n - 1</td></tr><tr><td>6</td><td>4</td><td>2 discos</td><td>n - 2</td></tr><tr><td>10</td><td>4</td><td>1 por espelho</td><td>50%</td></tr></table>
<h4>Backup</h4><p><b>Completo</b>: tudo. <b>Diferencial</b>: o que mudou desde o último completo; restaura com 2 conjuntos. <b>Incremental</b>: o que mudou desde o último backup; restaura com o completo e todos os incrementais. Regra 3-2-1: três cópias, duas mídias, uma fora do local.</p>
<h4>Armazenamento</h4><p><b>DAS</b> ligado direto, <b>NAS</b> por arquivo na rede (NFS, SMB), <b>SAN</b> por bloco (Fibre Channel, iSCSI).</p>`,
["RAID não é backup: exclusão indevida é replicada.","O incremental grava mais rápido e restaura mais devagar que o diferencial.","RAID 0 melhora desempenho e não tem redundância."],
[["RPO mede tempo parado ou dado perdido?","Dado perdido."],["RAID 6 com 6 discos de 2 TB: capacidade útil?","8 TB."],["Voltar ao servidor principal após o conserto?","Failback."]],
[["O RAID 5 tolera a falha simultânea de dois discos.",false,"Tolera apenas um. O RAID 6 tolera dois."],
["Failover é a transferência automática da carga para um componente redundante quando o principal falha.",true,"O retorno ao principal é o failback."],
["Houve backup completo no domingo e incrementais de segunda a quarta. Para restaurar os dados na quinta, são necessários",["o completo e os três incrementais","apenas o completo","o completo e o incremental de quarta","apenas os três incrementais","apenas o incremental de quarta"],0,"Cada incremental só guarda o que mudou desde o backup anterior."]]);
