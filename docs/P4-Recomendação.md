### 3.3.4 Processo 4 – Recomendação

_Implementação de Recomendações: Baseado nos jogos favoritados do usuário, a plataforma sugere outros jogos que possam ser do seu interesse._

![processo_4 Diagrama](https://github.com/user-attachments/assets/18307bec-9f10-4d32-9291-f8bb943e936f)



#### Detalhamento das atividades

**Pesquisar Jogo**

![Pesquisar-Jogo-Wireframe](https://github.com/user-attachments/assets/f53496d3-070a-4596-a763-a14c9da11bf2)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Descrição da Busca| Caixa de Texto   | Máximo 100 caracteres | -                 |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique na Lupa       | Tela de Obter Pesquisa         | Botão             |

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

**Favoritar jogo**

![WhatsApp Image 2025-03-31 at 20 57 34 (1)](https://github.com/user-attachments/assets/9f60ef5d-a9db-4d00-b255-3ad6a707d6c9)

| **Campo**       | **Tipo**         | **Restrições**            | **Valor default**                          |
| ---             | ---              | ---                       | ---                                        |
| Nome do Jogo    | Caixa de Texto   | Máximo 100 caracteres     | Jogo                                       |
| Imagem do Jogo  | Imagem           | Formato JPG, PNG          |         -                                  |
| Notas           | Seleção única    | 1 a 5                     | -                                          |
| Tipo de Jogo    | Seleção única    | Deve ser um genero de Jogo| Ação, Tiro, Sobrevivência, Multiplayer, etc|
| Favorito          | Imagem           | -                     | Estrela preenchida                                     |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---      |
| Favoritar           | Adicionar aos favoritos         | Botão    |


**Visualizar jogos favoritados**

![WhatsApp Image 2025-03-31 at 20 57 34](https://github.com/user-attachments/assets/330a90fc-79fd-4caa-92f9-fbccd9c61747)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Nome do Jogo      | Caixa de Texto   | Máximo 100 caracteres | Jogo              |
| Imagem do Jogo    | Imagem           | Formato JPG, PNG      |         -         |
| Descrição do Jogo | Área de Texto    | Máximo 300 caracteres | Lorem ipsum dolor sit amet, consectetur adipiscing elit|
| Favorito          | Imagem           | -                     | Estrela preenchida                                     |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique em Favoritos  | Tela de Detalhes do Jogo       | Link              |

**Visualizar jogos recomendados**

![WhatsApp Image 2025-04-07 at 15 17 53](https://github.com/user-attachments/assets/3565d3a3-6b27-43e8-9c66-9d6f39ef8b80)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Nome do Jogo      | Caixa de Texto   | Máximo 100 caracteres | Jogo              |
| Descrição do Jogo | Área de Texto    | Máximo 300 caracteres | Lorem ipsum dolor sit amet, consectetur adipiscing elit     |
| Imagem do Jogo    | Imagem           | Formato JPG, PNG      |         -         |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Ver Detalhes         | Tela de detalhes do jogo       | Link              |

