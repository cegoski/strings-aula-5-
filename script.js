const botaoMostraPalavras = document.querySelector("#botao-palavrachave"); 

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave); 

function mostraPalavrasChave() { 
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavraschave = processaTexto(texto);

    campoResultado.textContent = palavraschave.join(','); 
} 

funcion processaTexto(texto){
    let palavras = texto.split(' ');
    return palavras;
}