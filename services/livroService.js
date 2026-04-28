const livroService = {
    listar: () => {
        return livroRepository.listar();
    },

    adicionar: (livro) => {
        if (!livro.titulo) {
            alert("Título é obrigatório!");
            return;
        }
        livroRepository.salvar(livro);
    },
    
    remover: (id) => {
        if (!id) {
            alert("ID inválido!");
            return;
        }
        livroRepository.remover(id);
    }
};