let livros = [];

const livroRepository = {
    listar: () => livros,

    salvar: (livro) => {
        livros.push(livro);
        return livro;
    },

    remover: (id) => {
        livros = livros.filter(livro => livro.id !== id);
    }
};