
const albums = [
    "De Mysteriis Dom Sathanas",
    "Reign of Blood",
    "Ride the Lightning",
    "Painkiller",
    "Iron Fist",
];

const albumContainer = document.querySelector("#album-container");

const ul = document.createElement("ul");

for (let album of albums) {
    const li = document.createElement("li");

    li.textContent = album;

    ul.appendChild(li);
}

albumContainer.appendChild(ul);
