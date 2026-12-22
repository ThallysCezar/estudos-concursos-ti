/* Aprofundamento de Infraestrutura e Nuvem e de Banco de Dados. Formato em fundo-eng.js. */
F("inf-osi",`
<h4>Encapsulamento: o que acontece com o dado</h4>
<figure class="fig"><svg viewBox="0 0 640 190" role="img" aria-label="Cada camada acrescenta seu cabeçalho ao dado que recebe da camada de cima"><rect class="b" x="400" y="8" width="230" height="36" rx="8"/><rect class="b" x="290" y="54" width="340" height="36" rx="8"/><rect class="b" x="180" y="100" width="450" height="36" rx="8"/><rect class="b" x="70" y="146" width="560" height="36" rx="8"/><path class="l" d="M400 54v36M290 100v36M180 146v36"/><text x="515" y="31">Dados da aplicação</text><text x="345" y="77">TCP</text><text x="515" y="77">dados</text><text x="235" y="123">IP</text><text x="460" y="123">segmento</text><text x="125" y="169">Ethernet</text><text x="405" y="169">pacote</text></svg><figcaption>De cima para baixo: dados, segmento, pacote e quadro. No destino, cada camada retira o cabeçalho que lhe cabe.</figcaption></figure>
<h4>OSI e TCP/IP lado a lado</h4>
<table><tr><th>TCP/IP (4 camadas)</th><th>Equivale no OSI</th></tr><tr><td>Aplicação</td><td>5, 6 e 7</td></tr><tr><td>Transporte</td><td>4</td></tr><tr><td>Internet</td><td>3</td></tr><tr><td>Acesso à rede</td><td>1 e 2</td></tr></table>
<p>O TLS não cabe bem no OSI: fica entre o transporte e a aplicação. Muitos autores o põem na camada 6 ou na 5. Leia o que o item afirma antes de julgar.</p>
<h4>A conexão TCP em detalhe</h4>
<ol><li>Cliente envia <b>SYN</b>, com seu número de sequência inicial.</li><li>Servidor responde <b>SYN-ACK</b>.</li><li>Cliente envia <b>ACK</b>, e a conexão está aberta.</li></ol>
<p>Para fechar, cada lado envia <b>FIN</b> e recebe ACK, em geral quatro mensagens. <b>RST</b> encerra de forma abrupta. O ataque <b>SYN flood</b> manda muitos SYN e nunca completa o terceiro passo, o que enche a fila do servidor.</p>
<p><b>Controle de fluxo</b> protege o <i>receptor</i>, pela janela que ele anuncia. <b>Controle de congestionamento</b> protege a <i>rede</i>: a janela cresce depressa na partida lenta e encolhe quando há perda.</p>
<h4>IPv4 e IPv6</h4>
<table><tr><th></th><th>IPv4</th><th>IPv6</th></tr><tr><td>Tamanho</td><td>32 bits</td><td>128 bits</td></tr><tr><td>Escrita</td><td>Decimal, 4 octetos</td><td>Hexadecimal, 8 grupos</td></tr><tr><td>Broadcast</td><td>Existe</td><td>Não existe: usa multicast</td></tr><tr><td>Fragmentação</td><td>Origem ou roteador</td><td>Só na origem</td></tr><tr><td>IP para MAC</td><td>ARP</td><td>NDP, sobre ICMPv6</td></tr></table>
<p>No IPv6, zeros à esquerda caem, e uma única sequência de grupos zerados vira <code>::</code>. Assim, <code>2001:0db8:0000:0000:0000:0000:0000:0001</code> vira <code>2001:db8::1</code>.</p>
<h4>Roteamento</h4>
<table><tr><th>Protocolo</th><th>Tipo</th><th>Escolhe por</th></tr><tr><td>RIP</td><td>Interno, vetor de distância</td><td>Número de saltos, no máximo 15</td></tr><tr><td>OSPF</td><td>Interno, estado de enlace</td><td>Custo, com o algoritmo de Dijkstra</td></tr><tr><td>BGP</td><td>Externo, vetor de caminho</td><td>Políticas entre sistemas autônomos</td></tr></table>
<p>O roteador escolhe sempre a rota com o <b>prefixo mais longo</b> que casa com o destino. O <b>TTL</b> cai 1 a cada salto e, ao chegar a zero, o pacote é descartado. É o que o <code>traceroute</code> explora.</p>
<h4>Switch e laços</h4>
<p>O switch aprende os MACs de origem e monta sua tabela. Se não conhece o destino, envia por todas as portas menos a de entrada. Ligações redundantes criam laço, e o <b>STP</b> (802.1D) bloqueia portas para evitá-lo.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "O ARP resolve nome de domínio em endereço IP." Errado: isso é DNS. O <b>ARP</b> descobre o MAC a partir do IP, dentro da rede local. Outro clássico é dizer que o switch de camada 2 separa domínios de broadcast. Ele separa domínios de colisão. Para broadcast, é preciso roteador ou VLAN.</p></section>`,
[["Controle de fluxo protege quem?","O receptor. O de congestionamento protege a rede."],["O que o ARP descobre?","O MAC a partir do IP, na rede local."],["Existe broadcast no IPv6?","Não. Ele usa multicast."],["Que protocolo de roteamento liga sistemas autônomos?","BGP."]],
[["O endereço IPv6 2001:db8::1::5 é válido, pois a abreviação :: pode ser usada mais de uma vez.",false,"O :: só pode aparecer uma vez, senão não se sabe quantos zeros cada um representa."],
["Um roteador tem rotas para 10.0.0.0/8 e 10.1.2.0/24. Um pacote para 10.1.2.7 segue pela rota",["10.1.2.0/24, por ter o prefixo mais longo","10.0.0.0/8, por abranger mais endereços","que foi cadastrada primeiro","padrão, sempre","de menor TTL"],0,"Vence a rota mais específica."],
["No encerramento normal de uma conexão TCP, usa-se a flag FIN.",true,"Cada lado sinaliza o fim com FIN. RST encerra de forma abrupta."]]);

