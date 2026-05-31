import { Router } from "express";
import {
  getLivros,
  getLivro,
  getLivroTitulo,
  getLivroGenero,
  getLivroEditora,
  postLivro,
  patchLivro,
  deleteLivro,
} from "../controller/livros_controller.js";

const router = Router();

router.get("/", getLivros);
router.get("/:id", getLivro); // Singular - para pegar um livro específico
router.get("/titulo/:titulo", getLivroTitulo);
router.get("/genero/:genero", getLivroGenero);
router.get("/editora/:editora", getLivroEditora);
router.post("/", postLivro);
router.patch("/:id", patchLivro);
router.delete("/:id", deleteLivro);

export default router;
