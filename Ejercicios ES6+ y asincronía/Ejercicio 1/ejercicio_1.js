
// 1.1 - Object destructuring

const game = {
    title: 'The Last of Us 2',
    gender: ['action', 'zombie', 'survival'],
    year: 2020
};

const { title, gender, year } = game;

console.log("Título: " + title);
console.log("Géneros: " + gender.join(", "));
console.log("Año: " + year);


// 1.2 - Array destructuring

const fruits = ['Banana', 'Strawberry', 'Orange'];

const [fruit1, fruit2, fruit3] = fruits;

console.log("\nFrutas:");
console.log(fruit1);
console.log(fruit2);
console.log(fruit3);


// 1.3 - Destructuring de una función

const animalFunction = () => {
    return { name: 'Bengal Tiger', race: 'Tiger' };
};

const { name: animalName, race } = animalFunction();

console.log("\nAnimal: " + animalName);
console.log("Raza: " + race);


// 1.4 - Destructuring de objeto y array

const car = {
    name: 'Mazda 6',
    itv: [2015, 2011, 2020]
};

const { name, itv } = car;

const [year1, year2, year3] = itv;

console.log("\nCoche: " + name);
console.log("Años de ITV: " + itv.join(", "));
console.log("Primera ITV: " + year1);
console.log("Segunda ITV: " + year2);
console.log("Tercera ITV: " + year3);
