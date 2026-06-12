// Calculator JavaScript functionality

let display = document.getElementById('display');
let historyPanel = document.getElementById('history');
let currentInput = '0';
let operator = null;
let previousValue = null;
let shouldResetDisplay = false;
let history = []; // Track history

function updateDisplay() {
    display.textContent = currentInput;
}

function updateHistoryPanel() {
    if (history.length === 0) {
        historyPanel.innerHTML = '<p class="empty-history">No calculations yet</p>';
        return;
    }
    historyPanel.innerHTML = history.map(item => `<div class="history-item">${item}</div>`).reverse().join('');
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = num;
        shouldResetDisplay = false;
    } else {
        if (currentInput === '0' || currentInput.endsWith(' ')) {
            currentInput = currentInput.endsWith(' ') ? currentInput + num : num;
        } else {
            currentInput += num;
        }
    }
    updateDisplay();
}

function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = '0.';
        shouldResetDisplay = false;
    } else if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator !== null) {
        calculate();
    }
    previousValue = currentInput;
    operator = op;
    shouldResetDisplay = true;
    // Show operator in display
    currentInput = currentInput + ' ' + op + ' ';
    updateDisplay();
}

function calculate() {
    if (operator === null || previousValue === null) return;

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentInput.split(' ').pop()); // Get last number after operator

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = current !== 0 ? prev / current : 0;
            break;
        default:
            return;
    }

    // Add to history
    const calculation = `${previousValue} ${operator} ${current} = ${result}`;
    history.push(calculation);
    updateHistoryPanel(); // Update the history display
    console.log('History:', history); // Shows in browser console
    
    currentInput = result.toString();
    operator = null;
    previousValue = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    operator = null;
    previousValue = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function clearHistory() {
    history = [];
    updateHistoryPanel();
}
