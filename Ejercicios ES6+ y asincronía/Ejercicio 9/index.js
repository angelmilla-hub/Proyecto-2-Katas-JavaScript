
const pokemonImage = document.querySelector("#pokemon-image");
const pokemonName = document.querySelector("#pokemon-name");

async function getRandomPokemon() {

    // Generar un número aleatorio entre 1 y 151
    const randomId = Math.floor(Math.random() * 151) + 1;

    try {
        // Obtener los datos del Pokémon
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);

        if (!response.ok) {
            throw new Error("Error al obtener el Pokémon");
        }

        const pokemon = await response.json();

        // Mostrar su imagen
        pokemonImage.src = pokemon.sprites.front_shiny;
        pokemonImage.alt = pokemon.name;
        pokemonImage.hidden = false;

        // Mostrar su nombre
        pokemonName.textContent = pokemon.name;

    } catch (error) {
        console.error("Error:", error.message);
    }
}

getRandomPokemon();
