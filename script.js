/*
    JAVASCRIPT nao e java
     variavel e um recipiente de informacao(ou uma caixa onde voce guarda algo)
*/
let imagem = document.querySelector('.cop-big')
let fundo = document.querySelector('.circulo')


function trocaImagem(endereco) {
    imagem.src= endereco
}

function mudarCor(cor) {
    fundo.style.background = cor
}