F("inf-red",`
<h4>Calcular sub-rede sem sofrer</h4>
<p>Problema: qual é a rede, o broadcast e a faixa de hosts de <code>192.168.10.77/27</code>?</p>
<ol><li>/27 deixa 5 bits para hosts: blocos de 2<sup>5</sup> = <b>32</b> endereços.</li><li>As redes começam em 0, 32, 64, 96 e assim por diante. O 77 está entre 64 e 95.</li><li>Rede: <b>192.168.10.64</b>. Broadcast: <b>192.168.10.95</b>.</li><li>Hosts: de <b>.65 a .94</b>, ou seja, 30 utilizáveis.</li></ol>
<table><tr><th>Prefixo</th><th>Máscara</th><th>Endereços</th><th>Hosts</th></tr><tr><td>/24</td><td>255.255.255.0</td><td>256</td><td>254</td></tr><tr><td>/25</td><td>255.255.255.128</td><td>128</td><td>126</td></tr><tr><td>/26</td><td>255.255.255.192</td><td>64</td><td>62</td></tr><tr><td>/27</td><td>255.255.255.224</td><td>32</td><td>30</td></tr><tr><td>/28</td><td>255.255.255.240</td><td>16</td><td>14</td></tr><tr><td>/30</td><td>255.255.255.252</td><td>4</td><td>2</td></tr></table>
<h4>Resolução DNS passo a passo</h4>
<p>Seu computador pergunta ao <b>resolvedor</b> (consulta recursiva). Se ele não tiver a resposta em cache, pergunta em sequência ao servidor <b>raiz</b>, ao servidor do <b>domínio de topo</b> (.br) e ao servidor <b>autoritativo</b> do domínio (consultas iterativas). O <b>TTL</b> do registro diz por quanto tempo a resposta pode ficar em cache.</p>
<p><b>DNSSEC</b> assina os registros: garante origem e integridade, mas não sigilo. Quem cifra a consulta é o DNS sobre TLS (DoT) ou sobre HTTPS (DoH).</p>
<h4>E-mail e DNS</h4>
<table><tr><th>Registro</th><th>Pergunta que responde</th></tr><tr><td>SPF</td><td>Que servidores podem enviar em nome do domínio?</td></tr><tr><td>DKIM</td><td>A mensagem foi assinada pelo domínio e chegou sem alteração?</td></tr><tr><td>DMARC</td><td>O que fazer se SPF e DKIM falharem? Nada, quarentena ou rejeição</td></tr></table>
<h4>DHCP entre redes</h4>
<p>O Discover é broadcast, e broadcast não passa pelo roteador. Se o servidor DHCP fica em outra rede, o roteador age como <b>relay</b> e repassa o pedido. Sem resposta de servidor, o computador pode se atribuir um endereço 169.254.x.x, o que indica falha no DHCP.</p>
<h4>IPsec e tipos de VPN</h4>
<p>O <b>IKE</b> negocia chaves e parâmetros, usando a porta UDP 500 (4500 quando há NAT). Depois, AH ou ESP protegem o tráfego. O AH não combina com NAT, porque autentica campos do cabeçalho que o NAT altera. A VPN <b>site a site</b> liga redes; a de <b>acesso remoto</b> liga uma pessoa à rede.</p>
<h4>SDN em três planos</h4>
<p>O plano de <b>dados</b> encaminha pacotes. O de <b>controle</b> decide o caminho, em um controlador central. O de <b>aplicação</b> traz os programas que pedem o comportamento da rede. A interface <b>sul</b> liga controlador e equipamentos (OpenFlow é um exemplo). A interface <b>norte</b> liga controlador e aplicações, em geral por API REST. <b>NFV</b> é outra ideia: funções como firewall viram software em servidores comuns.</p>
<h4>Redes sem fio</h4>
<p>O Wi-Fi é a família 802.11 e usa <b>CSMA/CA</b>, que evita colisão. A Ethernet compartilhada usava CSMA/CD, que a detecta. O <b>WPA2</b> usa AES-CCMP. O <b>WPA3</b> troca o acordo de chaves pelo SAE, mais resistente a ataque de dicionário. O WEP é inseguro.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Um registro CNAME aponta um nome para um endereço IP." Errado: CNAME aponta para outro <b>nome</b>. Quem aponta para IP é A ou AAAA. Em sub-rede, a pegadinha é esquecer de descontar rede e broadcast ao contar hosts.</p></section>`,
[["Quantos hosts cabem em um /28?","14."],["O que o DMARC define?","O que fazer quando SPF e DKIM falham."],["Um endereço 169.254.x.x indica o quê?","Que o computador não obteve resposta do DHCP."],["DNSSEC cifra a consulta?","Não. Garante origem e integridade."]],
[["O host 172.16.5.130/25 pertence à rede",["172.16.5.128","172.16.5.0","172.16.5.64","172.16.5.192","172.16.5.255"],0,"/25 forma blocos de 128: redes em .0 e .128. O 130 fica no segundo bloco."],
["O DNSSEC garante a confidencialidade das consultas feitas pelo usuário.",false,"Ele assina registros, o que dá autenticidade e integridade. O sigilo vem de DoT ou DoH."],
["Em SDN, a interface norte conecta o controlador às aplicações.",true,"A interface sul é a que conecta o controlador aos equipamentos."]]);

