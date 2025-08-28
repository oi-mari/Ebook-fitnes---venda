// Função para mostrar o pop-up de boas-vindas
function mostrarPopup() {
    const popup = document.getElementById('popup-bem-vindo');
    if (popup) {
        // Usa 'flex' para centralizar o conteúdo
        popup.style.display = 'flex';
    }
}

// Função para fechar o pop-up
function fecharPopup() {
    const popup = document.getElementById('popup-bem-vindo');
    if (popup) {
        popup.style.display = 'none';
    }
}

// Mostra o pop-up assim que a página é carregada, se for a página inicial
window.onload = function() {
    // Verifica se estamos na página inicial antes de mostrar o pop-up
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        mostrarPopup();
    }
}
