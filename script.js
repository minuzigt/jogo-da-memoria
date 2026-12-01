let nomeJogador = "Minuzi";

console.log(nomeJogador);

let pontos = 0;

let tentativas = 0;

let contadorTentativas = document.getElementById("tentativas");

let primeiraCarta = null;

let segundaCarta = null;

let paresEncontrados = 0;

let placar = document.getElementById("pontuacao");

let mensagem = document.getElementById("mensagem");

let botaoReiniciar = document.getElementById("reiniciar");

let tabuleiro = document.querySelector(".tabuleiro");

let imagens = [
    "gato1.jpg",
    "gato2.jpg",
    "gato3.jpg",
    "gato4.jpg",
    "gato5.jpg",
    "gato6.jpg",
    "gato1.jpg",
    "gato2.jpg",
    "gato3.jpg",
    "gato4.jpg",
    "gato5.jpg",
    "gato6.jpg"
];

imagens.sort(() => Math.random() - 0.5);

for (let i = 0; i < 12; i++) {
    let carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.imagem = imagens[i];
    carta.textContent = "?";
    carta.addEventListener("click", function() {
        if (carta.classList.contains("encontrada")) {
    return;
}
        if (segundaCarta !== null) {
            return;
        }

if (primeiraCarta === null) {
    primeiraCarta = carta;
} else {
    if (carta === primeiraCarta) {
        return;
    }

    segundaCarta = carta;

    if (primeiraCarta.dataset.imagem === segundaCarta.dataset.imagem) {
        paresEncontrados++;
        adicionarPonto();

        primeiraCarta.classList.add("encontrada");
        segundaCarta.classList.add("encontrada");

        if (paresEncontrados === 6) {
            mensagem.textContent = "😼HEHE, PARECE QUE VOCÊ ENCONTROU TODOS OS MIAU MIAU😼";
            botaoReiniciar.style.display = "block";
        }

        primeiraCarta = null;
        segundaCarta = null;

    } else {
        tentativas++;
        contadorTentativas.textContent = tentativas;

        setTimeout(function() {
            primeiraCarta.style.backgroundImage = "none";
            segundaCarta.style.backgroundImage = "none";

            primeiraCarta.textContent = "?";
            segundaCarta.textContent = "?";

            primeiraCarta = null;
            segundaCarta = null;
        }, 1000);
    }
} 

            carta.style.backgroundImage = `url('imagens/${carta.dataset.imagem}')`;
            carta.textContent = "";
            carta.classList.add("revelando");

            carta.addEventListener("animationend", function() {
            carta.classList.remove("revelando");
  }, { once: true });
        console.log(carta.className);
    });

    tabuleiro.appendChild(carta);
}
mostrarPontos(pontos);

function mostrarPontos(numero) {
    placar.textContent = numero; 
}

function adicionarPonto() {
    pontos = pontos + 1; 
    mostrarPontos(pontos);
}

mostrarPontos(pontos);

botaoReiniciar.addEventListener("click", function() {
    location.reload();
});