F("inf-lin",`
<h4>Permissões especiais</h4>
<table><tr><th>Bit</th><th>Octal</th><th>Efeito</th><th>Exemplo</th></tr><tr><td>SUID</td><td>4000</td><td>O programa roda com a identidade do dono</td><td><code>/usr/bin/passwd</code> aparece como <code>rwsr-xr-x</code></td></tr><tr><td>SGID</td><td>2000</td><td>Roda com o grupo; em diretório, arquivos novos herdam o grupo</td><td>Pasta de equipe</td></tr><tr><td>Sticky</td><td>1000</td><td>Em diretório, só o dono do arquivo (ou o do diretório, ou o root) apaga</td><td><code>/tmp</code>, com <code>rwxrwxrwt</code></td></tr></table>
<p>Em <b>diretório</b>, as letras mudam de sentido: <code>r</code> lista os nomes, <code>w</code> cria e apaga entradas e <code>x</code> permite entrar. Para apagar um arquivo, importa a permissão do diretório, e não a do arquivo.</p>
<p>A <b>umask</b> retira permissões na criação. Com 022, arquivo nasce 644 (666 menos 022) e diretório nasce 755.</p>
<h4>Modo simbólico</h4>
<pre>chmod u+x script.sh      # dono ganha execução
chmod go-w dados.txt     # grupo e outros perdem escrita
chmod a=r aviso.txt      # todos só leem
chown -R ana:ti /srv/app # dono e grupo, com subpastas</pre>
<h4>Redirecionar e encadear</h4>
<table><tr><th>Símbolo</th><th>Efeito</th></tr><tr><td><code>|</code></td><td>A saída de um vira entrada do outro</td></tr><tr><td><code>2&gt;</code></td><td>Redireciona só o erro</td></tr><tr><td><code>&gt; f 2&gt;&amp;1</code></td><td>Saída e erro no mesmo arquivo</td></tr><tr><td><code>a &amp;&amp; b</code></td><td>Executa b só se a deu certo</td></tr><tr><td><code>a || b</code></td><td>Executa b só se a falhou</td></tr><tr><td><code>a &amp;</code></td><td>Roda em segundo plano</td></tr></table>
<h4>Texto na linha de comando</h4>
<pre>grep -i erro app.log | wc -l            # conta linhas com "erro"
cut -d: -f1 /etc/passwd | sort          # nomes de usuário em ordem
awk '{print $1}' acessos.log | sort | uniq -c | sort -rn | head
sed 's/http:/https:/g' links.txt        # troca e mostra; -i grava</pre>
<p>A terceira linha é um clássico: lista os endereços que mais acessaram. O <code>uniq</code> só junta linhas vizinhas, por isso vem depois do <code>sort</code>.</p>
<h4>Links</h4>
<p>O <b>link físico</b> é outro nome para o mesmo inode: apagar o original não perde o conteúdo. Ele não atravessa sistemas de arquivos. O <b>link simbólico</b> (<code>ln -s</code>) guarda o caminho e quebra se o alvo sumir.</p>
<h4>Agendamento</h4>
<pre># minuto hora dia mês dia-da-semana comando
30 2 * * 1  /opt/backup.sh     # toda segunda, às 2h30
*/10 * * * * /opt/checa.sh     # a cada 10 minutos</pre>
<h4>Armazenamento e inicialização</h4>
<p>O <b>LVM</b> junta discos físicos (PV) em um grupo (VG), de onde saem volumes lógicos (LV) que podem crescer. A partida segue firmware, carregador (GRUB), kernel e <b>systemd</b>, o processo de PID 1. Processo <b>zumbi</b> já terminou, mas o pai não leu o resultado. Processo <b>órfão</b> perdeu o pai e é adotado, em geral, pelo PID 1.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O comando <code>chmod 640 arq</code> permite que outros usuários leiam o arquivo." Errado: 6 é leitura e escrita para o dono, 4 é leitura para o grupo e 0 é nada para os outros. Monte sempre os três grupos antes de responder.</p></section>`,
[["Que bit protege arquivos alheios em /tmp?","Sticky bit."],["umask 027 cria arquivo com que permissão?","640."],["Por que usar sort antes de uniq?","Porque uniq só junta linhas vizinhas."],["Link simbólico sobrevive ao apagar o original?","Não. O link físico, sim."]],
[["A entrada de cron \"0 6 * * 1-5 /opt/rel.sh\" executa o script",["às 6h, de segunda a sexta","às 6h, do dia 1 ao dia 5","a cada 6 minutos, em dias úteis","aos 6 minutos de cada hora","às 5h, uma vez por semana"],0,"Minuto 0, hora 6, qualquer dia e mês, dias da semana de 1 a 5."],
["Para apagar um arquivo, o usuário precisa ter permissão de escrita no próprio arquivo.",false,"O que conta é a permissão de escrita e execução no diretório."],
["O comando make && make install só executa a segunda parte se a primeira terminar com sucesso.",true,"O operador && depende do código de saída zero."]]);

F("inf-k8s",`
<h4>Imagem, camadas e Dockerfile</h4>
<pre>FROM maven:3-eclipse-temurin-21 AS build     # estágio 1: compila
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline                # camada reaproveitada
COPY src ./src
RUN mvn package

FROM eclipse-temurin:21-jre                  # estágio 2: só executa
COPY --from=build /app/target/app.jar /app.jar
USER 1000                                    # não roda como root
ENTRYPOINT ["java","-jar","/app.jar"]</pre>
<p>Cada instrução que altera arquivos cria uma <b>camada</b>, e a camada sem mudança vem do cache. Por isso o <code>pom.xml</code> é copiado antes do código. O <b>multi-stage</b> deixa o compilador fora da imagem final, que fica menor e com menos superfície de ataque.</p>
<table><tr><th>Par</th><th>Diferença</th></tr><tr><td>CMD e ENTRYPOINT</td><td>CMD é o padrão, substituído pelos argumentos do <code>docker run</code>. ENTRYPOINT fixa o executável.</td></tr><tr><td>COPY e ADD</td><td>ADD também baixa de URL e extrai tar local. Prefira COPY.</td></tr><tr><td>Volume e bind mount</td><td>Volume é gerido pelo Docker. Bind mount aponta para uma pasta do host.</td></tr><tr><td>EXPOSE e -p</td><td>EXPOSE só documenta. <code>-p 8080:80</code> publica a porta (host:contêiner).</td></tr></table>
<h4>O que acontece após kubectl apply</h4>
<ol><li>O <b>kube-apiserver</b> autentica, autoriza, valida e grava no <b>etcd</b>.</li><li>O controlador de Deployment cria um <b>ReplicaSet</b>, que cria os Pods.</li><li>O <b>scheduler</b> escolhe um nó para cada Pod.</li><li>O <b>kubelet</b> do nó pede ao runtime que baixe a imagem e inicie os contêineres.</li><li>O Service passa a enviar tráfego quando o Pod fica pronto.</li></ol>
<p>Só o apiserver fala com o etcd. O modelo é <b>declarativo</b>: você descreve o estado, e os controladores trabalham para chegar nele.</p>
<h4>Sondas</h4>
<table><tr><th>Sonda</th><th>Se falhar</th></tr><tr><td>Liveness</td><td>O contêiner é reiniciado</td></tr><tr><td>Readiness</td><td>O Pod sai do Service, sem reiniciar</td></tr><tr><td>Startup</td><td>Segura as outras até a aplicação lenta subir</td></tr></table>
<h4>Recursos e qualidade de serviço</h4>
<p><b>requests</b> é o que o scheduler reserva. <b>limits</b> é o teto. Passar do limite de memória leva ao encerramento (<b>OOMKilled</b>). Passar do limite de CPU só desacelera.</p>
<h4>Escala</h4>
<p>O <b>HPA</b> muda o número de Pods. O <b>VPA</b> muda os recursos de cada Pod. O <b>Cluster Autoscaler</b> muda o número de nós.</p>
<h4>Isolamento e acesso</h4>
<p><b>Namespace</b> do Kubernetes organiza recursos; não confunda com o namespace do kernel, que isola processos. <b>RBAC</b> usa Role e RoleBinding (em um namespace) ou ClusterRole e ClusterRoleBinding (no cluster). <b>NetworkPolicy</b> limita o tráfego entre Pods; sem nenhuma, todos conversam. <b>Secret</b> fica em base64, que é codificação, e não cifra. É preciso ativar a cifra no etcd e restringir o acesso.</p>
<h4>Estado que persiste</h4>
<p><b>PersistentVolume</b> é o disco. <b>PersistentVolumeClaim</b> é o pedido do Pod. <b>StorageClass</b> cria o disco sob demanda.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Item: "Se a readiness falha, o kubelet reinicia o contêiner." Errado, isso é a liveness. Outro: "Pods de um Deployment mantêm nome e disco fixos." Errado, quem dá identidade estável é o <b>StatefulSet</b>.</p></section>`,
[["Que sonda reinicia o contêiner?","Liveness. A readiness só o tira do Service."],["Secret do Kubernetes é cifrado por padrão?","Não. Fica em base64."],["Que componente fala diretamente com o etcd?","Só o kube-apiserver."],["O que faz passar do limite de memória?","O contêiner é encerrado (OOMKilled)."]],
[["Uma aplicação demora a aceitar conexões após iniciar, mas funciona bem depois. Para evitar tráfego antes da hora, configura-se",["a readiness probe","o NodePort","o ConfigMap","o DaemonSet","o limite de CPU"],0,"O Pod só entra no Service quando a readiness passa."],
["O HPA aumenta a memória e a CPU reservadas para cada Pod existente.",false,"Quem ajusta recursos por Pod é o VPA. O HPA muda o número de réplicas."],
["A instrução EXPOSE do Dockerfile publica a porta no host.",false,"Ela só documenta. A publicação é feita com -p."]]);

