# GAME HUB


**Arthur Henrique de Lima Santos, arthur.hls25@gmail.com**

**Gabriel Lacerda Lemos da Silva, gabriellemoslacerda@gmail.com**

**Karen Joilly Araujo Gregorio de Almeida, karen_joilly@hotmail.com**

**Luiz Arthur Costa e Costa, contatocostaecosta2023@gmail.com**

**Paloma Dias de Carvalho, pdcarvalho@sga.pucminas.br**


---

Professores:

**Prof. Eveline Alonso Veloso**

**Prof. Juliana Amaral Baroni de Carvalho**


---

_Curso de Engenharia de Software_

_Instituto de Informática e Ciências Exatas – Pontifícia Universidade Católica de Minas Gerais (PUC MINAS), Belo Horizonte – MG – Brasil_

---

_**Resumo**. O GameHub é uma plataforma desenvolvida para aprimorar a experiência dos usuários no universo dos jogos digitais. O projeto foi estruturado em quatro processos fundamentais: gerenciamento de usuários, sistema de pesquisa, controle de comentários e avaliações, além de um mecanismo de recomendação de jogos. O principal objetivo é proporcionar uma navegação mais personalizada e interativa, facilitando a busca por jogos de interesse e incentivando a participação ativa da comunidade. Como resultado, a plataforma permite ao usuário pesquisar jogos, avaliar, comentar e receber recomendações baseadas em suas preferências._

---


## 1. Introdução

Um projeto de jogos desenvolvido por alunos da PUC Minas que conectam jogadores, facilitando a descoberta de novos jogos e aprimorando a experiência de interação com games.

### 1.1 Contextualização

Os jogos eletrônicos desempenham um papel significativo no entretenimento, atraindo milhões de jogadores ao redor do mundo. De acordo com o Ministério da Cultura [1.1], em 2023, foi relatado que os jogos eletrônicos alcançaram mais de 150 milhões de brasileiros, movimentando anualmente cerca de US$ 2,3 bilhões. Esses números evidenciam o crescente interesse do público por novas experiências interativas e demonstram a relevância do setor na economia criativa. Com a popularização dos jogos digitais, plataformas que possibilitam a avaliação, pesquisa e troca de informações entre jogadores tornaram-se essenciais para facilitar a descoberta de novos jogos e aprimorar a experiência dos usuários.

Nesse contexto, este projeto propõe o desenvolvimento de uma plataforma de jogos voltada para oferecer um ambiente intuitivo e interativo, onde os jogadores possam pesquisar títulos, cadastrar-se e compartilhar avaliações. A proposta busca atender às necessidades do público gamer, proporcionando uma experiência personalizada e acessível, ao mesmo tempo que fomenta a construção de uma comunidade, na troca de informações sobre games._

### 1.2 Problema

O mercado de jogos eletrônicos tem crescido de forma constante nos últimos anos, mas a experiência de descobrir e interagir com novas opções de jogos ainda representa um grande desafio para os jogadores. Muitas vezes, esse processo ocorre por meio de conversas com outros gamers, mas não há uma plataforma centralizada que permita avaliar e interagir com outros jogadores de forma eficiente. Isso dificulta a troca de informações e a construção de uma comunidade colaborativa. Mesmo com tantas opções disponíveis, a avaliação de um jogo pode ser uma tarefa complexa para quem busca novas experiências.

### 1.3 Objetivo geral

Desenvolver uma plataforma informativa voltada para games, que reúna uma vasta gama de jogos, e possibilite os usúarios de opinar, avaliar e discutir sobre seus titulos preferidos.

#### 1.3.1 Objetivos específicos

- Permitir que os usúarios avaliem e descrevam suas experiências com um jogo;
- Permitir que os usúarios pesquisem por jogos e comentem na página de determinado jogo;
- Permitir o cadastro de usúarios;
- Recomendar jogos com base nos interesses do usúario.

### 1.4 Justificativas

Apesar da constante crescente popularidade do nicho de jogos virtuais e videogames, ainda não há um espaço dedicado e pensado para os membros desta comunidade, o que gera uma enorme defasagem na capacidade de se compartilhar e conhecer experiências alheias com o meio dos jogos, além da incapacidade de se divulgar novos títulos do meio de forma orgânica e bem-feita, principalmente para desenvolvedores independentes sem capital para investir em marketing do seu produto.

Visando essas problemáticas idealizamos um site capaz de suprir essa ausência de um meio de comunicação, criando um ambiente no qual qualquer um é capaz de definir seus gostos, ou os descobrir, e conhecer novos jogos e pessoas alinhados a este mesmo gosto. Pois acreditamos que cada comunidade merece seu próprio espaço na internet.

