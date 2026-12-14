
const fantasticFour = [
    "La antorcha humana",
    "Mr. Fantástico",
    "La mujer invisible",
    "La cosa",
];

function swap(array, indexOne, indexTwo) {
    let temp = array[indexOne];

    array[indexOne] = array[indexTwo];
    array[indexTwo] = temp;

    return array;
}

console.log("Array original:");
console.log(fantasticFour.join(", "));

console.log("\nArray después del intercambio:");
console.log(swap(fantasticFour, 0, 3).join(", "));
