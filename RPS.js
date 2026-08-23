function getRandom(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  console.log(`Generating random number between ${minCeiled} and ${maxFloored}`);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = getRandom(0, 2);
  console.log(`Computer choice index: ${randomIndex}, choice: ${choices[randomIndex]}`);
  return choices[randomIndex];
}
const displayResult = document.getElementById("result");
const displayComputerChoice = document.getElementById("computer-choice");
function playRound(playerSelection) {
    const computerSelection = getComputerChoice();
    displayComputerChoice.textContent = `${computerSelection}`;
    console.log(`Player: ${playerSelection}, Computer: ${computerSelection}`);
    if (playerSelection === computerSelection) {
        displayResult.textContent = "It's a tie!";
    } 
    else if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "paper" && computerSelection === "rock") ||
        (playerSelection === "scissors" && computerSelection === "paper")
    ) {
        displayResult.textContent = "You win!";
    }
    else {
        displayResult.textContent = "Computer wins!";
    }
}
console.log("Rock Paper Scissors game loaded.");

