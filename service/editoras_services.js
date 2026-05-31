import Editora from "../Model/Editora.js";

async function getTodasEditoras() {
  const editoras = await Editora.find({});
  return editoras;
}

async function getEditoraPorId(id) {
  const editoraId = await Editora.findById(id);
  return editoraId;
}

async function getEditoraPorNome(nome) {
  const regex = new RegExp(nome, "i");
  const editoraNome = await Editora.find({ nome: regex });
  return editoraNome;
}

async function getEditoraPorPais(pais) {
  const regex = new RegExp(pais, "i");
  const editoraPais = await Editora.find({ pais: regex });
  return editoraPais;
}

async function insereEditora(novaEditora) {
  await Editora.create(novaEditora);
}

async function modificaEditora(id, editoraModificada) {
  await Editora.findByIdAndUpdate(id, editoraModificada);
}

async function deletaEditora(id) {
  await Editora.findByIdAndDelete(id);
}

export {
  getTodasEditoras,
  getEditoraPorId,
  getEditoraPorNome,
  getEditoraPorPais,
  insereEditora,
  modificaEditora,
  deletaEditora,
};
