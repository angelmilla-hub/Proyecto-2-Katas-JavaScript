
// 1.1 - Crear una lista de países
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const countriesList = document.createElement("ul");

for (let country of countries) {
    const li = document.createElement("li");
    li.textContent = country;
    countriesList.appendChild(li);
}

document.body.appendChild(countriesList);


// 1.2 - Eliminar el elemento con la clase fn-remove-me
const elementToRemove = document.querySelector(".fn-remove-me");
elementToRemove.remove();


// 1.3 - Crear una lista de coches dentro del div
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];

const printHere = document.querySelector('[data-function="printHere"]');
const carsList = document.createElement("ul");

for (let car of cars) {
    const li = document.createElement("li");
    li.textContent = car;
    carsList.appendChild(li);
}

printHere.appendChild(carsList);


// 1.4 - Crear divs con títulos e imágenes
const images = [
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
    {title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

const imageContainer = document.createElement("section");
const imageDivs = [];

for (let image of images) {
    const div = document.createElement("div");
    const h4 = document.createElement("h4");
    const img = document.createElement("img");

    h4.textContent = image.title;
    img.src = image.imgUrl;
    img.alt = image.title;

    div.appendChild(h4);
    div.appendChild(img);

    imageContainer.appendChild(div);
    imageDivs.push(div);
}

document.body.appendChild(imageContainer);


// 1.5 - Crear un botón que elimine el último div
const removeLastButton = document.createElement("button");
removeLastButton.textContent = "Eliminar última imagen";

removeLastButton.addEventListener("click", function() {
    if (imageContainer.lastElementChild !== null) {
        imageContainer.lastElementChild.remove();
    }
});

imageContainer.before(removeLastButton);


// 1.6 - Crear un botón para eliminar cada div
for (let div of imageDivs) {
    const button = document.createElement("button");
    button.textContent = "Eliminar imagen";

    button.addEventListener("click", function() {
        div.remove();
    });

    div.appendChild(button);
}