F("inf-nuv",`
<h4>Classificar um serviço em segundos</h4>
<p>Faça duas perguntas. Eu administro o sistema operacional? Se sim, é <b>IaaS</b>. Se não, eu entrego código ou configuro uma plataforma? Se sim, é <b>PaaS</b>. Se eu apenas uso o programa pronto, é <b>SaaS</b>.</p>
<table><tr><th>Iniciativa</th><th>Modelo</th><th>Justificativa</th></tr><tr><td>Migrar servidores de arquivos para máquinas virtuais na nuvem</td><td>IaaS</td><td>O órgão ainda cuida do sistema operacional</td></tr><tr><td>Publicar uma aplicação Java enviando só o código</td><td>PaaS</td><td>A plataforma cuida do runtime e da escala</td></tr><tr><td>Adotar correio eletrônico e videoconferência por assinatura</td><td>SaaS</td><td>O órgão só configura e usa</td></tr><tr><td>Usar banco de dados gerenciado</td><td>PaaS</td><td>O provedor aplica correções e faz backup</td></tr></table>
<h4>As seis estratégias de migração</h4>
<table><tr><th>Estratégia</th><th>O que é</th></tr><tr><td>Rehost</td><td>Mover como está (lift and shift)</td></tr><tr><td>Replatform</td><td>Pequenos ajustes, como trocar por banco gerenciado</td></tr><tr><td>Refactor</td><td>Redesenhar para a nuvem</td></tr><tr><td>Repurchase</td><td>Trocar por um SaaS</td></tr><tr><td>Retire</td><td>Desligar o que não é usado</td></tr><tr><td>Retain</td><td>Manter onde está</td></tr></table>
<h4>Regiões, zonas e desastre</h4>
<p>Uma <b>região</b> é uma área geográfica. Ela tem <b>zonas de disponibilidade</b>, que são centros de dados isolados e próximos. Distribuir em zonas protege contra a queda de um prédio. Distribuir em regiões protege contra um desastre maior e tem mais atraso e custo.</p>
<h4>Rede na nuvem</h4>
<p>A <b>VPC</b> é a rede privada do cliente, dividida em sub-redes. A sub-rede pública tem rota para a internet. A privada sai por um <b>NAT gateway</b> e não recebe conexões de fora. O <b>grupo de segurança</b> atua na instância e guarda estado: se a entrada foi permitida, a resposta sai. A <b>ACL de rede</b> atua na sub-rede e, na AWS, não guarda estado.</p>
<h4>Armazenamento</h4>
<table><tr><th>Tipo</th><th>Acesso</th><th>Uso</th></tr><tr><td>Bloco</td><td>Como disco de uma máquina</td><td>Banco de dados, sistema operacional</td></tr><tr><td>Arquivo</td><td>Pasta compartilhada por rede</td><td>Vários servidores lendo os mesmos arquivos</td></tr><tr><td>Objeto</td><td>API HTTP, com chave e metadados</td><td>Fotos, backup, data lake</td></tr></table>
<h4>Custo</h4>
<p>Preço <b>sob demanda</b> é flexível e mais caro. <b>Reserva</b> dá desconto em troca de compromisso. <b>Spot</b> é barato e pode ser interrompido: serve a lote que tolera parada. <b>FinOps</b> reúne tecnologia, finanças e negócio para decidir gastos com dados.</p>
<p>Do ponto de vista contábil, a nuvem troca investimento (<b>CapEx</b>) por despesa de operação (<b>OpEx</b>).</p>
<h4>Nuvem no setor financeiro</h4>
<p>O Banco Central regula a contratação de nuvem e a política de segurança cibernética das instituições financeiras, na Resolução CMN 4.893/2021. Vale conhecer a ideia geral: a instituição continua responsável, avalia o fornecedor, comunica a contratação relevante e mantém plano de resposta a incidentes.</p>
<section class="caso"><h4>Na discursiva</h4><p>Classifique e <b>justifique</b> cada item com a divisão de responsabilidades. "Trata-se de PaaS, pois o órgão entrega apenas o código, enquanto o provedor administra sistema operacional e runtime." A classificação sem justificativa perde boa parte dos pontos.</p></section>`,
[["Lift and shift corresponde a qual estratégia?","Rehost."],["Que armazenamento é acessado por API HTTP com chave?","Objeto."],["Instância spot serve para quê?","Carga que tolera interrupção, como processamento em lote."]],
[["Distribuir servidores em duas zonas de disponibilidade da mesma região protege contra a indisponibilidade de toda a região.",false,"Protege contra a falha de uma zona. Para a região, é preciso outra região."],
["Um órgão assina uma ferramenta de gestão de tarefas usada só pelo navegador. O modelo é",["SaaS","PaaS","IaaS","FaaS","nuvem comunitária"],0,"O órgão só usa e configura o programa pronto."],
["Na nuvem, a troca de compra de equipamentos por pagamento conforme o uso representa a passagem de CapEx para OpEx.",true,"O investimento inicial vira despesa operacional."]]);

