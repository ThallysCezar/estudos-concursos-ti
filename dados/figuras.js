/* FIGURAS DAS AULAS, desenhadas em SVG. Nenhuma imagem de terceiros.
   A área tem 360 de largura para caber no celular. Coordenadas a partir do canto de cima.
   Cores (último argumento): "" neutra, "a" cor da matéria, "o" certo, "b" errado, "g" destaque. */
window.Fg = (function () {
  function texto(x, y, txt, k) {
    var l = String(txt).split("\n"), y0 = y - (l.length - 1) * 7.5 + 4.5;
    return '<text class="t ' + (k || "") + '" x="' + x + '" y="' + y0 + '">' + l.map(function (s, i) {
      return '<tspan x="' + x + '"' + (i ? ' dy="15"' : "") + '>' + s.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</tspan>';
    }).join("") + '</text>';
  }
  return {
    /* figura: altura, legenda, partes */
    fig: function (h, leg) {
      return '<figure class="fg"><svg viewBox="0 0 360 ' + h + '" role="img" aria-label="' + leg.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;") + '">' +
        [].slice.call(arguments, 2).join("") + '</svg><figcaption>' + leg + '</figcaption></figure>';
    },
    /* caixa com texto no centro */
    c: function (x, y, w, h, txt, k) {
      return '<rect class="c ' + (k || "") + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/>' + (txt ? texto(x + w / 2, y + h / 2, txt) : "");
    },
    /* cilindro de banco de dados */
    bd: function (x, y, w, h, txt, k) {
      var r = 7;
      return '<path class="c ' + (k || "") + '" d="M' + x + ' ' + (y + r) + 'v' + (h - 2 * r) + 'a' + w / 2 + ' ' + r + ' 0 0 0 ' + w + ' 0v-' + (h - 2 * r) + 'a' + w / 2 + ' ' + r + ' 0 0 0 -' + w + ' 0a' + w / 2 + ' ' + r + ' 0 0 0 ' + w + ' 0"/>' + texto(x + w / 2, y + h / 2 + 5, txt);
    },
    /* seta reta, com texto acima ou ao lado; "d" no tipo deixa tracejada, "n" tira a ponta */
    s: function (x1, y1, x2, y2, txt, k) {
      k = k || "";
      var a = Math.atan2(y2 - y1, x2 - x1), q = 8, p = function (d) { return (x2 - q * Math.cos(a + d)).toFixed(1) + "," + (y2 - q * Math.sin(a + d)).toFixed(1); };
      var hz = Math.abs(y2 - y1) < Math.abs(x2 - x1);
      return '<path class="l ' + k + '" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>' + (/n/.test(k) ? "" : '<polygon class="pt ' + k + '" points="' + x2 + ',' + y2 + ' ' + p(.45) + ' ' + p(-.45) + '"/>') +
        (txt ? texto((x1 + x2) / 2 + (hz ? 0 : 7), (y1 + y2) / 2 - (hz ? 10 + 7.5 * (String(txt).split("\n").length - 1) : 0), txt, hz ? "" : "i") : "");
    },
    /* texto solto: "i" alinha à esquerda, "f" à direita, "m" apagado, "n" negrito */
    t: texto,
    /* traço livre */
    p: function (d, k) { return '<path class="l ' + (k || "") + '" d="' + d + '"/>'; },
    /* área preenchida */
    ar: function (d, k) { return '<path class="ar ' + (k || "") + '" d="' + d + '"/>'; },
    /* ponto */
    o: function (x, y, r, k, txt) { return '<circle class="c ' + (k || "") + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>' + (txt ? texto(x, y, txt) : ""); }
  };
})();

/* AULA de cada tópico. A(id, {...}) com:
   fig: figuras da parte "Entenda"      porque: como e por que funciona
   ex:  {t: enunciado, p: [passos], r: resposta}
   conf: [[um, outro, como separar]]    casos: situações difíceis
   reais: [[prova, item, o que cobrou e como resolver]]  (sem copiar o enunciado)
   fon: [[texto, endereço]] conferidas na data "em"      lig: tópicos relacionados */
window.AULA = {};
window.A = function (id, o) {
  if (!TOPICOS.some(function (t) { return t.id === id; })) throw new Error("tópico " + id);
  if (AULA[id]) throw new Error("aula repetida " + id);
  AULA[id] = o;
};
