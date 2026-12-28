/* Gera uma pasta para cada endereço do site, para que /topico/scrum-kanban-e-xp/ abra direto e ao recarregar.
   Uso: node scripts/paginas.js <pasta de saída>. O GitHub Actions roda isto a cada publicação. */
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, ".."), saida = path.resolve(process.argv[2] || "_site");
global.window = global;
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
for (const s of html.matchAll(/<script src="(dados\/[^"]+)"/g)) require(path.join(raiz, s[1]));
const slug = x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const rotas = {
  "materias": "Matérias", "materias/todas/C": "Matérias extras", "edital": "Edital verticalizado", "edital/sc": "Edital de Segurança Cibernética", "revisoes": "Revisões",
  "caderno": "Questões de prova", "caderno/erros": "Questões que você errou", "provas": "Provas anteriores", "questoes": "Questões inéditas", "discursivas": "Texto completo", "escrita": "Escrever", "escrita/hoje": "Parágrafo do dia", "jogar/hoje": "Partida do dia",
  "desempenho": "Desempenho", "onde-melhorar": "Onde melhorar", "conquistas": "Conquistas", "cronograma": "Cronograma", "o-que-estudar-agora": "O que estudar agora", "o-que-mais-cai": "O que mais cai", "raio-x-da-banca": "Raio-x da banca", "raio-x-da-banca/cebraspe": "Raio-x do Cebraspe", "raio-x-da-banca/treino": "Detector de pegadinhas", "comer-a-prova": "Comer a prova",
  "bacen": "Banco Central do Brasil", "concursos": "Concursos de TI previstos", "metodo": "Método",
  "jogar": "Jogar", "jogar/partida": "Partida", "jogar/relampago": "Relâmpago", "jogar/erros": "Corrigir erros"
};
Object.values(MATERIAS).filter(m => !m.fora).forEach(m => rotas["materias/" + slug(m.n)] = m.n);
Object.entries(MATERIAS).forEach(([k, m]) => {
  const n = TOPICOS.filter(t => t.m === k).length, j = "jogar/" + slug(m.n);
  if (m.fora || !n) return;
  ["", "/chefe", ...Array.from({ length: n }, (_, i) => "/" + (i + 1))].forEach(x => rotas[j + x] = "Jogar: " + m.n);
});
for (const t of TOPICOS) {
  const s = slug(t.t);
  if (rotas["topico/" + s]) throw new Error("Dois tópicos com o mesmo endereço: " + s);
  for (const a of ["", "/cartoes", "/questoes", "/prova"]) rotas["topico/" + s + a] = t.t;
  rotas["licao/" + s] = "Lição: " + t.t;
  rotas["caderno/" + s] = "Questões de prova: " + t.t;
}
PROVAS.forEach(p => { rotas["prova/" + p.id] = p.nome; if (p.ano < 2025) rotas["comer-a-prova/" + p.id] = "Comer a prova: " + p.nome; });
ESCRITA.forEach(u => { rotas["escrita/" + u.id] = u.t; rotas["escrita/" + u.id + "/treino"] = "Treino: " + u.t; });
rotas["revisao-da-semana"] = "Revisão da semana";
SEMREV.forEach((_, i) => rotas["revisao-da-semana/" + (i + 1)] = "Revisão da semana " + (i + 1));
SIMULADOS.forEach(x => rotas["simulado/" + x.id] = x.nome + ", inédito");
DISCURSIVAS.forEach(d => rotas["discursiva/" + d.id] = d.t);

function pagina(prefixo, titulo) {
  return html.replace('data-raiz="./"', () => `data-raiz="${prefixo}"`)
    .replace(/(src|href)="(assets|dados)\//g, `$1="${prefixo}$2/`)
    .replace(/<title>.*?<\/title>/, () => `<title>${titulo} | Concursos TI</title>`);
}
fs.mkdirSync(saida, { recursive: true });
for (const p of ["assets", "dados"]) fs.cpSync(path.join(raiz, p), path.join(saida, p), { recursive: true });
fs.writeFileSync(path.join(saida, "index.html"), html);
for (const [r, t] of Object.entries(rotas)) {
  const d = path.join(saida, r);
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, "index.html"), pagina("../".repeat(r.split("/").length), t));
}
// endereço que não existe: abre o site na página inicial
const base = "/" + (process.env.GITHUB_REPOSITORY || "/").split("/")[1] + "/";
fs.writeFileSync(path.join(saida, "404.html"), pagina(base.replace("//", "/"), "Início"));
console.log(Object.keys(rotas).length + 1 + " páginas em " + saida);
