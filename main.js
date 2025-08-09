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
    if (numbers.slice(1).includes(0)) return "ERROR! Can't divide by Zero";
    return numbers.reduce((result, number) => result / number);
};

let leftSide;
let rightSide;
let operator;

function operate(ls, op, rs) {
    ls = parseFloat(ls);
    rs = parseFloat(rs);
    switch (op) {
        case '+':
            return add(ls, rs);
            break;
        
        case '-':
            return subtract(ls, rs);
            break;

        case '*':
            return multiply(ls, rs);
            break;

        case '/':
            return divide(ls, rs);
            break;

        default: 
            return 'Please use an operator to complete the operation';
    }
}