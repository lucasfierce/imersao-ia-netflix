
document.addEventListener('DOMContentLoaded', () => {
    const perfilLinks = document.querySelectorAll('.perfil');

    perfilLinks.forEach(link => {
        link.addEventListener('click', () => {
            const nome = link.dataset.name || link.querySelector('figcaption')?.textContent.trim();
            const imagem = link.dataset.img || link.querySelector('img')?.src;

            if (nome) {
                localStorage.setItem('perfilAtivoNome', nome);
            }

            if (imagem) {
                localStorage.setItem('perfilAtivoImagem', imagem);
            }
        });
    });
});