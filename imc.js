const inputPeso = document.getElementById('weight');
const inputAltura = document.getElementById('height');
const textoResultado = document.getElementById('resultText');
const formulario = document.getElementById('imcForm');

function mostrarResultado(mensagem) {
    textoResultado.textContent = mensagem;
}