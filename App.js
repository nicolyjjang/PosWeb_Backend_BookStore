const express = require("express");
const rotaLivro = require("./routes/livros");
const rotaFavoritos = require("./routes/favoritos");

const app = express();

app.use(express.json());
app.use('/livros', rotaLivro)
app.use('/favoritos', rotaFavoritos);

const port = 8000;

app.listen(port, () => {
  console.log(`Escutando a porta ${port}.`);
});

