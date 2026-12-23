/* Aulas de Português, Estatística e Lógica, e Economia. Formato em figuras.js. */
(function(){var F=Fg,c=F.c,s=F.s,t=F.t,p=F.p,ar=F.ar,o=F.o,fig=F.fig;

A("log-var",{
fig:[
 fig(212,"O exemplo do essencial em barras. A <b>moda</b> é a barra mais alta. A <b>média</b> é o ponto de equilíbrio, e não precisa ser um valor possível.",
  p("M30 170H335","n"),c(52,142,44,28,"","") ,c(122,58,44,112,"","a"),c(192,86,44,84,"",""),c(262,114,44,56,"",""),
  t(74,132,"0,1"),t(144,48,"0,4"),t(214,76,"0,3"),t(284,104,"0,2"),t(74,184,"0"),t(144,184,"1"),t(214,184,"2"),t(284,184,"3"),
  s(186,204,186,174,"","g"),t(194,203,"média 1,6","i"),t(144,112,"moda")),
 fig(196,"A escada do <b>acumulado</b>. Para achar mediana e quartil, suba até a altura pedida e veja em que x a escada chega lá.",
  p("M46 168H340M46 168V22","n"),p("M46 168H60V154H130V98H200V56H270V28H335","a"),
  p("M46 98H130","g d n"),p("M46 133H130","g d n"),t(40,98,"0,5","f"),t(40,133,"0,25","f"),t(40,28,"1","f"),
  t(60,182,"0"),t(130,182,"1"),t(200,182,"2"),t(270,182,"3"),t(208,120,"em x = 1 o acumulado\nvai de 0,1 a 0,5:\nQ1 = 1 e mediana = 1","i"))],
porque:`<p>A distribuição de uma variável é só uma <b>partilha de 100%</b> entre os valores possíveis. Quase toda conta sai dessa ideia.</p>
<ul><li><b>Por que a soma tem de dar 1?</b> Porque algum valor vai ocorrer. É isso que permite achar uma constante desconhecida na tabela.</li>
<li><b>Por que a média multiplica pelo peso?</b> Porque um valor que sai quatro vezes mais puxa a média quatro vezes mais.</li>
<li><b>Por que a variância soma quando subtraio?</b> A incerteza de X continua lá e a de Y também. Subtrair dois números incertos não cancela a dúvida, junta as duas.</li>
<li><b>Por que o coeficiente de variação divide pela média?</b> Um desvio de R$ 10 é enorme em um lanche e nada em um carro. A divisão coloca os dois na mesma régua.</li></ul>`,
ex:{t:`<p>X assume os valores −2, −1, 0, 1 e 2 com probabilidades k, 2k, 4k, 2k e k. Ache k, a média, a variância, a mediana e o primeiro quartil.</p>`,
p:["<b>Ache k.</b> A soma é 1: k + 2k + 4k + 2k + k = 10k = 1. Logo k = 0,1. As probabilidades são 0,1, 0,2, 0,4, 0,2 e 0,1.",
"<b>Média.</b> (−2)(0,1) + (−1)(0,2) + 0 + (1)(0,2) + (2)(0,1) = 0. A distribuição é simétrica em torno de zero, então dava para responder sem conta.",
"<b>Variância.</b> Primeiro E(X²) = 4(0,1) + 1(0,2) + 0 + 1(0,2) + 4(0,1) = 1,2. Depois subtraia o quadrado da média: 1,2 − 0² = 1,2.",
"<b>Acumulado.</b> Até −2: 0,1. Até −1: 0,3. Até 0: 0,7. Até 1: 0,9. Até 2: 1.",
"<b>Mediana.</b> É o primeiro x cujo acumulado chega a 0,5. Em −1 temos 0,3, ainda não. Em 0 temos 0,7. Mediana = 0.",
"<b>Primeiro quartil.</b> É o primeiro x cujo acumulado chega a 0,25. Em −2 temos 0,1. Em −1 temos 0,3. Q1 = −1."],
r:"k = 0,1, média 0, variância 1,2, mediana 0 e Q1 = −1. A moda também é 0, o valor com maior probabilidade."},
conf:[["Variância","Desvio padrão","Desvio é a raiz da variância. Se o desvio dobra, a variância fica 4 vezes maior."],
["Eventos independentes","Eventos exclusivos","Independentes: um não muda a chance do outro. Exclusivos: um impede o outro."],
["Discreta","Contínua","Discreta tem valores que dá para listar. Contínua ocupa um intervalo, e cada ponto isolado tem probabilidade zero."],
["Moda","Valor da maior probabilidade","A moda é o x, e não a altura da barra. Se P(1) = 0,4 é a maior, a moda é 1, e não 0,4."]],
casos:`<ul><li><b>Média zero e coeficiente de variação.</b> Como ele divide pela média, não existe quando a média é zero.</li>
<li><b>Desvio de X − Y com dependência.</b> Se X e Y não são independentes, entra a covariância: Var(X) + Var(Y) − 2Cov(X, Y). Só some as variâncias direto quando o enunciado disser independentes.</li>
<li><b>Mudar a unidade.</b> Passar de reais para centavos multiplica o desvio por 100 e a variância por 10.000. O coeficiente de variação não muda.</li></ul>`,
reais:[["bacen24","27, 29, 30 e 32","Traziam uma tabela com constante a descobrir. O caminho é o do exemplo: soma igual a 1, média ponderada e depois acumulado para mediana e quartil."],
["bacen24","31","Com média 1, o coeficiente de variação é igual ao desvio. Dobrar o coeficiente dobra o desvio e <b>quadruplica</b> a variância. O item falava em dobrar."],
["bacen24","33 e 34","Com independência, a chance dos dois é o produto (0,3 × 0,7 = 0,21), e saber que B ocorreu não altera a chance de A."],
["bacen24","35","Desvios 3 e 4, variáveis independentes: some as variâncias, 9 + 16 = 25, e tire a raiz. O desvio da diferença é 5, e não 1."],
["tcepe26","7","Variância pelo atalho: média dos quadrados menos o quadrado da média."]],
lig:["log-est","log-com","dad-met"]});

})();
