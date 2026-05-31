import {
  getTodosLivros,
  getLivroPorId,
  getLivroPorTitulo,
  getLivrosPorGenero,
  getLivroPorEditora,
  insereLivro,
  modificaLivro,
  deletaLivro,
} from "../service/livros_services.js";

async function getLivros(req, res) {
  try {
    const livros = await getTodosLivros();
    res.status(200).send(livros);
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livros" });
  }
}

async function getLivro(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      const livros = await getLivroPorId(id);
      res.status(200).send(livros);
    } else {
      res.status(422).send({
        error: "Digite um id válido para buscar um livro específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livro" });
  }
}

async function getLivroTitulo(req, res) {
  try {
    const titulo = req.params.titulo;
    if (titulo) {
      const livros = await getLivroPorTitulo(titulo);
      res.status(200).send(livros);
    } else {
      res.status(422).send({
        errror: "Digite um título válido para buscar um livro específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livro por título." });
  }
}

async function getLivroGenero(req, res) {
  try {
    const genero = req.params.genero;
    if (genero) {
      const livros = await getLivrosPorGenero(genero);
      res.status(200).send(livros);
    } else {
      res
        .status(422)
        .send({
          error: "Digite um gênero válido para buscar um livro específico.",
        });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livro por gênero." });
  }
}

async function getLivroEditora(req, res) {
  try {
    const editora = req.params.editora;
    if (editora) {
      const livros = await getLivroPorEditora(editora);
      res.status(200).send(livros);
    } else {
      res
        .status(422)
        .send({
          error: "Digite uma editora válida para buscar um livro específico.",
        });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar livro por editora." });
  }
}

async function postLivro(req, res) {
  try {
    const novoLivro = req.body;
    try {
      const autorEncontrado = await Autor.findById(novoLivro.Autor);
      const livroCompleto = {
        ...novoLivro,
        Autor: { ...autorEncontrado._doc },
      };
      await insereLivro(livroCompleto);
    } catch (error) {
      res.status(422).send({
        error: "Autor não encontrado. Por favor, insira um autor válido.",
      });
    }
    if (req.body) {
      await insereLivro(novoLivro);
      res.status(201).send({ message: "Livro inserido com sucesso." });
    } else {
      res
        .status(422)
        .send({ error: "Por favor, digite os dados do livro a ser inserido." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao inserir livro" });
  }
}

async function patchLivro(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      const livroModificado = req.body;
      await modificaLivro(id, livroModificado);
      res.send({ message: "Livro modificado com sucesso." });
    } else {
      res.status(422).send({
        error:
          "Por favor, digite um id válido para buscar um livro específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao modificar livro" });
  }
}

async function deleteLivro(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      await deletaLivro(id);
      res.status(204).send({ message: "Livro excluído com sucesso." });
    } else {
      res.status(422).send({
        error:
          "Por favor, digite um id válido para buscar um livro específico.",
      });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao excluir livro" });
  }
}

export {
  getLivros,
  getLivro,
  getLivroTitulo,
  getLivroGenero,
  getLivroEditora,
  postLivro,
  patchLivro,
  deleteLivro,
};
