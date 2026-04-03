let display = document.getElementById("display");
let degree = true;

// Insert value into display
function insert(val) {
    display.innerText += val;
}

// Clear display
function clearDisplay() {
    display.innerText = "";
}

// Backspace
function backspace() {
    display.innerText = display.innerText.slice(0, -1);
}

// Toggle mode: basic / scientific
function setMode(mode) {
    let sciBtns = document.querySelectorAll(".sci");
    let basicBtn = document.getElementById("basicBtn");
    let sciBtn = document.getElementById("sciBtn");

    if (mode === "scientific") {
        sciBtns.forEach(btn => btn.classList.remove("hidden"));
        sciBtn.classList.add("active");
        basicBtn.classList.remove("active");
    } else {
        sciBtns.forEach(btn => btn.classList.add("hidden"));
        basicBtn.classList.add("active");
        sciBtn.classList.remove("active");
    }
}

// Convert degrees to radians if needed
function toRad(x) {
    return degree ? x * Math.PI / 180 : x;
}

// Override Math functions for display input
function sin(x) { return Math.sin(toRad(x)); }
function cos(x) { return Math.cos(toRad(x)); }
function tan(x) { return Math.tan(toRad(x)); }

// Toggle DEG/RAD mode
function toggleDeg() {
    degree = !degree;
    alert(degree ? "DEG mode" : "RAD mode");
}

// Evaluate the expression
function calculate() {
    try {
        let result = eval(display.innerText);
        display.innerText = result;
    } catch {
        display.innerText = "Error";
    }
}