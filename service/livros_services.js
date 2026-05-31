import Livro from "../Model/livros.js";

async function getTodosLivros() {
  const listaLivros = await Livro.find({});
  return listaLivros;
}

async function getLivroPorId(id) {
  const livroId = await Livro.findById(id);
  return livroId;
}

async function getLivroPorTitulo(titulo) {
  const regex = new RegExp(titulo, "i"); // "i" para case-insensitive
  const livroTitulo = await Livro.find({ titulo: regex });
  return livroTitulo;
}

async function getLivrosPorGenero(genero) {
  const regex = new RegExp(genero, "i");
  const livroGenero = await Livro.find({ genero: regex });
  return livroGenero;
}

async function getLivroPorEditora(editora) {
  const regex = new RegExp(editora, "i");
  const livroEditora = await Livro.find({ editora: regex });
  return livroEditora;
}


async function insereLivro(novoLivro) {
  await Livro.create(novoLivro);
}

async function modificaLivro(id, livroModificado) {
  await Livro.findByIdAndUpdate(id, livroModificado); // sempre passar o id primeiro
}

async function deletaLivro(id) {
  await Livro.findByIdAndDelete(id);
}

export {
  getTodosLivros,
  getLivroPorId,
  getLivroPorTitulo,
  getLivrosPorGenero,
  getLivroPorEditora, 
  insereLivro,
  modificaLivro,
  deletaLivro,
};