F("inf-obs",`
<h4>Monitorar e observar</h4>
<p><b>Monitoramento</b> acompanha perguntas já conhecidas: a CPU passou de 80%? <b>Observabilidade</b> permite investigar pergunta nova a partir dos dados que o sistema emite.</p>
<table><tr><th>Sinal</th><th>Responde</th><th>Exemplo de ferramenta</th></tr><tr><td>Métrica</td><td>Quanto e quando? Barata e boa para alerta</td><td>Prometheus</td></tr><tr><td>Log</td><td>O que aconteceu neste evento?</td><td>Elasticsearch, Loki</td></tr><tr><td>Rastro</td><td>Por onde a requisição passou e onde demorou?</td><td>Jaeger, Tempo</td></tr></table>
<p>O <b>OpenTelemetry</b> padroniza a coleta dos três, sem prender o sistema a um fornecedor. Um <b>rastro</b> é feito de <b>spans</b>, um para cada etapa, ligados pelo mesmo identificador.</p>
<h4>Prometheus por dentro</h4>
<p>Ele <b>busca</b> as métricas nos alvos de tempos em tempos (modelo pull) e guarda séries temporais. Tarefas curtas usam o Pushgateway. O Alertmanager agrupa e envia os alertas, e o Grafana exibe.</p>
<table><tr><th>Tipo</th><th>Comportamento</th></tr><tr><td>Counter</td><td>Só cresce ou zera ao reiniciar: total de requisições</td></tr><tr><td>Gauge</td><td>Sobe e desce: memória em uso</td></tr><tr><td>Histogram</td><td>Conta por faixas: tempo de resposta</td></tr></table>
<pre>rate(http_requests_total{status="500"}[5m])   # erros por segundo, média de 5 min</pre>
<h4>SLI, SLO e SLA</h4>
<p><b>SLI</b> é o que se mede: 99,95% das respostas foram corretas. <b>SLO</b> é a meta interna: 99,9%. <b>SLA</b> é o contrato, com consequência se falhar. O <b>orçamento de erro</b> é o que sobra da meta. Com SLO de 99,9% em 30 dias, sobram cerca de 43 minutos de falha. Se o orçamento acaba, o time prioriza estabilidade em vez de função nova.</p>
<h4>Os quatro sinais de ouro</h4>
<p>Latência, tráfego, erros e saturação. Meça a latência por percentil: o p99 mostra a experiência de quem está pior, que a média esconde.</p>
<h4>Terraform na prática</h4>
<pre>resource "aws_s3_bucket" "provas" {
  bucket = "provas-antigas"
}</pre>
<p>O ciclo é <code>init</code> (baixa os provedores), <code>plan</code> (mostra o que vai mudar), <code>apply</code> (aplica) e <code>destroy</code>. O <b>arquivo de estado</b> relaciona código e recursos reais. Ele pode conter segredos, então fica em local remoto, com acesso restrito e trava contra uso simultâneo.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela inverte SLO e SLA, ou diz que o Prometheus recebe as métricas enviadas pelas aplicações como regra. A regra é o contrário: ele vai buscar. O envio pelo Pushgateway é exceção.</p></section>`,
[["Counter ou gauge: memória em uso?","Gauge, porque sobe e desce."],["Quais são os quatro sinais de ouro?","Latência, tráfego, erros e saturação."],["O que o terraform plan faz?","Mostra as mudanças, sem aplicá-las."]],
[["O orçamento de erro corresponde à margem de falha permitida pelo SLO.",true,"Para um SLO de 99,9%, o orçamento é 0,1% do período."],
["Para descobrir em qual dos dez microsserviços uma requisição ficou lenta, o sinal mais adequado é",["o rastro distribuído","o counter de requisições","o log de acesso do balanceador","o gauge de memória","o relatório de SLA"],0,"O rastro mostra a duração de cada etapa da mesma requisição."]]);

F("inf-ha",`
<h4>Quanto tempo parado cabe em cada nove</h4>
<table><tr><th>Disponibilidade</th><th>Parada por ano</th></tr><tr><td>99%</td><td>cerca de 3,65 dias</td></tr><tr><td>99,9%</td><td>cerca de 8,8 horas</td></tr><tr><td>99,99%</td><td>cerca de 53 minutos</td></tr><tr><td>99,999%</td><td>cerca de 5 minutos</td></tr></table>
<p>Fórmula: <code>disponibilidade = MTBF ÷ (MTBF + MTTR)</code>. MTBF é o tempo médio entre falhas; MTTR é o tempo médio de reparo.</p>
<h4>Em série e em paralelo</h4>
<p>Componentes <b>em série</b> precisam funcionar todos: multiplique. Dois de 99% dão 0,99 × 0,99 = <b>98,01%</b>. Componentes <b>em paralelo</b> só param se todos falharem: 1 − (0,01 × 0,01) = <b>99,99%</b>. Redundância ajuda muito, desde que as falhas sejam independentes.</p>
<h4>RAID com conta</h4>
<table><tr><th>Nível</th><th>Mínimo</th><th>Útil com 4 discos de 2 TB</th><th>Tolera</th></tr><tr><td>0</td><td>2</td><td>8 TB</td><td>Nenhuma falha</td></tr><tr><td>1</td><td>2</td><td>2 TB, se os quatro forem cópias</td><td>Todos menos um</td></tr><tr><td>5</td><td>3</td><td>6 TB</td><td>1 disco</td></tr><tr><td>6</td><td>4</td><td>4 TB</td><td>2 discos</td></tr><tr><td>10</td><td>4</td><td>4 TB</td><td>1 por par</td></tr></table>
<p>RAID 5 e 6 pagam uma penalidade na escrita, porque recalculam a paridade. RAID protege contra falha de disco. Não protege contra exclusão, vírus ou incêndio, por isso não substitui backup.</p>
<h4>Backup</h4>
<table><tr><th>Tipo</th><th>Copia</th><th>Para restaurar</th></tr><tr><td>Completo</td><td>Tudo</td><td>Só ele</td></tr><tr><td>Diferencial</td><td>O que mudou desde o último completo</td><td>Completo e o último diferencial</td></tr><tr><td>Incremental</td><td>O que mudou desde o último backup de qualquer tipo</td><td>Completo e todos os incrementais, em ordem</td></tr></table>
<p>Exemplo: completo no domingo e falha na quinta à noite, depois do backup do dia. Com diferencial, use domingo e quinta. Com incremental, use domingo, segunda, terça, quarta e quinta.</p>
<p>A regra <b>3-2-1</b> pede três cópias, em dois tipos de mídia, com uma fora do local. Contra ransomware, uma cópia deve ser <b>imutável</b> ou desconectada. Backup que nunca foi restaurado em teste não é garantia.</p>
<h4>RPO e RTO na escolha da solução</h4>
<p><b>RPO</b> é quanto dado se aceita perder. <b>RTO</b> é em quanto tempo o serviço precisa voltar.</p>
<table><tr><th>Estratégia</th><th>RTO</th><th>Custo</th></tr><tr><td>Backup e restauração</td><td>Horas ou dias</td><td>Baixo</td></tr><tr><td>Cold site (espaço sem equipamento pronto)</td><td>Dias</td><td>Baixo</td></tr><tr><td>Warm site (parte pronta)</td><td>Horas</td><td>Médio</td></tr><tr><td>Hot site (tudo pronto e sincronizado)</td><td>Minutos</td><td>Alto</td></tr></table>
<p>Replicação <b>síncrona</b> confirma só depois de gravar nos dois lados: RPO perto de zero, com mais atraso. A <b>assíncrona</b> confirma antes: rápida, com alguma perda possível.</p>
<h4>Armazenamento em rede</h4>
<p><b>DAS</b> liga direto no servidor. <b>NAS</b> entrega arquivos pela rede (NFS, SMB). <b>SAN</b> entrega blocos por rede dedicada (Fibre Channel, iSCSI).</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O backup diferencial é mais rápido de restaurar que o incremental." Certo, porque usa só dois conjuntos. "E ocupa menos espaço." Errado: ele cresce a cada dia, até o próximo completo.</p></section>`,
[["Dois componentes de 99% em série dão quanto?","98,01%."],["Para restaurar com incremental, o que é preciso?","O completo e todos os incrementais em ordem."],["RAID 6 tolera quantas falhas?","Duas."],["NAS entrega arquivo ou bloco?","Arquivo. SAN entrega bloco."]],
[["Um arranjo RAID 5 com cinco discos de 4 TB oferece capacidade útil de",["16 TB","20 TB","12 TB","10 TB","8 TB"],0,"Perde-se o equivalente a um disco: (5 - 1) × 4 = 16 TB."],
["Um sistema com MTBF de 990 horas e MTTR de 10 horas tem disponibilidade de 99%.",true,"990 ÷ (990 + 10) = 0,99."],
["A replicação assíncrona garante RPO igual a zero.",false,"A confirmação vem antes da cópia remota, então pode haver perda das últimas gravações."]]);

