let nomesLista = [] //criando uma lista de nomes

// Obtém o botão pelo seu ID
const meuBotao = document.getElementById("sorteio");


// Associa a função ao evento de clique do botão
meuBotao.addEventListener("click", sorteio);

function adicionarAmigo(){

    //verificando o loop para inserir os nomes
    let nome = document.getElementById("amigo") 
    let nomeDigitado = nome.value.trim() //pega o valor e remove espaços extras
    let erroNome = document.getElementById('erroNome')
    
        
    // Verifica se o nome digitado não está vazio
    if (nomeDigitado === "") {
    alert('Preencher Campo!')
    return
    
    }
    
    nomesLista.push(nomeDigitado); // Adiciona o nome à lista
    
    // Limpa o campo de texto e coloca o foco nele para o próximo nome
    nome.value = "";
    nome.focus();

    // Opcional: Você pode querer exibir os nomes na lista <ul> no HTML.
    exibirNomesNaTela();
}
        
// Função adicional para mostrar os nomes na lista <ul>
function exibirNomesNaTela() {

let listaUL = document.getElementById("listaAmigos");
listaUL.innerHTML = ""; // Limpa a lista antes de reexibir

nomesLista.forEach(nome => {
let li = document.createElement("li");
li.textContent = nome;
listaUL.appendChild(li);
        
});
}

function sorteio() {
     
// Lógica do sorteio aqui
if(nomesLista.length=== 0 ){
alert("preencher campo de nome!")
}
let indiceAleatorio = Math.floor(Math.random() * nomesLista.length);
let nomeSorteado = nomesLista[indiceAleatorio];

let lista = document.getElementById("listaAmigos");
// Remove todos os filhos da lista (limpa os itens)
lista.innerHTML = "";
nomesLista = [];

let resultado = document.getElementById("resultado");
resultado.innerHTML = `<li>${nomeSorteado}</li>`



functionlimpaLista()
     
}    

function limparLista() {

let resultado = document.getElementById("resultado");
resultado.innerHTML = ""
nomesLista = [];      // 🔥 também limpa o array
confirm("A lista será limpa!");
}
