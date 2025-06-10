lucide.createIcons();
let comments = [];

// Função para formatar data
function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

// Atualiza contador de comentários
function updateCommentsCount() {
    const countElement = document.getElementById('commentsCount');
    const gameFilter = document.getElementById('game-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    
    const filteredComments = comments.filter(comment => {
        const matchesGame = gameFilter === 'all' || comment.game.id === gameFilter;
        const matchesStatus = statusFilter === 'all' || comment.status === statusFilter;
        return matchesGame && matchesStatus;
    });
    
    let statusText = '';
    if (statusFilter !== 'all') {
        statusText = statusFilter === 'pending' ? ' pendentes' : 
                    statusFilter === 'approved' ? ' aprovados' : ' rejeitados';
    }
    
    countElement.innerHTML = `<i data-lucide="message-square"></i> ${filteredComments.length} comentário${filteredComments.length !== 1 ? 's' : ''}${statusText}`;
    lucide.createIcons();
}

// Atualiza filtro de jogos
function updateGameFilter() {
    const gameFilter = document.getElementById('game-filter');
    const uniqueGames = [...new Map(comments.map(comment => [comment.game.id, comment.game])).values()];
    
    gameFilter.innerHTML = '<option value="all">Todos os Jogos</option>';
    
    uniqueGames.forEach(game => {
        const option = document.createElement('option');
        option.value = game.id;
        option.textContent = game.name;
        gameFilter.appendChild(option);
    });
}

// Renderiza os comentários
function renderComments() {
    const commentsList = document.getElementById('commentsList');
    const gameFilter = document.getElementById('game-filter').value;
    const statusFilter = document.getElementById('status-filter').value;
    
    const filteredComments = comments.filter(comment => {
        const matchesGame = gameFilter === 'all' || comment.game.id === gameFilter;
        const matchesStatus = statusFilter === 'all' || comment.status === statusFilter;
        return matchesGame && matchesStatus;
    });
    
    if (filteredComments.length === 0) {
        commentsList.innerHTML = `
            <div class="empty-comments">
                <i data-lucide="frown"></i>
                <p>Nenhum comentário encontrado com os filtros atuais.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    commentsList.innerHTML = filteredComments.map(comment => `
        <div class="comment-item ${comment.status}">
            <div class="comment-game-info">
                <div class="game-icon">
                    ${comment.game.icon ? 
                        `<img src="${comment.game.icon}" alt="${comment.game.name}">` :
                        '<i data-lucide="tower-control"></i>'
                    }
                </div>
                <div class="game-details">
                    <h4 class="game-name">${comment.game.name}</h4>
                    ${comment.game.category ? `<p class="game-category">${comment.game.category}</p>` : ''}
                </div>
            </div>
            
            <div class="comment-content">
                <div class="comment-header">
                    <div class="comment-info">
                        <div class="comment-author">
                            <div class="comment-author-avatar">
                                <i data-lucide="user"></i>
                            </div>
                            ${comment.author}
                        </div>
                        <p class="comment-date">
                            <i data-lucide="calendar"></i>
                            ${formatDate(comment.date)}
                        </p>
                    </div>
                    
                    <div class="comment-actions">
                        ${comment.status === 'pending' ? `
                            
                            <button class="action-button reject-button" onclick="handleReject(${comment.id})">
                                <i data-lucide="x"></i>
                                <span class="tooltip">Rejeitar</span>
                            </button>
                        ` : ''}
                        <button class="action-button delete-button" onclick="handleHide(${comment.id})">
                            <i data-lucide="trash-2"></i>
                            <span class="tooltip">Excluir da página</span>
                        </button>
                    </div>
                </div>
                
                <p class="comment-text">${comment.content}</p>
                
                ${comment.rating ? `
                    <div class="comment-rating">
                        <div class="rating-stars">
                            ${Array(5).fill().map((_, i) => `
                                <i data-lucide="${i < comment.rating ? 'star' : 'star'}" 
                                   class="rating-star ${i < comment.rating ? 'filled' : ''}"></i>
                            `).join('')}
                        </div>
                        <span class="rating-value">${comment.rating}/5</span>
                    </div>
                ` : ''}
                
                ${comment.status !== 'pending' ? `
                    <div class="status-badge ${comment.status}">
                        <i data-lucide="${comment.status === 'approved' ? 'check-circle' : 'x-circle'}"></i>
                        ${comment.status === 'approved' ? 'Aprovado' : 'Rejeitado'}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Funções de manipulação
async function handleApprove(id) {
    try {
        const response = await fetch(`http://localhost:8080/comentarios/${id}/aprovar`, {
            method: 'PUT'
        });
        
        if (response.ok) {
            comments = comments.map(comment =>
                comment.id === id ? {...comment, status: 'approved'} : comment
            );
            renderComments();
            updateCommentsCount();
        } else {
            alert('Erro ao aprovar comentário');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao aprovar comentário');
    }
}

async function handleReject(id) {
    if (!confirm('Tem certeza que deseja rejeitar e excluir este comentário?')) return;

    try {
        const response = await fetch(`http://localhost:8080/comentarios/${id}/usuario/1`, {
            method: 'DELETE'
        });

        if (response.ok) {
            comments = comments.filter(comment => comment.id !== id);
            renderComments();
            updateCommentsCount();
            updateGameFilter();
        } else {
            alert('Erro ao excluir comentário');
        }
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao excluir comentário');
    }
}

function handleHide(id) {
    comments = comments.filter(comment => comment.id !== id);
    renderComments();
    updateCommentsCount();
    updateGameFilter();
}
/*
// Event Listeners
document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
    this.classList.toggle('open');
    document.querySelector('.navbar-collapse').classList.toggle('open');
});

document.querySelector('.search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const searchQuery = this.querySelector('.search-input').value.toLowerCase();
    const filtered = comments.filter(comment => 
        comment.content.toLowerCase().includes(searchQuery) ||
        comment.author.toLowerCase().includes(searchQuery) ||
        comment.game.name.toLowerCase().includes(searchQuery)
    );
    renderFilteredComments(filtered);
});
*/
document.getElementById('game-filter').addEventListener('change', () => {
    renderComments();
    updateCommentsCount();
});

document.getElementById('status-filter').addEventListener('change', () => {
    renderComments();
    updateCommentsCount();
});

document.querySelector('.filter-reset').addEventListener('click', () => {
    document.getElementById('game-filter').value = 'all';
    document.getElementById('status-filter').value = 'all';
    document.querySelector('.search-input').value = '';
    renderComments();
    updateCommentsCount();
});

// Carrega os comentários
async function fetchComments() {
    try {
        const response = await fetch('http://localhost:8080/comentarios');
        if (!response.ok) throw new Error('Erro na resposta do servidor');
        
        const data = await response.json();
        
        comments = data.map(comentario => ({
            id: comentario.id,
            author: comentario.usuario?.nome || 'Anônimo',
            date: comentario.dataCriacao,
            content: comentario.conteudo,
            status: comentario.status || 'pending',
            rating: comentario.avaliacao,
            game: {
                id: comentario.jogoIdRawg,
                name: comentario.jogo?.nome || `Jogo ${comentario.jogoIdRawg}`,
                icon: comentario.jogo?.imagemUrl,
                category: comentario.jogo?.genero
            }
        }));
        
        updateGameFilter();
        renderComments();
        updateCommentsCount();
    } catch (error) {
        console.error('Erro ao carregar comentários:', error);
        document.getElementById('commentsList').innerHTML = `
            <div class="empty-comments">
                <i data-lucide="alert-circle"></i>
                <p>Erro ao carregar comentários. Tente recarregar a página.</p>
            </div>
        `;
        lucide.createIcons();
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    fetchComments();
});