F("bd-mod",`
<h4>Do texto ao modelo</h4>
<p>Enunciado: "Um candidato faz inscrição em vários concursos. Cada concurso tem vários cargos. A inscrição registra a data e o cargo escolhido."</p>
<ol><li>Substantivos viram entidades: CANDIDATO, CONCURSO, CARGO.</li><li>Verbos viram relacionamentos: <i>tem</i> (1:N entre concurso e cargo) e <i>inscreve-se</i> (N:M entre candidato e cargo).</li><li>O N:M com atributo próprio (data) vira tabela.</li></ol>
<pre>CANDIDATO(<u>id</u>, nome, cpf)
CONCURSO(<u>id</u>, nome, ano)
CARGO(<u>id</u>, nome, concurso_id → CONCURSO)
INSCRICAO(<u>candidato_id → CANDIDATO, cargo_id → CARGO</u>, data)</pre>
<h4>Regras de mapeamento</h4>
<table><tr><th>No modelo ER</th><th>Na tabela</th></tr><tr><td>1:N</td><td>Chave estrangeira no lado N</td></tr><tr><td>N:M</td><td>Tabela nova com as duas chaves</td></tr><tr><td>1:1</td><td>Chave estrangeira em um dos lados, de preferência no de participação total</td></tr><tr><td>Atributo multivalorado</td><td>Tabela nova</td></tr><tr><td>Entidade fraca</td><td>Chave do dono mais a chave parcial</td></tr><tr><td>Atributo derivado</td><td>Em geral não se guarda; calcula-se</td></tr></table>
<h4>Participação e especialização</h4>
<p>Participação <b>total</b> obriga a entidade a estar no relacionamento (linha dupla na notação de Chen). <b>Parcial</b> não obriga. Na especialização, <b>disjunta</b> permite um subtipo só, e <b>sobreposta</b> permite vários. <b>Total</b> exige que todos tenham um subtipo.</p>
<h4>Dependência funcional</h4>
<p><code>X → Y</code> lê-se "X determina Y": para o mesmo X, há sempre o mesmo Y. Para achar a chave, calcule o <b>fecho</b>. Em R(A, B, C, D), com A → B, B → C e A → D, o fecho de A é {A, B, C, D}. Logo, A é chave candidata.</p>
<p>Em que forma normal está R? A chave é simples, então atende à 2FN. Mas B → C é dependência <b>transitiva</b>, então falha na 3FN. A decomposição é R1(A, B, D) e R2(B, C).</p>
<h4>Anomalias que a normalização evita</h4>
<ul><li><b>Inserção</b>: não consigo cadastrar um produto sem haver pedido.</li><li><b>Atualização</b>: mudar o nome do produto exige alterar muitas linhas.</li><li><b>Exclusão</b>: apagar o último pedido apaga o cadastro do produto.</li></ul>
<p>A <b>4FN</b> trata de dependência multivalorada. A <b>desnormalização</b> é proposital: aceita repetição para ganhar leitura, como em data warehouse.</p>
<h4>Integridade</h4>
<p><b>De entidade</b>: chave primária não se repete nem é nula. <b>Referencial</b>: a chave estrangeira aponta para algo que existe ou é nula, se permitido. <b>De domínio</b>: o valor respeita tipo e regra.</p>
<h4>Independência de dados</h4>
<p><b>Física</b>: mudar índice ou arquivo sem mexer no esquema lógico. <b>Lógica</b>: mudar o esquema lógico sem mexer nas aplicações. A lógica é a mais difícil.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Uma tabela com chave primária simples e atributos atômicos está na 2FN." Certo: não há como depender de parte de uma chave de um só atributo. Guarde o atalho, ele resolve muitos itens.</p></section>`,
[["Onde fica a chave estrangeira em um 1:N?","No lado N."],["Chave simples e 1FN garantem qual forma?","A 2FN."],["O que é o fecho de um atributo?","Tudo o que ele determina, direta ou indiretamente."],["Que independência é mais difícil?","A lógica."]],
[["Na relação R(A, B, C), com A → B e B → C, sendo A a chave, a relação está na 3FN.",false,"C depende de A por meio de B, que não é chave. Está na 2FN."],
["O atributo \"telefones\", que aceita vários valores por pessoa, deve ser mapeado como",["uma nova tabela ligada à pessoa","uma coluna única com valores separados por vírgula","chave primária de pessoa","atributo derivado","relacionamento 1:1 obrigatório"],0,"Atributo multivalorado vira tabela, o que mantém a 1FN."],
["A desnormalização pode ser adotada de forma intencional para melhorar o desempenho de leitura.",true,"É comum em ambientes analíticos."]]);

