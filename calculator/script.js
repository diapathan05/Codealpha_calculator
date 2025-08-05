document.addEventListener('DOMContentLoaded', function() {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.btn');
    
    let currentInput = '0';
    let previousInput = '';
    let operation = null;
    let resetInput = false;
    
    // Update display
    function updateDisplay() {
        display.textContent = currentInput;
    }
    
    // Handle number input
    function inputNumber(number) {
        if (currentInput === '0' || resetInput) {
            currentInput = number;
            resetInput = false;
        } else {
            currentInput += number;
        }
    }
    
    // Handle decimal point
    function inputDecimal() {
        if (resetInput) {
            currentInput = '0.';
            resetInput = false;
            return;
        }
        
        if (!currentInput.includes('.')) {
            currentInput += '.';
        }
    }
    
    // Handle operations
    function handleOperation(op) {
        if (operation && !resetInput) {
            calculate();
        }
        
        previousInput = currentInput;
        operation = op;
        resetInput = true;
    }
    
    // Calculate result
    function calculate() {
        let result;
        const prev = parseFloat(previousInput);
        const current = parseFloat(currentInput);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '×':
                result = prev * current;
                break;
            case '÷':
                result = prev / current;
                break;
            case '%':
                result = prev % current;
                break;
            default:
                return;
        }
        
        currentInput = result.toString();
        operation = null;
    }
    
    // Clear calculator
    function clearAll() {
        currentInput = '0';
        previousInput = '';
        operation = null;
    }
    
    // Toggle positive/negative
    function toggleSign() {
        currentInput = (parseFloat(currentInput) * -1).toString();
    }
    
    // Button click handler
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.getAttribute('data-value');
            
            if (value >= '0' && value <= '9') {
                inputNumber(value);
            } else if (value === '.') {
                inputDecimal();
            } else if (value === 'AC') {
                clearAll();
            } else if (value === '+/-') {
                toggleSign();
            } else if (value === '=') {
                calculate();
            } else {
                handleOperation(value);
            }
            
            updateDisplay();
            
            // Add click animation
            button.classList.add('active');
            setTimeout(() => {
                button.classList.remove('active');
            }, 100);
        });
    });
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        
        if (key >= '0' && key <= '9') {
            inputNumber(key);
        } else if (key === '.') {
            inputDecimal();
        } else if (key === 'Escape') {
            clearAll();
        } else if (key === 'Enter' || key === '=') {
            calculate();
        } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
            const opMap = {
                '*': '×',
                '/': '÷'
            };
            handleOperation(opMap[key] || key);
        } else if (key === '_') {
            toggleSign();
        } else if (key === 'Backspace') {
            currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
        }
        
        updateDisplay();
        
        // Add visual feedback for keyboard presses
        const button = document.querySelector(`[data-value="${key === '*' ? '×' : key === '/' ? '÷' : key === 'Enter' ? '=' : key}"]`);
        if (button) {
            button.classList.add('active');
            setTimeout(() => {
                button.classList.remove('active');
            }, 100);
        }
    });
    
    // Initial display update
    updateDisplay();
});