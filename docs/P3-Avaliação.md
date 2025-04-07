### 3.3.3 Processo 3 – Avaliação de Jogo

Facilitar a navegação e usabilidade: Implementar feedback visual ao passar o mouse sobre as estrelas, uma vez que melhora a experiência do usuário ao mostrar claramente qual nota ele está prestes a selecionar.

Confirmar envio com mensagem: notificar o usuário de "Avaliação enviada com sucesso".

Validar envio: impedir o envio sem selecionar uma nota.

![Processo de Avaliação](https://github.com/ICEI-PUC-Minas-PMGES-TI/pmg-es-2025-1-ti2-3687100-jogos-ti-2/blob/main/docs/images/Processo%203%20-%20Avaliação%20Diagrama.png)


#### Detalhamento das atividades


**Pesquisar Jogo**

![pesquisar-jogo-wireframe](https://github.com/user-attachments/assets/4ba80acd-ca9c-400f-a5ba-6c7f9e48d16f)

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


**Avaliar Jogo**

![tela-avaliacao](https://github.com/user-attachments/assets/27ce4f98-b3c3-4127-992d-fee24d4b95be)
![avaliacao-wireframe](https://github.com/user-attachments/assets/61b35618-f73c-40d5-b362-c0aa081d3d79)

| **Campo**           | **Tipo**            | **Restrições**                        | **Valor default** |
| ---                 | ---                 | ---                                   | ---               |
| Avatar do Usuário   | Imagem              | Formato JPG, PNG                      |           -       |
| Nome do Usuário     | Caixa de Texto      | Obrigatório                           | Usuário           |
| Comentário          | Área de Texto       | Opcional, máximo de 1000 caracteres   | Usuário           |
| Notas               | Seleção única       | 1 a 5                                 | -           |

| **Comandos**  |  **Destino**                           | **Tipo**        |
| ---           | ---                                    | ---             |
| Publicar      | Envia os dados para o servidor/sistema | Botão           |
| Avalie        | Abre o formulário de avaliação         |  Botão          |

