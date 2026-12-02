
const display = document.getElementById("display");

let expression = "";
let answer = 0;
let memory = 0;

function updateDisplay() {
    display.textContent = expression || "0";
}

function calculate() {
    if (!expression) return 0;

    // Only allow calculator characters
    if (!/^[0-9+\-*/.()eE\s]+$/.test(expression)) {
        throw new Error("Invalid");
    }

    const result = Function(
        '"use strict"; return (' + expression + ')'
    )();

    if (!Number.isFinite(result)) {
        throw new Error("Invalid");
    }

    return result;
}

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (expression === "Error") {
            expression = "";
        }

        if (action === "clear") {
            expression = "";
        }

        else if (action === "back") {
            expression = expression.slice(0, -1);
        }

        else if (action === "equals") {
            try {
                answer = calculate();
                expression = String(answer);
            } catch {
                expression = "Error";
            }
        }

        else if (action === "ans") {
            expression += String(answer);
        }

        else if (action === "sign") {
            expression = expression.replace(
                /(\d*\.?\d+(?:e[+-]?\d+)?)$/i,
                match => String(-Number(match))
            );
        }

        else if (action === "rnd") {
            expression += String(Math.random().toFixed(4));
        }

        else if (action === "exp") {
            if (/[0-9.]$/.test(expression)) {
                expression += "e";
            }
        }

        else if (action === "mplus") {
            try {
                memory += calculate();
            } catch {}
        }

        else if (action === "mminus") {
            try {
                memory -= calculate();
            } catch {}
        }

        else if (action === "mr") {
            expression += String(memory);
        }

        else if (value !== undefined) {
            expression += value;
        }

        else if (button.classList.contains("number")) {
            expression += button.textContent;
        }

        updateDisplay();

    });

});

updateDisplay();
