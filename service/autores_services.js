import { Autor } from "../Model/Autores.js";

async function getTodosAutores() {
  const autores = await Autor.find({});
  return autores;
}

async function getAutorPorId(id) {
  const autorId = await Autor.findById(id);
  return autorId;
}

async function getAutorPorNome(nome) {
  const regex = new RegExp(nome, "i");
  const autorNome = await Autor.find({ nome: regex });
  return autorNome;
}

async function getAutorPorNacionalidade(nacionalidade) {
  const regex = new RegExp(nacionalidade, "i");
  const autorNacionalidade = await Autor.find({ nacionalidade: regex });
  return autorNacionalidade;
}

async function insereAutor(novoAutor) {
  await Autor.create(novoAutor);
}

async function modificaAutor(id, autorModificado) {
  await Autor.findByIdAndUpdate(id, autorModificado);
}

async function deletaAutor(id) {
  await Autor.findByIdAndDelete(id);
}

export {
  getTodosAutores,
  getAutorPorId,
  getAutorPorNome,
  getAutorPorNacionalidade,
  insereAutor,
  modificaAutor,
  deletaAutor,
};
