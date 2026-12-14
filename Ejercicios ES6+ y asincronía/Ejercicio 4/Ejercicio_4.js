
// 4.1 - Filtrar edades mayores que 18

const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const adultAges = ages.filter(age => age > 18);

console.log("Edades mayores de 18: " + adultAges.join(", "));


// 4.2 - Filtrar números pares

const evenAges = ages.filter(age => age % 2 === 0);

console.log("\nEdades pares: " + evenAges.join(", "));


// 4.3 - Filtrar streamers que juegan a League of Legends

const streamers = [
    {name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
    {name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
    {name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
    {name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const leagueStreamers = streamers.filter(streamer =>
    streamer.gameMorePlayed === "League of Legends"
);

console.log("\nStreamers de League of Legends:");

for (let streamer of leagueStreamers) {
    console.log("- " + streamer.name);
}


// 4.4 - Filtrar streamers cuyo nombre contiene la letra u

const streamersWithU = streamers.filter(streamer =>
    streamer.name.includes("u")
);

console.log("\nStreamers con la letra u:");

for (let streamer of streamersWithU) {
    console.log("- " + streamer.name);
}


// 4.5 - Filtrar juegos con Legends y modificar a mayúsculas

const legendsStreamers = streamers.filter(streamer =>
    streamer.gameMorePlayed.includes("Legends")
);

const updatedStreamers = legendsStreamers.map(streamer => {
    if (streamer.age > 35) {
        return {
            ...streamer,
            gameMorePlayed: streamer.gameMorePlayed.toUpperCase()
        };
    } else {
        return streamer;
    }
});

console.log("\nStreamers de Legends actualizados:");

for (let streamer of updatedStreamers) {
    console.log("- " + streamer.name + " | " + streamer.age + " años | " + streamer.gameMorePlayed);
}
