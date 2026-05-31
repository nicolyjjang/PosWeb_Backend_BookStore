import { Router } from "express";
import {
  getLivrosFavoritos,
  getLivroFavorito,
  postLivroFavorito,
  patchLivroFavorito,
  deleteLivroFavorito,
} from "../controller/favoritos_controller.js";

const router = Router();

router.get("/", getLivrosFavoritos);
router.get("/:id", getLivroFavorito);
router.post("/", postLivroFavorito);
router.patch("/:id", patchLivroFavorito);
router.delete("/:id", deleteLivroFavorito);

export default router;
