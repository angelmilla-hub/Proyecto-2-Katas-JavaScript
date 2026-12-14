
// 2.1 - Copiar un array

const pointsList = [32, 54, 21, 64, 75, 43];

const pointsCopy = [...pointsList];

console.log("Copia del array: " + pointsCopy.join(", "));


// 2.2 - Copiar un objeto

const toy = {
    name: 'Bus laiyiar',
    date: '20-30-1995',
    color: 'multicolor'
};

const toyCopy = { ...toy };

console.log("\nCopia del objeto:");
console.log(toyCopy);


// 2.3 - Unir dos arrays

const pointsLis2 = [54, 87, 99, 65, 32];

const combinedPoints = [...pointsList, ...pointsLis2];

console.log("\nArrays unidos: " + combinedPoints.join(", "));


// 2.4 - Fusionar dos objetos

const toyUpdate = {
    lights: 'rgb',
    power: ['Volar like a dragon', 'MoonWalk']
};

const combinedToy = { ...toy, ...toyUpdate };

console.log("\nObjetos fusionados:");
console.log(combinedToy);


// 2.5 - Copiar un array eliminando la posición 2

const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];

const newColors = [...colors.slice(0, 2), ...colors.slice(3)];

console.log("\nArray original: " + colors.join(", "));
console.log("Array modificado: " + newColors.join(", "));
