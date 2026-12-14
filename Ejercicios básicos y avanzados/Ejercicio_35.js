
const mutants = [
    { name: 'Wolverine', power: 'regeneration' },
    { name: 'Magneto', power: 'magnetism' },
    { name: 'Professor X', power: 'telepathy' },
    { name: 'Jean Grey', power: 'telekinesis' },
    { name: 'Rogue', power: 'power absorption' },
    { name: 'Storm', power: 'weather manipulation' },
    { name: 'Mystique', power: 'shape-shifting' },
    { name: 'Beast', power: 'superhuman strength' },
    { name: 'Colossus', power: 'steel skin' },
    { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    const foundMutants = [];

    for (let mutant of mutants) {
        if (mutant.power === power) {
            foundMutants.push(mutant.name);
        }
    }

    if (foundMutants.length > 0) {
        return "Mutantes encontrados con el poder " + power + ": " + foundMutants.join(", ");
    } else {
        return "No se han encontrado mutantes con el poder " + power + ".";
    }
}

// Probamos la función
console.log(findMutantByPower(mutants, "regeneration"));
console.log(findMutantByPower(mutants, "telepathy"));
console.log(findMutantByPower(mutants, "invisibility"));
