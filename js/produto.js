// Exercício 9.9 - Mostrando o tamanho do produto com JavaScript

// Selecionamos o input do tipo range (pelo atributo name="tamanho")
var inputTamanho = document.querySelector('[name=tamanho]');

// Selecionamos o output que vai mostrar o valor selecionado (name="valortamanho")
var outputTamanho = document.querySelector('[name=valortamanho]');

// Função que atualiza o valor do output com o valor atual do input range
function mostraTamanho() {
    outputTamanho.value = inputTamanho.value;

    // Compatibilidade com IE10: o elemento <output> não é reconhecido
    // corretamente, então também atualizamos o textContent diretamente.
    outputTamanho.textContent = inputTamanho.value;
}

// Sempre que o valor do range mudar (o usuário arrastar o controle),
// a função mostraTamanho é chamada
inputTamanho.oninput = mostraTamanho;

// Também escutamos o evento onchange para dar suporte ao IE10
inputTamanho.onchange = mostraTamanho;

// Chamamos a função uma vez ao carregar a página, para já mostrar
// o valor inicial correto (42) no output
mostraTamanho();
