### 3.3.1 Processo 1 – Gerenciamento de Usuários 

Automatização de Verificação de Dados: Implementação de um sistema de validação automática para verificar se o e-mail informado já está cadastrado, evitando retrabalho para o usuário.

Melhoria na Experiência do Usuário: Exibir mensagens de erro claras e sugestões para correção de campos inválidos.

Melhoria na Acessibilidade: Garantir que o processo de cadastro seja totalmente acessível, incluindo suporte para leitores de tela, alto contraste e navegação por teclado.

Suporte a Múltiplos Idiomas: Disponibilizar o cadastro em diferentes idiomas para atender a um público global


![Cadastro Usuario Diagrama](https://github.com/user-attachments/assets/5d561369-77c2-4c27-ad28-839266e4fe6a)



#### Detalhamento das atividades


_**1. Logar Usuário**_


_* **Descrição:** O usuário insere seu e-mail e senha na tela de login para acessar o site de jogos_

_* **Resposável:** Usuário_

_* **Entrada:** E-mail e senha._

_* **Saída:** Login realizado, acesso do site concedido._

_* **Regras de Negócio:**_ 
_1. O e-mail deve estar cadastrado._
_2. A senha deve coincidir com a senha cadastrada._

![login-wireframe](https://github.com/user-attachments/assets/8d13dacd-2c47-44cb-b29d-cd3c36c1d5c3)

| **Campo**                               | **Tipo**         | **Restrições**                     | **Valor default**       |
| ---                                     | ---              | ---                                | ---                     |
| Email                                   | Caixa de Texto   | Obrigatório, formato de e-mail     | "Insira seu nickname..."|
| Senha                                   | Caixa de Texto   | Obrigatório Mínimo de 8 caracteres | "Insira a senha..."     |
| Não possui cadastro? Cadastre-se agora! | Link             |                                    |             –           |

| **Comandos**                            |  **Destino**                               | **Tipo**   |
| ---                                     | ---                                        | ---        |
| Entrar                                  | Acessar a tela de inicio                   | Default    |
| Não possui cadastro? Cadastre-se agora! | Redireciona para a tela de Cadastro        |  Link      |



_**2. Cadastrar Usuário**_


_* **Descrição:** O usuário informa seus dados para criar uma conta no site de jogos_

_* **Resposável:** Usuário_

_* **Entrada:** Nickname, E-mail e senha._

_* **Saída:** Cadastro do usuário realizado, conta criada._

_* **Regras de Negócio:**_ 
_1. O e-mail não pode estar cadastrado anteriormente._
_2. A senha deve ter pelo menos 8 caracteres._

![wireframe-cadastro](https://github.com/user-attachments/assets/7f7de6d0-199e-4a9b-8e86-6408911ab25d)


| **Campo**                           | **Tipo**         | **Restrições**                 | **Valor default**        |
| ---                                 | ---              | ---                            | ---                      |
| Nickname                            | Caixa de Texto   | Obrigatório, único             | "Insira seu nickname..." |
| Email                               | Caixa de Texto   | Obrigatório, formato de e-mail | "Insira seu email..."    |
| Senha                               | Caixa de Texto   | Obrigatório, formato de e-mail | "Insira seu senha..."    |
| Já possui cadastro? Faça login aqui | Link             | Opcional                       |                          |


| **Comandos**                     |  **Destino**                                            | **Tipo**              |
| ---                              | ---                                                     | ---                   |
| Cadastrar                        | Cadastra o usuário e Redireciona para a tela de início  | Default               |
| Cancelar                         | Redireciona de volta para a tela de Login               | Cancel                |
| Já possui uma conta? Faça login! | Redireciona para a tela de Login                        | Link                  |



_**3. Editar Perfil**_


_* **Descrição:** Permite ao usuário modificar suas informações cadastrais, como nickname e e-mail, além de alterar sua foto de perfil. O usuário também pode optar por excluir sua conta._

_* **Resposável:** Usuário_

_* **Entrada:** Foto de perfil, Nickname, E-mail e Botão "Excluir Conta"._

_* **Saída:** Perfil atualizado com os novos dados inseridos ou a confirmação de exclusão do perfil._

_* **Regras de Negócio:**_ 
_1. O e-mail deve ser válido e único no sistema_
_2. A exclusão da conta deve solicitar uma confirmação antes de ser realizada._

![wireframe-editar-perfil](https://github.com/user-attachments/assets/c0ededa2-83e2-4d2c-9c0a-373e5e69e341)

| **Campo**             | **Tipo**         | **Restrições**                                 | **Valor default**        |
| ---                   | ---              | ---                                            | ---                      |
| Foto de perfil        | Imagem           | Opcional, formato de JPG/PNG                   | Editar foto              |
| Nickname              | Caixa de Texto   | Obrigatório, único                             | "Nickname"               |
| Email                 | Caixa de Texto   | Obrigatório, formato de e-mail                 | Email@email.com          |
| Botão "Excluir conta" | Botão            | Requer confirmação do usuário antes de excluir |            -             |

| **Comandos**  |  **Destino**                                               | **Tipo**              |
| ---           | ---                                                        | ---                   |
| Editar foto   | Permite o usuário selecionar e atualizar a foto de perfil  | Default               |
| Excluir conta | Aciona o processo de exclusão da conta do usuário          | Cancel                |
