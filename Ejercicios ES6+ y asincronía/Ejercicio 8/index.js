
const characterList = document.querySelector("#character-list");
const characterImage = document.querySelector(".character-image");

async function getCharacters() {

    try {
        const response = await fetch("https://thronesapi.com/api/v2/Characters");

        if (!response.ok) {
            throw new Error("Error al obtener los personajes");
        }

        const characters = await response.json();

        // Crear las opciones del select
        for (const character of characters) {
            const option = document.createElement("option");

            option.value = character.id;
            option.textContent = character.fullName;

            characterList.appendChild(option);
        }

        // Mostrar la imagen del personaje seleccionado
        characterList.addEventListener("change", function () {

            const selectedCharacter = characters.find(
                character => character.id === Number(characterList.value)
            );

            if (selectedCharacter) {
                characterImage.src = selectedCharacter.imageUrl;
                characterImage.alt = selectedCharacter.fullName;
                characterImage.hidden = false;
            }
        });

    } catch (error) {
        console.error("Error:", error.message);
    }
}

getCharacters();
