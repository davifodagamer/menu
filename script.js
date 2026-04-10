// Seleciona todos os links do menu
const links = document.querySelectorAll('.nav-links a');

links.forEach(link => {
    // Exemplo: Logar no console qual item foi clicado
    link.addEventListener('click', (e) => {
        // e.preventDefault(); // Descomente se não quiser que a página pule ao clicar
        console.log("Você clicou em: " + link.getAttribute('data-text'));
    });
    
    // Você pode adicionar efeitos de som ou vibração aqui
});

console.log("Menu carregado com sucesso!");
