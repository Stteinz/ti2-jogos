const btn1 = document.getElementById("btnComentario");
const btn2 = document.getElementById("btnAvaliacao");
const div1 = document.getElementById("comentario");
const div2 = document.getElementById("avaliacao");

btn1?.addEventListener("click", () => {
  div1.style.display = "block";
  div2.style.display = "none";
  btn2.style.backgroundColor = "#17153B";
  btn1.style.backgroundColor = "#433D8B";
});

btn2?.addEventListener("click", () => {
  div2.style.display = "block";
  div1.style.display = "none";
  btn1.style.backgroundColor = "#17153B";
  btn2.style.backgroundColor = "#433D8B";
});

// Obter o ID do jogo da URL
const urlParams = new URLSearchParams(window.location.search);
const gameId = urlParams.get('id');
const API_KEY = '72bac0e41e5d40c89befbbec1595c7a3';

// Elementos principais da página
const gameContainer = document.querySelector('.principal');

// Função para carregar os detalhes do jogo
async function loadGameDetails() {
  if (!gameId) {
    gameContainer.innerHTML = '<div class="error">Jogo não especificado</div>';
    return;
  }

  try {
    gameContainer.innerHTML = '<div class="loading">Carregando informações do jogo...</div>';

    const response = await fetch(`https://api.rawg.io/api/games/${gameId}?key=${API_KEY}`);

    if (!response.ok) {
      throw new Error('Jogo não encontrado');
    }

    const game = await response.json();
    displayGameDetails(game);

  } catch (error) {
    gameContainer.innerHTML = `<div class="error">${error.message}</div>`;
    console.error('Erro ao carregar jogo:', error);
  }
}

// Função para exibir os detalhes do jogo
function displayGameDetails(game) {
  const imageUrl = game.background_image || '../IMGS/2OoDpNiOXDg904TSNKTBZtzsgYWvezn55y0oNAXKOGQ.webp';
  const platforms = game.platforms ? game.platforms.map(p => p.platform.name).join(', ') : 'Plataforma não especificada';
  const rating = game.rating ? game.rating.toFixed(1) : 'N/A';
  const genres = game.genres ? game.genres.map(g => g.name).join(', ') : '';
  const description = game.description_raw || 'Descrição não disponível.';

  gameContainer.innerHTML = `
    <h1 class="d-block mx-auto mb-3" style="text-align: center;">${game.name}</h1>
    <div id="carouselExampleIndicators" class="carousel slide mb-5" style="height: auto;">
      <div class="carousel-inner">
        <div class="carousel-item active">
          <img src="${imageUrl}" class="d-block w-75 mx-auto" style="height: auto;" alt="${game.name}" 
               onerror="this.src='../IMGS/2OoDpNiOXDg904TSNKTBZtzsgYWvezn55y0oNAXKOGQ.webp'">
        </div>
      </div>
    </div>
    <div class="d-flex mx-4">
      <p class="nota">${rating} <i class="bi bi-star-fill"></i></p>
      ${genres.split(', ').map(genre => `<p class="tag">${genre}</p>`).join('')}
      <p class="tag">${platforms}</p>
      <i class="bi bi-star fs-4 ms-auto" id="estrelafavorita" style="color: goldenrod;"></i>
    </div>
    <h1 class="mt-3">Descrição</h1>
    <p>${description}</p>

    <h1>Comentários e avaliações</h1>
    <button class="btn btn-outline-none abaComentario" id="btnComentario" type="button">Comentários</button>
    <button class="btn btn-outline-none abaComentario" style="background-color: #17153B;" id="btnAvaliacao" type="button">Avaliações</button>

    <div class="abaComentario rounded-3 mt-2" id="comentario">
      <div class="comentario p-3">
        <img style="width: 50px; height: auto;" src="../IMGS/account_14268099.png"> 
        <form class="d-inline" role="search">
          <input class="form-control me-2 d-inline textoComentario" style="width: 75%;" type="search" placeholder="Escreva seu comentário..." aria-label="Search">
          <button class="btn btn-outline-none textoComentario" type="submit">Postar</button>
        </form>
      </div>
    </div>

    <div class="abaComentario rounded-3 mt-2" style="display: none;" id="avaliacao">
      <div class="comentario p-3">
        <button class="btn btn-outline-none textoComentario btnavalie mx-auto" type="button" data-bs-toggle="modal" data-bs-target="#exampleModal">Avalie!</button>
      </div>
    </div>
  `;

  // Botões de comentário e avaliação
  document.getElementById('btnComentario')?.addEventListener('click', function () {
    document.getElementById('comentario').style.display = 'block';
    document.getElementById('avaliacao').style.display = 'none';
    this.style.backgroundColor = '#775b9b';
    document.getElementById('btnAvaliacao').style.backgroundColor = '#17153B';
  });

  document.getElementById('btnAvaliacao')?.addEventListener('click', function () {
    document.getElementById('comentario').style.display = 'none';
    document.getElementById('avaliacao').style.display = 'block';
    this.style.backgroundColor = '#775b9b';
    document.getElementById('btnComentario').style.backgroundColor = '#17153B';
  });

  // Evento de favorito
  document.getElementById("estrelafavorita")?.addEventListener("click", function () {
    this.classList.toggle("bi-star");
    this.classList.toggle("bi-star-fill");
  });

  // Função favoritar e desfavoritar
  document.getElementById("estrelafavorita").addEventListener("click", async function () {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
    const usuarioId = usuarioLogado?.id;

    if (!usuarioId) {
        console.error("Usuário não encontrado.");
        return;
    }

    try {
        // Busca os favoritos do usuário
        const responseVerificacao = await fetch(`http://localhost:8080/favoritos/usuario/${usuarioId}`);

        if (!responseVerificacao.ok) {
            console.error("Erro ao verificar favoritos.");
            return;
        }

        // **Garante que favoritos seja inicializado corretamente**
        let favoritos = [];
        try {
            favoritos = await responseVerificacao.json();
        } catch (error) {
            console.error("Erro ao processar resposta JSON:", error);
            return;
        }

        // Adicionando logs para depuração
        console.log("Usuário ID:", usuarioId);
        console.log("Jogo ID:", gameId);
        console.log("Favoritos recebidos:", favoritos);

        // **Verificação mais segura do favorito existente**
        const favoritoExistente = favoritos.find(fav => Number(fav.jogoId) === Number(gameId));

        console.log("Favorito existente encontrado:", favoritoExistente);

        if (favoritoExistente) {
            // Se o jogo já está favoritado, exclui dos favoritos pelo ID correto
            const responseDelete = await fetch(`http://localhost:8080/favoritos/${favoritoExistente.id}`, {
                method: "DELETE"
            });

            if (responseDelete.ok) {
                console.log("Jogo removido dos favoritos!");
                // Alterna o ícone para estrela vazia
                this.classList.add("bi-star");
                this.classList.remove("bi-star-fill");
            } else {
                console.error("Erro ao desfavoritar o jogo.");
            }
        } else {
            // Se não está favoritado, adiciona aos favoritos
            const favorito = {
                jogoId: gameId,
                usuarioId: usuarioId
            };

            const responsePost = await fetch("http://localhost:8080/favoritos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(favorito)
            });

            if (responsePost.ok) {
                console.log("Jogo favoritado com sucesso!");
                // Alterna o ícone para estrela preenchida
                this.classList.remove("bi-star");
                this.classList.add("bi-star-fill");
            } else {
                console.error("Erro ao favoritar o jogo.");
            }
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
    }
  });

  // Comentário
  const comentarioForm = document.querySelector('#comentario form');
  const inputComentario = comentarioForm.querySelector('input[type="search"]');

  comentarioForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const conteudo = inputComentario.value.trim();
    const jogoIdRawg = gameId;

    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
    const usuarioId = usuarioLogado?.id;

    if (!conteudo || !usuarioId || !jogoIdRawg) {
      alert('Você precisa estar logado e preencher o comentário.');
      return;
    }

    const novoComentario = {
      conteudo: conteudo,
      jogoIdRawg: parseInt(jogoIdRawg),
      usuario: {
        id: parseInt(usuarioId)
      }
    };

    try {
      const response = await fetch('http://localhost:8080/comentarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoComentario)
      });

      if (!response.ok) throw new Error('Erro ao publicar comentário.');

      const comentarioSalvo = await response.json();
      console.log('Comentário salvo:', comentarioSalvo);

      inputComentario.value = '';
      alert('Comentário publicado com sucesso!');
    } catch (error) {
      console.error('Erro:', error);
      alert('Não foi possível publicar o comentário.');
    }
  });
}

async function loadGameComments() {
  const comentarioDiv = document.getElementById("comentario");

  if (!comentarioDiv) {
    console.error("Elemento 'comentario' não encontrado.");
    return;
  }

  // Remove comentários anteriores (para evitar duplicações)
  const comentariosExistentes = comentarioDiv.querySelectorAll(".comentario-usuario");
  comentariosExistentes.forEach(el => el.remove());

  try {
    const response = await fetch(`http://localhost:8080/comentarios/jogo/${gameId}`);

    if (!response.ok) {
      throw new Error("Erro ao carregar comentários.");
    }

    const comentarios = await response.json();

    if (comentarios.length === 0) {
      const semComentarios = document.createElement("p");
      semComentarios.textContent = "Ainda não há comentários para este jogo.";
      semComentarios.classList.add("comentario-usuario", "text-muted", "ms-3", "mt-2");
      comentarioDiv.appendChild(semComentarios);
      return;
    }

    comentarios.forEach(comentario => {
      const divComentario = document.createElement("div");
      divComentario.classList.add("comentario", "comentario-usuario", "p-3", "d-flex", "align-items-start");

      const imgUsuario = document.createElement("img");
      imgUsuario.src = "../IMGS/account_14268099.png";
      imgUsuario.style.width = "50px";
      imgUsuario.style.height = "auto";
      imgUsuario.alt = "Usuário";

      const infoDiv = document.createElement("div");
      infoDiv.classList.add("ms-3");

      const nomeUsuario = comentario.usuario?.nome || "Anônimo";
      const pNome = document.createElement("strong");
      pNome.textContent = nomeUsuario;

      const pTexto = document.createElement("p");
      pTexto.classList.add("mb-0");
      pTexto.textContent = comentario.conteudo;

      infoDiv.appendChild(pNome);
      infoDiv.appendChild(pTexto);

      divComentario.appendChild(imgUsuario);
      divComentario.appendChild(infoDiv);

      comentarioDiv.appendChild(divComentario);
    });

  } catch (error) {
    console.error("Erro ao buscar comentários:", error);
    const erroComentario = document.createElement("p");
    erroComentario.textContent = "Erro ao carregar os comentários.";
    erroComentario.classList.add("comentario-usuario", "text-danger", "ms-3", "mt-2");
    comentarioDiv.appendChild(erroComentario);
  }
}


// Chamar a função ao carregar a página
document.addEventListener("DOMContentLoaded", async () => {
  await loadGameDetails(); // Carregar detalhes do jogo primeiro
  await loadGameComments();

  document.addEventListener('DOMContentLoaded', function () {
    const userNameSpan = document.getElementById('userName');
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));

    if (usuarioLogado && usuarioLogado.nome) {
      userNameSpan.textContent = usuarioLogado.nome;
    } else {
      userNameSpan.textContent = 'Usuário';
    }
  });


});
;

document.addEventListener("DOMContentLoaded", async () => {
  const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado'));
  const usuarioId = usuarioLogado?.id;

  if (!usuarioId) {
      console.error("Usuário não encontrado.");
      return;
  }

  try {
      // Faz uma requisição para verificar se o jogo está favoritado pelo usuário
      const responseVerificacao = await fetch(`http://localhost:8080/favoritos/usuario/${usuarioId}`);

      if (!responseVerificacao.ok) {
          console.error("Erro ao verificar favoritos.");
          return;
      }

      // Garante que favoritos seja inicializado corretamente
      let favoritos = [];
      try {
          favoritos = await responseVerificacao.json();
      } catch (error) {
          console.error("Erro ao processar resposta JSON:", error);
          return;
      }

      // Adicionando logs para depuração
      console.log("Usuário ID:", usuarioId);
      console.log("Jogo ID:", gameId);
      console.log("Favoritos recebidos:", favoritos);

      // Verificação mais segura do favorito existente
      const favoritoExistente = favoritos.find(fav => Number(fav.jogoId) === Number(gameId));

      console.log("Favorito existente encontrado:", favoritoExistente);

      if (favoritoExistente) {
          // Se o jogo já está favoritado, altera o ícone para estrela preenchida
          const estrela = document.getElementById("estrelafavorita");
          if (estrela) {
              estrela.classList.remove("bi-star");
              estrela.classList.add("bi-star-fill");
          }
      }
  } catch (error) {
      console.error("Erro na requisição:", error);
  }
});

});
;


