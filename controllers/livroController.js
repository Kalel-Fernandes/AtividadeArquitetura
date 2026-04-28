const livroController = {
    listarLivros: () => {
        const livros = livroService.listar();
        const lista = document.getElementById("listaLivros")

        lista.innerHTML = "";

        livros.forEach(livro => {
            const item = document.createElement("li");

            item.innerHTML = `
            <div class="container">
                <p>Título</p>
                <span id="title">
                    ${livro.titulo}
                </span>
            </div>
            <div class="container">
                <p>Autor</p>
                <span class="time">
                    ${livro.autor}
                </span>
            </div>
            <button class="delete-btn">X</button>
            `;

            item.querySelector(".delete-btn").addEventListener("click", () => {
                livroController.removerLivro(livro.id);
            });

            lista.appendChild(item);
        });

        document.getElementById('listaLivros').classList.remove('hidden');
    },

    adicionarLivro: () => {
        const titulo = prompt("Título do Livro:");
        const autor = prompt("Autor:");

        const livro = {
            id: Date.now(),
            titulo,
            autor
        };

        livroService.adicionar(livro);
        livroController.listarLivros();
    },

    removerLivro: (id) => {
        livroService.remover(id);
        livroController.listarLivros();
    }
}

