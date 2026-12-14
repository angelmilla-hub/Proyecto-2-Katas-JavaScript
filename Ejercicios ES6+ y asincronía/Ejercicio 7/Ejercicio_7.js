
const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhalla', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The Last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

// Filtrar los videojuegos de género RPG
const rpgGames = videogames.filter(game =>
    game.genders.includes("RPG")
);

// Sumar las puntuaciones de los videojuegos RPG
const totalScore = rpgGames.reduce((accumulator, game) => {
    return accumulator + game.score;
}, 0);

// Calcular la puntuación media
const averageScore = totalScore / rpgGames.length;

// Mostrar los resultados
console.log("VIDEOJUEGOS RPG:");

for (let game of rpgGames) {
    console.log("- " + game.name + " | Puntuación: " + game.score);
}

console.log("\nTotal de videojuegos RPG: " + rpgGames.length);
console.log("Suma de las puntuaciones: " + totalScore);
console.log("Puntuación media: " + averageScore);
