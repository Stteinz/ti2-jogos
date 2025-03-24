### 3.3.1 Processo 1 – Gerenciamento de Usuários 

Automatização de Verificação de Dados: Implementação de um sistema de validação automática para verificar se o e-mail informado já está cadastrado, evitando retrabalho para o usuário.

Melhoria na Experiência do Usuário: Exibir mensagens de erro claras e sugestões para correção de campos inválidos.

Melhoria na Acessibilidade: Garantir que o processo de cadastro seja totalmente acessível, incluindo suporte para leitores de tela, alto contraste e navegação por teclado.

Suporte a Múltiplos Idiomas: Disponibilizar o cadastro em diferentes idiomas para atender a um público global


![Cadastro Usuario Diagrama](https://github.com/user-attachments/assets/5d561369-77c2-4c27-ad28-839266e4fe6a)





#### Detalhamento das atividades


_**Logar Usuário**_

_* **Descrição:** O usuário insere seu e-mail e senha na tela de login para acessar o site de jogos_

_* **Resposável:** Usuário_

_* **Entrada:** E-mail e senha._

_* **Saída:** Login realizado, acesso do site concedido._

_* **Regras de Negócio:**_ 
_1. O e-mail deve estar cadastrado._
_2. A senha deve coincidir com a senha cadastrada._




| **Campo**                               | **Tipo**         | **Restrições**                  | **Valor default**       |
| ---                                     | ---              | ---                             | ---                     |
| Email                                   | Caixa de Texto   | Obrigatório, formato de e-mail  | "Insira seu nickname..."|
| Senha                                   | Caixa de Texto   | Mínimo de 8 caracteres          | "Insira a senha..."     |
| Login com Google                        | Link             |               -                 |             -           |
| Não possui cadastro? Cadastre-se agora! | Link             |                                 |             –           |

| **Comandos**                            |  **Destino**                               | **Tipo**   |
| ---                                     | ---                                        | ---        |
| Entrar                                  | Acessar a tela de inicio                   | Default    |
| Login com Google                        | Processo de autenticação via API do Google |  Link      |
| Não possui cadastro? Cadastre-se agora! | Redireciona para a tela de Cadastro        |  Link      |

![login-wireframe](https://github.com/user-attachments/assets/8d13dacd-2c47-44cb-b29d-cd3c36c1d5c3)




| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel  ) |
| ***Exemplo:***       |                                |                   |
| entrar               | Fim do Processo 1              | default           |
| cadastrar            | Início do proceso de cadastro  |                   |



**Nome da atividade 2**

![wireframe-cadastro](https://github.com/user-attachments/assets/7f7de6d0-199e-4a9b-8e86-6408911ab25d)

_**Cadastrar Usuário**_

_* **Descrição:** O usuário informa seus dados para criar uma conta no o site de jogos_

_* **Resposável:** Usuário_

_* **Entrada:** E-mail e senha._

_* **Saída:** Cadastro do usuário realizado, conta criada._

_* **Regras de Negócio:**_ 
_1. O e-mail não pode estar cadastrado anteriormente._
_2. A senha deve ter pelo menos 8 caracteres._

![wireframe-editar-perfil](https://github.com/user-attachments/assets/c0ededa2-83e2-4d2c-9c0a-373e5e69e341)


| **Campo**                           | **Tipo**         | **Restrições**                 | **Valor default**        |
| ---                                 | ---              | ---                            | ---                      |
| Nickname                            | Caixa de Texto   | Obrigatório, único             | "Insira seu nickname..." |
| Email                               | Caixa de Texto   | Obrigatório, formato de e-mail | "Insira seu email..."    |
| Senha                               | Caixa de Texto   | Obrigatório, formato de e-mail | "Insira seu senha..."    |
| Cadastrar-se com Google             | Link             | Opcional                       |                          |
| Já possui cadastro? Faça login aqui | Link             | Opcional                       |                          |


| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| [Nome do botão/link] | Atividade/processo de destino  | (default/cancel/  ) |
|                      |                                |                   |
