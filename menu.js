function iniciarJogo() {
  document.getElementById("menu").style.display = "none";
  document.getElementById("creditos").style.display = "none";
  document.getElementById("jogo").style.display = "block";

  perguntaAtual = 0;
  mostrarPergunta();
}

function mostrarCreditos() {
  document.getElementById("menu").style.display = "none";
  document.getElementById("creditos").style.display = "block";
}

function voltarMenu() {
  document.getElementById("creditos").style.display = "none";
  document.getElementById("jogo").style.display = "none";
  document.getElementById("menu").style.display = "block";
}