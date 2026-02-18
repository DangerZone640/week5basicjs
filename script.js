var counter = 0;

function updateDisplay() {
    document.getElementById("counter").innerText = counter;
}
function tickUp() {
    counter++;
    updateDisplay();
}
function tickDown() {
    counter--;
    updateDisplay();
}
function runForLoop() {
    let output = "";
    for (let i = 0; i <= counter; i++) {
        output += i + " ";
    }
    document.getElementById("forLoopResult").innerText = output;
}
function showOddNumbers() {
    let output = "";
    for (let i = 1; i <= counter; i++) {
        if (i % 2 !== 0) {
            output += i + " ";
        }
    }
    document.getElementById("oddNumberResult").innerText = output;
}
function addMultiplesToArray() {
    let arr = [];
    for (let i = counter; i >= 5; i--) {
        if (i % 5 === 0) {
            arr.push(i);
        }
    }
    console.log(arr);
}
function printCarObject() {
    let car = {
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value
    };
    console.log(car);
}
function loadCar(num) {
    let selectedCar;
    if (num === 1) selectedCar = carObject1;
    else if (num === 2) selectedCar = carObject2;
    else if (num === 3) selectedCar = carObject3;

    if (selectedCar) {
        document.getElementById("carType").value = selectedCar.cType;
        document.getElementById("carMPG").value = selectedCar.cMPG;
        document.getElementById("carColor").value = selectedCar.cColor;
    }
}
function changeColor(num) {
    let paragraph = document.getElementById("styleParagraph");
    if (num === 1) {
        paragraph.style.color = "red";
    } else if (num === 2) {
        paragraph.style.color = "green";
    } else if (num === 3) {
        paragraph.style.color = "blue";
    }
}