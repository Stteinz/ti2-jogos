class AdminDashboard {
    constructor() {
        this.baseUrl = 'http://localhost:8080';
        this.comentarios = [];
        this.avaliacoes = [];
        this.jogosStats = new Map();
        this.charts = {};
        
        this.init();
    }

    async init() {
        this.setupEventListeners();
        await this.loadAllData();
        this.renderDashboard();
    }

    setupEventListeners() {
        const refreshBtn = document.getElementById('refreshBtn');
        const sortSelect = document.getElementById('sortSelect');
        const searchInput = document.getElementById('searchInput');

        refreshBtn?.addEventListener('click', () => this.refreshData());
        sortSelect?.addEventListener('change', (e) => this.sortTable(e.target.value));
        searchInput?.addEventListener('input', (e) => this.filterTable(e.target.value));
    }

    showLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('active');
        }
    }

    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
    }

    async loadAllData() {
        this.showLoading();
        
        try {
            console.log('Carregando dados do backend...');
            
            // Carregar comentários
            const comentariosResponse = await fetch(`${this.baseUrl}/comentarios`);
            if (comentariosResponse.ok) {
                this.comentarios = await comentariosResponse.json();
                console.log(`Comentários carregados: ${this.comentarios.length}`);
            } else {
                throw new Error('Erro ao carregar comentários');
            }

            // Carregar avaliações
            const avaliacoesResponse = await fetch(`${this.baseUrl}/avaliacoes`);
            if (avaliacoesResponse.ok) {
                this.avaliacoes = await avaliacoesResponse.json();
                console.log(`Avaliações carregadas: ${this.avaliacoes.length}`);
            } else {
                throw new Error('Erro ao carregar avaliações');
            }

            this.processGameStats();
            
        } catch (error) {
            console.error('Erro ao carregar dados:', error);
            this.showError('Erro ao carregar dados do servidor. Verifique se o backend está funcionando.');
        } finally {
            this.hideLoading();
        }
    }

    processGameStats() {
        this.jogosStats.clear();

        // Processar comentários
        this.comentarios.forEach(comentario => {
            const jogoId = comentario.jogoIdRawg;
            if (!this.jogosStats.has(jogoId)) {
                this.jogosStats.set(jogoId, {
                    jogoId: jogoId,
                    comentarios: 0,
                    avaliacoes: 0,
                    avaliacoesComComentario: 0,
                    ultimaAtividade: null
                });
            }
            
            const stats = this.jogosStats.get(jogoId);
            stats.comentarios++;
            
            const dataComentario = new Date(comentario.dataCriacao);
            if (!stats.ultimaAtividade || dataComentario > stats.ultimaAtividade) {
                stats.ultimaAtividade = dataComentario;
            }
        });

        // Processar avaliações
        this.avaliacoes.forEach(avaliacao => {
            const jogoId = avaliacao.jogoIdRawg;
            if (!this.jogosStats.has(jogoId)) {
                this.jogosStats.set(jogoId, {
                    jogoId: jogoId,
                    comentarios: 0,
                    avaliacoes: 0,
                    avaliacoesComComentario: 0,
                    ultimaAtividade: null
                });
            }
            
            const stats = this.jogosStats.get(jogoId);
            stats.avaliacoes++;
            
            // Verificar se a avaliação tem comentário (campo conteudo preenchido)
            if (avaliacao.conteudo && avaliacao.conteudo.trim() !== '') {
                stats.avaliacoesComComentario++;
            }
            
            const dataAvaliacao = new Date(avaliacao.dataCriacao);
            if (!stats.ultimaAtividade || dataAvaliacao > stats.ultimaAtividade) {
                stats.ultimaAtividade = dataAvaliacao;
            }
        });

        console.log('Stats processadas:', this.jogosStats);
    }

    renderDashboard() {
        this.updateMainStats();
        this.renderCharts();
        this.renderTable();
        this.generateInsights();
    }

    updateMainStats() {
        const totalComentarios = this.comentarios.length;
        const totalAvaliacoes = this.avaliacoes.length;
        
        // Calcular avaliações com comentário
        const avaliacoesComComentario = this.avaliacoes.filter(av => 
            av.conteudo && av.conteudo.trim() !== ''
        ).length;
        
        const taxaAvaliacoesComentadas = totalAvaliacoes > 0 
            ? ((avaliacoesComComentario / totalAvaliacoes) * 100).toFixed(1)
            : 0;
        
        const jogosAtivos = this.jogosStats.size;

        // Atualizar elementos na página
        this.updateElement('totalComentarios', totalComentarios.toLocaleString());
        this.updateElement('totalAvaliacoes', totalAvaliacoes.toLocaleString());
        this.updateElement('taxaAvaliacoesComentadas', `${taxaAvaliacoesComentadas}%`);
        this.updateElement('jogosAtivos', jogosAtivos.toLocaleString());
    }

    updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    renderCharts() {
        this.renderPieChart();
        this.renderTopGamesChart();
    }

    renderPieChart() {
        const ctx = document.getElementById('comentariosAvaliacoesChart');
        if (!ctx) return;

        // Destruir gráfico anterior se existir
        if (this.charts.pie) {
            this.charts.pie.destroy();
        }

        const totalComentarios = this.comentarios.length;
        const totalAvaliacoes = this.avaliacoes.length;

        this.charts.pie = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Comentários', 'Avaliações'],
                datasets: [{
                    data: [totalComentarios, totalAvaliacoes],
                    backgroundColor: ['#2563eb', '#059669'],
                    borderColor: ['#1d4ed8', '#047857'],
                    borderWidth: 2,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            boxWidth: 12,
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.raw / total) * 100).toFixed(1);
                                return `${context.label}: ${context.raw} (${percentage}%)`;
                            }
                        }
                    }
                },
                onResize: (chart, size) => {
                    if (size.width < 500) {
                        chart.options.layout = { padding: 10 };
                    } else {
                        chart.options.layout = { padding: 20 };
                    }
                    chart.update();
                }
            }
        });
    }

    renderTopGamesChart() {
        const ctx = document.getElementById('topJogosChart');
        if (!ctx) return;

        // Destruir gráfico anterior se existir
        if (this.charts.bar) {
            this.charts.bar.destroy();
        }

        // Obter top 10 jogos por comentários
        const sortedGames = Array.from(this.jogosStats.values())
            .sort((a, b) => b.comentarios - a.comentarios)
            .slice(0, 10);

        const labels = sortedGames.map(game => `Jogo ${game.jogoId}`);
        const comentariosData = sortedGames.map(game => game.comentarios);
        const avaliacoesData = sortedGames.map(game => game.avaliacoes);

        this.charts.bar = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Comentários',
                        data: comentariosData,
                        backgroundColor: '#2563eb',
                        borderColor: '#1d4ed8',
                        borderWidth: 1,
                        borderRadius: 4
                    },
                    {
                        label: 'Avaliações',
                        data: avaliacoesData,
                        backgroundColor: '#059669',
                        borderColor: '#047857',
                        borderWidth: 1,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1.5,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                size: 14,
                                weight: '500'
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            precision: 0
                        }
                    },
                    x: {
                        ticks: {
                            maxRotation: 45,
                            minRotation: 45,
                            autoSkip: true,
                            maxTicksLimit: 10,
                            font: {
                                size: 10
                            }
                        }
                    }
                },
                onResize: (chart, size) => {
                    if (size.width < 600) {
                        chart.options.scales.x.ticks.font.size = 8;
                        chart.options.aspectRatio = 1;
                    } else {
                        chart.options.scales.x.ticks.font.size = 10;
                        chart.options.aspectRatio = 1.5;
                    }
                    chart.update();
                }
            }
        });
    }

    renderTable() {
        const tbody = document.getElementById('jogosTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        const sortedGames = Array.from(this.jogosStats.values())
            .sort((a, b) => b.comentarios - a.comentarios);

        sortedGames.forEach(game => {
            const taxa = game.avaliacoes > 0 
                ? ((game.avaliacoesComComentario / game.avaliacoes) * 100).toFixed(1)
                : 0;

            const ultimaAtividade = game.ultimaAtividade 
                ? new Date(game.ultimaAtividade).toLocaleDateString('pt-BR')
                : 'N/A';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>Jogo ${game.jogoId}</strong></td>
                <td><span class="badge high">${game.comentarios}</span></td>
                <td><span class="badge medium">${game.avaliacoes}</span></td>
                <td>${game.avaliacoesComComentario}</td>
                <td>${taxa}%</td>
                <td>${ultimaAtividade}</td>
            `;
            tbody.appendChild(row);
        });
    }

    sortTable(criteria) {
        const tbody = document.getElementById('jogosTableBody');
        if (!tbody) return;

        let sortedGames = Array.from(this.jogosStats.values());

        switch (criteria) {
            case 'comentarios':
                sortedGames.sort((a, b) => b.comentarios - a.comentarios);
                break;
            case 'avaliacoes':
                sortedGames.sort((a, b) => b.avaliacoes - a.avaliacoes);
                break;
            case 'taxa':
                sortedGames.sort((a, b) => {
                    const taxaA = a.avaliacoes > 0 ? (a.avaliacoesComComentario / a.avaliacoes) : 0;
                    const taxaB = b.avaliacoes > 0 ? (b.avaliacoesComComentario / b.avaliacoes) : 0;
                    return taxaB - taxaA;
                });
                break;
        }

        this.renderTableWithData(sortedGames);
    }

    renderTableWithData(games) {
        const tbody = document.getElementById('jogosTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        games.forEach(game => {
            const taxa = game.avaliacoes > 0 
                ? ((game.avaliacoesComComentario / game.avaliacoes) * 100).toFixed(1)
                : 0;

            const ultimaAtividade = game.ultimaAtividade 
                ? new Date(game.ultimaAtividade).toLocaleDateString('pt-BR')
                : 'N/A';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>Jogo ${game.jogoId}</strong></td>
                <td><span class="badge high">${game.comentarios}</span></td>
                <td><span class="badge medium">${game.avaliacoes}</span></td>
                <td>${game.avaliacoesComComentario}</td>
                <td>${taxa}%</td>
                <td>${ultimaAtividade}</td>
            `;
            tbody.appendChild(row);
        });
    }

    filterTable(searchTerm) {
        const filteredGames = Array.from(this.jogosStats.values())
            .filter(game => 
                game.jogoId.toString().includes(searchTerm.toLowerCase())
            );

        this.renderTableWithData(filteredGames);
    }

    generateInsights() {
        const insightsContent = document.getElementById('insightsContent');
        if (!insightsContent) return;

        const totalComentarios = this.comentarios.length;
        const totalAvaliacoes = this.avaliacoes.length;
        const jogosAtivos = this.jogosStats.size;
        
        const avaliacoesComComentario = this.avaliacoes.filter(av => 
            av.conteudo && av.conteudo.trim() !== ''
        ).length;

        const mediaCometariosPorJogo = jogosAtivos > 0 ? (totalComentarios / jogosAtivos).toFixed(1) : 0;
        const mediaAvaliacoesPorJogo = jogosAtivos > 0 ? (totalAvaliacoes / jogosAtivos).toFixed(1) : 0;

        // Encontrar o jogo mais ativo
        const jogoMaisAtivo = Array.from(this.jogosStats.values())
            .reduce((prev, current) => 
                (prev.comentarios + prev.avaliacoes) > (current.comentarios + current.avaliacoes) ? prev : current,
                { jogoId: 'N/A', comentarios: 0, avaliacoes: 0 }
            );

        const insights = `
            <p><strong>📈 Engajamento da Comunidade:</strong> Temos uma média de ${mediaCometariosPorJogo} comentários e ${mediaAvaliacoesPorJogo} avaliações por jogo ativo.</p>
            
            <p><strong>🎯 Jogo Mais Ativo:</strong> O Jogo ${jogoMaisAtivo.jogoId} lidera com ${jogoMaisAtivo.comentarios} comentários e ${jogoMaisAtivo.avaliacoes} avaliações.</p>
            
            <p><strong>💬 Qualidade das Avaliações:</strong> ${avaliacoesComComentario} de ${totalAvaliacoes} avaliações incluem comentários detalhados, mostrando um bom nível de engajamento.</p>
            
            <p><strong>🎮 Diversidade:</strong> A comunidade está ativa em ${jogosAtivos} jogos diferentes, demonstrando uma base diversificada de interesse.</p>
        `;

        insightsContent.innerHTML = insights;
    }

    async refreshData() {
        await this.loadAllData();
        this.renderDashboard();
        
        // Feedback visual
        const refreshBtn = document.getElementById('refreshBtn');
        if (refreshBtn) {
            const originalText = refreshBtn.innerHTML;
            refreshBtn.innerHTML = '<span class="refresh-icon">✓</span> Atualizado!';
            refreshBtn.style.background = 'rgba(34, 197, 94, 0.2)';
            refreshBtn.style.borderColor = 'rgba(34, 197, 94, 0.3)';
            
            setTimeout(() => {
                refreshBtn.innerHTML = originalText;
                refreshBtn.style.background = '';
                refreshBtn.style.borderColor = '';
            }, 2000);
        }
    }

    showError(message) {
        const insightsContent = document.getElementById('insightsContent');
        if (insightsContent) {
            insightsContent.innerHTML = `
                <p style="color: #dc2626; font-weight: 500;"⚠️ ${message}</p>
                <p style="margin-top: 1rem;">
                    <button onclick="window.location.reload()" style="padding: 0.5rem 1rem; background: #2563eb; color: white; border: none; border-radius: 6px; cursor: pointer;">
                        Tentar Novamente
                    </button>
                </p>
            `;
        }
    }
}

// Inicializar o dashboard quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new AdminDashboard();
});