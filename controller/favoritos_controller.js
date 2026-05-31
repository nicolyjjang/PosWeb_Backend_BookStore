import {
  lerLivrosFavoritos,
  getLivroFavoritoPorId,
  adicionarLivroFavorito,
  atualizarLivroFavorito,
  deletarLivroFavorito,
} from "../service/favoritos_services.js";

async function getLivrosFavoritos(req, res) {
  try {
    const livrosFavoritos = await lerLivrosFavoritos();
    res.send(livrosFavoritos);
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livros favoritos" });
  }
}

async function getLivroFavorito(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      const livroFavorito = await getLivroFavoritoPorId(id);
      if (livroFavorito) {
        res.send(livroFavorito);
      } else {
        res.status(404).send({ error: "Livro favorito não encontrado" });
      }
    } else {
      res.status(422).send({
        error: "Digite um id válido para buscar um livro favorito específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livro favorito" });
  }
}

async function postLivroFavorito(req, res) {
  try {
    const novoLivroFavorito = req.body;
    if (novoLivroFavorito) {
      await adicionarLivroFavorito(novoLivroFavorito);
      res
        .status(201)
        .send({ message: "Livro favorito adicionado com sucesso." });
    } else {
      res
        .status(422)
        .send({ error: "Digite os dados do livro favorito a ser adicionado." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao adicionar livro favorito" });
  }
}

async function patchLivroFavorito(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      const livroAtualizado = req.body;
      await atualizarLivroFavorito(id, livroAtualizado);
      res.send({ message: "Livro favorito atualizado com sucesso." });
    } else {
      res.status(422).send({
        error: "Digite um id válido para buscar um livro favorito específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao atualizar livro favorito" });
  }
}

async function deleteLivroFavorito(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      await deletarLivroFavorito(id);
      res.send({ message: "Livro favorito deletado com sucesso." });
    } else {
      res.status(422).send({
        error: "Digite um id válido para buscar um livro favorito específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao deletar livro favorito" });
  }
}

export {
  getLivrosFavoritos,
  getLivroFavorito,
  postLivroFavorito,
  patchLivroFavorito,
  deleteLivroFavorito,
};