F("bd-sql",`
<h4>Ordem lógica de execução</h4>
<p><code>FROM e JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT</code>. Por isso o apelido criado no SELECT não vale no WHERE, mas vale no ORDER BY.</p>
<h4>Junções com dados na mão</h4>
<table><tr><th>servidor</th><th>depto_id</th></tr><tr><td>Ana</td><td>1</td></tr><tr><td>Beto</td><td>2</td></tr><tr><td>Caio</td><td>NULL</td></tr></table>
<table><tr><th>depto id</th><th>nome</th></tr><tr><td>1</td><td>TI</td></tr><tr><td>3</td><td>RH</td></tr></table>
<table><tr><th>Junção</th><th>Linhas</th><th>Resultado</th></tr><tr><td>INNER</td><td>1</td><td>Ana com TI</td></tr><tr><td>LEFT</td><td>3</td><td>Ana com TI, Beto com nulo, Caio com nulo</td></tr><tr><td>RIGHT</td><td>2</td><td>Ana com TI, nulo com RH</td></tr><tr><td>FULL</td><td>4</td><td>Todos</td></tr><tr><td>CROSS</td><td>6</td><td>3 × 2</td></tr></table>
<p>Uma condição sobre a tabela da direita no <code>WHERE</code> transforma o LEFT em INNER na prática, porque elimina os nulos. Para manter as linhas, ponha a condição no <code>ON</code>.</p>
<h4>Subconsultas</h4>
<pre>-- quem ganha acima da média do próprio departamento (correlacionada)
SELECT s.nome FROM servidor s
WHERE s.salario > (SELECT AVG(x.salario) FROM servidor x
                   WHERE x.depto_id = s.depto_id);

-- departamentos sem servidor
SELECT d.nome FROM depto d
WHERE NOT EXISTS (SELECT 1 FROM servidor s WHERE s.depto_id = d.id);</pre>
<p><code>NOT EXISTS</code> é mais seguro que <code>NOT IN</code> quando a subconsulta pode trazer nulo.</p>
<h4>Funções de janela</h4>
<pre>SELECT nome, depto_id, salario,
       RANK() OVER (PARTITION BY depto_id ORDER BY salario DESC) AS pos
FROM servidor;</pre>
<p>A janela calcula sobre um grupo e <b>mantém todas as linhas</b>, ao contrário do GROUP BY. Com salários 100, 90, 90 e 80: <code>ROW_NUMBER</code> dá 1, 2, 3, 4; <code>RANK</code> dá 1, 2, 2, 4; <code>DENSE_RANK</code> dá 1, 2, 2, 3.</p>
<h4>CTE</h4>
<pre>WITH media AS (SELECT depto_id, AVG(salario) m FROM servidor GROUP BY depto_id)
SELECT s.nome FROM servidor s JOIN media ON media.depto_id = s.depto_id
WHERE s.salario > media.m;</pre>
<h4>DELETE, TRUNCATE e DROP</h4>
<table><tr><th>Comando</th><th>Apaga</th><th>WHERE</th><th>Grupo</th></tr><tr><td>DELETE</td><td>Linhas, uma a uma</td><td>Aceita</td><td>DML</td></tr><tr><td>TRUNCATE</td><td>Todas as linhas, rápido</td><td>Não</td><td>DDL</td></tr><tr><td>DROP</td><td>A tabela inteira</td><td>Não</td><td>DDL</td></tr></table>
<h4>NULL e lógica de três valores</h4>
<p>Comparar com nulo dá <b>desconhecido</b>, e o WHERE só aceita verdadeiro. <code>WHERE nota &lt;&gt; 10</code> não traz quem tem nota nula. <code>COALESCE(nota, 0)</code> devolve o primeiro valor não nulo. <code>AVG</code> ignora nulos: a média de 10, nulo e 20 é 15.</p>
<h4>Outros pontos frequentes</h4>
<ul><li><code>LIKE 'A%'</code> começa com A. <code>_</code> vale um caractere.</li><li><code>BETWEEN 1 AND 5</code> inclui os extremos.</li><li>Coluna do SELECT que não está em função de agregação deve estar no GROUP BY.</li><li><code>GRANT ... WITH GRANT OPTION</code> permite repassar a permissão.</li><li>View <b>materializada</b> guarda o resultado e precisa ser atualizada.</li></ul>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela mostra uma consulta com <code>WHERE COUNT(*) &gt; 5</code> e pergunta se funciona. Não funciona: agregação só se filtra no <code>HAVING</code>, porque o WHERE é avaliado antes do agrupamento.</p></section>`,
[["Com empate, RANK e DENSE_RANK diferem em quê?","RANK pula posições. DENSE_RANK não pula."],["Por que NOT IN pode não trazer nada?","Porque um nulo na subconsulta torna a comparação desconhecida."],["AVG de 10, nulo e 20?","15. Nulo é ignorado."],["TRUNCATE é DML ou DDL?","DDL."]],
[["Uma tabela tem 8 linhas e a coluna email é nula em 3 delas. SELECT COUNT(*), COUNT(email) devolve",["8 e 5","8 e 8","5 e 5","5 e 8","8 e 3"],0,"COUNT(*) conta linhas. COUNT(coluna) ignora nulos."],
["A função de janela RANK() reduz o resultado a uma linha por partição.",false,"A janela mantém todas as linhas e acrescenta o cálculo."],
["Em um LEFT JOIN, filtrar no WHERE uma coluna da tabela da direita com igualdade elimina as linhas sem correspondência.",true,"Nessas linhas a coluna é nula, e a comparação não é verdadeira."],
["Um apelido de coluna definido no SELECT pode ser usado no WHERE da mesma consulta, segundo a ordem lógica do SQL.",false,"O WHERE é avaliado antes do SELECT."]]);

