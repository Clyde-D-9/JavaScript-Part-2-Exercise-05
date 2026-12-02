// TODO: Create a multiline string using template literals

let message = `Hello!
My name is Clyde.
I enjoy playing games a lot.`

console.log(message);

// TODO: Create a function that uses template literals for HTML generation

function generateHtml(title){
    let html =  `<h1>My favourite game is ${title}</h1>`;
    return html;
}
console.log(generateHtml("Cyberpunk 2077."))
console.log(generateHtml("Uncharted 4: A Thief's End."))

// TODO: Convert regular functions to arrow functions

//before: 
//function greet(name){
//return `Hello ${name}`;
//greet(name)

// after:
const greet = (name) => `Hello ${name}`;

console.log(greet("Clyde"));

//before:
//function addNumbers(a, b){
//return a + b;
//}

//after:

const addNumbers = (a, b) => a + b;

console.log(addNumbers(5, 4));

// TODO: Use arrow functions with array methods

let games = ["The Witcher 3: Wild Hunt", "Cyberpunk", "Valheim"];

const upperGames = games.map(game => game.toUpperCase());

console.log(upperGames);


let prices = [500, 650, 900];

const pricesWithVat = prices.map(price => price * 1.15);

console.log(pricesWithVat);