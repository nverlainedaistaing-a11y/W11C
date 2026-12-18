// Pokemon data
const pokemon = [
    {name: "Pikachu", health: 100, image: 25},
    {name: "Charmander", health: 100, image: 4},
    {name: "Bulbasaur", health: 100, image: 1}
];

// Pokemon image
function image(p) {
    return `<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.image}.png">`;
}

/***Creating and retrieving battle data/cookies** The cookie will store the battle for 7 days */
// Save battle in cookie
function save() {
    document.cookie = "battle=" +
        encodeURIComponent(JSON.stringify(battle)) +
        "; max-age=604800; path=/";
}

// Retrieve saved battle
let cookie = document.cookie.split("; ")
    .find(c => c.startsWith("battle="));

let battle = cookie
    ? JSON.parse(decodeURIComponent(cookie.slice(7)))
    : null;

    // Display Pokemon on homepage
let list = document.querySelector("#pokemonList");

if (list) {
    pokemon.forEach((p, i) => {
        list.innerHTML += `
            <div>
                ${image(p)}
                <h2>${p.name}</h2>
                <button onclick="selectPokemon(${i})">
                    Select
                </button>
            </div>`;
    });
}

// Select Pokemon and start battle
function selectPokemon(i) {
    battle = {
        userPokemonSelection: {...pokemon[i]},
        computerPokemonSelection: {...pokemon[(i + 1) % 3]},
        userCurrentHealth: 100,
        computerCurrentHealth: 100
    };

    save();
    location.href = "battle.html";
}

// Display battle information
function display() {
    document.querySelector("#arena").innerHTML = `
        <div>
            ${image(battle.userPokemonSelection)}
            <h2>${battle.userPokemonSelection.name}</h2>
            <p>HP: ${battle.userCurrentHealth}</p>
        </div>

        <h2>VS</h2>

        <div>
            ${image(battle.computerPokemonSelection)}
            <h2>${battle.computerPokemonSelection.name}</h2>
            <p>HP: ${battle.computerCurrentHealth}</p>
        </div>`;

    document.querySelector("#result").textContent =
        battle.computerCurrentHealth === 0 ? "You Win!" :
        battle.userCurrentHealth === 0 ? "Computer Wins!" : "";
}

// Attack enemy
function attack(damage) {

    if (battle.userCurrentHealth <= 0 ||
        battle.computerCurrentHealth <= 0) return;

    battle.computerCurrentHealth = Math.max(
        0, battle.computerCurrentHealth - damage
    );

    // Computer attacks automatically
    if (battle.computerCurrentHealth > 0) {
        battle.userCurrentHealth = Math.max(
            0, battle.userCurrentHealth - 25
        );
    }

    save();
    display();
}

// Load battle page
if (document.querySelector("#arena")) {
    if (battle) display();
    else location.href = "index.html";
}