## 5. Indicadores de desempenho


| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| ---           | ---           | ---           | ---             | ---             |
| Taxa de Crescimento de Usuários | Medir o aumento percentual de novos usuários cadastrados no sistema | Indica se a plataforma está atraindo novos usuários | Tabela USUARIO (campo USUCODIGO) | (Números de novos usuários no período / Total de usuários no período anterior) * 100 |
| Média de Avaliações por Jogo | Avaliar quantas avaliações, em média, cada jogo recebe| Mostra o nível de interação dos usuários com os jogos disponíveis. | Tabela AVALIACAO (campo JOGCODIGO) | (Total de avaliações registradas / Número de jogos avaliados) | 
| Taxa de Retenção de Usuários Ativos | Medir a porcentagem de usuários que continuam ativos após um período | Indica o percentual dos usuários estão engajados com a plataforma | Tabelas FAVORITO, AVALIACAO E RECOMENDACAO (campo USUCODIGO) | (Usuários ativos no periodo atual  / Usuário ativos no período anterior) * 100 |
| Taxa de Conversão en Favoritos | Medir a porcentagem de usuários que salvam jogos como favoritos após interagir com eles | Indica o interesse real dos usuários em jogos específicos | Tabela FAVORITO (campo USUCODIGO, JOGCODIGO)| (Total de Recomendações / Número de Usuário que Recomendaram) |
| Satisfação Média dos Jogadores | Calcular a nota média atribuída pelos usuários a cada jogo | Identifica os jogos mais bem avaliados e a satisfação geral | Tabela FAVORITO (campos ) | (Número de Usuários que favoritavam um jogo  / Número de Usuários que interagiram com o jogo) |

**Metas**
Taxa de Crescimento de Usuários: Aumentar a base de usuários em 5% ao mês; Média de Avaliações por Jogo: 2 avaliações por jogo (para evitar jogos sem feedback); Taxa de Retenção de Usuários Ativos: 50% dos usuários ativos mensais; Número Médio de Recomendações por Usuário: 2 ou mais recomendações por usuário; Satisfação Média dos Jogadores: Nota Média ≥ 4.0 (escada de 1 a 5). 


