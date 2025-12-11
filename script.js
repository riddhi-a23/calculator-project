const display = document.querySelector("input[name = 'display']")
display.value = "0";

function appendNumber(num) {
    if (display.value === "0") {
        display.value = num;
    } else {
        display.value += num;
    }
}

function appendOperator(op) {
    const last = display.value.slice(-1);

    if ("+-*/".includes(last)) return;

    display.value += op;
}

function clearEntry() {
    display.value = "0";
}

function clearDisplay() {
    display.value = "0";
}

function deleteLast() {
    if (display.value.length === 1 || display.value === "0") {
        display.value = "0";
    } else {
        display.value = display.value.slice(0, -1);
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}
