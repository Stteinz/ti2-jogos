
lucide.createIcons();

let comments = [
    {
        id: 1,
        author: "João Silva",
        content: "Excelente jogo! jogabilidade muito boa.",
        date: "2024-03-15",
        status: 'pending'
    },
    {
        id: 2,
        author: "Maria Santos",
        content: "Pior jogo da minha vida.",
        date: "2024-03-14",
        status: 'pending'
    },
    {
        id: 3,
        author: "Pedro Oliveira",
        content: "Arte linda.",
        date: "2024-03-13",
        status: 'pending'
    }
];

function renderComments() {
    const commentsList = document.getElementById('commentsList');
    commentsList.innerHTML = '';

    comments.forEach(comment => {
        const commentElement = document.createElement('div');
        commentElement.className = 'comment';
        
        let actionsHtml = '';
        if (comment.status === 'pending') {
            actionsHtml = `
                <button class="action-button approve-button" onclick="handleApprove(${comment.id})">
                    <i data-lucide="check"></i>
                </button>
                <button class="action-button reject-button" onclick="handleReject(${comment.id})">
                    <i data-lucide="x"></i>
                </button>
            `;
        }

        commentElement.innerHTML = `
            <div class="comment-header">
                <div class="comment-info">
                    <h3 class="comment-author">${comment.author}</h3>
                    <p class="comment-date">${comment.date}</p>
                    <p class="comment-content">${comment.content}</p>
                </div>
                <div class="comment-actions">
                    ${actionsHtml}
                    <button class="action-button delete-button" onclick="handleDelete(${comment.id})">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </div>
            ${comment.status !== 'pending' ? `
                <div class="status-badge ${comment.status}">
                    ${comment.status === 'approved' ? 'Aprovado' : 'Rejeitado'}
                </div>
            ` : ''}
        `;

        commentsList.appendChild(commentElement);
    });

    lucide.createIcons();
}

function handleApprove(id) {
    comments = comments.map(comment =>
        comment.id === id ? {...comment, status: 'approved'} : comment
    );
    renderComments();
}

function handleReject(id) {
    comments = comments.map(comment =>
        comment.id === id ? {...comment, status: 'rejected'} : comment
    );
    renderComments();
}

function handleDelete(id) {
    comments = comments.filter(comment => comment.id !== id);
    renderComments();
}

renderComments();