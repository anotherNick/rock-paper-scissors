let humanScore = 0;
let computerScore = 0;


/* FUNCTION getComputerChoice
Generate a random selection for the computer.
*/

function getComputerChoice(){

    const randomNumber = Math.floor(Math.random() * 100);

    if(randomNumber < 33){

        return("rock");

    }else if(randomNumber >= 33 && randomNumber <= 66){

        return("paper");

    }else{

        return("scissors");

    }
}

/* FUNCTION getHumanChoice
Prompt human player for selection and return only valid choices.
*/

function getHumanChoice(buttonId){
    
    const choice = buttonId.toLowerCase();

    switch(choice){
        
        case "rock":
        case "paper":
        case "scissors":
 
           return choice;
           break;
        
    }
}

function updateScore(winner, msg){

   switch(winner){
        case "human":
            const humanScoreDisplay = document.querySelector('#human-score');
            humanScoreDisplay.textContent = ++humanScore;
            break;

        case "computer":
            const computerScoreDisplay = document.querySelector('#computer-score');
            computerScoreDisplay.textContent = ++computerScore;
            break;
   }

   const roundResultDisplay = document.querySelector('#round-result');
   roundResultDisplay.textContent = msg;

   if(humanScore > 4){

        const gameResultDisplay = document.querySelector("#game-result");
        gameResultDisplay.textContent = "5 Points! You win the game!";

   }else if(computerScore > 4){

        const gameResultDisplay = document.querySelector("#game-result");
        gameResultDisplay.textContent = "The computer wins! Better luck next time!"

   }

}


function playRound(e){
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice(e.target.id);

    // If it's a draw, just log a message.
    if(humanChoice === computerChoice){
        
        const msg = "It's a draw! No winners!";
        const winner = "draw";   
        updateScore(winner, msg);
    
    }else{
        
        // Human Wins
        if(humanChoice == "rock" && computerChoice == "scissors"){
            
            const msg = "You win this round! Rock beats Scissors!";
            const winner = "human";
            updateScore(winner, msg);

        }else if(humanChoice == "paper" && computerChoice == "rock"){
            
            const msg = "You win this round! Paper beats Rock!";
            const winner = "human";
            updateScore(winner, msg);

        }else if(humanChoice == "scissors" && computerChoice == "paper"){
            
            const msg = "You win this round! Scissors beats Paper!";
            const winner = "human";
            updateScore(winner, msg);

        // Computer Wins
        }else if(humanChoice == "rock" && computerChoice == "paper"){
            
            const msg = "You Lose this round! Paper beats Rock!";
            const winner = "computer";
            updateScore(winner, msg);

        }else if(humanChoice == "paper" && computerChoice == "scissors"){
            
            const msg = "You lose this round! Scissors beats Paper!";
            const winner = "computer";
            updateScore(winner, msg);

        }else if(humanChoice == "scissors" && computerChoice == "rock"){
            
            const msg = "You lose this round! Rock beats Scissors!";
            const winner = "computer";
            updateScore(winner, msg);
            
        }

    }

}



buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
  
    button.addEventListener("click", (e) => playRound(e) );

});


