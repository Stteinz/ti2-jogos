
// Ativa os ícones
lucide.createIcons(); 


// Chave API
const API_KEY = '72bac0e41e5d40c89befbbec1595c7a3';
const BASE_URL = 'https://api.rawg.io/api/games';

// Elementos do DOM
const recommendationsContainer = document.getElementById('recommendationsContainer');
const popularContainer = document.getElementById('popularContainer');
const searchResultsContainer = document.getElementById('searchResultsContainer');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

// Função para buscar jogos recomendados (melhores avaliados)
async function fetchRecommendedGames() {
    try {
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&ordering=-rating&page_size=3`);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            displayGames(data.results, recommendationsContainer);
        } else {
            recommendationsContainer.innerHTML = '<div class="error">Não foi possível carregar os jogos recomendados.</div>';
        }
    } catch (error) {
        console.error('Erro ao buscar jogos recomendados:', error);
        recommendationsContainer.innerHTML = '<div class="error">Erro ao carregar jogos recomendados.</div>';
    }
}

// Função para buscar jogos populares (mais recentes)
async function fetchPopularGames() {
    try {
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&ordering=-released&page_size=3`);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            displayGames(data.results, popularContainer);
        } else {
            popularContainer.innerHTML = '<div class="error">Não foi possível carregar os jogos populares.</div>';
        }
    } catch (error) {
        console.error('Erro ao buscar jogos populares:', error);
        popularContainer.innerHTML = '<div class="error">Erro ao carregar jogos populares.</div>';
    }
}

// Função para buscar jogos por termo de pesquisa
async function searchGames(query) {
    try {
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&search=${encodeURIComponent(query)}&page_size=6`);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            searchResultsContainer.style.display = 'flex';
            displayGames(data.results, searchResultsContainer);
        } else {
            searchResultsContainer.innerHTML = '<div class="error">Nenhum jogo encontrado com esse termo.</div>';
            searchResultsContainer.style.display = 'flex';
        }
    } catch (error) {
        console.error('Erro ao buscar jogos:', error);
        searchResultsContainer.innerHTML = '<div class="error">Erro ao buscar jogos.</div>';
        searchResultsContainer.style.display = 'flex';
    }
}

// Função para exibir os jogos no container especificado
function displayGames(games, container) {
    container.innerHTML = '';

    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'gameCard';

        const imageUrl = game.background_image || 'https://placehold.jp/433D8B/ffffff/300x200.png';
        const platforms = game.platforms ? game.platforms.map(p => p.platform.name).join(', ') : 'Plataforma não especificada';
        const rating = game.rating ? game.rating.toFixed(1) : 'N/A';

        gameCard.innerHTML = `
                    <a href="#" class="imgGame">
                        <img src="${imageUrl}" alt="${game.name}" class="game-image">
                    </a>
                    <a href="#"><h2>${game.name}</h2></a>
                    <div class="game-platforms">${platforms}</div>
                    <div class="game-rating">⭐ ${rating}</div>
                    <p>
                        ${game.released ? `Lançamento: ${new Date(game.released).toLocaleDateString()}<br>` : ''}
                        ${game.genres ? `Gêneros: ${game.genres.map(g => g.name).join(', ')}` : ''}
                    </p>
                `;

        container.appendChild(gameCard);
    });
}

// Evento de submit do formulário de busca
searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const query = searchInput.value.trim();

    if (query) {
        searchGames(query);
    }
});

// Carrega os jogos quando a página é carregada
window.addEventListener('load', function () {
    fetchRecommendedGames();
    fetchPopularGames();
});
