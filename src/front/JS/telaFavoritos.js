document.addEventListener('DOMContentLoaded', function () {
    // Verificar autenticação
    const userNameSpan = document.getElementById('userName');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
    
    if (!usuarioLogado || !usuarioLogado.id) {
        window.location.href = 'login.html';
        return;
    }

    userNameSpan.textContent = usuarioLogado.nome || 'Usuário';

    // Configurações
    const USERID = usuarioLogado.id;
    const favoritosURL = `http://localhost:8080/favoritos/usuario/${USERID}`;
    const API_KEY = "72bac0e41e5d40c89befbbec1595c7a3";
    const container = document.getElementById('favoritesGrid');
    const emptyState = document.getElementById('emptyState');

    // Função para formatar a lista de plataformas
    function formatarPlataformas(platforms) {
        if (!platforms || platforms.length === 0) return [];
        
        return platforms.map(p => {
            // Verifica se a plataforma tem detalhes
            const platform = p.platform || p;
            return platform.name || 'Desconhecido';
        }).filter(name => name !== 'Desconhecido');
    }

    // Função para criar o card do jogo
    function criarCardJogo(jogo) {
        const card = document.createElement('div');
        card.className = 'game-card';
        
        // Extrair informações do jogo
        const nome = jogo.name || 'Nome não disponível';
        const imagem = jogo.background_image || 'https://via.placeholder.com/300x250/433D8B/FFFFFF?text=Sem+imagem';
        const rating = jogo.rating ? jogo.rating.toFixed(1) : 'N/A';
        const plataformas = formatarPlataformas(jogo.platforms || []);
        const id = jogo.id;
        
        // Criar HTML do card
        card.innerHTML = `
            <div class="game-image-container">
                <img src="${imagem}" alt="${nome}" class="game-image">
            </div>
            <div class="game-info">
                <h3 class="game-title">${nome}</h3>
                
                <div class="game-meta">
                    <div class="game-rating">
                        <span>⭐</span>
                        <span>${rating}</span>
                    </div>
                </div>
                
                ${plataformas.length > 0 ? `
                <div class="game-platforms">
                    ${plataformas.slice(0, 3).map(p => `
                        <span class="platform-tag">${p}</span>
                    `).join('')}
                    ${plataformas.length > 3 ? `<span class="platform-tag">+${plataformas.length - 3}</span>` : ''}
                </div>
                ` : ''}
                
                <a href="../VIEWS/ComentarJogo.html?id=${id}" class="browse-btn game-link">Ver detalhes</a>
            </div>
        `;
        
        return card;
    }

    // Função para carregar os dados de um jogo específico
    async function carregarJogo(gameId) {
        try {
            const response = await fetch(`https://api.rawg.io/api/games/${gameId}?key=${API_KEY}`);
            
            if (!response.ok) {
                throw new Error(`Erro ao buscar jogo ID: ${gameId}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('Erro ao carregar jogo:', error);
            return null;
        }
    }

    // Função principal para carregar todos os favoritos
    async function carregarFavoritos() {
        try {
            // 1. Buscar lista de favoritos do backend
            const response = await fetch(favoritosURL);
            
            if (!response.ok) {
                throw new Error('Erro ao buscar favoritos');
            }
            
            const favoritos = await response.json();
            
            // 2. Verificar se há favoritos
            if (!favoritos || favoritos.length === 0) {
                emptyState.classList.remove('hidden');
                container.innerHTML = '';
                return;
            }
            
            // 3. Limpar container
            container.innerHTML = '';
            emptyState.classList.add('hidden');
            
            // 4. Carregar cada jogo e criar cards
            for (const favorito of favoritos) {
                const jogo = await carregarJogo(favorito.jogoId || favorito.gameId);
                if (jogo) {
                    container.appendChild(criarCardJogo(jogo));
                }
            }
            
        } catch (error) {
            console.error('Erro ao carregar favoritos:', error);
            emptyState.classList.remove('hidden');
            container.innerHTML = '<p class="error">Erro ao carregar favoritos. Tente recarregar a página.</p>';
        }
    }

    // Iniciar carregamento dos favoritos
    carregarFavoritos();

    // Funções do menu de usuário
    window.toggleDropdown = function() {
        const menu = document.getElementById('dropdownMenu');
        menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    };

    window.logout = function() {
        localStorage.removeItem('usuarioLogado');
        sessionStorage.removeItem('usuarioLogado');
        window.location.href = 'login.html';
    };

    // Fechar dropdown ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.user-info')) {
            document.getElementById('dropdownMenu').style.display = 'none';
        }
    });
});