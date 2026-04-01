const buttons = document.querySelectorAll("[data-move]");
const resetBtn = document.getElementById("reset");

const resultEl = document.getElementById("result");
const movesEl = document.getElementById("moves");
const scoreEl = document.getElementById("score");

// Load score
let score = JSON.parse(localStorage.getItem("score")) || {
    wins: 0,
    losses: 0,
    ties: 0
};

// Icons map
const icons = {
    rock: '<img src="icons/rock.png" alt="rock">',
    paper: '<img src="icons/paper.png" alt="paper">',
    scissor: '<img src="icons/scissor.png" alt="scissor">'
};

// Init UI
updateUI();

// Events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        playGame(button.dataset.move);
    });
});

resetBtn.addEventListener("click", resetGame);

// ----------------------------
// Game Logic
// ----------------------------

function playGame(playerMove) {
    const computerMove = getComputerMove();
    const result = getResult(playerMove, computerMove);

    updateScore(result);
    saveScore();
    updateUI(playerMove, computerMove, result);
}

function getComputerMove() {
    const moves = ["rock", "paper", "scissor"];
    return moves[Math.floor(Math.random() * moves.length)];
}

function getResult(player, computer) {
    if (player === computer) return "Tie";

    if (
        (player === "rock" && computer === "scissor") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissor" && computer === "paper")
    ) {
        return "Win";
    }

    return "Lose";
}

function updateScore(result) {
    if (result === "Win") score.wins++;
    else if (result === "Lose") score.losses++;
    else score.ties++;
}

function saveScore() {
    localStorage.setItem("score", JSON.stringify(score));
}

function updateUI(player, computer, result) {
    // RESULT TEXT + COLOR
    if (player && computer) {
        resultEl.textContent = result;

        resultEl.classList.remove("win", "lose", "tie");

        if (result === "Win") resultEl.classList.add("win");
        else if (result === "Lose") resultEl.classList.add("lose");
        else resultEl.classList.add("tie");

        // Restart animation
        resultEl.classList.remove("animate");
        void resultEl.offsetWidth;
        resultEl.classList.add("animate");

        // MOVES
        movesEl.innerHTML = `
      You: ${icons[player]} 
      <span class="vs">VS</span> 
      Computer: ${icons[computer]}
    `;
    }

    // SCORE
    scoreEl.textContent =
        `Wins: ${score.wins} | Losses: ${score.losses} | Ties: ${score.ties}`;
}

function resetGame() {
    score = { wins: 0, losses: 0, ties: 0 };
    localStorage.removeItem("score");

    resultEl.textContent = "";
    movesEl.innerHTML = "";

    updateUI();
}