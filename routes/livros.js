const { Router } = require("express");
const {
  getLivros,
  getLivro,
  postLivro,
  patchLivro,
  deleteLivro,
} = require("../controller/livros");

const router = Router();

router.get("/", getLivros);
router.get("/:id", getLivro); // Singular - para pegar um livro específico
router.post("/", postLivro);
router.patch("/:id", patchLivro);
router.delete("/:id", deleteLivro);

router.post("/", (req, res) => {
  res.send("Você fez uma requisição do tipo POST.");
});

router.patch("/", (req, res) => {
  res.send("Você fez uma requisição do tipo PATCH.");
});

router.delete("/", (req, res) => {
  res.send("Você fez uma requisição do tipo DELETE.");
});

module.exports = router;
