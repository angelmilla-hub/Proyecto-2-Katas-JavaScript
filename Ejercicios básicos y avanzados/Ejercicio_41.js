
function rollDice(sides) {
    let result = Math.floor(Math.random() * sides) + 1;

    return result;
}

// Probamos la función con diferentes dados
console.log("Dado de 6 caras: " + rollDice(6));
console.log("Dado de 10 caras: " + rollDice(10));
console.log("Dado de 20 caras: " + rollDice(20));
