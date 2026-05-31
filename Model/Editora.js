import mongoose from "mongoose";

const editoraSchema = new mongoose.Schema(
  {
    id: { type: mongoose.Schema.Types.ObjectId },
    nome: { type: String, required: true },
    pais: { type: String },
    anoFundacao: { type: Number },
  },
  { versionKey: false },
);

const Editora = mongoose.model("editoras", editoraSchema);

export default Editora;
