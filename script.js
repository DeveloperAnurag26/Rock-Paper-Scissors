let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")

const userScorePara =  document.querySelector("#user-score");
const compScorePara =  document.querySelector("#comp-score");



const genComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * options.length)];
};

const drawGame = () => {
  msg.innerText = "Game was a draw! Play again.";
  msg.style.backgroundColor = "gray";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++
    userScorePara.innerText = userScore;
    msg.innerText = `You win! 🎉 Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    computerScore++
    compScorePara.innerText = computerScore
    msg.innerText = `You lose! 😢 ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  const compChoice = genComputerChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock")
      userWin = compChoice === "paper" ? false : true;
    else if (userChoice === "paper")
      userWin = compChoice === "scissors" ? false : true;
    else
      userWin = compChoice === "rock" ? false : true;

    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
