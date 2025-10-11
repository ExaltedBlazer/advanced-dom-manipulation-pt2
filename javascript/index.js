"use strict";

let secretNumber = Math.trunc(Math.random() * 20) + 1;

const divGuessAns = document.querySelector(".guess");
const gameBody = document.querySelector(".body");
const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

const divScore = document.querySelector(".score");
const divHighscore = document.querySelector(".highscore");

const divAgain = document.querySelector(".again");

// console.log(secretNumber);

let highscore = 0;
let score = 20;
divScore.textContent = score;

const divNumber = document.querySelector(".secretNumber");
divNumber.textContent = "?";
const divCheck = document.querySelector(".check");

divCheck.addEventListener("click", checkAnswer);

function checkAnswer(e) {
  const divGuess = divGuessAns.value;
  const divGuessNum = parseInt(divGuess);
  if (!divGuessNum) {
    displayMessage("💥No Number💥");
  } else if (divGuessNum === secretNumber) {
    displayMessage("💥Correct Number💥");

    divNumber.textContent = secretNumber;

    gameBody.style.backgroundColor = "#4778d3ff";
    divNumber.style.width = "30rem";
    if (score > highscore) {
      highscore = score;
      divHighscore.textContent = highscore;
    }

    //Wrong Guess
  } else if (divGuessNum !== secretNumber) {
    if (score > 1) {
      displayMessage(
        divGuessNum > secretNumber
          ? "💥Wrong Number, Try Lower"
          : "💥Wrong Number, Try Higher"
      );
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      displayMessage("💥No More Lives, You have Failed💥");
      document.querySelector(".score").textContent = 0;
    }
  }
}

divAgain.addEventListener("click", startAgain);

function startAgain(e) {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  displayMessage("New round, Start guessing");
  divScore.textContent = score;
  divNumber.textContent = "?";
  gameBody.style.backgroundColor = "#222";
  divGuessAns.value = 0;
}
