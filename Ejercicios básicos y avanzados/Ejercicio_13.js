
const names = [
    'Peter',
    'Steve',
    'Tony',
    'Natasha',
    'Clint',
    'Logan',
    'Xabier',
    'Bruce',
    'Peggy',
    'Jessica',
    'Marc'
];

function nameFinder(nameList, name) {
    for (let i = 0; i < nameList.length; i++) {
        if (nameList[i] === name) {
            return [true, i];
        }
    }

    return false;
}

// Probamos la función
console.log(nameFinder(names, "Tony"));
console.log(nameFinder(names, "Bruce"));
console.log(nameFinder(names, "Thor"));
