let botao = document.getElementById("trocar");
let titulo = document.getElementById("titulo");

botao.addEventListener("click", function() {
  titulo.style.color = "blue";
  titulo.textContent = "Você confirmou presença!";
});


