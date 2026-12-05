let prevNum = "0";
let nextNum = "0";
let operator = "";
let lastClickedIsNumber = false;
const MAX_EXPONENT = 1000000000000000;

const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const displayScreen = document.querySelector("#display");
if (!(displayScreen instanceof HTMLElement)) {
  throw new Error("Display element not set");
}
displayScreen.innerText = "0";

const clearButton = document.querySelector("#clear");
const decimalButton = document.querySelector("#decimal");
const backspaceButton = document.querySelector("#back");
const randomNumberButton = document.querySelector("#random");

const checkNumerValidity = function (input) {
  return typeof input === "number" && Number.isFinite(input);
};

const decimalPointCountOverLimit = function (stringNum) {
  const charToMatch = ".";
  let matchCount = 0;
  for (const char of stringNum) {
    if (char === charToMatch) {
      matchCount++;
    }
  }

  return matchCount >= 1;
};

function add(a, b) {
  return +a + +b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0 || b === "0") {
    throw new Error("Cannot divide by 0");
  }

  return a / b;
}

function operate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
    default:
      throw new Error("Invalid operator");
  }
}

function reset() {
  prevNum = "0";
  nextNum = "0";
  operator = "";
}

numberButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (displayScreen.innerText === "0" && e.target.innerText === "0") {
      return;
    }
    
    if (operator === "=") {
      reset();
    }

    nextNum = lastClickedIsNumber ? nextNum + e.target.innerText : e.target.innerText;
    displayScreen.innerText = nextNum;
    lastClickedIsNumber = true;
  });
});

randomNumberButton.addEventListener("click", () => {
  if (operator === "=") {
    reset();
  }

  const value = String(Math.random());
  nextNum = value;
  displayScreen.innerText = nextNum;
  lastClickedIsNumber = true;
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    try {
      if (!checkNumerValidity(Number(nextNum))) {
        throw new TypeError("Invalid input value");
      }
      if (lastClickedIsNumber) {
        if (operator !== "" && operator !== "=") {
          let result = operate(prevNum, nextNum, operator);
          prevNum = String(Math.round(result * MAX_EXPONENT) / MAX_EXPONENT);
        } else {
          prevNum = nextNum;
        }
      }
      
      displayScreen.innerText = prevNum;
    } catch (err) {
      if (err instanceof Error) {
        displayScreen.innerText = `${err.name}: ${err.message}`;
      }
    } finally {
      nextNum = "0";
      operator = e.target.innerText;
      lastClickedIsNumber = false;
    }
  });
});

decimalButton.addEventListener("click", () => {
  if (decimalPointCountOverLimit(nextNum)) return;

  if (operator === "=") {
    reset();
  }

  nextNum += ".";
  displayScreen.innerText = nextNum;
  lastClickedIsNumber = true;
});

backspaceButton.addEventListener("click", () => {
  if (nextNum === "0") {
    return;
  } else if (nextNum.length === 1) {
    nextNum = "0";
  } else {
    nextNum = nextNum.substring(0, nextNum.length - 1);
  }
  displayScreen.innerText = nextNum;
});

clearButton.addEventListener("click", () => {
  reset();
  displayScreen.innerText = "0";
  lastClickedIsNumber = false;
});
