### 3.3.2 Processo 2 – Pesquisa e Gerenciamento de Comentários

_Implementação de Filtros Avançados: Adicionar filtros por gênero, relevância e palavras-chave para facilitar a busca._

_Moderação: Detectar linguagens ofensivas ou spam._


![Pesquisa e Comentário Diagrama](https://github.com/user-attachments/assets/594ca692-22ab-484b-aa00-3118b87aba1f)




#### Detalhamento das atividades


**Pesquisar Jogo**

![WhatsApp Image 2025-03-24 at 22 08 00-2](https://github.com/user-attachments/assets/6f71ab68-80fa-4a9c-817a-bbcf6a30b659)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Nome do Jogo      | Caixa de Texto   | Máximo 100 caracteres | Jogo              |
| Descrição do Jogo | Área de Texto    | Máximo 300 caracteres | Lorem ipsum dolor sit amet, consectetur adipiscing elit     |
| Imagem do Jogo    | Imagem           | Formato JPG, PNG      |         -         |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique no Jogo       | Tela de Detalhes               | Link              |

**Obter Resultados de Pesquisa**

![WhatsApp Image 2025-03-24 at 22 07 59-2](https://github.com/user-attachments/assets/420a2479-237a-49b8-9091-0dfcccabc7de)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Nome do Jogo      | Caixa de Texto   | Máximo 100 caracteres | Jogo              |
| Descrição do Jogo | Área de Texto    | Máximo 300 caracteres | Lorem ipsum dolor sit amet, consectetur adipiscing elit     |
| Imagem do Jogo    | Imagem           | Formato JPG, PNG      |         -         |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique no Jogo       | Tela de Detalhes               | Link              |

**Comentar sobre o jogo**

![WhatsApp Image 2025-03-24 at 22 07 59](https://github.com/user-attachments/assets/56faf688-548b-4a75-b3ba-45bc3f777fa5)

| **Campo**           | **Tipo**       | **Restrições**        | **Valor default**        |
| ---                 | ---            | ---                   | ---                      |
| Avatar do Usuário   | Imagem         | Formato JPG, PNG      |             -            |
| Caixa de Comentário | Área de Texto  | Máximo 500 caracteres | "Escreva seu comentário" |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Publicar             | Exibir Comentário              | Botão             |

**Verificar Comentários**

![Gerenciar Comentários - Wireframe](https://github.com/user-attachments/assets/dfe7df49-df19-4a28-ab8b-4e35988029fa)


| **Campo**           | **Tipo**        | **Restrições**                     | **Valor default** |
| ---                 | ---             | ---                                | ---               |
| Avatar do Usuário   | Imagem          | Formato JPG, PNG                   |           -       |
| Nome do Usuário     | Caixa de Texto  | Obrigatório                        | Usuário           |
| Jogo Relacionado    | Caixa de Texto  | Obrigatório                        | Jogo              |
| Data do Comentário  | Data            | Obrigatório, formato dd-mm-aaaa    | Data atual        |
| Caixa de Comentário | Área de Texto   | Máximo 500 caracteres              | Lorem ipsum dolor sit amet, consectetur|




| **Comandos**    |  **Destino**              | **Tipo** |
| ---             | ---                       | ---      |
| Aprovar  | Atualizar Status para "Aprovado" | Botão    |
| Rejeitar | Atualizar Status para "Reprovado"| Botão    |
| Excluir  | Remover Comentário da Base       | Botão    |
