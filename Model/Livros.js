import mongoose from "mongoose";
import Editora from "./Editora.js";

const livroSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo : { type: String, required: true },
    autor : { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "Autor",
     },
    editora : { 
        type: mongoose.Schema.Types.String,
        ref: "Editora",
     },
    ano : { type: Number },
    preco: { type: Number }, 
    paginas: { type: Number },
    genero: { type: String },
}, { versionKey: false });

const Livro = mongoose.model("livros", livroSchema);

export default Livro;