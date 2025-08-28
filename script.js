const screen = document.getElementById("screen");
const screenText = document.createElement("div");
screenText.id = "screenText";
screenText.textContent = "";
screen.appendChild(screenText);
let clickCount = 0;

//not allow decimal to be typed more than once
let contentAppended = false;

const buttons = document.querySelectorAll("button");
buttons.forEach(function(btn) {
    btn.addEventListener('click', function() {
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
                if (!contentAppended) {
                    screenText.textContent += ".";
                    contentAppended = true;
                }
            }
        }
        if (btn.classList.contains("operator") && btn.id !== "equals") {
            clickCount++;
            contentAppended = false;
            if (clickCount === 2) {
                let operation = screenText.textContent;
                const operationArray = operation.split(" ");
                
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

                console.log(operate(...operationArray));
                clickCount = 1;
                return operate(...operationArray);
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
        }
        
        if (btn.id === "equals") {
            let operation = screenText.textContent;
            const operationArray = operation.split(" ");
            const answer = Number(operate(...operationArray));

            roundAnswer = answer.toFixed(3);
            fixedAnswer = parseFloat(roundAnswer);
            screenText.textContent = fixedAnswer;
        }
    });
});

function add(x, y) {
    const firstNum = Number(x);
    const secondNum = Number(y);
    let sum = firstNum + secondNum;
    screenText.textContent = sum;
    console.log(sum);
    return sum;
}

function subtract(x, y) {
    let subtraction = x - y;
    screenText.textContent = subtraction;
    console.log(subtraction);
    return subtraction;
}

function multiply(x, y) {
    let product = x * y;
    screenText.textContent = product;
    console.log(product);
    return product;
}

function divide(x, y) {
    let quotient = x / y;
    screenText.textContent = quotient;
    console.log(quotient);
    return quotient;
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
