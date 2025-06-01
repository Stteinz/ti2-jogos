/**
 * Deleta o favorito do banco de dados para o jogo especificado
 * baseado no usuário logado.
 *
 * @param {number|string} gameId - ID do jogo que se quer remover dos favoritos.
 * @returns {Promise<boolean>} - Retorna true se excluiu com sucesso, false caso contrário.
 */
async function deletarFavorito(gameId) {
// 1) Recupera o usuário logado (pode vir do localStorage ou sessionStorage)
const usuarioLogado = JSON.parse(
    localStorage.getItem('usuarioLogado') ||
    sessionStorage.getItem('usuarioLogado') ||
    'null'
);
const usuarioId = usuarioLogado?.id;

if (!usuarioId) {
    console.error('[deletarFavorito] Usuário não encontrado.');
    return false;
}

try {
    // 2) Busca todos os favoritos do usuário
    const respVerificacao = await fetch(`http://localhost:8080/favoritos/usuario/${usuarioId}`);
    if (!respVerificacao.ok) {
    console.error('[deletarFavorito] Erro ao buscar favoritos do usuário.');
    return false;
    }

    let favoritos = [];
    try {
    favoritos = await respVerificacao.json();
    } catch (errJson) {
    console.error('[deletarFavorito] Falha ao parsear JSON:', errJson);
    return false;
    }

    // 3) Procura, dentro da lista de favoritos, se há um favorito com esse gameId
    const favoritoExistente = favoritos.find(fav => Number(fav.jogoId) === Number(gameId));
    if (!favoritoExistente) {
    console.log('[deletarFavorito] Nenhum favorito encontrado para este jogo.');
    return false;
    }

    // 4) Envia DELETE para remover o favorito pelo ID correto
    const respDelete = await fetch(`http://localhost:8080/favoritos/${favoritoExistente.id}`, {
    method: 'DELETE'
    });

    if (!respDelete.ok) {
    console.error('[deletarFavorito] Erro ao desfavoritar o jogo. Status:', respDelete.status);
    return false;
    }

    console.log('[deletarFavorito] Jogo removido dos favoritos com sucesso!');
    return true;

} catch (error) {
    console.error('[deletarFavorito] Erro na requisição:', error);
    return false;
}
}

//Remover favorito
async function removerFavorito(gameId, botao) {
    const sucesso = await deletarFavorito(gameId);
    if (sucesso) {
        //Muda o icone
        botao.classList.remove('favorited');
    } else {
        console.error('Erro ao remover favorito');
    }
}


// Mostra o Usuário que está logado
        document.addEventListener('DOMContentLoaded', function () {
            const userNameSpan = document.getElementById('userName');
            const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));

            if (usuarioLogado && usuarioLogado.nome) {
                userNameSpan.textContent = usuarioLogado.nome;
            } else {
                userNameSpan.textContent = 'Usuário';
            }

            lucide.createIcons();

            // Verifica o ID do usuário logado
            const USERID = usuarioLogado.id;
            const favoritosURL = `http://localhost:8080/favoritos/usuario/${USERID}`;
            const API_KEY = "72bac0e41e5d40c89befbbec1595c7a3";


            //Função carregar dados do jogo
            async function carregarJogo(gameId) {
                try {
                    const response = await fetch(`https://api.rawg.io/api/games/${gameId}?key=${API_KEY}`); 
                    
                    if (!response.ok) {
                        throw new Error('Erro ao buscar dados do jogo');
                    }

                    const data = await response.json(); // Convertendo resposta para JSON
                    console.log('Dados do jogo:', data); // Verifica os dados no console

                    // Pegando nome e imagem do jogo
                    const nomeJogo = data.name;
                    const imagemJogo = data.background_image || 'https://placehold.jp/433D8B/ffffff/300x250.png';
                    const favoritado = true;

                    // Exibindo os dados no HTML
                    const container = document.getElementById('favoriteContainer');
                    const gameDiv = document.createElement('div');
                    gameDiv.classList.add('Game');

                    gameDiv.innerHTML = `
                        <a href="../VIEWS/ComentarJogo.html?id=${gameId}" class="imgGame">
                        <img src="${imagemJogo || 'https://placehold.jp/433D8B/ffffff/300x250.png'}" alt="${nomeJogo}">
                        </a>
                        <button class="favorite ${favoritado ? 'favorited' : ''}" onclick="removerFavorito(${gameId}, this)"></button>
                        <a href="../VIEWS/ComentarJogo.html?id=${gameId}" class="titleGame"><h2>${nomeJogo}</h2></a>
                    `;

                    container.appendChild(gameDiv);

                } catch (error) {
                    console.error('Erro ao carregar jogo:', error);
                }
            }


            let favoritos = []; // Declaração do array de favoritos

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
                            carregarJogo(favorito.jogoId);
                            const gameDiv = document.createElement('div');
                            gameDiv.classList.add('Game');
                        });
                    })
                    .catch(error => {
                        console.error('Erro ao carregar os favoritos:', error);
                        const container = document.getElementById('favoriteContainer');
                        container.innerHTML = '<p>Ocorreu um erro ao carregar seus favoritos. Tente novamente mais tarde.</p>';
                    });
            }
            

            // Chama a função para carregar os favoritos ao carregar a página
            carregarFavoritos();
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