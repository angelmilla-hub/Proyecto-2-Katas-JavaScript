
// Array inicial
const aldeanos = ["Fibrilio", "Narciso", "Vacarena", "Tendo", "Nendo"];

// 4.1 - Mostrar a Tendo por consola
console.log(aldeanos[3]);

// 4.2 - Añadir a Cervasio al final del array
aldeanos.push("Cervasio");
console.log(aldeanos.join(", "));

// 4.3 - Cambiar el primer elemento por Bambina
aldeanos[0] = "Bambina";
console.log(aldeanos.join(", "));

// 4.4 - Dar la vuelta al array
aldeanos.reverse();
console.log(aldeanos.join(", "));

// 4.5 - Cambiar a Narciso por Canela
aldeanos.splice(4, 1, "Canela");
console.log(aldeanos.join(", "));

// 4.6 - Mostrar el último elemento del array
console.log(aldeanos[aldeanos.length - 1]);
