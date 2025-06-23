// Ativa os ícones
lucide.createIcons();

// Chave API - substitua por sua chave válida
const API_KEY = '72bac0e41e5d40c89befbbec1595c7a3';
const BASE_URL = 'https://api.rawg.io/api/games';
let USERID;
let favoritosURL;
let GENID;
let populares = [];

// Elementos do DOM
const recommendationsContainer = document.getElementById('recommendationsContainer');
const popularContainer = document.getElementById('popularContainer');
const searchResultsContainer = document.getElementById('searchResultsContainer');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

// Função para buscar jogos recomendados
async function fetchRecommendedGames() {
    try {
        console.log('Buscando jogos recomendados...');

        //Busca pelo genero e organiza pelo rating..
        //IDS Genero https://api.rawg.io/api/genres?key=72bac0e41e5d40c89befbbec1595c7a3
        const response = await fetch(`${BASE_URL}?key=${API_KEY}&genres=${GENID}&ordering=+rating&page_size=6`);

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();
        console.log('Dados recebidos:', data);

        if (data.results && data.results.length > 0) {
            displayGames(data.results, recommendationsContainer);
        } else {
            recommendationsContainer.innerHTML = '<div class="error">Não foi possível carregar os jogos recomendados.</div>';
        }
    } catch (error) {
        console.error('Erro ao buscar jogos recomendados:', error);
        recommendationsContainer.innerHTML = `<div class="error">Erro ao carregar jogos: ${error.message}</div>`;
    }
}

// Função para buscar jogos populares
async function fetchPopularGames() {
    try {
        const response = await fetch(`http://localhost:8080/favoritos`);
        if (!response.ok) throw new Error('Erro ao buscar favoritos');

        const data = await response.json();

        // Contar favoritos por jogoId
        const contagem = {};
        data.forEach(fav => {
            contagem[fav.jogoId] = (contagem[fav.jogoId] || 0) + 1;
        });

        // Ordenar e pegar top 4
        const topJogoIds = Object.entries(contagem)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([jogoId]) => jogoId);

        // Buscar dados completos dos jogos na API RAWG
        const jogosCompletos = await Promise.all(
            topJogoIds.map(async jogoId => {
                const res = await fetch(`${BASE_URL}/${jogoId}?key=${API_KEY}`);
                return await res.json(); // retorna o objeto do jogo
            })
        );

        // Simular estrutura da API RAWG
        const dadosSimulados = {
            results: jogosCompletos
        };

        // Agora você pode chamar sua função normalmente
        displayGames(dadosSimulados.results, popularContainer);

    } catch (error) {
        console.error('Erro ao carregar jogos populares:', error);
    }
}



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

// Função para exibir jogos

function displayGames(games, container) {
    console.log('DisplayGames chamada com:', games, container);
    container.innerHTML = '';

    // Se for o container de recomendações, divida em 2 linhas
    if (container.id === 'recommendationsContainer') {
        // Cria a primeira linha (3 primeiros jogos)
        const firstRow = document.createElement('div');
        firstRow.className = 'recommendations-row';

        // Cria a segunda linha (3 jogos seguintes)
        const secondRow = document.createElement('div');
        secondRow.className = 'recommendations-row';

        // Processa os jogos
        games.forEach((game, index) => {
            const gameCard = createGameCard(game);

            // Adiciona à primeira ou segunda linha
            if (index < 3) {
                firstRow.appendChild(gameCard);
            } else {
                secondRow.appendChild(gameCard);
            }
        });

        // Adiciona as linhas ao container
        container.appendChild(firstRow);
        container.appendChild(secondRow);
    }
    // Para os outros containers (populares, busca), mantém o layout original
    else {
        games.forEach(game => {
            const gameCard = createGameCard(game);
            container.appendChild(gameCard);
        });
    }
}

// Função auxiliar para criar um card de jogo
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

    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'gameCard';

        // Verifica se a imagem existe e usa placeholder se necessário
        let imageUrl = 'https://placehold.jp/433D8B/ffffff/300x200.png';
        if (game.background_image) {
            // Usa a imagem da API se estiver disponível
            imageUrl = game.background_image;

            // Verifica se a URL da imagem é válida
            if (!isValidImageUrl(imageUrl)) {
                imageUrl = 'https://placehold.jp/433D8B/ffffff/300x200.png';
            }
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

        container.appendChild(gameCard);
    });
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

/*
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
*/

//Evento de Busca que redireciona para a página de resultados-busca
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

//Função carregar dados do jogo
async function carregarDadosJogos(gameId) {
    try {
        const response = await fetch(`${BASE_URL}/${gameId}?key=${API_KEY}`); 
        
        if (!response.ok) {
            throw new Error('Erro ao buscar dados do jogo');
        }

        const data = await response.json(); // Convertendo resposta para JSON
        console.log('Jogo:', data.name); // Verifica os dados no console

        // Pegando genero do jogo
        console.log(`generos: ${data.genres[0].id} ${data.genres[0].name}`);
        GENID = data.genres[0].id;

    } catch (error) {
        console.error('Erro ao carregar jogo:', error);
    }
}

let favoritos = [];

// Função para carregar os jogos favoritados
function carregarFavoritos() {
    fetch(favoritosURL)
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao buscar favoritos');
            }
            return response.json();
        })
        .then(data => {
            favoritos = data;  // Armazenando os favoritos na variável global
            const container = document.getElementById('favoriteContainer');

            // Se não houver favoritos
            if (favoritos.length === 0) {
                container.innerHTML = '<p>Você ainda não favoritou nenhum jogo.</p>';
                return;
            }

            // Percorrendo a lista de favoritos e criando os elementos HTML
            favoritos.forEach(favorito => {
                carregarDadosJogos(favorito.jogoId);
            });
        })
        .catch(error => {
            console.error('Erro ao carregar os favoritos:', error);
            const container = document.getElementById('favoriteContainer');
            container.innerHTML = '<p>Ocorreu um erro ao carregar seus favoritos. Tente novamente mais tarde.</p>';
        });
        setTimeout(() => {
            console.log(`EXECUTANDO FUNCAO:`);
            fetchRecommendedGames();
        }, 700);
}

//Carregar foto de usuario
async function carregarFotoUsuario(foto){
    const container = document.getElementById('fotoUser');
    if(foto!=""){
        container.innerHTML = `<img src="${foto}" alt="Foto de usuario">`;
    }else{
        container.innerHTML = `<i data-lucide="user"></i>`;
    }

}

//Mostra o Usuário que está logado
document.addEventListener('DOMContentLoaded', function () {
    const userNameSpan = document.getElementById('userName');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
    console.log(`usuario: ${usuarioLogado.foto}`);
    carregarFotoUsuario(usuarioLogado.foto);
    if (usuarioLogado && usuarioLogado.nome) {
    userNameSpan.textContent = usuarioLogado.nome;
    } else {
    userNameSpan.textContent = 'Usuário';
    }

    lucide.createIcons();

    // Verifica o ID do usuário logado
    USERID = usuarioLogado.id;
    favoritosURL = `http://localhost:8080/favoritos/usuario/${USERID}`;

    if (USERID==1){
        const elemento = document.getElementById('admin');
        if (elemento && elemento.classList.contains('apagado')) {
            elemento.classList.remove('apagado');
        }

    }
    carregarFavoritos();
    fetchPopularGames();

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