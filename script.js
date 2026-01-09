let expr = "";
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const themeToggle = document.getElementById("toggle-theme");
const evaluate = math.evaluate;

function updateDisplay(value, isError = false) {
  display.value = value;
  if (isError) {
    display.classList.add("error");
    setTimeout(() => display.classList.remove("error"), 500);
  }
}

function calculate() {
  try {
    expr = evaluate(expr).toString();
    updateDisplay(expr);
  } catch (e) {
    expr = "";
    updateDisplay("Error", true);
  }
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.innerText;

    if (val === "=") {
      calculate();
    } else if (val === "AC") {
      expr = "";
      updateDisplay(expr);
    } else if (val === "C") {
      expr = expr.slice(0, -1);
      updateDisplay(expr);
    } else {
      expr += val;
      updateDisplay(expr);
    }
  });
});

document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789/*-+.()";
  if (allowedKeys.includes(e.key)) {
    expr += e.key;
    updateDisplay(expr);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    expr = expr.slice(0, -1);
    updateDisplay(expr);
  } else if (e.key === "Escape") {
    expr = "";
    updateDisplay(expr);
  }
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
