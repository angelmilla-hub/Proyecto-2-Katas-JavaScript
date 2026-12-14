
// 3.1 - Obtener los nombres de los usuarios

const users = [
    {id: 1, name: 'Abel'},
    {id: 2, name: 'Julia'},
    {id: 3, name: 'Pedro'},
    {id: 4, name: 'Amanda'}
];

const userNames = users.map(user => user.name);

console.log("Nombres: " + userNames.join(", "));


// 3.2 - Cambiar los nombres que empiezan por A

const modifiedNames = users.map(user => {
    if (user.name.startsWith("A")) {
        return "Anacleto";
    } else {
        return user.name;
    }
});

console.log("\nNombres modificados: " + modifiedNames.join(", "));


// 3.3 - Indicar las ciudades visitadas

const cities = [
    {isVisited: true, name: 'Tokyo'},
    {isVisited: false, name: 'Madagascar'},
    {isVisited: true, name: 'Amsterdam'},
    {isVisited: false, name: 'Seul'}
];

const visitedCities = cities.map(city => {
    if (city.isVisited === true) {
        return city.name + " (Visitado)";
    } else {
        return city.name;
    }
});

console.log("\nCiudades: " + visitedCities.join(", "));
