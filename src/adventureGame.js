// to get info from the user while game is running
const readline = require("readline-sync");

// display game title
console.log("Welcome to the Adventure Game!");

// display welcome message
console.log("Prepare yourself for an epic journey!");

// get the player name using readline-sync
let playerName = readline.question("What is your name? ");
console.log("Let's get this journey started" + playerName + "!");