## 2. Participantes do processo

#### 1. **Usuário**
- **Idade:** Acima de 14 anos.
- **Gênero:** Todos os gêneros.
- **Aspectos Culturais:** Interesse em jogos variados.
- **Nível de educação:** Ensino básico ou superior.
- **Papel no Sistema:** Busca informações detalhadas, como análises técnicas, notas da comunidade e vídeos de gameplays, além de compartilhar opiniões e avaliações.

#### 2. **Administrador**
- **Idade:** Acima de 18 anos.
- **Gênero:** Todos os gêneros.
- **Aspectos Culturais:** Responsabilidade e julgamento moral.
- **Educação:** Ensino médio completo ou superior.
- **Papel:** Responsável pela atualização e administração dos comentários.

## 3. Modelagem do processo de negócio

### 3.1. Análise da situação atual

Nosso projeto pretende resolver dois problemas distintos que, no cenário atual da internet, são solucionados por diferentes sistemas. O primeiro deles é a criação de um espaço para avaliação e compartilhamento de experiências com jogos. Atualmente, o principal software que atende a essa necessidade é a Steam, que oferece um sistema de avaliações simples, mas eficaz. Nessa plataforma, cada usuário que compra um jogo pode avaliá-lo como "positivo", "neutro" ou "negativo". Além disso, junto à avaliação e à classificação atribuída pelo avaliador, outros usuários podem visualizar a quantidade de horas jogadas pelo avaliador, tanto no momento da avaliação quanto no presente. Também é possível avaliar as avaliações, marcando-as como "útil" ou "não útil".

O segundo problema fundamental que nosso sistema visa resolver é o de recomendação e criação de um espaço social voltado para jogos, aspectos que não são completamente atendidos por nenhuma plataforma específica. No que diz respeito à recomendação de jogos, a maioria dos jogadores descobre novos títulos por meio do boca a boca, recomendações de outros membros da comunidade, influenciadores ou anúncios pagos em diversas plataformas. Já no que se refere ao espaço social, atualmente são utilizadas redes sociais genéricas, que, apesar de funcionais, não são desenvolvidas especificamente para a comunidade gamer.

Em conclusão, a falta de um espaço digital dedicado especialmente para jogadores é o problema principal da situação atual, que planejamos enfrentar diretamente com nosso sistema, pois a separação do nicho em múltiplos ambientes ao longo da web, além da falta de recursos específicos pensados para esta comunidade, resulta em um cenário insatisfatório.

### 3.2. Descrição geral da proposta de solução

A solução que estamos desenvolvendo propõe unificar avaliações detalhadas de jogos com um espaço social exclusivo para a comunidade gamer. O objetivo é criar um ambiente onde os jogadores possam compartilhar experiências, interagir e descobrir novos títulos de forma eficiente e personalizada.

Diferente das soluções atuais, que fragmentam essas funcionalidades em várias plataformas, nosso sistema oferece:

- Avaliações Aprimoradas: Além de classificações como "positivo", "neutro" ou "negativo", os usuários poderão avaliar aspectos específicos, como jogabilidade, gráficos, enredo e som, proporcionando análises mais detalhadas e úteis.

- Transparência nas Avaliações: Os usuários poderão classificar avaliações como "úteis" ou "não úteis", destacando as opiniões mais relevantes e confiáveis.

- Pesquisa Avançada: Com filtros como gênero, os usuários poderão encontrar jogos de forma rápida e eficiente.

- Comentários e Discussões: Páginas dedicadas a cada jogo permitirão que os usuários compartilhem opiniões, dicas e experiências, criando um espaço dinâmico para interação.

- Sistema de recomendação inteligente: com base no histórico de avaliações, preferências e interações dentro da plataforma, nossa ferramenta sugerirá jogos alinhados aos interesses de cada usuário.

- Perfis Personalizados: O cadastro de usuários permitirá a criação de perfis onde eles poderão gerenciar avaliações, comentários e listas de favoritos, facilitando a interação social.

#### Limites e Desafios da proposta

Nosso projeto surge para superar as limitações das plataformas atuais, que, embora atendam parcialmente às necessidades da comunidade gamer, falham em oferecer uma experiência completa e integrada. Hoje, os jogadores dependem de sistemas fragmentados para avaliações, recomendações e interação social, o que resulta em uma experiência desorganizada e pouco personalizada.

