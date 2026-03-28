// Theme toggle functionality
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    body.style.background = 'linear-gradient(to right, #f0f0f0, #e0e0e0)';
    themeIcon.textContent = '☀️';
} else {
    body.classList.remove('light-mode');
    body.style.background = 'linear-gradient(to right, #141414, #1c1c1c)';
    themeIcon.textContent = '🌙';
}

// Toggle theme on button click
themeToggle.addEventListener('click', (event) => {
    event.preventDefault();
    body.classList.toggle('light-mode');
    const isLightMode = body.classList.contains('light-mode');
    themeIcon.textContent = isLightMode ? '☀️' : '🌙';
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
});

// Profile selection functionality
const profileButtons = document.querySelectorAll('.profile__button');
profileButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        event.preventDefault();
        const figcaption = button.querySelector('figcaption');
        const img = button.querySelector('img');
        const nome = figcaption.textContent;
        const imagem = img.src;
        localStorage.setItem('perfilAtivoNome', nome);
        localStorage.setItem('perfilAtivoImagem', imagem);
        // Redirect to catalog page
        window.location.href = 'catalogo/catalogo.html';
    });
});