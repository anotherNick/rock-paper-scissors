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



function playRound(e){
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice(e.target.id);

    // If it's a draw, just log a message.
    if(humanChoice === computerChoice){
        
        const msg = "It's a draw! No winners!";
        
        console.log(msg)
    
    }else{
        
        // Human Wins
        if(humanChoice == "rock" && computerChoice == "scissors"){
            
            const msg = `You win! Rock beats Scissors!`;
            
            console.log(msg);
            humanScore++;

        }else if(humanChoice == "paper" && computerChoice == "rock"){
            
            const msg = "You win! Paper beats Rock!";
            
            console.log(msg);
            humanScore++;

        }else if(humanChoice == "scissors" && computerChoice == "paper"){
            
            const msg = "You win! Scissors beats Paper!";
            
            console.log(msg);
            humanScore++;

        // Computer Wins
        }else if(humanChoice == "rock" && computerChoice == "paper"){
            
            const msg = `You Lose! Paper beats Rock!`;
            
            console.log(msg);
            computerScore++;

        }else if(humanChoice == "paper" && computerChoice == "scissors"){
            
            const msg = "You lose! Scissors beats Paper!";
            
            console.log(msg);
            computerScore++;

        }else if(humanChoice == "scissors" && computerChoice == "rock"){
            
            const msg = "You lose! Rock beats Scissors!";
            
            console.log(msg);
            computerScore++;
            
        }

    }

}


buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
  
    button.addEventListener("click", (e) => playRound(e) );

});


