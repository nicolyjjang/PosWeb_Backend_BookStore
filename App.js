import express from "express";
import cors from "cors";
import pool from "./config/dbConnetc.js";
import mongoose from "mongoose";

import rotaLivro from "./routes/livros.js";
import rotaEditora from "./routes/editoras.js";
import rotaFavoritos from "./routes/favoritos.js";
import rotaAutores from "./routes/autores.js";

const app = express();
const port = 8000;

async function iniciar() {
  try {
    await pool();

    app.use(express.json());
    app.use(cors());
    app.use("/livros", rotaLivro);
    app.use("/editoras", rotaEditora);
    app.use("/favoritos", rotaFavoritos);
    app.use("/autores", rotaAutores);

    mongoose.connection.on("error", (error) => {
      console.error("Erro na conexão com o banco de dados:", error);
    });
    mongoose.connection.once("open", () => {
      console.log("Conexão com o banco de dados estabelecida com sucesso.");
    });

    app.listen(port, () => {
      console.log(`Escutando a porta ${port}.`);
    });
  } catch (error) {
    console.error("Erro ao conectar ao banco de dados:", error);
    process.exit(1);
  }
}

iniciar();
