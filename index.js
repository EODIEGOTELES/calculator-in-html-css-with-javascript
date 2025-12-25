const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input; // Atualiza o conteúdo do display
}

function clearDisplay() {
    display.value = ''; // Limpa o display
}

function calculate() {
    try {
        display.value = eval(display.value) ?? ''; // Calcula a expressão
    } catch (error) {
        display.value = "Error"; // Se ocorrer erro, mostra 'Error'
        setTimeout(() => {
            clearDisplay(); // Limpa após 1,5 segundos
        }, 1500);
    }
}

// Função para detectar as teclas pressionadas
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key === 'Enter') {
        calculate(); // Pressionar Enter executa o cálculo
    } else if (key === 'Backspace' || key === 'c') {
        clearDisplay(); // Pressionar Backspace ou 'c' limpa a tela
    } else if ('0123456789+-*/.'.includes(key)) {
        appendToDisplay(key); // Pressionar teclas numéricas ou operadores adiciona ao display
    }
});
