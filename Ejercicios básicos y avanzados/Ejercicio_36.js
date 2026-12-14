
const actors = [
    { name: 'Leonardo DiCaprio', born: 1974 },
    { name: 'Tom Hanks', born: 1956 },
    { name: 'Meryl Streep', born: 1949 },
    { name: 'Brad Pitt', born: 1963 },
    { name: 'Johnny Depp', born: 1963 },
    { name: 'Scarlett Johansson', born: 1984 },
    { name: 'Jennifer Lawrence', born: 1990 },
    { name: 'Denzel Washington', born: 1954 },
    { name: 'Morgan Freeman', born: 1937 },
    { name: 'Cate Blanchett', born: 1969 }
];

function calculateActorsAges(actors) {
    const currentYear = new Date().getFullYear();
    const actorsAges = [];

    for (let actor of actors) {
        let age = currentYear - actor.born;

        actorsAges.push({ name: actor.name, age: age });
    }

    return actorsAges;
}

const result = calculateActorsAges(actors);

console.log("EDADES DE LOS ACTORES:");

for (let actor of result) {
    console.log("- " + actor.name + ": " + actor.age + " años");
}
