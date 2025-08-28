const screen = document.getElementById("screen");
const screenText = document.createElement("div");
screenText.id = "screenText";
screenText.textContent = "";
screen.appendChild(screenText);
let clickCount = 0;

//not allow decimal to be typed more than once
//need to fix to allow two decimal numbers to be used in a single operation
//+ use decimal again after an operation has completed (mostly resolved w comment code below)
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
        if (btn.classList.contains("operator")) {
            clickCount++;
            if (clickCount === 2) {
                let operation = screenText.textContent;
                const operationArray = operation.split(" ");
                operate(...operationArray);

                clickCount = 1;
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
        let operation = screenText.textContent;
        const operationArray = operation.split(" ");
        /*
        if (btn.id === "equals" && operationArray[2] === '') {
            screenText.textContent = undefined;
        } */
        if (btn.id === "equals" && operationArray[2] !== "") {
            let operation = screenText.textContent;
            const operationArray = operation.split(" ");
            operate(...operationArray);
        }
    });
});

function add(x, y) {
    const firstNum = Number(x);
    const secondNum = Number(y);
    let sum = firstNum + secondNum;
    screenText.textContent = sum;
}

function subtract(x, y) {
    let subtraction = x - y;
    screenText.textContent = subtraction;
}

function multiply(x, y) {
    let product = x * y;
    screenText.textContent = product;
}

function divide(x, y) {
    if (y == 0) {
        screenText.textContent = "error :0"
    }
    else {
        let quotient = x / y;
        roundQuotient = quotient.toFixed(3);
        fixedQuotient = parseFloat(roundQuotient);
        screenText.textContent = fixedQuotient;
    }
}

function operate(...operationArray) {
    if (operationArray[1] == "+") {
        add(operationArray[0], operationArray[2])
    }
    if (operationArray[1] == "-") {
        subtract(operationArray[0], operationArray[2])
    }
    if (operationArray[1] == "x") {
        multiply(operationArray[0], operationArray[2])
    }
    if (operationArray[1] == "÷") {
        divide(operationArray[0], operationArray[2])
    }
    //contentAppended = false;
}
