const screen = document.getElementById("screen");
const screenText = document.createElement("div");
screenText.id = "screenText";
screenText.textContent = "";
screen.appendChild(screenText);
let decimalAppended = false;
let operatorClickCount = 0;
let integerClickCount = 0;
const buttonsToToggle = document.querySelectorAll("button.integer");
let equalsButtonClicked = false;


const buttons = document.querySelectorAll("button");
buttons.forEach(function(btn) {
    btn.addEventListener('click', function() {
        if (btn.classList.contains("integer")) {
            if (equalsButtonClicked === true) {
                screenText.textContent = "";
                equalsButtonClicked = false;
            }
            if (decimalAppended === true) {
                integerClickCount++;
                if (integerClickCount === 4) {
                    buttonsToToggle.forEach(button => {
                        button.disabled = true;
                    });
                }
            }
        }
        if (btn.classList.contains("number")) {
            if (btn.id === "one") {
                screenText.textContent += "1";
            }
            if (btn.id === "two") {
                screenText.textContent += "2";
            }
            if (btn.id === "three") {
                screenText.textContent += "3";
            }
            if (btn.id === "four") {
                screenText.textContent += "4";
            }
            if (btn.id === "five") {
                screenText.textContent += "5";
            }
            if (btn.id === "six") {
                screenText.textContent += "6";
            }
            if (btn.id === "seven") {
                screenText.textContent += "7";
            }
            if (btn.id === "eight") {
                screenText.textContent += "8";
            }
            if (btn.id === "nine") {
                screenText.textContent += "9";
            }
            if (btn.id === "zero") {
                screenText.textContent += "0";
            }
            if (btn.id === "decimal") {
                if (!decimalAppended) {
                    screenText.textContent += ".";
                    decimalAppended = true;
                    integerClickCount = 0;
                }
            }
        }
        if (btn.classList.contains("operator") && btn.id !== "equals") {
            operatorClickCount++;
            decimalAppended = false;
            buttonsToToggle.forEach(button => {
                button.disabled = false;
            });
            if (operatorClickCount === 2) {
                let operation = screenText.textContent;
                const operationArray = operation.split(" ");
                console.log(operationArray)
                if (operationArray[2] === "") {
                    //fix multiple operators being clicked
                    //NaN rn with pop and slice
                    let popped = operationArray.pop();
                    operatorClickCount = 1;
                    if (btn.id === "add") {
                        if (operationArray[1] !== "+") {
                            let currentOperation = screenText.textContent;
                            let newOperation = currentOperation.slice(0, -1);
                            screenText.textContent = newOperation;
                            operationArray[1] = "+";
                            console.log(operationArray)
                        }
                    }
                    if (btn.id === "subtract") {
                        if (operationArray[1] !== "-") {
                            let currentOperation = screenText.textContent;
                            let newOperation = currentOperation.slice(0, -2);
                            screenText.textContent = newOperation;
                            operationArray[1] = "-";
                            console.log(operationArray)
                        }
                    }
                    if (btn.id === "multiply") {
                        if (operationArray[1] !== "x") {
                            let currentOperation = screenText.textContent;
                            let newOperation = currentOperation.slice(0, -2);
                            screenText.textContent = newOperation;
                            operationArray[1] = "x";
                            console.log(operationArray)
                        }
                    }
                    if (btn.id === "divide") {
                        if (operationArray[1] !== "÷") {
                            let currentOperation = screenText.textContent;
                            let newOperation = currentOperation.slice(0, -2);
                            screenText.textContent = newOperation;
                            operationArray[1] = "÷";
                            console.log(operationArray)
                        }
                    }
                }
                if (operationArray[2] !== "") {
                    operate(...operationArray);
                    operatorClickCount = 1;
                }
            }
            if (btn.id === "add") {
                screenText.textContent += " + ";
            }
            if (btn.id === "subtract") {
                screenText.textContent += " - ";
            }
            if (btn.id === "multiply") {
                screenText.textContent += " x ";
            }
            if (btn.id === "divide") {
                screenText.textContent += " ÷ ";
            }
        }
        if (btn.id === "allclear") {
            screenText.textContent = "";
            decimalAppended = false;
            buttonsToToggle.forEach(button => {
                button.disabled = false;
            });
        }
        /* let operation = screenText.textContent;
        const operationArray = operation.split(" ");
        
        if (btn.id === "equals" && operationArray[2] === '') {
            screenText.textContent = undefined;
        } */
        if (btn.id === "equals") {
            let operation = screenText.textContent;
            const operationArray = operation.split(" ");
            const answer = Number(operate(...operationArray));

            roundAnswer = answer.toFixed(4);
            fixedAnswer = parseFloat(roundAnswer);
            screenText.textContent = fixedAnswer;

            decimalAppended = false;
            buttonsToToggle.forEach(button => {
                button.disabled = false;

            equalsButtonClicked = true;
            });
        }
    });
});

function add(x, y) {
    const firstNum = Number(x);
    const secondNum = Number(y);
    let sum = firstNum + secondNum;
    sum = +sum.toFixed(4);
    screenText.textContent = sum;
    return sum;
}

function subtract(x, y) {
    let subtraction = x - y;
    subtraction = +subtraction.toFixed(4);
    screenText.textContent = subtraction;
    return subtraction;
}

function multiply(x, y) {
    let product = x * y;
    product = +product.toFixed(4);
    screenText.textContent = product;
    return product;
}

function divide(x, y) {
    if (y == 0) {
        return "8008135"
    }
    else {
        let quotient = x / y;
        quotient = +quotient.toFixed(4);
        screenText.textContent = quotient;
        return quotient;
    }
    
}

function operate(...operationArray) {
    if (operationArray[1] == "+") {
        return add(operationArray[0], operationArray[2]);
    }
    if (operationArray[1] == "-") {
        return subtract(operationArray[0], operationArray[2]);
    }
    if (operationArray[1] == "x") {
        return multiply(operationArray[0], operationArray[2]);
    }
    if (operationArray[1] == "÷") {
        return divide(operationArray[0], operationArray[2]);
    }
}
