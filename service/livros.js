const fs = require("fs");
const arquivoLivros = "livros.json";

async function lerTodosLivros() {
  const livros = await (fs.readFileSync(arquivoLivros, 'utf-8'));
  return JSON.parse(livros);
}

async function getLivroPorId(id) {
  const livros = await lerTodosLivros();
  return livros.find((livro) => livro.id === id);
}

async function insereLivro(novoLivro) {
  const livros = await lerTodosLivros();
  const novaListaDeLivros = [...livros, novoLivro];
  fs.writeFileSync(arquivoLivros, JSON.stringify(novaListaDeLivros));
}

async function modificaLivro(id, livroModificado) {
  let livrosAtuais = await lerTodosLivros();
  const indiceModificado = livrosAtuais.findIndex((livro) => livro.id === id);
  const conteudoMudado = {
    ...livrosAtuais[indiceModificado],
    ...livroModificado,
  };
  livrosAtuais[indiceModificado] = conteudoMudado;
  fs.writeFileSync(arquivoLivros, JSON.stringify(livrosAtuais));
}

async function deletaLivro(id) {
  let livrosAtuais = await lerTodosLivros();
  const indiceDeletado = livrosAtuais.filter((livro) => livro.id !== id);
  fs.writeFileSync(arquivoLivros, JSON.stringify(indiceDeletado, null, 2));
  // opção 2 - usando findIndex e splice
  // const indiceDeletarLivro = livrosAtuais.findIndex((livro) => livro.id === id);
  // livrosAtuais.splice(indiceDeletarLivro, 1);
  // fs.writeFileSync(arquivoLivros, JSON.stringify(livrosAtuais, null, 2));
}

module.exports = {
  lerTodosLivros,
  getLivroPorId,
  insereLivro,
  modificaLivro,
  deletaLivro,
};
