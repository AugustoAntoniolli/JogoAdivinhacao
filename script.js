// Variáveis Globais 
let numerosecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 10;

// Selecionando Elementos 
const inputChute = document.getElementById("input-chute");
const botaoChutar = document.getElementById("botao-chutar");
const mensagem = document.getElementById("mensagem");
const tentativasTexto = document.getElementById("tentativas");
const botaoReiniciar = document.getElementById("botao-reiniciar");

// Função para Verificar o Palpite 
botaoChutar.addEventListener("click", function () {
    const palpite = Number(inputChute.value);

    if (palpite < 1 || palpite > 100 || isNaN(palpite)) {
        mensagem.textContent = "Por favor, insira um número entre 1 e 100.";
        mensagem.className = "";
        return;
    }
    tentativasRestantes--;
    tentativasTexto.textContent = tentativasRestantes;

    if (palpite === numerosecreto) {
        mensagem.textContent = "Parabéns! você acertou o númerol";
        mensagem.className = "vitoria";
        finalizarJogo();
    } else if (tentativasRestantes === 0) {
        mensagem.textContent = "Você perdeul o número era ${numerosecreto}.'";
        mensagem.className = "derrota";
        finalizarJogo();
    } else if (palpite < numerosecreto) {
        mensagem.textContent = "Tente um número maior.";
        mensagem.className = "";
    } else {
        mensagem.textContent = "Tente um número menor.";
        mensagem.className = "";
    }
    inputChute.value = "";
});

// Função para Finalizar o Jogo 
function finalizarJogo() {
    inputChute.disabled = true;
    botaochutar.disabled = true;
    botaoReiniciar.classList.remove("oculto");
}
// Função para Reiniciar o Jogo 
botaoReiniciar.addEventListener("click", function () {
    numerosecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = 10;
    inputChute.disabled = false;
    botaochutar.disabled = false;
    botaoReiniciar.classList.add("oculto");
    mensagem.textContent = "";
    mensagem.className = "";
    tentativasTexto.textContent = tentativasRestantes;
    inputChute.value = "";
});