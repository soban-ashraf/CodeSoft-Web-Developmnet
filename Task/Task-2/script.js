let display = document.getElementById("display");

// Add value to display

function appendValue(value) {

    if (display.value === "Error") {
        display.value = "0";
    }

    if (display.value === "0" && value !== ".") {
        display.value = value;
    }

    else {
        display.value += value;
    }

}

// Clear Display

function clearDisplay() {

    display.value = "0";

}

// Delete Last Number

function deleteNumber() {

    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }

}

// Calculate Result

function calculate() {

    try {

        let expression = display.value;

        // Check valid mathematical expression
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid Input");
        }

        // Calculate result
        let result = Function('"use strict"; return (' + expression + ')')();

        // Check invalid results
        if (!Number.isFinite(result)) {
            throw new Error("Math Error");
        }

        display.value = Number(result.toPrecision(12)).toString();

    }

    catch {

        display.value = "Error";

    }

}

// Keyboard Support

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (key >= "0" && key <= "9") {
        appendValue(key);
    }

    else if (["+", "-", "*", "/", "%", "."].includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});