let prevNum = 0;
let nextNum = 0;
let operator = "";
let lastClickedIsNumber = false;

const numberButtons = document.querySelectorAll(".number");
const displayScreen = document.querySelector("#display");
if (!(displayScreen instanceof HTMLElement)) {
  throw new Error("Display element not set");
}
displayScreen.innerText = "0";

const clearButton = document.querySelector("#clear");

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
  if (b === 0) {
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

// Input is displayed based on lastClickedIsNumber and type of button clicked.
// When number button clicked, set and display nextNum. Set lastClickedIsNumber == true.
// If an operator is clicked, and operator already has a valid value, call operate function.
// Set the result of operate to prevNum, and display it. Clear nextNum. Set lastClickedIsNumber == false.
// Rinse and repeat, until execute sign is clicked.
numberButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (displayScreen.innerText === "0" && e.target.innerText === "0") {
      return;
    }

    nextNum = lastClickedIsNumber ? Number(nextNum + e.target.innerText) : Number(e.target.innerText);
    displayScreen.innerText = nextNum;
    lastClickedIsNumber = true;
  });
});

clearButton.addEventListener("click", () => {
  prevNum = 0;
  nextNum = 0;
  operator = "";
  displayScreen.innerText = "0";
  lastClickedIsNumber = false;
});
