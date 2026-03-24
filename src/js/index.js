const avancar = document.getElementById('btn-avancar');
const voltar = document.getElementById('btn-voltar');
const cartoes = document.querySelectorAll('.cartao');
let cartaoAtual = 0;

function esconder() {
    const cartaoSelecionado = document.querySelector(".selected");
    cartaoSelecionado.classList.remove("selected");
};
function mostrar() {
    cartoes[cartaoAtual].classList.add("selected");
};

cartoes.forEach(cartao => {
    cartao.addEventListener("click", function () {
        const cartaVirada = cartao.querySelector(".virada");
        cartao.classList.toggle("virar");
        cartaVirada.classList.toggle("fundo")
        const descricao = cartao.querySelector(".description");
        descricao.classList.toggle("esconder");
    });
});

avancar.addEventListener("click", function () {
    if (cartaoAtual === cartoes.length - 1) return;
    esconder();
    cartaoAtual++;
    mostrar();
});

voltar.addEventListener("click", function () {
    if (cartaoAtual === 0) return;
    esconder();
    cartaoAtual--;
    mostrar();
});