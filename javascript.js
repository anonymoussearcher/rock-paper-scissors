let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const r = Math.random();
    if (r < 0.33) return "rock";
    if (r < 0.66) return "paper";
    return "scissors";
}

function playRound(playerSelection, computerSelection) {
    if (playerSelection === computerSelection) {
        return "draw";
    }

    if (
        (playerSelection === "rock" && computerSelection === "scissors") ||
        (playerSelection === "scissors" && computerSelection === "paper") ||
        (playerSelection === "paper" && computerSelection === "rock")
    ) {
        return "win";
    }

    return "lose";
}

function updateScore(result, playerChoice, computerChoice) {
    const resultsDiv = document.querySelector("#results");

    if (result === "win") {
        humanScore++;
        resultsDiv.textContent =
            `You win! ${playerChoice} beats ${computerChoice}. ` +
            `Score: Human ${humanScore} x ${computerScore} Computer`;
    } else if (result === "lose") {
        computerScore++;
        resultsDiv.textContent =
            `You lose! ${computerChoice} beats ${playerChoice}. ` +
            `Score: Human ${humanScore} x ${computerScore} Computer`;
    } else {
        resultsDiv.textContent =
            `Draw! Both chose ${playerChoice}. ` +
            `Score: Human ${humanScore} x ${computerScore} Computer`;
    }

    checkWinner();
}

function checkWinner() {
    const resultsDiv = document.querySelector("#results");

    if (humanScore === 5) {
        resultsDiv.textContent = "Congratulations! You reached 5 points and won the game!";
        disableButtons();
    }

    if (computerScore === 5) {
        resultsDiv.textContent = "The computer reached 5 points. You lost!";
        disableButtons();
    }
}

function disableButtons() {
    document.querySelector("#rock").disabled = true;
    document.querySelector("#paper").disabled = true;
    document.querySelector("#scissors").disabled = true;
}

// EVENT LISTENERS
document.querySelector("#rock").addEventListener("click", () => {
    const comp = getComputerChoice();
    const result = playRound("rock", comp);
    updateScore(result, "rock", comp);
});

document.querySelector("#paper").addEventListener("click", () => {
    const comp = getComputerChoice();
    const result = playRound("paper", comp);
    updateScore(result, "paper", comp);
});

document.querySelector("#scissors").addEventListener("click", () => {
    const comp = getComputerChoice();
    const result = playRound("scissors", comp);
    updateScore(result, "scissors", comp);
});