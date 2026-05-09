const fs = require("fs");
const arquivoFavoritos = "favoritos.json";

async function lerLivrosFavoritos() {
    const livrosFavoritos = await (fs.readFileSync(arquivoFavoritos, 'utf-8'));
    return JSON.parse(livrosFavoritos);
}

async function getLivroFavoritoPorId(id) {
    const livrosFavoritos = await lerLivrosFavoritos();
    return livrosFavoritos.find(livrosFavoritos => livrosFavoritos.id === id);
}

async function adicionarLivroFavorito(novoLivro) {
    const livrosFavoritos = await lerLivrosFavoritos();
    const novaListaDeLivrosFavoritos = [...livrosFavoritos, novoLivro];
    fs.writeFileSync(arquivoFavoritos, JSON.stringify(novaListaDeLivrosFavoritos, null, 2));   
}

async function atualizarLivroFavorito(id, livroAtualizado) {
    const livrosFavoritosAtuais = await lerLivrosFavoritos();
    const indiceLivroAtualizado = livrosFavoritosAtuais.findIndex(livro => livro.id === id);
    const conteudoAtualizado = {
        ...livrosFavoritosAtuais[indiceLivroAtualizado],
        ...livroAtualizado
    };
    livrosFavoritosAtuais[indiceLivroAtualizado] = conteudoAtualizado;
    fs.writeFileSync(arquivoFavoritos, JSON.stringify(livrosFavoritosAtuais, null, 2));
}

async function deletarLivroFavorito(id) {
    let livrosFavoritosAtuais = await lerLivrosFavoritos();
    const indiceLivroFavoritoDeletado = livrosFavoritosAtuais.filter(livro => livro.id !== id);
    fs.writeFileSync(arquivoFavoritos, JSON.stringify(indiceLivroFavoritoDeletado, null, 2));
}

module.exports = {
    lerLivrosFavoritos,
    getLivroFavoritoPorId,
    adicionarLivroFavorito,
    atualizarLivroFavorito,
    deletarLivroFavorito
};