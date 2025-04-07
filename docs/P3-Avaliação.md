### 3.3.3 Processo 3 – Avaliação de Jogo

_Apresente aqui o nome e as oportunidades de melhoria para o processo 3. 
Em seguida, apresente o modelo do processo 3, descrito no padrão BPMN._

![Processo de Avaliação](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2025-1-ti2-3687100-jogos-ti-2/blob/main/docs/images/Processo%203%20-%20Avaliação%20Diagrama.png)


#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 3. 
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

**Pesquisar Jogo**

![pesquisar-jogo-wireframe](https://github.com/user-attachments/assets/4ba80acd-ca9c-400f-a5ba-6c7f9e48d16f)

| **Campo**         | **Tipo**         | **Restrições**        | **Valor default** |
| ---               | ---              | ---                   | ---               |
| Descrição da Busca| Caixa de Texto   | Máximo 100 caracteres | -                 |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| Clique na Lupa       | Tela de Obter Pesquisa         | Botão             |


**Obter Resultados da Pesquisa**


![WhatsApp Image 2025-04-04 at 19 20 10-2](https://github.com/user-attachments/assets/de64ddbe-e360-46ac-8725-4a42a87497b1)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
| ***Exemplo:***  |                  |                |                   |
| login           | Caixa de Texto   | formato de e-mail |                |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel  ) |
| ***Exemplo:***       |                                |                   |
| entrar               | Fim do Processo 1              | default           |
| cadastrar            | Início do proceso de cadastro  |                   |



**Avaliar Jogo**

![tela-avaliacao](https://github.com/user-attachments/assets/27ce4f98-b3c3-4127-992d-fee24d4b95be)
![avaliacao-wireframe](https://github.com/user-attachments/assets/61b35618-f73c-40d5-b362-c0aa081d3d79)

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |


