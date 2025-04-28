const btn1 = document.getElementById("btnComentario");
const btn2 = document.getElementById("btnAvaliacao");
const div1 = document.getElementById("comentario");
const div2 = document.getElementById("avaliacao");

btn1.addEventListener("click", () => {
      div1.style.display = "block"; // Mostra a primeira div
      div2.style.display = "none"; // Oculta a segunda div
      btn2.style.backgroundColor = "#17153B";
      btn1.style.backgroundColor = "#433D8B";
    });

btn2.addEventListener("click", () => {
      div2.style.display = "block"; // Mostra a segunda div
      div1.style.display = "none"; // Oculta a primeira div
      btn1.style.backgroundColor = "#17153B";
      btn2.style.backgroundColor = "#433D8B";
    });

document.getElementById("estrelafavorita").addEventListener("click", function() {
      this.classList.toggle("bi-star");
      this.classList.toggle("bi-star-fill");
  });