F("bd-tra",`
<h4>As anomalias, com história</h4>
<table><tr><th>Anomalia</th><th>O que acontece</th></tr><tr><td>Leitura suja</td><td>T1 altera o saldo para 50 e não confirma. T2 lê 50. T1 desfaz. T2 trabalhou com um valor que nunca existiu.</td></tr><tr><td>Leitura não repetível</td><td>T1 lê o saldo 100. T2 altera para 80 e confirma. T1 lê de novo e encontra 80. A mesma linha mudou.</td></tr><tr><td>Fantasma</td><td>T1 conta 10 inscritos. T2 insere um e confirma. T1 conta de novo e encontra 11. Surgiu linha nova.</td></tr><tr><td>Atualização perdida</td><td>T1 e T2 leem 100. T1 grava 110. T2 grava 90. O depósito de T1 sumiu.</td></tr></table>
<h4>MVCC</h4>
<p>No controle por múltiplas versões, cada transação enxerga uma foto dos dados. Quem lê não bloqueia quem escreve, e vice-versa. O PostgreSQL e o Oracle trabalham assim. O custo é guardar versões antigas, que precisam ser limpas (o VACUUM, no PostgreSQL). O padrão do SQL permite fantasma no Repeatable read, mas alguns bancos o evitam nesse nível.</p>
<h4>Serializabilidade</h4>
<p>Uma execução intercalada é <b>serializável</b> quando equivale a alguma execução em série. Para testar, monte o <b>grafo de precedência</b>: há uma aresta de Ti para Tj quando uma operação de Ti conflita com uma posterior de Tj. Conflito exige o mesmo dado, transações diferentes e pelo menos uma escrita. Se há <b>ciclo</b>, não é serializável por conflito.</p>
<h4>Bloqueios</h4>
<table><tr><th></th><th>Compartilhado (S)</th><th>Exclusivo (X)</th></tr><tr><td>Compartilhado (S)</td><td>Compatível</td><td>Espera</td></tr><tr><td>Exclusivo (X)</td><td>Espera</td><td>Espera</td></tr></table>
<p>O 2PL garante serializabilidade, mas não evita deadlock. O <b>2PL estrito</b> segura os bloqueios exclusivos até o fim e evita o desfazimento em cascata.</p>
<pre>-- otimista, com coluna de versão
UPDATE conta SET saldo = 90, versao = 8
WHERE id = 1 AND versao = 7;   -- 0 linhas? alguém mudou antes: tente de novo</pre>
<h4>Escolher o índice</h4>
<p>Em um índice sobre <code>(depto, salario)</code>, a busca por <code>depto</code> usa o índice, por <code>depto</code> e <code>salario</code> também, e só por <code>salario</code> aproveita pouco. Pense em uma lista telefônica: ela é ordenada por sobrenome e depois por nome.</p>
<p>O índice perde utilidade quando há função na coluna (<code>WHERE UPPER(nome) = ...</code>), curinga no início (<code>LIKE '%silva'</code>) ou quando a consulta traz grande parte da tabela. O índice <b>clusterizado</b> define a ordem física, por isso só pode haver um por tabela. O comando <code>EXPLAIN</code> mostra o plano escolhido.</p>
<h4>Recuperação após queda</h4>
<p>No reinício, o SGBD lê o log a partir do último <b>checkpoint</b>. Faz <b>redo</b> do que foi confirmado e talvez não tenha chegado ao disco, e <b>undo</b> do que não terminou.</p>
<h4>Transação distribuída</h4>
<p>O <b>2PC</b> (confirmação em duas fases) tem preparação e confirmação. O coordenador só manda confirmar se todos votarem sim. Se ele cai no meio, os participantes ficam bloqueados. Por isso, microsserviços preferem saga. Não confunda <b>2PC</b> (commit) com <b>2PL</b> (bloqueio).</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"O bloqueio em duas fases impede a ocorrência de deadlock." Errado. Duas transações podem crescer ao mesmo tempo, cada uma esperando o bloqueio da outra. O que ele garante é a serializabilidade.</p></section>`,
[["2PC e 2PL: qual trata de bloqueio?","2PL. O 2PC é confirmação distribuída."],["O 2PL evita deadlock?","Não. Garante serializabilidade."],["Quantos índices clusterizados por tabela?","Um."],["O que é leitura fantasma?","Surgem ou somem linhas em uma consulta repetida."]],
[["No MVCC, uma transação de leitura bloqueia as transações que desejam escrever nas mesmas linhas.",false,"A leitura usa uma versão anterior, sem impedir a escrita."],
["Com um índice composto em (cidade, bairro), a consulta que melhor o aproveita filtra por",["cidade","bairro, apenas","UPPER(bairro)","bairro LIKE '%centro'","rua"],0,"A primeira coluna do índice precisa estar no filtro."],
["Em um grafo de precedência, a existência de ciclo indica que a execução não é serializável por conflito.",true,"Não há ordem em série equivalente."]]);

F("bd-nos",`
<h4>Escolher a família certa</h4>
<table><tr><th>Necessidade</th><th>Família</th><th>Por quê</th></tr><tr><td>Sessão de usuário com expiração</td><td>Chave-valor</td><td>Leitura direta pela chave e TTL nativo</td></tr><tr><td>Catálogo em que cada produto tem campos diferentes</td><td>Documento</td><td>Estrutura flexível, com consulta por campo</td></tr><tr><td>Milhões de leituras de sensor por minuto</td><td>Família de colunas</td><td>Escrita rápida e distribuída</td></tr><tr><td>Contas ligadas por transferências suspeitas</td><td>Grafo</td><td>Percorre relações sem várias junções</td></tr><tr><td>Buscar textos por significado</td><td>Vetorial</td><td>Procura por proximidade entre vetores</td></tr></table>
<p><b>Colunar</b> tem dois sentidos na prova. Família de colunas (Cassandra) agrupa colunas por linha. Armazenamento <b>orientado a colunas</b> (Parquet, bancos analíticos) grava cada coluna junta, o que comprime bem e acelera agregações.</p>
<h4>MongoDB em cinco comandos</h4>
<pre>db.provas.insertOne({ banca: "FGV", ano: 2026, temas: ["nuvem", "sql"] })
db.provas.find({ ano: { $gte: 2020 }, temas: "sql" })
db.provas.updateOne({ banca: "FGV" }, { $set: { ano: 2027 } })
db.provas.deleteMany({ ano: { $lt: 2010 } })
db.provas.aggregate([{ $group: { _id: "$banca", total: { $sum: 1 } } }])</pre>
<p>Coleção corresponde à tabela, e documento, à linha. Dá para <b>embutir</b> (dados lidos juntos no mesmo documento) ou <b>referenciar</b> (guardar só o identificador). Embuta o que é pequeno e lido junto.</p>
<h4>CAP com um caso</h4>
<p>Dois centros de dados perdem o contato. Chega um saque em cada um, na mesma conta. O sistema <b>CP</b> recusa um dos lados até a rede voltar: mantém a consistência e perde disponibilidade. O sistema <b>AP</b> aceita os dois e resolve o conflito depois. Tolerar partição não é escolha em rede real, então a decisão fica entre C e A.</p>
<p>O <b>C</b> do CAP é ver sempre o valor mais recente. O <b>C</b> do ACID é respeitar as regras do banco. São coisas diferentes. O <b>PACELC</b> completa: sem partição, a troca é entre latência e consistência.</p>
<h4>Quórum</h4>
<p>Com N réplicas, W confirmações na escrita e R respostas na leitura, há leitura do valor mais recente quando <code>R + W &gt; N</code>. Com N = 3, W = 2 e R = 2, a soma é 4, maior que 3: a leitura sempre encontra pelo menos uma réplica atualizada.</p>
<h4>Partição e réplica</h4>
<p>O <b>hash consistente</b> distribui as chaves em um anel. Ao entrar ou sair um nó, só parte das chaves muda de lugar. Na replicação com <b>líder</b>, as escritas passam por um nó. Sem líder, qualquer réplica aceita, e o conflito é resolvido depois.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>"Bancos NoSQL não permitem consultas nem transações ACID." Errado nos dois pontos. Outro item comum diz que NoSQL substitui o relacional. A sigla costuma ser lida como <i>not only SQL</i>, ou seja, complemento.</p></section>`,
[["Qual condição de quórum garante leitura do valor recente?","R + W > N."],["Que família serve para detectar rede de fraude?","Grafo."],["Coleção no MongoDB equivale a quê?","Tabela."]],
[["Com 5 réplicas, a combinação que garante a leitura do valor mais recente é",["W = 3 e R = 3","W = 2 e R = 3","W = 1 e R = 4","W = 2 e R = 2","W = 1 e R = 1"],0,"3 + 3 = 6, maior que 5. As demais somam 5 ou menos."],
["A consistência do teorema CAP tem o mesmo significado da consistência das propriedades ACID.",false,"No CAP, é ver o dado mais recente em todos os nós. No ACID, é respeitar as regras de integridade."]]);
