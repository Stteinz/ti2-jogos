### 3.3.1 Processo 1 – Cadastro de Usuários 

Automatização de Verificação de Dados: Implementação de um sistema de validação automática para verificar se o e-mail informado já está cadastrado, evitando retrabalho para o usuário.

Melhoria na Experiência do Usuário: Exibir mensagens de erro claras e sugestões para correção de campos inválidos.

Melhoria na Acessibilidade: Garantir que o processo de cadastro seja totalmente acessível, incluindo suporte para leitores de tela, alto contraste e navegação por teclado.

Suporte a Múltiplos Idiomas: Disponibilizar o cadastro em diferentes idiomas para atender a um público global

![Modelagem Cadastro de Usuario - Sistema de Jogos - TI2](https://github.com/user-attachments/assets/e2ebc41f-a5c2-4ee7-a6c5-d83a642b8f32)


#### Detalhamento das atividades

_Descreva aqui cada uma das propriedades das atividades do processo 1. 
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


**Nome da atividade 1**

![login-wireframe](https://github.com/user-attachments/assets/8d13dacd-2c47-44cb-b29d-cd3c36c1d5c3)


| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
| ***Exemplo:***  |                  |                |                   |
| login           | Caixa de Texto   | formato de e-mail |                |
| senha           | Caixa de Texto   | mínimo de 8 caracteres |           |

![wireframe-cadastro](https://github.com/user-attachments/assets/7f7de6d0-199e-4a9b-8e86-6408911ab25d)


| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel  ) |
| ***Exemplo:***       |                                |                   |
| entrar               | Fim do Processo 1              | default           |
| cadastrar            | Início do proceso de cadastro  |                   |


**Nome da atividade 2**

![wireframe-editar-perfil](https://github.com/user-attachments/assets/c0ededa2-83e2-4d2c-9c0a-373e5e69e341)


| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| [Nome do campo] | [tipo de dados]  |                |                   |
|                 |                  |                |                   |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |
