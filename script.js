const startButton = document.getElementById("startButton");
const welcomeScreen = document.getElementById("welcomeScreen");
const gameScreen = document.getElementById("gameScreen");

startButton.addEventListener("click", function() {
    welcomeScreen.style.display = "none";
    gameScreen.style.display = "block";
});
 const pokemonList = [
    {
        name: "Pikachu",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
    },
    {
        name: "Charmander",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
    },
    {
        name: "Bulbasaur",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png"
    },
    {
        name: "Squirtle",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png"
    },
    {
        name: "Eevee",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png"
    },
    {
        name: "Jigglypuff",
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/39.png"
    },
    {
    name: "Charizard",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png"
    },
{
    name: "Gengar",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png"
},
{
    name: "Snorlax",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png"
},
{
    name: "Mewtwo",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png"
},
{
    name: "Lucario",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png"
},
{
    name: "Greninja",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/658.png"
},
{
    name: "Garchomp",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/445.png"
},
{
    name: "Dragonite",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/149.png"
},
{
    name: "Eevee",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png"
}
];
const pokeball = document.getElementById("pokeball");
const pokemonReveal = document.getElementById("pokemonReveal");

const pokemonImage = document.getElementById("pokemonImage");
const pokemonName = document.getElementById("pokemonName");
const finishButton =document.getElementById("finishButton");
const endScreen = document.getElementById("endScreen");

pokeball.addEventListener("click", function() {

    const randomIndex = Math.floor(Math.random() * pokemonList.length);

    const selectedPokemon = pokemonList[randomIndex];

    pokemonImage.src = selectedPokemon.image;
    pokemonName.textContent = selectedPokemon.name;

    pokeball.style.display = "none";
    pokemonReveal.style.display = "block";

});
finishButton.addEventListener("click", function() {

    pokemonImage.style.display = "none";
    pokemonName.style.display = "none";
    finishButton.style.display = "none";

    endScreen.style.display = "block";

});