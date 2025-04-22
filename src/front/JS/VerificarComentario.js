lucide.createIcons();

let comments = [
    {
        id: 1,
        author: "João Silva",
        content: "Excelente jogo! A jogabilidade é muito boa e os gráficos são impressionantes. Recomendo para todos os fãs de jogos de ação.",
        date: "2024-03-15",
        status: 'pending',
        game: {
            id: 'cyberpunk',
            name: 'Cyberpunk 2077',
            icon: 'https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S1_03_2560x1440-359e77d3cd0a40aebf3bbc130d14c5c7'
        }
    },
    {
        id: 2,
        author: "Maria Santos",
        content: "Pior jogo da minha vida. Os bugs são constantes e a história não faz sentido. Não recomendo para ninguém.",
        date: "2024-03-14",
        status: 'pending',
        game: {
            id: 'fallout',
            name: 'Fallout 76',
            icon: 'https://nerdtalkcouk.files.wordpress.com/2020/08/fallout-76.jpeg'
        }
    },
    {
        id: 3,
        author: "Pedro Oliveira",
        content: "Arte linda e música incrível. O jogo tem uma direção artística de tirar o fôlego, mas a jogabilidade poderia ser melhorada.",
        date: "2024-03-13",
        status: 'pending',
        game: {
            id: 'hollow-knight',
            name: 'Hollow Knight',
            icon: 'https://th.bing.com/th/id/OIP._JfgrGrMQlCvjmh8zLoE4wHaEK?rs=1&pid=ImgDetMain'
        }
    }
];

function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(date);
}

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
    
    countElement.textContent = `${filteredComments.length} comentário${filteredComments.length !== 1 ? 's' : ''}${statusText}`;
}

function updateGameFilter() {
    const gameFilter = document.getElementById('game-filter');
    const uniqueGames = [...new Set(comments.map(comment => comment.game.id))];
    
    gameFilter.innerHTML = '<option value="all">Todos os Jogos</option>';
    uniqueGames.forEach(gameId => {
        const game = comments.find(comment => comment.game.id === gameId).game;
        const option = document.createElement('option');
        option.value = game.id;
        option.textContent = game.name;
        gameFilter.appendChild(option);
    });
}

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
                <p>Nenhum comentário encontrado com os filtros atuais.</p>
            </div>
        `;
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
                </div>
            </div>
            
            <div class="comment-content">
                <div class="comment-header">
                    <div class="comment-info">
                        <h3 class="comment-author">${comment.author}</h3>
                        <p class="comment-date">${formatDate(comment.date)}</p>
                    </div>
                    
                    <div class="comment-actions">
                        ${comment.status === 'pending' ? `
                            <button class="action-button approve-button" onclick="handleApprove(${comment.id})" aria-label="Aprovar comentário">
                                <i data-lucide="check"></i>
                            </button>
                            <button class="action-button reject-button" onclick="handleReject(${comment.id})" aria-label="Rejeitar comentário">
                                <i data-lucide="x"></i>
                            </button>
                        ` : ''}
                        <button class="action-button delete-button" onclick="handleDelete(${comment.id})" aria-label="Excluir comentário">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                </div>
                
                <p class="comment-text">${comment.content}</p>
                
                ${comment.status !== 'pending' ? `
                    <div class="status-badge ${comment.status}">
                        ${comment.status === 'approved' ? 'Aprovado' : 'Rejeitado'}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

function handleApprove(id) {
    comments = comments.map(comment =>
        comment.id === id ? {...comment, status: 'approved'} : comment
    );
    renderComments();
    updateCommentsCount();
}

function handleReject(id) {
    comments = comments.map(comment =>
        comment.id === id ? {...comment, status: 'rejected'} : comment
    );
    renderComments();
    updateCommentsCount();
}

function handleDelete(id) {
    comments = comments.filter(comment => comment.id !== id);
    renderComments();
    updateCommentsCount();
    updateGameFilter();
}

document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
    document.querySelector('.navbar-collapse').classList.toggle('open');
    this.setAttribute('aria-expanded', 
        this.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
    );
});

document.querySelector('.search-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const searchQuery = this.querySelector('.search-input').value;
    console.log('Searching for:', searchQuery);
});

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
    renderComments();
    updateCommentsCount();
});

updateGameFilter();
renderComments();
updateCommentsCount();