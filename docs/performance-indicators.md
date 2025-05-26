## 5. Indicadores de desempenho

_Apresente aqui os principais indicadores de desempenho e algumas metas para o processo. Atenção: as informações necessárias para gerar os indicadores devem estar contempladas no modelo relacional. Defina no mínimo 3 indicadores de desempenho._



| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| ---           | ---           | ---           | ---             | ---             |
| Taxa de Crescimento de Usuários | Medir o aumento percentual de novos usuários cadastrados no sistema | Indica se a plataforma está atraindo novos usuários | Tabela USUARIO (campo USUCODIGO) | (Números de novos usuários no período / Total de usuários no período anterior) * 100 |
| Média de Avaliações por Jogo | Avaliar quantas avaliações, em média, cada jogo recebe| Mostra o nível de interação dos usuários com os jogos disponíveis. | Tabela AVALIACAO (campo JOGCODIGO) | (Total de avaliações registradas / Número de jogos avaliados) | 
| Taxa de Retenção de Usuários Ativos | Medir a porcentagem de usuários que continuam ativos após um período | Indica o percentual dos usuários estão engajados com a plataforma | Tabelas FAVORITO, AVALIACAO E RECOMENDACAO (campo USUCODIGO) | (Usuários ativos no periodo atual  / Usuário ativos no período anterior) * 100 |
| Número Médio de Recomendações | Quantificar o compartilhamento de jogos entre usuários | Avalia o comportamento de indicação e o crescimento de um jogo | Tabela RECOMENDACAO (campo USUCODIGO)| (Total de Recomendações / Número de Usuário que Recomendaram) |
| Satisfação Média dos Jogadores | Calcular a nota média atribuída pelos usuários a cada jogo | Identifica os jogos mais bem avaliados e a satisfação geral | Tabela AVALIACAO (campos AVANOTA e JOGCODIGO) | (Soma das Notas / Número de Avaliações por Jogo) |

**Metas**
Taxa de Crescimento de Usuários: Aumentar a base de usuários em 5% ao mês.
Média de Avaliações por Jogo: 2 avaliações por jogo (para evitar jogos sem feedback).
Taxa de Retenção de Usuários Ativos: 50% dos usuários ativos mensais.
Número Médio de Recomendações por Usuário: 2 ou mais recomendações por usuário.
Satisfação Média dos Jogadores: Nota Média ≥ 4.0 (escada de 1 a 5).


