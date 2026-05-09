const {
  lerLivrosFavoritos,
  getLivroFavoritoPorId,
  adicionarLivroFavorito,
  atualizarLivroFavorito,
  deletarLivroFavorito,
} = require("../service/favoritos");
const { postLivro } = require("./livros");

async function getLivrosFavoritos(req, res) {
  try {
    const livrosFavoritos = await lerLivrosFavoritos();
    res.json(livrosFavoritos);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar livros favoritos" });
  }
}

async function getLivroFavorito(req, res) {
  try {
    const id = req.params.id;
    if (id && Number(id)) {
      const livroFavorito = await getLivroFavoritoPorId(id);
      if (livroFavorito) {
        res.json(livroFavorito);
      } else {
        res.status(404).json({ error: "Livro favorito não encontrado" });
      }
    } else {
      res
        .status(422)
        .json({
          error:
            "Digite um id válido para buscar um livro favorito específico.",
        });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar livro favorito" });
  }
}

async function postLivroFavorito(req, res) {
  try {
    const novoLivroFavorito = req.body;
    if (novoLivroFavorito) {
      await adicionarLivroFavorito(novoLivroFavorito);
      res
        .status(201)
        .json({ message: "Livro favorito adicionado com sucesso." });
    } else {
      res
        .status(422)
        .json({ error: "Digite os dados do livro favorito a ser adicionado." });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao adicionar livro favorito" });
  }
}

async function patchLivroFavorito(req, res) {
  try {
    const id = req.params.id;
    if (id && Number(id)) {
      const livroAtualizado = req.body;
      await atualizarLivroFavorito(id, livroAtualizado);
      res.json({ message: "Livro favorito atualizado com sucesso." });
    } else {
      res
        .status(422)
        .json({
          error:
            "Digite um id válido para buscar um livro favorito específico.",
        });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar livro favorito" });
  }
}

async function deleteLivroFavorito(req, res) {
  try {
    const id = req.params.id;
    if (id && Number(id)) {
      await deletarLivroFavorito(id);
      res.json({ message: "Livro favorito deletado com sucesso." });
    } else {
      res
        .status(422)
        .json({
          error:
            "Digite um id válido para buscar um livro favorito específico.",
        });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar livro favorito" });
  }
}

module.exports = {
  getLivrosFavoritos,
  getLivroFavorito,
  postLivroFavorito,
  patchLivroFavorito,
  deleteLivroFavorito,
};
