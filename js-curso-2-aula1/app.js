//variáveis
let limite = 10;
let listaNumerosSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag,texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
   responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});

}

function exibirMensagemIncial(){
   exibirTextoNaTela('h1', 'Jogo do número secreto');
   exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

}

exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

//manipulando botão e criando funções
function verificarChute(){
    let chute = document.querySelector('input').value;
     if(chute == numeroSecreto){
        exibirTextoNaTela('h1', "Acertou!");
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativa = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p', mensagemTentativa);
        document.getElementById('reiniciar').removeAttribute('disabled');

     }else if(chute > numeroSecreto){
        exibirTextoNaTela('p', 'Quase, chute um número menor!');
     }else if(chute < numeroSecreto){
        exibirTextoNaTela('p', 'Tá quase, chute um número maior!');
     }
     tentativas++;
     limparCampo();

}

//função para gerar número aleatório
function gerarNumeroAleatorio(){
   let nuneroEscolhido = parseInt(Math.random() *limite+ 1);
   let quantidadeElementosLista = listaNumerosSorteados.length;
   if(quantidadeElementosLista == 3){
      listaNumerosSorteados = [];
   }
   if(listaNumerosSorteados.includes(nuneroEscolhido)){
      return gerarNumeroAleatorio(); //recurssão
   }else{
      listaNumerosSorteados.push(nuneroEscolhido);
      console.log(listaNumerosSorteados);
      return nuneroEscolhido;
   }
}

//função para limpar o campo de chute
function limparCampo(){
   chute = document.querySelector('input');
   chute.value = null;
}

//função para reiniciar o jogo
function reiniciarJogo(){
   numeroSecreto = gerarNumeroAleatorio();
   limparCampo();
   tentativas = 1;
   exibirMensagemIncial();
   document.getElementById('reiniciar').setAttribute('disabled', true);
}