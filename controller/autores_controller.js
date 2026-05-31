import {
  getTodosAutores,
  getAutorPorId,
  getAutorPorNome,
  getAutorPorNacionalidade,
  insereAutor,
  modificaAutor,
  deletaAutor,
} from "../service/autores_services.js";

async function getAutores(req, res) {
    try {
        const autores = await getTodosAutores();
        res.status(200).send(autores);
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao buscar os autores. " });
    }
}

async function getAutor(req, res) {
    try {
        const id = req.params.id;
        if (id) {
            const autor = await getAutorPorId(id);
            res.status(200).send(autor);
        } else {
            res.status(422).send({ error: "Por favor, digite um id válido para buscar um autor específico."});
        }
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao buscar o autor." });
    }
} 

async function getAutorNome(req, res) {
    try {
        const nome = req.params.nome;
        if (nome) {
            const autor = await getAutorPorNome(nome);
            res.status(200).send(autor);
        } else {
            res.status(422).send({ error: "Por favor, digite um nome válido para buscar um autor específico." });
        }
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao buscar o autor." });
    }
}

async function getAutorNacionalidade(req, res) {
    try {
        const nacionalidade = req.params.nacionalidade;
        if (nacionalidade) {
            const autor = await getAutorPorNacionalidade(nacionalidade);
            res.status(200).send(autor);
        } else {
            res.status(422).send({ error: "Por favor, digite a nacionalidade para buscar um autor específico." });
        }
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao buscar o autor." });
    }
}

async function postAutor(req, res) {
    try {
        const novoAutor = req.body;
        if (novoAutor) {
            await insereAutor(novoAutor);
            res.status(201).send({ message: "O autor foi inserido com sucesso." });
        } else {
            res.status(422).send({ error: "Por favor, digite os dados do autor a ser inserido." });
        }
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao inserir o autor." });
    }
}

async function patchAutor(req, res) {
    try {
        const id = req.params.id;
        if (id) {
            const autorModificado = req.body;
            await modificaAutor(id, autorModificado);
            res.status(200).send({ message: "O autor foi modificado com sucesso." });
        } else {
            res.status(422).send({ error: "Por favor, digite um id válido para buscar um autor específico." });
        }
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao modificar o autor." });
    }
}

async function deleteAutor(req, res) {
    try {
        const id = req.params.id;
        if (id) {
            await deletaAutor(id);
            res.status(200).send({ message: "O autor foi deletado com sucesso. "});
        } else {
            res.status(422).send({ error: "Por favor, digite um id válido para buscar um autor específico." });
        }
    } catch (error) {
        res.status(500).send({ error: "Ocorreu um erro ao deletar o autor. "});
    }
}

export {
    getAutores,
    getAutor,
    getAutorNome,
    getAutorNacionalidade,
    postAutor,
    patchAutor,
    deleteAutor
}