Para enfrentar esses desafios, nossa proposta foi planejada para garantir que cada funcionalidade seja desenvolvida com foco na qualidade e na relevância para o usuário. No entanto, alguns pontos críticos exigem atenção especial: o desenvolvimento de um algoritmo eficiente de recomendação, que garanta sugestões verdadeiramente alinhadas aos interesses de cada usuário, e a implementação de um sistema robusto de moderação de conteúdo, capaz de combater avaliações falsas, spam e discussões tóxicas, mantendo um ambiente saudável e confiável para a comunidade.

### 3.3. Modelagem dos processos

[Gerenciamento de Usuário](P1-Gerenciamento-de-Usuários.md "Detalhamento do Processo 1.")

[Pesquisa e Gerenciamento de Comentário](P2-Pesquisa-e-Gerenciamento-de-Comentários.md "Detalhamento do Processo 2.")

[Avaliação](processo-3-nome-do-processo.md "Detalhamento do Processo 3.")

[Recomendação](processo-4-nome-do-processo.md "Detalhamento do Processo 4.")

## 4. Projeto da solução

_O documento a seguir apresenta o detalhamento do projeto da solução. São apresentadas duas seções que descrevem, respectivamente: modelo relacional e tecnologias._

[Projeto da solução](solution-design.md "Detalhamento do projeto da solução: modelo relacional e tecnologias.")


## 5. Indicadores de desempenho

_O documento a seguir apresenta os indicadores de desempenho dos processos._

[Indicadores de desempenho dos processos](performance-indicators.md)


## 6. Interface do sistema

_A sessão a seguir apresenta a descrição do produto de software desenvolvido._ 

[Documentação da interface do sistema](interface.md)

## 7. Conclusão

_Ao longo do desenvolvimento do projeto GameHub, conseguimos implementar funcionalidades essenciais, como o cadastro de usuários, a pesquisa de jogos, o gerenciamento de comentários e o sistema de avaliação e recomendação. Durante o processo, enfrentamos desafios importantes, principalmente relacionados à integração com o banco de dados e ao aprendizado das tecnologias de backend. No entanto, superamos essas dificuldades com trabalho em equipe, organização do projeto e uma melhor gestão do tempo. Percebemos, na prática, a importância das reuniões para o alinhamento das tarefas e a divisão equilibrada das atividades entre os integrantes. Sem dúvida, concluímos o projeto com mais experiência técnica, amadurecimento profissional e uma visão mais clara sobre a importância da colaboração em equipe._

# REFERÊNCIAS

_Como um projeto de software não requer revisão bibliográfica, a inclusão das referências não é obrigatória. No entanto, caso você deseje incluir referências relacionadas às tecnologias, padrões, ou metodologias que serão usadas no seu trabalho, relacione-as de acordo com a ABNT._

_Verifique no link abaixo como devem ser as referências no padrão ABNT:_

http://portal.pucminas.br/imagedb/documento/DOC_DSC_NOME_ARQUI20160217102425.pdf

**[1.1]** **MINISTÉRIO DA CULTURA.** Setores do MICBR: Jogos eletrônicos atraem mais de 150 milhões de brasileiros. Disponível em: https://www.gov.br/cultura/pt-br/assuntos/noticias/setores-do-micbr-jogos-eletronicos-atraem-mais-de-150-milhoes-de-brasileiros. Acesso em: 17 fev. 2025.

**[1.2]** - _COPPIN, Ben. **Inteligência artificial**. Rio de Janeiro, RJ: LTC, c2010. E-book. ISBN 978-85-216-2936-8._

**[1.3]** - _CORMEN, Thomas H. et al. **Algoritmos: teoria e prática**. Rio de Janeiro, RJ: Elsevier, Campus, c2012. xvi, 926 p. ISBN 9788535236996._

**[1.4]** - _SUTHERLAND, Jeffrey Victor. **Scrum: a arte de fazer o dobro do trabalho na metade do tempo**. 2. ed. rev. São Paulo, SP: Leya, 2016. 236, [4] p. ISBN 9788544104514._

**[1.5]** - _RUSSELL, Stuart J.; NORVIG, Peter. **Inteligência artificial**. Rio de Janeiro: Elsevier, c2013. xxi, 988 p. ISBN 9788535237016._



# APÊNDICES


_Atualizar os links e adicionar novos links para que a estrutura do código esteja corretamente documentada._


## Apêndice A - Código fonte

[Código do front-end](../src/front) -- repositório do código do front-end

[Código do back-end](../src/back)  -- repositório do código do back-end


## Apêndice B - Apresentação final


[Slides da apresentação final](presentations/)


[Vídeo da apresentação final](video/)






