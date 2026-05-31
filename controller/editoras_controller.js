import {
  getTodasEditoras,
  getEditoraPorId,
  getEditoraPorNome,
  getEditoraPorPais,
  insereEditora,
  modificaEditora,
  deletaEditora,
} from "../service/editoras_services.js";

async function getEditoras(req, res) {
  try {
    const editoras = await getTodasEditoras();
    res.status(200).send(editoras);
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar editoras." });
  }
}

async function getEditora(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      const editora = await getEditoraPorId(id);
      res.status(200).send(editora);
    } else {
      res.status(422).send({ error: "Por favor, digite um id válido para buscar uma editora." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar a editora." });
  }
}

async function getEditoraNome(req, res) {
  try {
    const nome = req.params.nome;
    if (nome) {
      const editora = await getEditoraPorNome(nome);
      res.status(200).send(editora);
    } else {
      res.status(422).send({ error: "Por favor, digite um nome válido para buscar uma editora." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar a editora." });
  }
}

async function getEditoraPais(req, res) {
  try {
    const pais = req.params.pais;
    if (pais) {
      const editoras = await getEditoraPorPais(pais);
      res.status(200).send(editoras);
    } else {
      res.status(422).send({ error: "Por favor, digite um país válido para buscar uma editora." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao buscar a editora." });
  }
}

async function postEditora(req, res) {
  try {
    const novaEditora = req.body;
    if (novaEditora) {
      await insereEditora(novaEditora);
      res.status(201).send({ message: "Editora inserida com sucesso." });
    } else {
      res.status(422).send({ error: "Por favor, digite os dados da editora a ser inserida." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao inserir a editora." });
  }
}

async function patchEditora(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      const editoraModificada = req.body;
      await modificaEditora(id, editoraModificada);
      res.status(200).send({ message: "Editora modificada com sucesso." });
    } else {
      res.status(422).send({ error: "Por favor, digite um id válido para buscar uma editora." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao modificar a editora." });
  }
}

async function deleteEditora(req, res) {
  try {
    const id = req.params.id;
    if (id) {
      await deletaEditora(id);
      res.status(200).send({ message: "Editora deletada com sucesso." });
    } else {
      res.status(422).send({ error: "Por favor, digite um id válido para deletar uma editora." });
    }
  } catch (error) {
    res.status(500).send({ error: "Erro ao deletar a editora." });
  }
}

export {
  getEditoras,
  getEditora,
  getEditoraNome,
  getEditoraPais,
  postEditora,
  patchEditora,
  deleteEditora,
};
