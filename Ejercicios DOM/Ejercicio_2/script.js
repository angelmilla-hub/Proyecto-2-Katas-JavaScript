
// 2.1 - Insertar un div vacío
const emptyDiv = document.createElement("div");
document.body.appendChild(emptyDiv);


// 2.2 - Insertar un div que contenga una p
const divWithP = document.createElement("div");
const paragraph = document.createElement("p");

divWithP.appendChild(paragraph);
document.body.appendChild(divWithP);


// 2.3 - Insertar un div con 6 párrafos
const divWithParagraphs = document.createElement("div");

for (let i = 0; i < 6; i++) {
    const p = document.createElement("p");
    divWithParagraphs.appendChild(p);
}

document.body.appendChild(divWithParagraphs);


// 2.4 - Insertar un párrafo con texto
const dynamicP = document.createElement("p");
dynamicP.textContent = "Soy dinámico!";

document.body.appendChild(dynamicP);


// 2.5 - Insertar texto en el h2
const h2 = document.querySelector("h2.fn-insert-here");
h2.textContent = "Wubba Lubba dub dub";


// 2.6 - Crear una lista a partir del array
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];

const ul = document.createElement("ul");

for (let app of apps) {
    const li = document.createElement("li");
    li.textContent = app;
    ul.appendChild(li);
}

document.body.appendChild(ul);


// 2.7 - Eliminar los elementos con la clase fn-remove-me
const elementsToRemove = document.querySelectorAll(".fn-remove-me");

for (let element of elementsToRemove) {
    element.remove();
}


// 2.8 - Insertar un párrafo entre los dos primeros div
const firstDiv = document.querySelector("div");
const middleP = document.createElement("p");

middleP.textContent = "Voy en medio!";
firstDiv.after(middleP);


// 2.9 - Insertar un párrafo dentro de cada div correspondiente
const insertDivs = document.querySelectorAll("div.fn-insert-here");

for (let div of insertDivs) {
    const p = document.createElement("p");
    p.textContent = "Voy dentro!";
    div.appendChild(p);
}
