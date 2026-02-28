// quiz.js

const perguntas = [
  {
    texto: "Qual o aniversário de Juliano?",
    opcoes: ["26/09", "12/04", "31/01", "29/09"],
    correta: 0
  },
  {
    texto: "Qual o nome completo de Juliano?",
    opcoes: ["Juliano Marques de Morais", "Juliano da Silva Olveira", "São Juliano", "Juliano"],
    correta: 0
  },
  {
    texto: "Qual o nome da mãe de Juliano?",
    opcoes: ["Rosa", "Juliana", "Renata", "Marinalva"],
    correta: 1
  },
  {
    texto: "Qual o número favorito de Juliano?",
    opcoes: ["13", "24", "69", "67"],
    troll: true // clique no número da pergunta para acertar
  },
  {
    texto: "Qual curso Juliano faz?",
    opcoes: ["Sexologia", "Eng. da Computação", "Eng Elétrica", "Medicina"],
    correta: 2
  },
  {
    texto: "Qual o número dessa pergunta?",
    opcoes: ["5", "6", "7", "não sei"],
    correta: 1,
    ocultarNumero: true
  },
  {
    texto: "Quem é o pai de Juliano?",
    opcoes: ["Ted", "Guilherme Maia", "Glaucio", "Thallys"],
    correta: 0
  }
];

let perguntaAtual = 0;

function iniciarJogo() {
  document.getElementById("menu").style.display = "none";
  document.getElementById("creditos").style.display = "none";
  document.getElementById("jogo").style.display = "block";

  // TRILHA SONORA
  const audio = document.getElementById("audio");
  audio.volume = 0.4;      // ajustar volume
  audio.loop = true;        // repetir música
  audio.play().catch(err => console.log("Erro ao tocar áudio:", err));

  mostrarPergunta();
}

function mostrarCreditos() {
  document.getElementById("menu").style.display = "none";
  document.getElementById("creditos").style.display = "block";
}

function voltarMenu() {
  document.getElementById("menu").style.display = "block";
  document.getElementById("creditos").style.display = "none";
  document.getElementById("jogo").style.display = "none";

  // pausa a música
  const audio = document.getElementById("audio");
  audio.pause();
  audio.currentTime = 0;
}

function mostrarPergunta() {
  const pergunta = perguntas[perguntaAtual];
  const numeroElemento = document.getElementById("numeroPergunta");

  // Número da pergunta
  if (pergunta.ocultarNumero) {
    numeroElemento.style.display = "none";
    numeroElemento.onclick = null;
  } else {
    numeroElemento.style.display = "inline-block";
    numeroElemento.innerText = perguntaAtual + 1;

    if (pergunta.troll) {
      numeroElemento.style.cursor = "pointer";
      numeroElemento.onclick = () => verificarResposta(true); // clique no número = acertou
    } else {
      numeroElemento.style.cursor = "default";
      numeroElemento.onclick = null;
    }
  }

  // Texto da pergunta
  document.getElementById("pergunta").innerText = pergunta.texto;

  // Opções
  const opcoesDiv = document.getElementById("opcoes");
  opcoesDiv.innerHTML = "";
  pergunta.opcoes.forEach((opcao, indice) => {
    const botao = document.createElement("button");
    botao.innerText = opcao;
    botao.onclick = () => verificarResposta(indice);
    opcoesDiv.appendChild(botao);
  });

  document.getElementById("mensagem").innerText = "";
}

function verificarResposta(resposta) {
  const pergunta = perguntas[perguntaAtual];
  let acertou = false;

  if (pergunta.troll && resposta === true) {
    acertou = true;
  } else if (!pergunta.troll && resposta === pergunta.correta) {
    acertou = true;
  }

  if (acertou) {
    document.getElementById("mensagem").innerText = "Acertou 😎";
    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
      setTimeout(mostrarPergunta, 1000);
    } else {
      document.getElementById("pergunta").innerText = "Você venceu!";
      document.getElementById("opcoes").innerHTML = "";
      document.getElementById("numeroPergunta").style.display = "none";
      mostrarImagensFinais();
    }
  } else {
    document.getElementById("mensagem").innerText = "Errou 😢";
    setTimeout(() => {
      document.getElementById("jogo").style.display = "none";
      document.getElementById("menu").style.display = "block";
      perguntaAtual = 0;

      // pausa a música
      const audio = document.getElementById("audio");
      audio.pause();
      audio.currentTime = 0;
    }, 1000);
  }
function mostrarImagensFinais() {
  const imagens = document.querySelectorAll(".imagemFinal");
  imagens.forEach(img => img.style.display = "block");
}
}

