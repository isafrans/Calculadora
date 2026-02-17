// Seleção dos elementos do DOM
const display = document.getElementById('display');
const history = document.getElementById('history');
let calculations = [];
let lastResult = false;
let negativeActive = false;

// Função para inserir dados no display da calculadora
function appendToDisplay(data) {
    // Limpa display se o último valor era resultado
    if (lastResult) {
        display.value = '';
        lastResult = false;
        negativeActive = false;
    }

    // Se display vazio, só permite números ou '-'
    if (display.value === '') {
        if (!(/[0-9-]/.test(data))) return;
        if (data === '-') {
            negativeActive = true; // sinal de menos iniciado
        }
    } else {
        // Verifica o último caractere do display
        const lastChar = display.value.slice(-1);

        // Se um '-' como negativo está ativo, só permite números
        if (negativeActive) {
            if (!/[0-9]/.test(data)) return;
            negativeActive = false; // agora que entrou número, desativa flag
        }

        // Evita dois operadores seguidos (exceto sinal de menos após outro operador)
        if (/[/*+.]$/.test(lastChar)) {
            if (data === '-') {
                negativeActive = true; // '-' após operador, marca como negativo
            } else if (/[/*+.]/.test(data)) {
                return; // bloqueia operadores consecutivos
            }
        }
    }
    display.value += data;
}

// Função para apagar o conteúdo do display da calculadora
function clearDisplay() {
    display.value = '';
    lastResult = false;
}

// Função para apagar o último caractere do display da calculadora
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Função para calcular o resultado da expressão no display da calculadora
function calculate() {
    if (display.value.trim() === '') return;

    try {
        const result = eval(display.value);
        addToHistory(display.value, result);
        display.value = result;
        lastResult = true;
    } catch (error) {
        display.value = 'Error';
        lastResult = true;
    }
}

// Adicionar ao histórico
function addToHistory(expression, result) {
    calculations.push(`${expression} = ${result}`);

    // Atualizar lista de histórico no HTML
    history.innerHTML = calculations
        .slice(-5)
        .map(item => `<li>${item}</li>`)
        .join('');
}

/* Permitir entrada via teclado */
document.addEventListener('keydown', (e) => {
    if (!isNaN(e.key) || ['+', '-', '*', '/', '.'].includes(e.key)) {
        appendToDisplay(e.key);
    } else if (e.key === 'Enter') {
        calculate();
    } else if (e.key === 'Backspace') {
        backspace();
    }
});