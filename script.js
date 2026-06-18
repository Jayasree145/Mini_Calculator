function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function backspace() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let display = document.getElementById("display");

    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* ✅ KEYBOARD SUPPORT */
document.addEventListener("keydown", function(event) {
    const key = event.key;

    // numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // operators
    else if (key === "+" || key === "-" || key === "*" || key === "/") {
        appendValue(key);
    }

    // decimal
    else if (key === ".") {
        appendValue(key);
    }

    // Enter = calculate
    else if (key === "Enter") {
        calculate();
    }

    // Backspace = delete last
    else if (key === "Backspace") {
        backspace();
    }

    // Escape = clear
    else if (key === "Escape") {
        clearDisplay();
    }
});