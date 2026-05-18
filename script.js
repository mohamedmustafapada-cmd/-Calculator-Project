
const display = document.getElementById('display');


let currentInput = '';


function appendToDisplay(value) {

  const lastChar = currentInput.slice(-1);
  const isOperator = v => ['+', '-', '*', '/'].includes(v);
  if (isOperator(value) && isOperator(lastChar)) return;

  currentInput += value;
  display.textContent = currentInput;
}

function clearDisplay() {
  currentInput = '';
  display.textContent = '0';
}

function calculate() {
  if (!currentInput) return;
  try {
    const result = eval(currentInput); 
    display.textContent = result;
    currentInput = String(result);
  } catch {
    display.textContent = 'Error';
    currentInput = '';
  }
}
