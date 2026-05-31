import mongoose from "mongoose";
import Livro from "./livros.js";

const favoritoSchema = new mongoose.Schema(
  {
    id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Livro",
      required: true,
    },
    avaliacao: { type: Number, required: true },
    livro: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Livro",
      required: true
    },
    },
  { versionKey: false },
);

export default mongoose.model("favoritos", favoritoSchema);