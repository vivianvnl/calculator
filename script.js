const screen = document.getElementById("screen");
const screenText = document.createElement("div");
screenText.id = "screenText";
screenText.textContent = "";
screen.appendChild(screenText);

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
        if (btn.classList.contains("operator")) {
            if (btn.id === "add") {
                screenText.textContent += " + ";
            }
            if (btn.id === "subtract") {
                screenText.textContent += " - ";
            }
            if (btn.id === "multiply") {
                screenText.textContent += " * ";
            }
            if (btn.id === "divide") {
                screenText.textContent += " ÷ ";
            }
        }
        if (btn.id === "allclear") {
            screenText.textContent = "";
        }
        if (btn.id === "equals") {
            let operation = screenText.textContent
            console.log(operation);
        }
    });
});

function add(x, y) {
    sum = x + y;
    console.log(sum);
}

function subtract(x, y) {
    subtraction = x - y;
    console.log(subtraction);
}

function multiply(x, y) {
    product = x * y;
    console.log(product);
}

function divide(x, y) {
    quotient = x / y;
    roundQuotient = quotient.toFixed(3);
    fixedQuotient = parseFloat(roundQuotient);
    console.log(fixedQuotient)
}

let firstNum = "x"
let secondNum = "y"
let operator = "+"

function operate(operator, firstNum, secondNum) {
    if (operator == "+") {
        add(firstNum, secondNum)
    }
    if (operator == "-") {
        subtract(firstNum, secondNum)
    }
    if (operator == "*") {
        multiply(firstNum, secondNum)
    }
    if (operator == "/") {
        divide(firstNum, secondNum)
    }
}
operate("/",5,6)