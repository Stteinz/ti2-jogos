// Ativa os ícones
lucide.createIcons();

// Chave API
const API_KEY = '72bac0e41e5d40c89befbbec1595c7a3';
const BASE_URL = 'https://api.rawg.io/api/games';

// Elementos do DOM
const searchResultsContainer = document.getElementById('searchResultsContainer');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const searchQuerySpan = document.getElementById('searchQuery');

// Função para buscar jogos por termo
async function searchGames(query) {
    try {
        searchQuerySpan.textContent = query;
        console.log(`Buscando por: ${query}`);
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&search=${encodeURIComponent(query)}&page_size=12`);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            displayGames(data.results, searchResultsContainer);
        } else {
            searchResultsContainer.innerHTML = '<div class="error">Nenhum jogo encontrado com esse termo.</div>';
        }
    } catch (error) {
        console.error('Erro na busca:', error);
        searchResultsContainer.innerHTML = `<div class="error">Erro na busca: ${error.message}</div>`;
    }
}

// Função para exibir jogos (similar à da home.js)
function displayGames(games, container) {
    container.innerHTML = '';

    games.forEach(game => {
        const gameCard = createGameCard(game);
        container.appendChild(gameCard);
    });
}

// Função auxiliar para criar um card de jogo (similar à da home.js)
function createGameCard(game) {
    const gameCard = document.createElement('div');
    gameCard.className = 'gameCard';

    let imageUrl = 'https://placehold.jp/433D8B/ffffff/300x200.png';
    if (game.background_image && isValidImageUrl(game.background_image)) {
        imageUrl = game.background_image;
    }

    const platforms = game.platforms ? game.platforms.slice(0, 3).map(p => p.platform.name).join(', ') : '';
    const rating = game.rating ? game.rating.toFixed(1) : 'N/A';
    const genres = game.genres ? game.genres.slice(0, 2).map(g => g.name).join(', ') : '';

    gameCard.innerHTML = `
        <div class="game-image-container">
            <a href="ComentarJogo.html?id=${game.id}" class="imgGame">
                <img src="${imageUrl}" alt="${game.name}" class="game-image" 
                     onerror="this.onerror=null;this.src='https://placehold.jp/433D8B/ffffff/300x200.png'">
            </a>
            ${rating ? `<div class="rating-badge">⭐ ${rating}</div>` : ''}
        </div>
        <div class="game-details">
            <a href="ComentarJogo.html?id=${game.id}"><h3>${game.name}</h3></a>
            ${platforms ? `<div class="game-platforms">${platforms}${game.platforms.length > 3 ? '...' : ''}</div>` : ''}
            ${genres ? `<div class="game-genres">${genres}${game.genres.length > 2 ? '...' : ''}</div>` : ''}
        </div>
    `;

    return gameCard;
}

// Função auxiliar para verificar URLs de imagem
function isValidImageUrl(url) {
    if (!url) return false;
    try {
        new URL(url);
        return true;
    } catch (e) {
        return false;
    }
}

// Evento de busca
if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const query = searchInput.value.trim();

        if (query) {
            searchGames(query);
        }
    });
}

// Carregar resultados da busca ao iniciar
document.addEventListener('DOMContentLoaded', function () {
    // Obter o termo de busca da URL
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');
    
    if (query) {
        searchInput.value = query;
        searchGames(query);
    } else {
        searchResultsContainer.innerHTML = '<div class="error">Nenhum termo de busca especificado.</div>';
    }
});

// Mostra o Usuário que está logado (código similar ao da home.js)
document.addEventListener('DOMContentLoaded', function () {
    const userNameSpan = document.getElementById('userName');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
    if (usuarioLogado && usuarioLogado.nome) {
        userNameSpan.textContent = usuarioLogado.nome;
    } else {
        userNameSpan.textContent = 'Usuário';
    }

    lucide.createIcons();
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