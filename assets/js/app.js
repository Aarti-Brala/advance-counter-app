let count = 0;
let savedValues = [];
const countEl = document.getElementById("count");
const valuesEl = document.getElementById("values");

function increment() {
    count++;
    countEl.textContent = count;
}

function saveValue() {
    if (count > 0) {
        savedValues.push(count);


        if (savedValues.length > 5) {
            savedValues.shift();
        }


        valuesEl.textContent = savedValues.join(", ");


        count = 0;
        countEl.textContent = count;
    }
}
function resetAll() {
    count = 0;
    savedValues = [];
    countEl.textContent = count;
    valuesEl.textContent = "";
}