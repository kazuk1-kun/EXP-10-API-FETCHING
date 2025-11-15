function searchPokemon() {
    const name = document.getElementById("pokemonName").value.toLowerCase();

    if(name === "") {
        alert("Please enter a Pokémon name!");
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then(response => response.json())
        .then(data => {
            displayPokemon(data);
        })
        .catch(error => {
            document.getElementById("result").innerHTML = `
                <p style="color:red;">Pokémon not found! Try another name.</p>
            `;
        });
}

function displayPokemon(data) {
    const types = data.types.map(t => t.type.name).join(", ");
    const abilities = data.abilities.map(a => a.ability.name).join(", ");

    const card = `
        <div class="pokemon-card">
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <h3>${data.name.toUpperCase()} (#${data.id})</h3>
            <p><strong>Type:</strong> ${types}</p>
            <p><strong>Height:</strong> ${data.height}</p>
            <p><strong>Weight:</strong> ${data.weight}</p>
            <p><strong>Abilities:</strong> ${abilities}</p>
        </div>
    `;

    document.getElementById("result").innerHTML = card;
}
