
const movies = [
    { name: "Titan A.E.", durationInMinutes: 130 },
    { name: "Nightmare before Christmas", durationInMinutes: 225 },
    { name: "Inception", durationInMinutes: 165 },
    { name: "The Lord of the Rings", durationInMinutes: 967 },
    { name: "Star Wars: A New Hope", durationInMinutes: 214 },
    { name: "Terminator", durationInMinutes: 140 },
    { name: "Spirited Away", durationInMinutes: 80 },
    { name: "The Matrix", durationInMinutes: 136 },
    { name: "Amélie", durationInMinutes: 110 },
    { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

const smallMovies = [];
const mediumMovies = [];
const largeMovies = [];

for (let movie of movies) {
    if (movie.durationInMinutes < 100) {
        smallMovies.push(movie);
    } else if (movie.durationInMinutes >= 100 && movie.durationInMinutes <= 200) {
        mediumMovies.push(movie);
    } else if (movie.durationInMinutes > 200) {
        largeMovies.push(movie);
    }
}

console.log("PELÍCULAS PEQUEÑAS:");

for (let movie of smallMovies) {
    console.log("- " + movie.name + " (" + movie.durationInMinutes + " min)");
}

console.log("\nPELÍCULAS MEDIANAS:");

for (let movie of mediumMovies) {
    console.log("- " + movie.name + " (" + movie.durationInMinutes + " min)");
}

console.log("\nPELÍCULAS GRANDES:");

for (let movie of largeMovies) {
    console.log("- " + movie.name + " (" + movie.durationInMinutes + " min)");
}

