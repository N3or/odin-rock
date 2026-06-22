function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

let fight = prompt("Rock? Paper? Scissors?");

// (1 Rock, 2 Paper, 3 Scissors)
switch (fight) {
  case "Rock":
    // Handle Rock case
    if (getRandomInt(3) === 0) {
      console.log("It's a tie!");
    } else if (getRandomInt(3) === 1) {
      console.log("You win! Rock beats Scissors.");
    } else {
      console.log("You lose! Paper beats Rock.");
    }
    break;
  case "Paper":
    // Handle Paper case
    if (getRandomInt(3) === 0) {
      console.log("It's a tie!");
    } else if (getRandomInt(3) === 1) {
      console.log("You win! Paper beats Rock.");
    } else {
      console.log("You lose! Scissors beats Paper.");
    }
    break;
  case "Scissors":
    // Handle Scissors case
    if (getRandomInt(3) === 0) {
      console.log("It's a tie!");
    } else if (getRandomInt(3) === 1) {
      console.log("You win! Scissors beats Paper.");
    } else {
      console.log("You lose! Rock beats Scissors.");
    }
    break;
  default:
    console.log("Invalid input. Please choose Rock, Paper, or Scissors.");
}