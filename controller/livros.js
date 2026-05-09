const {
  lerTodosLivros,
  getLivroPorId,
  insereLivro,
  modificaLivro,
  deletaLivro,
} = require("../service/livros");

async function getLivros(req, res) {
  try {
    const livros = await lerTodosLivros();
    res.json(livros);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar livros" });
  }
}

async function getLivro(req, res) {
  try {
    const id = req.params.id;
    if (id && Number(id)) {
      const livros = await getLivroPorId(id);
      res.json(livros);
    } else {
      res.status(422).json({ error: "Digite um id válido para buscar um livro específico." });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar livro" });
  }
}

async function postLivro(req, res) {
  try {
    const novoLivro = req.body;
    if (req.body) {
      await insereLivro(novoLivro);
      res.status(201).json({ message: "Livro inserido com sucesso." });
    } else {
      res.status(422).json({ error: "Digite os dados do livro a ser inserido." });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao inserir livro" });
  }
}

async function patchLivro(req, res) {
  try {
    const id = req.params.id;
    if (id && Number(id)) {
      const livroModificado = req.body;
      await modificaLivro(id, livroModificado);
      res.json({ message: "Livro modificado com sucesso." });
    } else {
      res.status(422).json({ error: "Digite um id válido para buscar um livro específico." });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao modificar livro" });
  }
}

async function deleteLivro(req, res) {
  try {
    const id = req.params.id;
    if (id && Number(id)) {
      await deletaLivro(id);
      res.status(204).json({ message: "Livro excluído com sucesso." });
    } else {
      res.status(422).json({ error: "Digite um id válido para buscar um livro específico." });
    }
  } catch (error) {
    res.status(500).json({ error: "Erro ao excluir livro" });
  }
}

module.exports = { getLivros, getLivro, postLivro, patchLivro, deleteLivro };
