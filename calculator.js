// Calculator state
let currentValue = '0';
let previousValue = '';
let operation = null;
let shouldResetDisplay = false;

// DOM Elements
const display = document.getElementById('display');
const popup = document.getElementById('calculatorPopup');
const openBtn = document.getElementById('openCalculator');
const closeBtn = document.getElementById('closeCalculator');

// Pop-up controls
openBtn.addEventListener('click', () => {
    popup.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    popup.classList.remove('active');
});

// Close popup when clicking outside calculator
popup.addEventListener('click', (e) => {
    if (e.target === popup) {
        popup.classList.remove('active');
    }
});

// Calculator functionality
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const actionButtons = document.querySelectorAll('[data-action]');

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        handleNumber(button.dataset.number);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        handleOperator(button.dataset.operator);
    });
});

actionButtons.forEach(button => {
    button.addEventListener('click', () => {
        handleAction(button.dataset.action);
    });
});

function handleNumber(number) {
    if (shouldResetDisplay) {
        currentValue = number;
        shouldResetDisplay = false;
    } else {
        if (number === '.' && currentValue.includes('.')) {
            return; // Don't add another decimal point
        }
        currentValue = currentValue === '0' ? number : currentValue + number;
    }
    updateDisplay();
}

function handleOperator(operator) {
    if (operation !== null && !shouldResetDisplay) {
        calculate();
    }
    previousValue = currentValue;
    operation = operator;
    shouldResetDisplay = true;
}

function handleAction(action) {
    switch (action) {
        case 'clear':
            clear();
            break;
        case 'delete':
            deleteLastDigit();
            break;
        case 'percent':
            percentage();
            break;
        case 'calculate':
            calculate();
            break;
    }
}

function clear() {
    currentValue = '0';
    previousValue = '';
    operation = null;
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteLastDigit() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

function percentage() {
    currentValue = (parseFloat(currentValue) / 100).toString();
    updateDisplay();
}

function calculate() {
    if (operation === null || shouldResetDisplay) {
        return;
    }

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(current)) {
        return;
    }

    switch (operation) {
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
            if (current === 0) {
                alert('Cannot divide by zero!');
                clear();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Round to avoid floating point errors
    currentValue = Math.round(result * 100000000) / 100000000;
    currentValue = currentValue.toString();
    operation = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentValue;
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    // Only handle keyboard events when popup is active
    if (!popup.classList.contains('active')) {
        return;
    }

    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        handleNumber(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        handleOperator(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape') {
        clear();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLastDigit();
    }
});

// Auto-open calculator on page load
window.addEventListener('load', () => {
    popup.classList.add('active');
});
