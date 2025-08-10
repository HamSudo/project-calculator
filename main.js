function add(...numbers) {
    return numbers.reduce((sum, number) => sum + number, 0);
};

function subtract(...numbers) {
    if (numbers.length === 0) return 0;
    return numbers.reduce((result, number) => result - number);
};

function multiply(...numbers) {
    return numbers.reduce((result, number) => result * number, 1);
};

function divide(...numbers) {
    if (numbers.length === 0) return 0;
    if (numbers.slice(1).includes(0)) return "ERROR! Can't divide by Zero"
    else return numbers.reduce((result, number) => result / number);
};

function operate(ls, op, rs) {
    ls = parseFloat(ls);
    rs = parseFloat(rs);
    // console.log(`ls is ${ls}, rs is ${rs}, op is ${op}`)
    let result;
    switch (op) {
        case '+':
            result = add(ls, rs);
            break;
        
        case '-':
            result = subtract(ls, rs);
            break;

        case '*':
            result = multiply(ls, rs);
            break;

        case '/':
            result = divide(ls, rs);
            if (typeof result === 'string') return result;
            break;

        default: 
            return 'Please make sure you have entered 2 numbers and an operator.';
    }

    return Math.round(result*100) / 100;
};

function endsWithOperator () {
    const ops = ['+', '-', '*', '/'];
    return ops.some(one => display.textContent.endsWith(one));
};

function deleteLastChar(string) {
    return string.slice(0, -1); 
} 


let leftSide = '';
let rightSide = '';
let operator = '';
const numbers = document.querySelectorAll(".number, .dot");
const operators = document.querySelectorAll(".operator");
const clear = document.querySelector(".clear")
const display = document.querySelector("#display");
const dot = document.querySelector('.dot');
const backspace = document.querySelector(".backspace");


numbers.forEach(number => number.addEventListener("click", (e) => {
    if (!operator) leftSide += e.target.textContent
    else if (operator === '=') {
        clear.dispatchEvent(new Event("click"));
        leftSide = e.target.textContent;
    } 
    else rightSide += e.target.textContent;
    display.textContent += e.target.textContent;

}))

operators.forEach(op => op.addEventListener("click", (e) => {
    // console.log(`left is ${leftSide}, right is ${rightSide}, operator is ${operator}`)
    if (e.target.textContent === '=') {
        display.textContent = leftSide = operate(leftSide, operator, rightSide);
        rightSide = '';
        operator = '=';
    }
    else if (operator !== ''){
        if (endsWithOperator && !rightSide) {
            operator = e.target.textContent;
            display.textContent += operator;
        }   
        else {
            display.textContent = leftSide = operate(leftSide, operator, rightSide);
            operator = e.target.textContent;
            rightSide = '';
            display.textContent += operator;
        }
    } else {
        operator = e.target.textContent;
        display.textContent += operator;
    }
    dot.disabled = false;
}))

clear.addEventListener("click", () => {
    display.textContent = leftSide = rightSide = operator = '';
    dot.disabled = false;
})

backspace.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0 , -1);
    if (rightSide) rightSide = deleteLastChar(rightSide)
    else if (operator) operator = deleteLastChar(operator)
    else leftSide = deleteLastChar(leftSide);
})

dot.addEventListener("click", (e) => {
    if (display.textContent.includes('.')) dot.disabled = true
})

// Keyboard Support

document.addEventListener("keydown", (e) => {
    let key = e.key;
    const keys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '8', '9', 
        '=', '-', '+', '*', '/', '.', 'Escape', 'Backspace', 'Enter', 'c', 'C']
    
    if (keys.includes(key)) {
        if (key === 'Escape' || key === 'c' || key === 'C') key = 'clear'
        else if (key === 'Enter') key = '=';
        const button = document.querySelector(`[data-key="${key}"]`);
        button.dispatchEvent(new Event('click'));
    }

})
