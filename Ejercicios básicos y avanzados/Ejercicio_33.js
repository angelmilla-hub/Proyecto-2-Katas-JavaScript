
const capitals = {
    Spain: 'Madrid',
    France: 'Paris',
    Italy: 'Rome',
    Germany: 'Berlin',
    Portugal: 'Lisbon',
    Poland: 'Warsaw',
    Greece: 'Athens',
    Austria: 'Vienna',
    Hungary: 'Budapest',
    Ireland: 'Dublin'
};

function getCapital(country) {
    if (Object.hasOwn(capitals, country)) {
        return capitals[country];
    } else {
        return "El país " + country + " no está en la lista.";
    }
}

// Probamos la función
console.log(getCapital("Spain"));
console.log(getCapital("France"));
console.log(getCapital("Italy"));
console.log(getCapital("Japan"));
