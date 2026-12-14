
// 1.1 - Evento click
const button = document.querySelector("#btnToClick");

button.addEventListener("click", function(event) {
    console.log(event);
});


// 1.2 - Evento focus
const input = document.querySelector("#textInput");

input.addEventListener("focus", function(event) {
    console.log("Focus: " + event.target.value);
});


// 1.3 - Evento input
input.addEventListener("input", function(event) {
    console.log("Input: " + event.target.value);
});
