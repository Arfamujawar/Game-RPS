let userscore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara=document.querySelector("#user-score");
const computerScorepara=document.querySelector("#computer-score");


//function for computer to generate choices
const genComChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const ransIdx = Math.floor(Math.random() * 3);
    return options[ransIdx];
}

//function to check if the game is draw or not
const drawGame = () => {
    console.log("Game was draw.");
    msg.innerText = "Game Drawn! .Play Again";
    msg.style.backgroundColor = "green";
}


//function to show WINNER
const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
userscore++;
userscorepara.innerText=userscore;

        console.log("You win!");
        msg.innerText = `You win! your ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "green";
    }
    else {
         computerScore++;
          computerScorepara.innerText=computerScore;

        console.log("You lost!");
        msg.innerText = `You lose ${computerChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

//main function to play the game 
const playGame = (userChoice) => {
    console.log("choice was clicked", userChoice);

    const computerChoice = genComChoice();
    console.log("choice by computer", computerChoice);

    if (userChoice === computerChoice) {
        drawGame();

    }
    else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = computerChoice === "paper" ? false : true;

        }
        else if (userChoice === "paper") {
            userWin = computerChoice === "scissor" ? false : true;
        }
        else {
            userWin = computerChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, computerChoice);
    }


}


//function to check user choice
choices.forEach((choice) => {

    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);

    });

});