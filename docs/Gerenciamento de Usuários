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

![login-usuario-ti2](https://github.com/user-attachments/assets/095a91c7-91ab-40a8-a0f6-5a138a9a11ba)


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

![cadastro-usuario-ti2](https://github.com/user-attachments/assets/1a5d80ea-7bef-4095-a975-3d299ef9720e)



| **Campo**                           | **Tipo**         | **Restrições**                 | **Valor default**        |
| ---                                 | ---              | ---                            | ---                      |
| Nickname                            | Caixa de Texto   | Obrigatório, único             | "Insira seu nickname..." |
| Email                               | Caixa de Texto   | Obrigatório, formato de e-mail | "Insira seu email..."    |
| Senha                               | Caixa de Texto   | Obrigatório, formato de e-mail | "Insira seu senha..."    |
| Já possui cadastro? Faça login aqui | Link             | Opcional                       |                          |


| **Comandos**                     |  **Destino**                                                      | **Tipo**              |
| ---                              | ---                                                               | ---                   |
| Salvar                           | Salva e Cadastra o usuário, redirecionando para a tela de início  | Default               |
| Já possui uma conta? Faça login! | Redireciona para a tela de Login                                  | Link                  |



_**3. Editar Perfil**_


_* **Descrição:** Permite ao usuário modificar suas informações cadastrais, como nickname e e-mail, além de alterar sua foto de perfil. O usuário também pode optar por excluir sua conta._

_* **Resposável:** Usuário_

_* **Entrada:** Foto de perfil, Nickname, E-mail e Botão "Excluir Conta"._

_* **Saída:** Perfil atualizado com os novos dados inseridos ou a confirmação de exclusão do perfil._

_* **Regras de Negócio:**_ 
_1. O e-mail deve ser válido e único no sistema_
_2. A exclusão da conta deve solicitar uma confirmação antes de ser realizada._

![editar-perfil-ti2](https://github.com/user-attachments/assets/968247f9-4931-4e31-a8b9-beb2ed30be58)


| **Campo**             | **Tipo**         | **Restrições**                                 | **Valor default**        |
| ---                   | ---              | ---                                            | ---                      |
| Foto de perfil        | Imagem           | Opcional, formato de JPG/PNG                   | Editar foto              |
| Nickname              | Caixa de Texto   | Obrigatório, único                             | "Nickname"               |
| Email                 | Caixa de Texto   | Obrigatório, formato de e-mail                 | Email@email.com          |
| Botão "Excluir conta" | Botão            | Requer confirmação do usuário antes de excluir |            -             |

| **Comandos**      |  **Destino**                                               | **Tipo**              |
| ---               | ---                                                        | ---                   |
| Editar foto       | Permite o usuário selecionar e atualizar a foto de perfil  | Default               |
| Salvar alterações | Permite o usuário selecionar e atualizar a foto de perfil  | Default               |
| Excluir conta     | Aciona o processo de exclusão da conta do usuário          | Cancel                |
