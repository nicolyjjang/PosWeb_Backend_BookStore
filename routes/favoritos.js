const { Router } = require("express");
const { getLivrosFavoritos, getLivroFavorito, postLivroFavorito, patchLivroFavorito, deleteLivroFavorito } = require("../controller/favoritos");

const router = Router();

router.get("/", getLivrosFavoritos);
router.get("/:id", getLivroFavorito);
router.post("/", postLivroFavorito);
router.patch("/:id", patchLivroFavorito);
router.delete("/:id", deleteLivroFavorito);   

module.exports = router;