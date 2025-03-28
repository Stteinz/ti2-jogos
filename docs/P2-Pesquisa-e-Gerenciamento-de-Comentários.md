### 3.3.2 Processo 2 – Pesquisa e Gerenciamento de Comentários

_Implementação de Filtros Avançados: Adicionar filtros por gênero, relevância e palavras-chave para facilitar a busca._

_Moderação: Detectar linguagens ofensivas ou spam._


![Pesquisa e Comentário Diagrama](https://github.com/user-attachments/assets/594ca692-22ab-484b-aa00-3118b87aba1f)




#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 2. 
Devem estar relacionadas com o modelo de processo apresentado anteriormente._

_Os tipos de dados a serem utilizados são:_

_* **Área de texto** - campo texto de múltiplas linhas_

_* **Caixa de texto** - campo texto de uma linha_

_* **Número** - campo numérico_

_* **Data** - campo do tipo data (dd-mm-aaaa)_

_* **Hora** - campo do tipo hora (hh:mm:ss)_

_* **Data e Hora** - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)_

_* **Imagem** - campo contendo uma imagem_

_* **Seleção única** - campo com várias opções de valores que são mutuamente exclusivas (tradicional radio button ou combobox)_

_* **Seleção múltipla** - campo com várias opções que podem ser selecionadas mutuamente (tradicional checkbox ou listbox)_

_* **Arquivo** - campo de upload de documento_

_* **Link** - campo que armazena uma URL_

_* **Tabela** - campo formado por uma matriz de valores_


**Tela Inicial (Home)**

![WhatsApp Image 2025-03-24 at 22 08 00-2](https://github.com/user-attachments/assets/6f71ab68-80fa-4a9c-817a-bbcf6a30b659)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Nome do Jogo      | Caixa de Texto   | Máximo 100 caracteres | Jogo              |
| Descrição do Jogo | Área de Texto    | Máximo 300 caracteres | Lorem ipsum dolor sit amet, consectetur adipiscing elit     |
| Imagem do Jogo    | Imagem           | Formato JPG, PNG      |         -         |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique no Jogo       | Tela de Detalhes               | Default           |


**Tela de Busca**

![WhatsApp Image 2025-03-24 at 22 08 00](https://github.com/user-attachments/assets/a77bb316-02ed-40ca-b34b-83f0e810d48f)

| **Campo**       | **Tipo**         | **Restrições**        | **Valor default** |
| ---             | ---              | ---                   | ---               |
| Barra de Busca  | Caixa de Texto   | Máximo 50 caracteres  |                   |

| **Comandos**    |  **Destino**        | **Tipo** |
| ---             | ---                 | ---      |
| Pesquisar       | Tela de Resultados  | Default  |

**Tela de Resultados da Pesquisa**

![WhatsApp Image 2025-03-24 at 22 07 59-2](https://github.com/user-attachments/assets/420a2479-237a-49b8-9091-0dfcccabc7de)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Nome do Jogo      | Caixa de Texto   | Máximo 100 caracteres | Jogo              |
| Descrição do Jogo | Área de Texto    | Máximo 300 caracteres | Lorem ipsum dolor sit amet, consectetur adipiscing elit     |
| Imagem do Jogo    | Imagem           | Formato JPG, PNG      |         -         |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique no Jogo       | Tela de Detalhes               | Default           |

**Seção de Comentários**

![WhatsApp Image 2025-03-24 at 22 07 59](https://github.com/user-attachments/assets/56faf688-548b-4a75-b3ba-45bc3f777fa5)

| **Campo**           | **Tipo**       | **Restrições**        | **Valor default**        |
| ---                 | ---            | ---                   | ---                      |
| Avatar do Usuário   | Imagem         | Formato JPG, PNG      |             -            |
| Caixa de Comentário | Área de Texto  | Máximo 500 caracteres | "Escreva seu comentário" |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Publicar             | Exibir Comentário              | Default           |

