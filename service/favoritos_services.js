import favoritos from "../Model/favoritos.js";

async function lerLivrosFavoritos() {
  const livrosFavoritos = await favoritos.find({});
  return livrosFavoritos;
}

async function getLivroFavoritoPorId(id) {
  const livroFavorito = await favoritos.findById(id);
  return livroFavorito;
}

async function adicionarLivroFavorito(novoLivro) {
  await favoritos.create(novoLivro);
}

async function atualizarLivroFavorito(id, livroAtualizado) {
  await favoritos.findByIdAndUpdate(id, livroAtualizado);
}

async function deletarLivroFavorito(id) {
  return await favoritos.findByIdAndDelete(id);
}

export {
  lerLivrosFavoritos,
  getLivroFavoritoPorId,
  adicionarLivroFavorito,
  atualizarLivroFavorito,
  deletarLivroFavorito,
};
