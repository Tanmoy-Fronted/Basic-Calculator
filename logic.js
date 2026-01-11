
const inputBox = document.getElementById('inputBox');
const buttons = document.querySelectorAll('button');


let currentExpression = "";

/**
 * Updates the display with the current expression or result
 * @param {string} value 
 */
function updateDisplay(value) {
    inputBox.value = value;
}

/**
 * Safe calculation function
 * @param {string} expr 
 * @returns {string} 
 */
function calculate(expr) {
    try {
       
        if (/[^0-9+\-*/.%]/.test(expr)) {
            throw new Error("Invalid Input");
        }

      
        if (!expr) return "";

        
        const result = eval(expr); 
        
        if (!isFinite(result) || isNaN(result)) {
            return "Error";
        }
        
        return result.toString();
    } catch (error) {
        return "Error";
    }
}

/**
 * Main logic handler
 * @param {string} key 
 */
function handleInput(key) {
    if (key === '=' || key === 'Enter') {
        const result = calculate(currentExpression);
        currentExpression = result;
        updateDisplay(currentExpression);
    } else if (key === 'AC' || key === 'Escape') {
        currentExpression = "";
        updateDisplay(currentExpression);
    } else if (key === 'DEL' || key === 'Backspace') {
        currentExpression = currentExpression.toString().slice(0, -1);
        updateDisplay(currentExpression);
    } else {
        
        if (currentExpression === "Error") {
            currentExpression = "";
        }
        
       
        if (key === "%") {
             
             currentExpression += "%"; 
        } else {
             currentExpression += key;
        }
        updateDisplay(currentExpression);
    }
}

/**
 * Highlights a button visually
 * @param {string} key 
 */
function highlightButton(key) {
    buttons.forEach(btn => {
        if (btn.innerText === key || (key === 'Enter' && btn.innerText === '=') || (key === 'Backspace' && btn.innerText === 'DEL') || (key === 'Escape' && btn.innerText === 'AC')) {
            btn.classList.add('active');
            setTimeout(() => {
                btn.classList.remove('active');
            }, 100);
        }
    });
}




buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        const val = e.target.innerText;
        handleInput(val);
    });
});


document.addEventListener('keydown', (e) => {
    const key = e.key;

   
    if ((key >= '0' && key <= '9') || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        handleInput(key);
        highlightButton(key);
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleInput('Enter');
        highlightButton('Enter');
    } else if (key === 'Backspace') {
        handleInput('Backspace');
        highlightButton('Backspace');
    } else if (key === 'Escape') {
        handleInput('Escape');
        highlightButton('Escape');
    }
});