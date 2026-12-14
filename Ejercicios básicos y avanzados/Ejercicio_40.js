
const mainCharacters = [
    "Luke",
    "Leia",
    "Han Solo",
    "Chewbacca",
    "Rey",
    "Anakin",
    "Obi-Wan",
];

// Función para encontrar la posición de un elemento
function findArrayIndex(array, text) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === text) {
            return i;
        }
    }

    return -1;
}

// Comprobamos la primera función
console.log("BUSCADOR DE PERSONAJES:");
console.log("Posición de Luke: " + findArrayIndex(mainCharacters, "Luke"));
console.log("Posición de Rey: " + findArrayIndex(mainCharacters, "Rey"));
console.log("Posición de Obi-Wan: " + findArrayIndex(mainCharacters, "Obi-Wan"));
console.log("Posición de Yoda: " + findArrayIndex(mainCharacters, "Yoda"));


// Función para eliminar un elemento
function removeItem(array, text) {
    let index = findArrayIndex(array, text);

    if (index !== -1) {
        array.splice(index, 1);
    }

    return array;
}

// Comprobamos la segunda función
console.log("\nELIMINAR PERSONAJES:");

console.log("Eliminando a Leia:");
console.log(removeItem(mainCharacters, "Leia").join(", "));

console.log("\nEliminando a Anakin:");
console.log(removeItem(mainCharacters, "Anakin").join(", "));

console.log("\nIntentando eliminar a Yoda:");
console.log(removeItem(mainCharacters, "Yoda").join(", "));
