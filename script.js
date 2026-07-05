const display = document.getElementById("display");

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {

        let expression = display.value;

        // Convert percentage to division by 100
        expression = expression.replace(/%/g, "/100");

        let result = eval(expression);

        if (result === undefined || isNaN(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }

    } catch (error) {
        display.value = "Error";
    }
}

// ===========================
// Keyboard Support
// ===========================

document.addEventListener("keydown", function (event) {

    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        appendValue(key);
    }

    // Operators
    else if (["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    // Percentage
    else if (key === "%") {
        appendValue("%");
    }

    // Enter = Calculate
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace
    else if (key === "Backspace") {
        deleteLast();
    }

    // Escape = Clear
    else if (key === "Escape") {
        clearDisplay();
    }

});