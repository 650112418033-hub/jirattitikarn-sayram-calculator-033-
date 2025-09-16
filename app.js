function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return 'Error';
    }
    return a / b;
}

function updateDisplay(value) {
    const display = document.getElementById('display');
    display.value = value;
}

const buttons = document.querySelectorAll('.button');
let currentInput = '';
let operator = '';
let firstOperand = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if   (/\d/.test(value)){
            currentInput += value;
            updateDisplay(currentInput);
        } else if (value === 'C') {
            currentInput = '';
            firstOperand = null;
            operator = '';
            updateDisplay('');
        } else if (value === '=') {
            if (firstOperand !== null && operator) {
                const secondOperand = parseFloat(currentInput);
                let result;

                switch (operator) {
                    case '+':
                        result = add(firstOperand, secondOperand);
                        break;
                    case '-':
                        result = subtract(firstOperand, secondOperand);
                        break;
                    case '*':
                        result = multiply(firstOperand, secondOperand);
                        break;
                    case '/':
                        result = divide(firstOperand, secondOperand);
                        break;
                }

                updateDisplay(result);
                currentInput = '';
                firstOperand = null;
                operator = '';
            }
        } else {
            if (currentInput) {
                firstOperand = parseFloat(currentInput);
                operator = value;
                currentInput = '';
            }
        }
    });
});