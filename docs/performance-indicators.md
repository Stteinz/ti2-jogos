## 5. Indicadores de desempenho


| **Indicador** | **Objetivos** | **Descrição** | **Fonte de dados** | **Fórmula de cálculo** |
| ---           | ---           | ---           | ---             | ---             |
| Média de Avaliações | Avaliar quantas avaliações, em média, cada jogo recebe| Mostra o nível de interação dos usuários com os jogos disponíveis. | Tabela AVALIACAO (campo JOGCODIGO) | (Total de avaliações registradas / Número de jogos avaliados) | 
| Taxa de Retenção de Usuários Ativos | Medir a porcentagem de usuários que continuam ativos após um período | Indica o percentual dos usuários estão engajados com a plataforma | Tabelas FAVORITO, AVALIACAO E RECOMENDACAO (campo USUCODIGO) | (Usuários ativos no periodo atual  / Usuário ativos no período anterior) * 100 |
| Taxa de Conversão en Favoritos | Medir a porcentagem de usuários que salvam jogos como favoritos após interagir com eles | Indica o interesse real dos usuários em jogos específicos | Tabela FAVORITO (campo USUCODIGO e JOGCODIGO)| (Total de Recomendações / Número de Usuário que Recomendaram) |
| Satisfação Média dos Jogadores | Calcular a nota média atribuída pelos usuários a cada jogo | Identifica os jogos mais bem avaliados e a satisfação geral | Tabela AVALIACAO (campos AVANOTA e JOGCODIGO) | (Número de Usuários que favoritavam um jogo  / Número de Usuários que interagiram com o jogo) |

 


