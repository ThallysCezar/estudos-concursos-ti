/* TÓPICOS EXTRAS, fora do programa do BACEN de 2024. Cada um tem abertura (I), aprofundamento (F) e aula (A),
   no mesmo formato dos demais. Fontes legais conferidas em 23/12/2026. Primeira parte: Exatas, TI e idiomas. */
(function(){
var fig=Fg.fig,c=Fg.c,s=Fg.s,t=Fg.t,p=Fg.p,ar=Fg.ar,o=Fg.o;

/* ---------- HTML, CSS, JavaScript, XML e JSON ---------- */
I("eng-front",`<p>Pense em uma casa. O <b>HTML</b> é a estrutura: paredes, portas, quartos. O <b>CSS</b> é a pintura e a posição dos móveis. O <b>JavaScript</b> é a eletricidade: o que acende quando alguém aperta o botão. A casa fica de pé sem pintura e sem luz, e por isso uma página sem CSS ainda pode ser lida.</p>
<p>Quando a página precisa conversar com o servidor, os dois combinam um formato de texto para trocar dados. Hoje quase sempre é o <b>JSON</b>. O <b>XML</b> faz o mesmo trabalho com marcações e regras mais rígidas, e aparece muito em governo e em bancos.</p>`,
[["Elemento","Cada peça da página: <code>&lt;p&gt;texto&lt;/p&gt;</code>. Tem abertura, conteúdo e fechamento."],["Seletor","Parte do CSS que diz a quais elementos a regra se aplica."],["DOM","A árvore que o navegador monta com os elementos. O JavaScript lê e altera essa árvore."],["Assíncrono","Que não trava a página enquanto espera a resposta."]],
["HTML estrutura, CSS apresenta, JavaScript dá comportamento.","<code>#</code> é id, único na página. <code>.</code> é classe, que se repete.","padding fica dentro da borda. margin fica fora.","<code>===</code> compara valor e tipo. <code>==</code> converte antes.","JSON não tem data nem comentário. XML tem DTD e XSD para validar."]);

F("eng-front",`
<h4>Os elementos que caem</h4>
<table><tr><th>Elemento</th><th>Para quê</th><th>Atenção</th></tr><tr><td><code>&lt;a href&gt;</code></td><td>Ligação</td><td><code>target="_blank"</code> abre em outra aba</td></tr><tr><td><code>&lt;img src alt&gt;</code></td><td>Imagem</td><td><code>alt</code> descreve para leitor de tela. Não tem fechamento</td></tr><tr><td><code>&lt;table&gt;</code></td><td>Tabela</td><td><code>tr</code> é linha, <code>th</code> cabeçalho, <code>td</code> célula</td></tr><tr><td><code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code></td><td>Listas</td><td>Sem ordem e ordenada. O item é <code>li</code></td></tr><tr><td><code>&lt;form&gt;</code></td><td>Formulário</td><td><code>action</code> é o destino e <code>method</code> é GET ou POST</td></tr><tr><td><code>&lt;div&gt;</code>, <code>&lt;span&gt;</code></td><td>Agrupar sem significado</td><td><code>div</code> ocupa a linha toda, <code>span</code> fica no meio do texto</td></tr></table>
<p>O HTML5 trouxe elementos com <b>significado</b>: <code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>section</code>, <code>aside</code> e <code>footer</code>. Eles não mudam a aparência. Ajudam leitores de tela e buscadores a entender a página. Também trouxe <code>audio</code>, <code>video</code>, <code>canvas</code> e tipos de campo como <code>email</code> e <code>date</code>.</p>
<h4>CSS: quem vence a disputa</h4>
<p>Quando duas regras tratam do mesmo elemento, o navegador compara nesta ordem: <code>!important</code>, estilo no próprio elemento, quantidade de <b>ids</b>, quantidade de <b>classes</b> e quantidade de <b>elementos</b>. Empatou tudo? Vale a que foi escrita por último.</p>
<pre>p        { color: black; }  /* 0,0,1 */
.aviso   { color: red;   }  /* 0,1,0 */
#topo p  { color: blue;  }  /* 1,0,1  vence */</pre>
<table><tr><th>position</th><th>Referência</th><th>Rola com a página?</th></tr><tr><td>static</td><td>Fluxo normal. É o padrão</td><td>Sim</td></tr><tr><td>relative</td><td>O lugar em que o próprio elemento estaria</td><td>Sim</td></tr><tr><td>absolute</td><td>O ancestral posicionado mais próximo</td><td>Sim</td></tr><tr><td>fixed</td><td>A janela</td><td><b>Não</b></td></tr><tr><td>sticky</td><td>Normal até um limite e depois gruda</td><td>Em parte</td></tr></table>
<p><b>Flexbox</b> arruma em uma direção: linha ou coluna. <b>Grid</b> arruma em duas ao mesmo tempo. <b>Media query</b> muda a regra conforme a tela, e é a base do layout responsivo.</p>
<h4>JavaScript: escopo e assincronismo</h4>
<pre>if (true) { var a = 1; let b = 2; }
console.log(a);  // 1: var vaza do bloco
console.log(b);  // erro: let vive só no bloco

console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// sai 1, 3, 2</pre>
<p>No segundo trecho, o <code>setTimeout</code> com zero ainda vai para o fim da fila. O JavaScript termina o que está fazendo e só depois atende a fila. Essa é a ideia do <b>laço de eventos</b>.</p>
<p><b>AJAX</b> é o nome antigo para buscar dados sem recarregar a página. Usava o objeto <code>XMLHttpRequest</code>. Hoje se usa <code>fetch</code>, que devolve uma <b>promessa</b>. Apesar do X no nome, a resposta pode ser JSON.</p>
<h4>O mesmo dado em JSON e em XML</h4>
<pre>{ "candidato": { "nome": "Ana", "idade": 30, "cotas": false } }

&lt;candidato cotas="false"&gt;
  &lt;nome&gt;Ana&lt;/nome&gt;
  &lt;idade&gt;30&lt;/idade&gt;
&lt;/candidato&gt;</pre>
<table><tr><th></th><th>JSON</th><th>XML</th></tr><tr><td>Tipos</td><td>Texto, número, booleano, nulo, objeto e lista</td><td>Tudo é texto, até haver um esquema</td></tr><tr><td>Validação</td><td>JSON Schema, à parte</td><td>DTD ou XSD</td></tr><tr><td>Comentário</td><td>Não tem</td><td><code>&lt;!-- --&gt;</code></td></tr><tr><td>Atributo</td><td>Não tem</td><td>Tem</td></tr></table>
<p><b>XML bem formado</b> segue a sintaxe: uma raiz só, tudo fechado, aninhado direito e com maiúsculas iguais. <b>XML válido</b> é bem formado <b>e</b> obedece ao DTD ou XSD. Todo válido é bem formado, e o contrário não é certo.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela troca as funções ("CSS consulta o banco") e troca os espaços ("padding é a distância entre dois elementos"). Também troca bem formado por válido. Pergunte sempre: <b>quem faz isso?</b> e <b>dentro ou fora da borda?</b></p></section>`,
[["Qual a diferença entre padding e margin?","padding é o espaço entre o conteúdo e a borda. margin é o espaço fora da borda."],["XML bem formado e XML válido: qual exige DTD ou XSD?","O válido. Bem formado só segue a sintaxe."],["O que vence: um id ou dez classes?","O id."],["Que objeto o AJAX clássico usa?","XMLHttpRequest."]],
[["No modelo de caixa do CSS, a propriedade padding define o espaço entre a borda de um elemento e os elementos vizinhos.",false,"Esse é o margin. O padding fica entre o conteúdo e a borda."],
["Todo documento XML bem formado é também um documento XML válido.",false,"Para ser válido, precisa ainda obedecer a um DTD ou XSD."],
["Considere as regras CSS <code>p{color:black}</code>, <code>.aviso{color:red}</code> e <code>#topo p{color:blue}</code>. Um parágrafo com classe aviso, dentro do elemento de id topo, terá cor",["azul","vermelha","preta","a da última regra escrita, seja qual for","nenhuma, porque as regras se anulam"],0,"O seletor com id tem especificidade maior."],
["Em JavaScript, uma variável declarada com let dentro de um bloco if pode ser lida depois do fim desse bloco.",false,"let tem escopo de bloco. Quem vaza é o var."]]);

A("eng-front",{
fig:[fig(222,"O modelo de caixa. De dentro para fora: conteúdo, padding, borda e margin.",
  c(20,14,320,176,"","d"),t(180,30,"margin: distância dos vizinhos","m"),c(60,46,240,122,"","a"),t(180,63,"padding: respiro dentro da borda"),c(108,82,144,56,"conteúdo\nwidth × height","g"),t(180,154,"a borda é a linha do meio","m"),t(180,206,"box-sizing: border-box faz o width incluir padding e borda","m")),
 fig(150,"Uma busca sem recarregar a página. A tela continua viva enquanto espera.",
  c(6,30,96,44,"clique","a"),s(102,52,130,52,"","a"),c(132,30,96,44,"fetch","a"),s(228,42,256,42,"","a"),c(258,30,96,44,"servidor","g"),p("M306 74V112H232","g"),s(236,112,230,112,"","g"),c(120,92,110,40,"JSON chega","o"),s(120,112,104,112,"","o"),c(6,92,96,40,"muda o DOM","o"),t(242,16,"pedido","m"),t(282,136,"resposta","m"))],
porque:`<ul><li><b>Por que separar em três linguagens?</b> Para mudar uma sem quebrar a outra. Um arquivo CSS muda a cara de mil páginas sem tocar no texto delas.</li>
<li><b>Por que o id vence a classe?</b> Porque ele aponta para um elemento só. A regra mais específica vence a mais geral, como em Direito.</li>
<li><b>Por que o JSON tomou o lugar do XML nas APIs?</b> Ele é menor e já tem a forma dos objetos do JavaScript. O XML continuou onde a validação rígida importa, como na nota fiscal eletrônica.</li>
<li><b>Por que não usar <code>==</code>?</b> Porque ele converte antes de comparar, e a conversão surpreende: <code>0 == ""</code> é verdadeiro.</li></ul>`,
ex:{t:`<p>Uma caixa tem <code>width: 200px</code>, <code>padding: 20px</code>, <code>border: 5px solid</code> e <code>margin: 10px</code>. Qual a largura visível da caixa? E quanto espaço ela ocupa na linha? E se houver <code>box-sizing: border-box</code>?</p>`,
p:["<b>No padrão, width é só o conteúdo.</b> 200.","<b>Some o padding dos dois lados.</b> 200 + 20 + 20 = 240.","<b>Some a borda dos dois lados.</b> 240 + 5 + 5 = 250. Essa é a largura visível.","<b>Some a margin dos dois lados.</b> 250 + 10 + 10 = 270 na linha.","<b>Com border-box.</b> O width já inclui padding e borda. A caixa visível tem 200, e o conteúdo encolhe para 150."],
r:"250 de largura visível e 270 ocupados na linha. Com border-box, 200 visíveis e 220 ocupados."},
conf:[["padding","margin","padding é dentro da borda e recebe a cor de fundo. margin é fora e é transparente."],["Bem formado","Válido","Bem formado: sintaxe certa. Válido: além disso, segue o DTD ou o XSD."],["GET","POST","GET leva os dados no endereço. POST leva no corpo, e por isso serve para enviar."],["id","class","Um id por página. A mesma classe em quantos elementos quiser."],["Java","JavaScript","Linguagens diferentes. Uma é compilada para a máquina virtual. A outra nasceu no navegador."]],
casos:`<ul><li><b>Margens que somem.</b> Duas margens verticais vizinhas não se somam: fica a maior. É o colapso de margens. Em flexbox e grid isso não acontece.</li>
<li><b><code>absolute</code> dentro de quê?</b> Do ancestral mais próximo com <code>position</code> diferente de <code>static</code>. Se não houver, a referência é o bloco inicial da página.</li>
<li><b>Validação no navegador basta?</b> Não. O usuário pode desligar o JavaScript ou mandar o pedido por fora. O servidor valida de novo, sempre.</li>
<li><b><code>typeof null</code></b> devolve "object". É um erro antigo que ficou para não quebrar páginas.</li></ul>`,
reais:[["crosp25","101-105","O 101 dizia que <code>fixed</code> rola com a página: errado, ele fica preso à janela. O 104 dizia que JSON só aceita texto e número: errado, há booleano, nulo, objeto e lista. Section (102), XML para integrar sistemas (103) e PWA instalável (105) estavam certos."],
["dperj14","54","Pedia o código que desenha uma tabela de quatro linhas com rótulo e valor. Conte: quatro <code>tr</code>, e dentro de cada um, dois <code>td</code>. As opções erradas juntavam as células ou as punham fora da linha."],
["ibge16","50","Perguntava o que compõe o AJAX: o objeto <code>XMLHttpRequest</code> para falar com o servidor e o JavaScript com o DOM para mostrar o resultado."],
["bacen13","78","Atribuía ao padding o papel de redimensionar. Ele só afasta o conteúdo da borda. Errado."]],
fon:[["Padrão HTML, WHATWG","https://html.spec.whatwg.org/","Padrão vivo, sem número de versão"],["JSON, RFC 8259","https://www.rfc-editor.org/rfc/rfc8259","Dezembro de 2017"]],lig:["eng-api","eng-web","seg-owa"]});

/* ---------- Redação oficial ---------- */
I("por-red",`<p>Uma carta entre amigos pode ter piada, gíria e opinião. Um documento público, não. Quem escreve não é a Maria: é o <b>órgão</b>. Quem lê não é um conhecido: é qualquer cidadão. Por isso o texto oficial precisa ser entendido por todos, da mesma forma, na primeira leitura.</p>
<p>Todas as regras saem daí. Impessoal, porque fala em nome do Estado. Claro, porque não pode ter duas leituras. Curto, porque o tempo do leitor é dinheiro público. Padronizado, porque o formato igual evita dúvida.</p>`,
[["Expediente","O documento oficial: ofício, exposição de motivos, mensagem."],["Signatário","Quem assina."],["Vocativo","O chamamento no começo: \"Senhor Ministro,\"."],["Fecho","A saudação final. No Executivo federal há só duas."]],
["Ofício substituiu aviso e memorando.","Superior: Respeitosamente. Igual, inferior e demais casos: Atenciosamente.","Vossa Excelência leva verbo e possessivo à 3ª pessoa.","Vossa: falo com. Sua: falo de.","Exposição de motivos vai ao Presidente ou ao Vice. Mensagem é entre chefes de Poder."]);

F("por-red",`
<h4>O padrão ofício, parte por parte</h4>
<table><tr><th>Parte</th><th>Regra que cai</th></tr><tr><td>Cabeçalho</td><td>Só na primeira página, centralizado, com brasão e nome do órgão</td></tr><tr><td>Identificação</td><td>Nome do expediente, número, ano e siglas, à esquerda</td></tr><tr><td>Local e data</td><td>À direita, sem a sigla do estado. Só o dia 1º é ordinal</td></tr><tr><td>Endereçamento</td><td>À esquerda: tratamento, nome, cargo e endereço</td></tr><tr><td>Assunto</td><td>Em negrito, frase curta, <b>sem verbo</b>, de quatro a cinco palavras</td></tr><tr><td>Texto</td><td>Introdução, desenvolvimento e conclusão. Parágrafos numerados se forem três ou mais</td></tr><tr><td>Fecho</td><td>Respeitosamente ou Atenciosamente</td></tr><tr><td>Signatário</td><td>Nome em maiúsculas, sem negrito e <b>sem linha</b> acima. Cargo embaixo. O Presidente assina sem identificação</td></tr><tr><td>Páginas</td><td>Numeração obrigatória a partir da <b>segunda</b></td></tr></table>
<p><b>Forma</b>: papel A4, Calibri ou Carlito tamanho 12, citação recuada em 11 e nota de rodapé em 10. Margens de 3 cm à esquerda, 1,5 cm à direita e 2 cm em cima e embaixo.</p>
<h4>Que documento usar</h4>
<table><tr><th>Documento</th><th>De quem para quem</th></tr><tr><td>Ofício</td><td>Órgãos entre si e com particulares</td></tr><tr><td>Ofício circular</td><td>Um remetente, vários destinatários</td></tr><tr><td>Ofício conjunto</td><td>Vários remetentes, um destinatário</td></tr><tr><td>Exposição de motivos</td><td>Ministro para o Presidente ou o Vice: propor medida, submeter projeto de ato ou informar</td></tr><tr><td>Mensagem</td><td>Chefes de Poder entre si, em especial do Executivo ao Legislativo</td></tr></table>
<p>O <b>correio eletrônico</b> também é comunicação oficial. Usa endereço institucional, assunto claro e fecho "Atenciosamente". "Att." e "Abraços" não são formas oficiais. Para ter valor documental, o Manual pede certificação digital.</p>
<h4>Tratamento e vocativo</h4>
<p>Pelo Manual, <b>Excelentíssimo Senhor</b> é só para chefe de Poder: "Excelentíssimo Senhor Presidente da República,". As outras autoridades recebem "Senhor" mais o cargo, mesmo quando o tratamento é Vossa Excelência: "Senhor Ministro,". <b>Digníssimo</b> e <b>Ilustríssimo</b> foram abolidos. <b>Doutor</b> é título acadêmico, e não forma de tratamento.</p>
<p>O <b>Decreto 9.758/2019</b> foi além. Na comunicação com agentes públicos <b>federais do Executivo</b>, o único tratamento é "senhor" ou "senhora", do estagiário ao Presidente. Ele não alcança a comunicação com o Judiciário, o Legislativo, o Ministério Público e outros entes, se a outra parte exigir o tratamento próprio, nem com autoridade estrangeira.</p>
<h4>Antes e depois</h4>
<table><tr><th>Ruim</th><th>Melhor</th><th>Atributo</th></tr><tr><td>Vimos, por meio deste, com a devida vênia, solicitar</td><td>Solicito</td><td>Concisão</td></tr><tr><td>Fico muito feliz em comunicar</td><td>Comunico</td><td>Impessoalidade</td></tr><tr><td>O chefe disse ao servidor que <b>seu</b> pedido foi negado</td><td>O chefe disse ao servidor que o pedido <b>deste</b> foi negado</td><td>Clareza</td></tr><tr><td>Segue em anexo os relatórios</td><td><b>Seguem anexos</b> os relatórios</td><td>Norma-padrão</td></tr></table>
<section class="caso"><h4>Como a banca cobra</h4><p>Com frases prontas para julgar. Olhe em ordem: o fecho combina com a hierarquia? O verbo está na 3ª pessoa? O assunto tem verbo? O nome do documento combina com quem manda e quem recebe? Se a questão citar o decreto, vale "senhor". Se citar o Manual, vale a tabela de tratamento.</p></section>`,
[["Ofício circular e ofício conjunto: qual tem vários remetentes?","O conjunto. No circular, há vários destinatários."],["Quem envia exposição de motivos?","Ministro de Estado, ao Presidente ou ao Vice-Presidente."],["A numeração de páginas é obrigatória a partir de qual?","Da segunda."],["O campo assunto pode ter verbo?","Não. É uma frase curta, sem verbo."]],
[["Pela 3ª edição do Manual de Redação da Presidência da República, o vocativo \"Excelentíssimo Senhor\" deve ser usado para todos os ministros de Estado.",false,"É reservado aos chefes de Poder. Para ministro: \"Senhor Ministro,\"."],
["Um ministro de Estado que queira propor ao Presidente da República a edição de um decreto deve usar",["exposição de motivos","mensagem","ofício circular","memorando","aviso"],0,"A mensagem é entre chefes de Poder. Aviso e memorando foram absorvidos pelo ofício."],
["No ofício, a identificação do signatário deve ter uma linha para a assinatura acima do nome.",false,"O Manual dispensa a linha."],
["Está correta a frase: \"Vossa Excelência deveis indicar vosso substituto\".",false,"Verbo e possessivo vão para a 3ª pessoa: \"deve indicar seu substituto\"."]]);

A("por-red",{
fig:[fig(292,"O padrão ofício na página. Repare em que lado fica cada parte.",
  c(60,6,240,262,"",""),c(130,14,100,26,"cabeçalho","a"),c(68,48,112,24,"OFÍCIO Nº 12","g"),c(196,48,96,24,"local e data","g"),c(68,80,112,34,"endereçamento","a"),c(68,122,152,22,"Assunto: sem verbo","o"),c(68,152,224,42,"texto justificado\nintrodução, meio e conclusão",""),c(68,202,112,22,"fecho","a"),c(110,232,140,28,"NOME, sem linha\ncargo","g"),t(180,282,"número de página a partir da segunda","m")),
 fig(150,"A escolha do fecho é uma pergunta só.",
  c(90,8,180,40,"quem recebe está\nacima de quem escreve?","a"),s(130,48,90,84,"","o"),s(230,48,270,84,"","b"),t(86,64,"sim","n"),t(274,64,"não","n"),c(12,88,150,36,"Respeitosamente,","g"),c(198,88,150,36,"Atenciosamente,","g"))],
porque:`<ul><li><b>Por que ofício, aviso e memorando viraram um só?</b> A diferença estava em quem mandava, e não no conteúdo. Três formatos para a mesma coisa só geravam erro.</li>
<li><b>Por que só dois fechos?</b> Para acabar com as fórmulas longas de cortesia, que ocupavam espaço e nada informavam.</li>
<li><b>Por que a 3ª pessoa com Vossa Excelência?</b> O pronome fala da excelência da pessoa. O sujeito gramatical é "ela", e o verbo acompanha.</li>
<li><b>Por que assunto sem verbo?</b> Ele é etiqueta, e não frase. Serve para arquivar e achar depois.</li></ul>`,
ex:{t:`<p>Um coordenador escreve à diretora, que é sua chefe: "Ilustríssima Senhora Diretora, venho por meio deste solicitar que Vossa Senhoria autorizeis a compra dos servidores conforme vossa orientação. Atenciosamente". Corrija pelo Manual.</p>`,
p:["<b>Vocativo.</b> \"Ilustríssima\" foi abolido. Fica \"Senhora Diretora,\".","<b>Abertura.</b> \"Venho por meio deste\" não diz nada. Comece por \"Solicito\".","<b>Verbo.</b> Vossa Senhoria pede 3ª pessoa: \"autorize\".","<b>Possessivo.</b> \"Vossa orientação\" vira \"sua orientação\".","<b>Ambiguidade.</b> \"Servidores\" pode ser pessoa ou máquina. Escreva \"servidores de rede\".","<b>Fecho.</b> A diretora está acima do coordenador: Respeitosamente."],
r:"\"Senhora Diretora, solicito que Vossa Senhoria autorize a compra dos servidores de rede, conforme sua orientação. Respeitosamente,\". Pelo Decreto 9.758, trocaria também Vossa Senhoria por \"a senhora\"."},
conf:[["Vossa Excelência","Sua Excelência","Vossa: falo com a pessoa. Sua: falo dela para outro. No endereçamento usa-se \"A Sua Excelência\"."],["Ofício circular","Ofício conjunto","Circular: um manda para muitos. Conjunto: muitos mandam para um."],["Exposição de motivos","Mensagem","A primeira sobe do ministro ao Presidente. A segunda vai de um Poder a outro."],["Impessoalidade","Voz passiva","\"Solicito\" é impessoal o bastante. Impessoal é não pôr opinião nem intimidade."]],
casos:`<ul><li><b>O adjetivo concorda com quem?</b> Com o sexo da pessoa, e não com "Excelência": "Vossa Excelência está cansado", se for homem.</li>
<li><b>Particular recebe qual fecho?</b> Atenciosamente. O Manual inclui os "demais casos" nessa forma.</li>
<li><b>"Este" ou "esse" documento?</b> "Este" é o que está sendo escrito. "Esse" é o que está com o destinatário.</li>
<li><b>Prova de conselho ou tribunal.</b> O órgão pode ter manual próprio. Veja no edital qual é cobrado.</li></ul>`,
reais:[["corenrs18","10","Que documento o presidente de um conselho regional usa para falar com um ministro? Ofício. As outras opções eram documentos de verdade, mas com outro remetente ou destino: exposição de motivos parte de ministro, mensagem parte do Presidente."],
["crefito21","18-20","Três recados para julgar se cabem em um documento oficial. Todos errados. Procure o que destoa: informação que falta, tom de aviso de porta, verbo ou concordância fora do padrão."],
["cfo22","16","Um trecho avisava a entrega de um material e elogiava a qualidade dele. O texto oficial informa, e não faz propaganda. Errado."]],
fon:[["Manual de Redação da Presidência, 3ª edição","https://files.ufgd.edu.br/arquivos/arquivos/78/PROTOCOLO/Normas%20Internas/Manual%20de%20Reda%C3%A7%C3%A3o%20da%20Presid%C3%AAncia%20da%20Rep%C3%BAblica%20-%203%C2%AA%20edi%C3%A7%C3%A3o,%20revista,%20atualizada%20e%20ampliada.pdf","De 2018, em cópia da UFGD"],["Decreto 9.758/2019 no Planalto","https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/decreto/d9758.htm","A página não mostra revogação"]],
lig:["por-sin","por-int","por-coe"]});

/* ---------- Matemática ---------- */
I("log-mat",`<p>Quase toda questão desta parte cabe em uma pergunta: <b>a mudança soma ou multiplica?</b> Guardar R$ 50 por mês é somar sempre o mesmo valor. Isso é uma <b>PA</b>, e nos juros se chama juro <b>simples</b>. Uma dívida que cresce 10% por mês multiplica sempre pelo mesmo número. Isso é uma <b>PG</b>, e nos juros se chama juro <b>composto</b>.</p>
<p>A porcentagem é a ponte. "Subiu 10%" quer dizer "multiplique por 1,10". Quem troca a porcentagem pelo multiplicador erra muito menos.</p>`,
[["Fator","O número pelo qual você multiplica: +10% é 1,10, e −10% é 0,90."],["Razão","O que se repete na sequência: a soma na PA e a multiplicação na PG."],["Capital e montante","O que você aplicou e o total com os juros."],["Capitalizar","Juntar o juro ao capital para render junto."]],
["Porcentagem vira fator: +15% é 1,15, e −15% é 0,85.","Variações seguidas se multiplicam. Nunca some.","PA soma. PG multiplica.","Antes de 1 período, o simples rende mais. Depois, o composto.","Vértice da parábola: x = −b ÷ 2a."]);

F("log-mat",`
<h4>Porcentagem sem fórmula decorada</h4>
<table><tr><th>Pergunta</th><th>Conta</th><th>Exemplo</th></tr><tr><td>Quanto é 15% de 240?</td><td>0,15 × 240</td><td>36</td></tr><tr><td>36 é quantos % de 240?</td><td>36 ÷ 240</td><td>15%</td></tr><tr><td>36 é 15% de quanto?</td><td>36 ÷ 0,15</td><td>240</td></tr><tr><td>Foi de 80 para 100. Subiu quanto?</td><td>(100 − 80) ÷ <b>80</b></td><td>25%</td></tr><tr><td>Foi de 100 para 80. Caiu quanto?</td><td>(100 − 80) ÷ <b>100</b></td><td>20%</td></tr></table>
<p>Repare nas duas últimas: a base é sempre o valor de <b>antes</b>. Por isso subir 25% e cair 20% se anulam.</p>
<p><b>Ponto percentual</b> é a diferença entre duas taxas. A Selic que vai de 10% para 12% subiu <b>2 pontos percentuais</b>, mas subiu <b>20%</b> em termos relativos.</p>
<h4>Regra de três composta</h4>
<p>Se 6 analistas, trabalhando 8 horas por dia, fecham 120 chamados em 5 dias, em quantos dias 4 analistas, com 6 horas por dia, fecham 90?</p>
<p>Calcule o trabalho por unidade: 120 ÷ (6 × 8 × 5) = 0,5 chamado por hora de analista. O novo time faz 4 × 6 × 0,5 = 12 por dia. 90 ÷ 12 = <b>7,5 dias</b>. Esse caminho dispensa decidir o que é direto e o que é inverso.</p>
<h4>PA e PG</h4>
<p><b>PA</b>: aₙ = a₁ + (n − 1)·r. A soma é a média das pontas vezes a quantidade: n·(a₁ + aₙ) ÷ 2. De 1 a 100: 100 × 101 ÷ 2 = 5.050.</p>
<p><b>PG</b>: aₙ = a₁·qⁿ⁻¹. Dobrar 10 vezes multiplica por 1.024. É assim que uma questão de "dobrar o papel" ou de "bactérias" se resolve.</p>
<p>Na PA, o termo do meio é a média dos vizinhos. Na PG, o <b>quadrado</b> do termo do meio é o produto dos vizinhos.</p>
<h4>Funções</h4>
<p><b>1º grau</b>: reta. O <i>a</i> é a inclinação: quanto muda por unidade. O <i>b</i> é o valor inicial. Táxi com R$ 6 de bandeirada e R$ 3 por km: f(x) = 3x + 6.</p>
<p><b>2º grau</b>: parábola. Δ = b² − 4ac diz quantas raízes reais há: positivo, duas; zero, uma; negativo, nenhuma. A soma das raízes é −b ÷ a, e o produto é c ÷ a. Para máximo ou mínimo, ache x = −b ÷ 2a e volte à função.</p>
<p><b>Exponencial e logaritmo</b>: log₂ 8 = 3 porque 2³ = 8. O logaritmo pergunta "a que expoente elevo a base?". Aparece em TI: a busca binária em 1.024 itens faz no máximo cerca de 11 comparações.</p>
<h4>Juros</h4>
<table><tr><th>Mês</th><th>Simples, 10%</th><th>Compostos, 10%</th></tr><tr><td>0</td><td>1.000</td><td>1.000</td></tr><tr><td>1</td><td>1.100</td><td>1.100</td></tr><tr><td>2</td><td>1.200</td><td>1.210</td></tr><tr><td>3</td><td>1.300</td><td>1.331</td></tr></table>
<p><b>Nominal</b> é a taxa anunciada com um período e capitalizada em outro: 12% ao ano, capitalizada ao mês. Divida: 1% ao mês. <b>Efetiva</b> é o que se paga de fato: 1,01¹² − 1 ≈ 12,68% ao ano. <b>Real</b> desconta a inflação: (1 + efetiva) ÷ (1 + inflação) − 1. Com 10% de rendimento e 4% de inflação: 1,10 ÷ 1,04 − 1 ≈ 5,77%, e não 6%.</p>
<h4>Contar sem listar</h4>
<p><b>Princípio da casa dos pombos</b>: com 13 pessoas, pelo menos duas fazem aniversário no mesmo mês. Para <b>garantir</b>, pense no pior caso e some um. Numa gaveta com meias pretas, brancas e cinza, 4 meias garantem um par.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Ela soma porcentagens que deveriam multiplicar, usa a base errada e chama ponto percentual de porcento. Em certo ou errado, teste com 100: "sobe 30% e depois cai 30%" vira 130 e depois 91.</p></section>`,
[["A taxa foi de 10% para 12%. Subiu quantos pontos percentuais? E quantos por cento?","2 pontos percentuais e 20%."],["Quantas meias tirar para garantir um par, com 3 cores?","4. No pior caso, as três primeiras são de cores diferentes."],["Soma das raízes de ax² + bx + c?","−b ÷ a."],["Rendeu 10%, com inflação de 4%. O ganho real é 6%?","Não. 1,10 ÷ 1,04 − 1 ≈ 5,77%."]],
[["Se a taxa Selic passar de 10% para 12% ao ano, ela terá aumentado 2%.",false,"Aumentou 2 pontos percentuais, ou 20% em termos relativos."],
["Um capital de R$ 1.000 foi aplicado por 2 meses a juros compostos de 10% ao mês. O montante é",["R$ 1.210","R$ 1.200","R$ 1.100","R$ 1.220","R$ 1.331"],0,"1.000 × 1,1² = 1.210."],
["A função f(x) = −x² + 8x − 7 tem valor máximo igual a 9.",true,"x = −8 ÷ −2 = 4. f(4) = −16 + 32 − 7 = 9."],
["Em um grupo de 13 pessoas, há certeza de que pelo menos duas nasceram no mesmo mês.",true,"São 12 meses para 13 pessoas."],
["Uma taxa nominal de 12% ao ano, com capitalização mensal, corresponde a uma taxa efetiva anual",["maior que 12%","igual a 12%","menor que 12%","igual a 1%","igual a 24%"],0,"1,01¹² − 1 ≈ 12,68%."]]);

A("log-mat",{
fig:[fig(212,"Juros simples somam sempre o mesmo. Compostos multiplicam. As duas linhas se cruzam no fim do primeiro período.",
  p("M40 14V176H340","n"),p("M40 140L330 74","o"),p("M40 140Q100 136 120 121.8Q220 92 316 20","b"),p("M120 122V176","d g"),o(120,122,4,"g"),t(120,190,"1 período","m"),t(318,190,"tempo","m"),t(292,102,"simples","n"),t(222,40,"compostos","n"),t(82,96,"antes de 1:\nsimples ganha","m")),
 fig(190,"Parábola com a negativo: o vértice é o máximo. As raízes ficam à mesma distância dele.",
  p("M30 140H340","n"),p("M60 170Q180 -130 300 170","a"),o(180,20,5,"g"),p("M180 24V140","d g"),t(180,154,"x = −b ÷ 2a","n"),o(73,140,4,"o"),o(287,140,4,"o"),t(100,154,"raiz","m"),t(262,154,"raiz","m"),t(256,16,"valor máximo","m"))],
porque:`<ul><li><b>Por que não posso somar 10% com 10%?</b> O segundo aumento cai sobre um valor que já subiu. Os 10% dele são maiores que os do primeiro.</li>
<li><b>Por que a soma da PA é a média vezes a quantidade?</b> O primeiro com o último, o segundo com o penúltimo: todos os pares dão a mesma soma.</li>
<li><b>Por que o simples ganha antes de um período?</b> Em meio mês a 10%, o simples paga 5%. O composto paga 1,1<sup>0,5</sup> − 1 ≈ 4,88%.</li>
<li><b>Por que a base da variação é o valor antigo?</b> Porque a pergunta é "quanto mudou em relação ao que era".</li></ul>`,
ex:{t:`<p>Um notebook custa R$ 4.000. A loja aumenta 25% na véspera e anuncia "40% de desconto". Quanto você paga? Qual o desconto real sobre o preço original?</p>`,
p:["<b>Aumento vira fator.</b> 25% a mais é 1,25.","<b>Desconto vira fator.</b> 40% a menos é 0,60.","<b>Multiplique os fatores.</b> 1,25 × 0,60 = 0,75.","<b>Aplique.</b> 4.000 × 0,75 = 3.000.","<b>Leia o fator final.</b> 0,75 é 25% a menos que o original."],
r:"R$ 3.000. O desconto real é de 25%, e não de 40%. Somar 25 − 40 daria 15%, que está errado."},
conf:[["Ponto percentual","Por cento","De 10% para 12%: 2 pontos percentuais, e aumento de 20%."],["Taxa nominal","Taxa efetiva","A nominal é anunciada. A efetiva é a que se paga depois de capitalizar."],["Taxas proporcionais","Taxas equivalentes","Proporcional divide, e serve no juro simples. Equivalente usa raiz ou potência, e serve no composto."],["PA","PG","Teste a diferença entre vizinhos. Se for igual, é PA. Se a divisão for igual, é PG."]],
casos:`<ul><li><b>Dois descontos em ordem trocada.</b> O preço final é o mesmo, porque multiplicar não depende da ordem.</li>
<li><b>Desconto de 100% e aumento de 100%.</b> Não se anulam: depois de zerar, dobrar zero continua zero.</li>
<li><b>PG com razão negativa.</b> 2, −6, 18, −54. É PG, e a razão é −3.</li>
<li><b>Regra dos 70.</b> Para estimar em quanto tempo algo dobra, divida 70 pela taxa em %. A 7% ao ano, cerca de 10 anos. É aproximação.</li></ul>`,
reais:[["dataprev26","27","Pedia o menor número de comandos para ir de 1 a 100, com \"somar 1\" ou \"dobrar\". Vá de trás para a frente: 100, 50, 25, 24, 12, 6, 3, 2, 1. São 8 comandos."],
["crfpr26","28-30","Papel dobrado ao meio: a área visível é uma PG de razão 1/2 (28 certo). Com 256 cm² no começo, seis dobras deixam 256 ÷ 64 = 4 cm² (29 certo). O 30 dizia que as diferenças entre as áreas formam uma PA: errado, 128, 64, 32 também é PG."],
["crefito21","26","Se a altura de um cilindro dobra, o raio cai à metade para manter o volume? Errado. O raio entra ao quadrado: basta dividir por √2."],
["corenpr24","25-26","Divisores e soma de seis consecutivos. A soma é 6n + 15: sempre ímpar e múltipla de 3. Escrever a forma geral resolve sem tentar números."]],
lig:["log-com","log-pro","eco-mon"]});

/* ---------- Inglês: leitura ---------- */
I("ing-lei",`<p>Você não precisa falar inglês para acertar estas questões. Precisa <b>achar</b> a frase certa no texto e ler com cuidado as palavras pequenas. A prova quase nunca pergunta o que você acha: pergunta o que está escrito.</p>
<p>Leia o item primeiro, para saber o que procurar. Depois corra os olhos no texto atrás de um nome, um número ou uma palavra parecida. Achou? Aí, sim, leia devagar aquela frase, a de antes e a de depois.</p>`,
[["Skimming","Passar os olhos para pegar a ideia geral."],["Scanning","Correr os olhos atrás de um dado específico."],["Falso cognato","Palavra que parece português e tem outro sentido."],["Linking word","Conectivo: mostra se a frase soma, opõe ou explica."]],
["Leia o item antes do texto.","may e might: pode ser. must: tem de ser.","however opõe, therefore conclui, although concede.","actually é na verdade. eventually é por fim.","unless é \"a menos que\"."]);

F("ing-lei",`
<h4>Um texto lido como na prova</h4>
<p><i>"Cloud adoption has grown steadily. <b>However</b>, many agencies still keep sensitive data on their own servers. <b>Although</b> the cloud can reduce costs, officials argue that savings <b>may</b> be offset by migration expenses. <b>Therefore</b>, some departments have <b>adopted</b> a hybrid model, <b>which</b> keeps critical systems in-house."</i></p>
<table><tr><th>Item</th><th>Resposta</th><th>Prova no texto</th></tr><tr><td>All agencies have moved their data to the cloud.</td><td>Errado</td><td><i>many agencies still keep</i>: muitas ainda guardam</td></tr><tr><td>Migration costs will certainly cancel the savings.</td><td>Errado</td><td><i>may be offset</i>: pode, e não vai</td></tr><tr><td>"Which" refers to "a hybrid model".</td><td>Certo</td><td>O que vem logo antes e combina com <i>keeps</i></td></tr><tr><td>"However" could be replaced by "therefore".</td><td>Errado</td><td>Um opõe, o outro conclui</td></tr><tr><td>The hybrid model is a response to cost concerns.</td><td>Certo</td><td><i>Therefore</i> liga o modelo ao que veio antes</td></tr></table>
<h4>As palavras que mudam o gabarito</h4>
<table><tr><th>Tipo</th><th>Palavras</th><th>O que fazem</th></tr><tr><td>Totais</td><td>all, every, always, never, none, only</td><td>Um contraexemplo derruba</td></tr><tr><td>Parciais</td><td>some, many, most, often, seldom, hardly</td><td><i>hardly</i> é quase não, e não "duramente"</td></tr><tr><td>Certeza</td><td>must, will, cannot</td><td>Afirmação forte</td></tr><tr><td>Dúvida</td><td>may, might, could, is likely to, tends to</td><td>Afirmação fraca</td></tr><tr><td>Quantidade</td><td>few, a few, little, a little</td><td>Sem <i>a</i>, é pouco e insuficiente. Com <i>a</i>, é algum</td></tr></table>
<h4>Descobrir palavra desconhecida</h4>
<ol><li><b>Veja o sufixo.</b> <i>-ment</i>, <i>-tion</i> e <i>-ness</i> formam substantivo. <i>-ful</i> e <i>-less</i> formam adjetivo, com e sem.</li><li><b>Veja o prefixo.</b> <i>un-</i>, <i>dis-</i>, <i>mis-</i>: não, desfazer, errado. <i>over-</i>: demais. <i>under-</i>: de menos.</li><li><b>Veja a vizinhança.</b> Em <i>"outages, such as server failures"</i>, o exemplo explica a palavra.</li></ol>
<h4>Verbos que ganham outro sentido com uma palavrinha</h4>
<table><tr><th>Expressão</th><th>Sentido</th></tr><tr><td>carry out</td><td>executar</td></tr><tr><td>set up</td><td>configurar, montar</td></tr><tr><td>rely on</td><td>depender de, confiar em</td></tr><tr><td>figure out</td><td>descobrir, entender</td></tr><tr><td>roll out / roll back</td><td>implantar aos poucos / desfazer a versão</td></tr><tr><td>phase out</td><td>retirar aos poucos</td></tr><tr><td>account for</td><td>explicar ou representar uma parte</td></tr></table>
<h4>A quem se refere</h4>
<p><b>it</b> e <b>its</b>: coisa no singular. <b>they</b> e <b>their</b>: plural, ou pessoa sem gênero definido. <b>the former</b>: o primeiro citado. <b>the latter</b>: o segundo. Volte ao texto e troque o pronome pela palavra. Se a frase fizer sentido, achou.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Quatro formas: ideia geral, informação específica, sinônimo no contexto e referência de pronome. No sinônimo, não basta a palavra existir no dicionário com aquele sentido: ela precisa caber <b>naquela</b> frase.</p></section>`,
[["Few e a few: qual é positivo?","A few: alguns, o bastante. Few: poucos, insuficiente."],["The latter se refere a qual dos dois citados?","Ao segundo."],["Hardly significa?","Quase não, mal. Não é \"duramente\"."],["Rely on significa?","Depender de ou confiar em."],["To carry out significa?","Executar, realizar."]],
[["In the sentence \"The team hardly tested the new release\", it is correct to say that the release was tested intensively.",false,"Hardly quer dizer quase não. O teste foi mínimo."],
["In \"Backups and replication are both useful; the latter keeps an updated copy at all times\", \"the latter\" refers to",["replication","backups","both backups and replication","an updated copy","useful"],0,"The latter é o segundo termo citado."],
["In \"The agency will phase out the old system\", the expression \"phase out\" means",["gradually stop using","quickly improve","fully restore","carefully test","publicly announce"],0,"Phase out é retirar aos poucos."],
["In the sentence \"Few servers were patched\", the author suggests that the number of patched servers was considered low.",true,"Few, sem o a, indica quantidade pequena e insuficiente."]]);

A("ing-lei",{
fig:[fig(196,"A rotina para cada item. O texto inteiro só é lido devagar onde interessa.",
  c(6,14,104,48,"1. leia\no item","a"),s(110,38,126,38,"","a"),c(128,14,104,48,"2. ache a\npalavra-chave","a"),s(232,38,248,38,"","a"),c(250,14,104,48,"3. leia a frase\ne as vizinhas","a"),s(302,62,302,92,"","a"),c(206,94,148,48,"4. compare a força:\nmay, must, all, some","g"),s(206,118,188,118,"","g"),c(56,94,130,48,"5. responda só\ncom o texto","o"),t(180,172,"não achou a frase que prova? o item extrapola","m")),
 fig(140,"Do impossível ao certo. A troca de um grau é o erro mais comum.",
  s(20,70,344,70,"","a"),o(40,70,5,"b"),o(118,70,5,"g"),o(200,70,5,"g"),o(272,70,5,"g"),o(326,70,5,"o"),t(42,48,"cannot","n"),t(118,48,"might, may","n"),t(200,48,"should","n"),t(272,48,"must","n"),t(326,48,"is","n"),t(42,94,"não pode","m"),t(118,94,"talvez","m"),t(200,94,"é provável","m"),t(268,94,"quase certo","m"),t(332,94,"é","m"),t(180,124,"escala para dedução, e não para ordem","m"))],
porque:`<ul><li><b>Por que ler o item primeiro?</b> O texto tem 400 palavras, e o item usa dez. Quem sabe o que procura lê uma fração.</li>
<li><b>Por que tantos falsos cognatos?</b> Muita palavra inglesa veio do latim, como as nossas, mas o sentido andou para outro lado.</li>
<li><b>Por que o conectivo vale tanto?</b> Ele diz o que o autor pensa da frase seguinte antes de você entendê-la. Depois de <i>however</i>, espere o contrário.</li>
<li><b>Por que não traduzir palavra por palavra?</b> <i>Run out of memory</i> não é correr para fora. A expressão inteira quer dizer ficar sem memória.</li></ul>`,
ex:{t:`<p>Texto: <i>"The bank did not disclose the breach until customers complained, even though regulators require prompt notification."</i> Item: <i>"The bank notified the public as soon as the breach occurred, as required by regulators."</i> Certo ou errado?</p>`,
p:["<b>Palavra-chave.</b> <i>breach</i> e <i>regulators</i> estão nos dois.","<b>did not ... until.</b> Não divulgou até que. Ou seja, só divulgou depois das reclamações.","<b>even though.</b> Embora: a conduta contrariou o que vem depois.","<b>require prompt notification.</b> Exigem aviso rápido.","<b>Compare.</b> O item diz que avisou logo e cumpriu a regra. O texto diz o contrário nas duas partes."],
r:"Errado. A construção \"not ... until\" é a chave: a ação só aconteceu depois."},
conf:[["although","however","Although abre uma oração na mesma frase. However liga duas frases e costuma vir com vírgula."],["since (tempo)","since (causa)","Com data, é desde. Com um motivo, é já que."],["actually","currently","Actually: na verdade. Currently: atualmente."],["eventually","possibly","Eventually: no fim aconteceu. Possibly: talvez."],["few","a few","Few: poucos, falta. A few: alguns, basta."]],
casos:`<ul><li><b>Dupla negação.</b> <i>It is not uncommon</i> quer dizer que é bem comum. Corte as duas negações.</li>
<li><b>while</b> pode ser tempo (enquanto) ou contraste (ao passo que). Decida pelo sentido.</li>
<li><b>as</b> pode ser causa, tempo, comparação ou função: <i>works as an analyst</i> é "trabalha como analista".</li>
<li><b>Verdade no mundo, ausente no texto.</b> Se o item é verdadeiro mas o texto não diz, em geral está errado.</li></ul>`,
reais:[["dataprev26","14, 19 e 23","Sinônimo no contexto. <i>Bout</i> de uma doença é um período. <i>Skip</i> é deixar de fora, <i>leave out</i>. <i>Looking for</i> é <i>seeking</i>, procurar, e não <i>finding</i>, achar."],
["dataprev26","21","<i>Vendor lock-in</i>: o cliente fica preso ao fornecedor. A palavra certa era <i>binding</i>. Quem estuda nuvem acertava pelo conceito."],
["crefito21","32-34","<i>Guess</i> no sentido de <i>suppose</i>: certo. <i>Therefore</i> com valor de concessão: errado, é consequência. Trocar por <i>consequently</i>: certo."],
["corenpr24","31-35","Três itens diziam que a tecnologia atrapalha, e o texto dizia que ajuda. Item com sentido contrário ao do texto cai na primeira leitura."]],
lig:["ing-gra","por-int"]});

/* ---------- Inglês: gramática ---------- */
I("ing-gra",`<p>Em português, o verbo muda no fim: trabalhei, trabalharia. Em inglês, quem carrega o tempo costuma ser uma palavrinha <b>antes</b> do verbo: <i>did, has, will, would</i>. Ache essa palavrinha e você sabe quando a ação acontece, mesmo sem conhecer o verbo.</p>
<p>A prova não pede que você escreva em inglês. Pede que perceba a diferença entre <i>the server <b>was</b> updated</i> (alguém atualizou o servidor) e <i>the server <b>has</b> updated</i> (o servidor fez a atualização). Duas letras mudam a resposta.</p>`,
[["Auxiliar","A palavra que mostra tempo, pergunta ou negação: do, did, have, will."],["Particípio","A terceira forma do verbo: write, wrote, <b>written</b>."],["Modal","Verbo que dá o tom: can, must, should, may."],["Voz passiva","O foco vai para quem recebe a ação."]],
["did: passado encerrado. has/have + particípio: passado que chega até agora.","be + particípio é passiva. have + particípio é tempo perfeito.","must not proíbe. don't have to libera.","3ª condicional: não aconteceu.","whose é posse. who's é who is."]);

F("ing-gra",`
<h4>Passado simples ou present perfect</h4>
<table><tr><th>Frase</th><th>O que ela diz</th></tr><tr><td><i>The team <b>fixed</b> the bug yesterday.</i></td><td>Terminou, e a data importa</td></tr><tr><td><i>The team <b>has fixed</b> the bug.</i></td><td>Está resolvido agora. Quando, não interessa</td></tr><tr><td><i>I <b>have worked</b> here <b>for</b> five years.</i></td><td>Comecei antes e continuo</td></tr><tr><td><i>I <b>worked</b> here for five years.</i></td><td>Não trabalho mais</td></tr></table>
<p><b>for</b> vem com duração (<i>for two hours</i>), e <b>since</b>, com o ponto de partida (<i>since 2020</i>). Com <i>yesterday, last year, in 2020</i> e <i>ago</i>, use o passado simples.</p>
<h4>Achar a passiva</h4>
<p>A receita é <b>be</b> no tempo certo + <b>particípio</b>. Quem fez aparece com <i>by</i>, ou some.</p>
<table><tr><th>Ativa</th><th>Passiva</th></tr><tr><td><i>The system encrypts data.</i></td><td><i>Data <b>is encrypted</b>.</i></td></tr><tr><td><i>The team is testing the app.</i></td><td><i>The app <b>is being tested</b>.</i></td></tr><tr><td><i>They have replaced the disk.</i></td><td><i>The disk <b>has been replaced</b>.</i></td></tr><tr><td><i>You must change the password.</i></td><td><i>The password <b>must be changed</b>.</i></td></tr></table>
<h4>As condicionais em uma tabela</h4>
<table><tr><th>Tipo</th><th>Forma</th><th>Aconteceu?</th></tr><tr><td>Zero</td><td><i>If you press it, it stops.</i></td><td>Sempre acontece</td></tr><tr><td>1ª</td><td><i>If it fails, we <b>will</b> restore it.</i></td><td>É possível</td></tr><tr><td>2ª</td><td><i>If we <b>had</b> time, we <b>would</b> test it.</i></td><td>Não temos tempo agora</td></tr><tr><td>3ª</td><td><i>If we <b>had tested</b>, we <b>would have found</b> it.</i></td><td>Não testamos, e já passou</td></tr></table>
<h4>O -ing tem três empregos</h4>
<ul><li><b>Ação em curso</b>: <i>The server is <b>running</b>.</i></li><li><b>Substantivo</b>: <i><b>Testing</b> is essential.</i> Testar é essencial.</li><li><b>Adjetivo</b>: <i>a <b>growing</b> threat</i>, uma ameaça crescente.</li></ul>
<p>Depois de preposição, o verbo vai para <i>-ing</i>: <i>before <b>deploying</b></i>, <i>by <b>using</b></i>.</p>
<h4>Substantivos em fila</h4>
<p>Em inglês, o último manda, e os anteriores qualificam. Leia de trás para a frente: <i>network security policy</i> é a política de segurança de rede. <i>Data loss prevention tool</i> é a ferramenta de prevenção de perda de dados.</p>
<h4>O apóstrofo</h4>
<p><i>its</i> é posse (seu, sua). <i>it's</i> é <i>it is</i> ou <i>it has</i>. <i>The user's data</i>: um usuário. <i>The users' data</i>: vários.</p>
<section class="caso"><h4>Como a banca cobra</h4><p>Pede para trocar uma forma por outra e pergunta se o sentido ou a correção se mantêm. Confira três coisas: o <b>tempo</b> mudou? O <b>grau</b> de obrigação mudou? O verbo concorda com o <b>sujeito novo</b>?</p></section>`,
[["For ou since: \"___ 2020\"?","Since. For vem com duração."],["Its ou it's: qual é posse?","Its."],["Network security policy, em português?","Política de segurança de rede. Leia de trás para a frente."],["If we had time, we would test it: temos tempo?","Não. É a 2ª condicional."],["Depois de preposição, que forma o verbo assume?","-ing: by using, before deploying."]],
[["The sentence \"The disk has been replaced\" is in the passive voice.",true,"has been + particípio é a passiva do present perfect."],
["In \"I worked at the bank for five years\", it is correct to infer that the speaker still works there.",false,"O passado simples encerra a ação. Para continuar, seria have worked."],
["The correct translation of \"data loss prevention tool\" is",["ferramenta de prevenção de perda de dados","perda de dados da ferramenta de prevenção","prevenção de dados e perda de ferramenta","dados sobre a perda da ferramenta","ferramenta que perde dados preventivamente"],0,"O último substantivo é o principal."],
["In the sentence \"The company updated it's policy\", the form \"it's\" is used correctly.",false,"Posse é its. It's equivale a it is ou it has."]]);

A("ing-gra",{
fig:[fig(214,"Onde cada tempo cai na linha.",
  p("M16 120H344","n"),p("M250 26V150","d g"),t(250,16,"agora","n"),o(90,120,6,"b"),t(90,146,"fixed\nyesterday","m"),p("M150 92H250","o"),o(150,92,5,"o"),o(250,92,5,"o"),t(186,72,"has worked since 2020","m"),o(50,120,6,"a"),t(44,92,"had\nfailed","m"),o(314,120,6,"a"),t(314,146,"will fail","m"),t(180,186,"had failed: antes do outro passado\nhas worked: começa antes e encosta no agora","m")),
 fig(160,"A ativa vira passiva em três movimentos. O sentido fica, o foco muda.",
  c(8,16,96,40,"The team","a"),c(132,16,96,40,"tested","g"),c(256,16,96,40,"the app","o"),s(304,56,60,102,"","o"),s(56,56,300,102,"","a"),s(180,56,180,100,"","g"),c(8,104,96,40,"The app","o"),c(120,104,120,40,"was tested","g"),c(256,104,96,40,"by the team","a"))],
porque:`<ul><li><b>Por que existe o present perfect?</b> Porque em inglês importa se o passado ainda vale. "Perdi a chave" pode ser <i>I lost</i> (contando a história) ou <i>I have lost</i> (e ainda estou sem ela).</li>
<li><b>Por que texto técnico usa tanta passiva?</b> Interessa o que foi feito com o sistema, e não quem apertou o botão.</li>
<li><b>Por que must not não é "não precisa"?</b> O <i>not</i> nega a ação, e não a obrigação: é obrigatório não fazer.</li>
<li><b>Por que had na 2ª condicional, se é presente?</b> O recuo no tempo marca distância da realidade. Em português fazemos igual: "se eu <b>tivesse</b> tempo".</li></ul>`,
ex:{t:`<p>Frase: <i>"If the administrator had applied the patch, the attack would have been prevented."</i> Julgue: (1) O patch foi aplicado. (2) O ataque aconteceu. (3) A segunda oração está na passiva.</p>`,
p:["<b>Reconheça a forma.</b> <i>had applied</i> + <i>would have</i>: 3ª condicional.","<b>O que ela quer dizer.</b> Fala de um passado que não aconteceu.","<b>Item 1.</b> O patch não foi aplicado. Errado.","<b>Item 2.</b> O ataque não foi evitado, logo aconteceu. Certo.","<b>Item 3.</b> <i>been prevented</i>: be + particípio, sem dizer por quem. Passiva. Certo."],
r:"Errado, certo e certo."},
conf:[["must not","don't have to","Must not: proibido. Don't have to: não precisa, mas pode."],["used to","be used to","Used to work: costumava trabalhar. Is used to working: está acostumado a trabalhar."],["who","whose","Who faz a ação. Whose indica posse: <i>the user whose account was blocked</i>."],["has + particípio","is + particípio","Has updated: ele atualizou. Is updated: ele é atualizado por alguém."],["another","other","Another vem com singular. Other, com plural."]],
casos:`<ul><li><b>that ou which depois de vírgula?</b> Só <i>which</i>. A vírgula traz uma explicação, e não uma restrição.</li>
<li><b>'s pode ser três coisas.</b> <i>is</i>, <i>has</i> ou posse. <i>It's been tested</i> é <i>it has been</i>, porque vem particípio.</li>
<li><b>S no verbo e no substantivo.</b> <i>The system fail<b>s</b></i> tem verbo no singular. <i>The systems fail</i>, no plural. O s troca de lugar.</li>
<li><b>could have + particípio.</b> Era possível e não aconteceu. <i>must have + particípio</i>: com certeza aconteceu.</li></ul>`,
reais:[["corenpr24","38","Dizia que <i>careful</i> era advérbio. A palavra é adjetivo, pelo sufixo <i>-ful</i>. O advérbio seria <i>carefully</i>. Errado."],
["corenpr24","36","Reconhecer o <i>future perfect</i>: <i>will have</i> + particípio, algo que estará pronto até certa data. Certo."],
["corenpr24","40","A quem <i>their</i> se referia. O item apontava os pacientes, e o texto não. Volte à frase e troque o pronome pela palavra. Errado."],
["crefito21","35 e 38","Os dois chamavam palavras em <i>-ing</i> de gerúndio, e os dois estavam errados. Terminar em <i>-ing</i> não basta: pode ser adjetivo ou ação em curso."]],
lig:["ing-lei","por-sin"]});

})();
