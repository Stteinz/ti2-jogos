lucide.createIcons();

// Chave API - substitua por sua chave válida
const BASE_URL = 'https://api.rawg.io/api/games';
let USERID;
let favoritosURL;
let GENID;

// Elementos do DOM
const recommendationsContainer = document.getElementById('recommendationsContainer');
const popularContainer = document.getElementById('popularContainer');
const searchResultsContainer = document.getElementById('searchResultsContainer');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

// Função para buscar jogos por termo
async function searchGames(query) {
    try {
        console.log(`Buscando por: ${query}`);
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&search=${encodeURIComponent(query)}&page_size=4`);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            searchResultsContainer.style.display = 'flex';
            displayGames(data.results, searchResultsContainer);
        } else {
            searchResultsContainer.innerHTML = '<div class="error">Nenhum jogo encontrado com esse termo.</div>';
            searchResultsContainer.style.display = 'flex';
        }
    } catch (error) {
        console.error('Erro na busca:', error);
        searchResultsContainer.innerHTML = `<div class="error">Erro na busca: ${error.message}</div>`;
        searchResultsContainer.style.display = 'flex';
    }
}

if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const query = searchInput.value.trim();

        if (query) {
            // Redireciona para a página de resultados com o termo de busca
            window.location.href = `resultados-busca.html?q=${encodeURIComponent(query)}`;
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const userNameSpan = document.getElementById('userName');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
    console.log(`usuario: ${usuarioLogado.id}`);
    if (usuarioLogado && usuarioLogado.nome) {
    userNameSpan.textContent = usuarioLogado.nome;
    } else {
    userNameSpan.textContent = 'Usuário';
    }

    lucide.createIcons();

    // Verifica o ID do usuário logado
    USERID = usuarioLogado.id;
    if (USERID==1){
        const elemento = document.getElementById('admin');
        if (elemento && elemento.classList.contains('apagado')) {
            elemento.classList.remove('apagado');
        }

    }
    favoritosURL = `http://localhost:8080/favoritos/usuario/${USERID}`;
});

function toggleDropdown() {
const menu = document.getElementById('dropdownMenu');
menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
}

window.addEventListener('click', function (e) {
const menu = document.getElementById('dropdownMenu');
const userInfo = document.querySelector('.user-info');
if (!userInfo.contains(e.target)) {
menu.style.display = 'none';
}
});

function logout() {
localStorage.removeItem('usuarioLogado');
sessionStorage.removeItem('usuarioLogado');
window.location.href = 'login.html';
}