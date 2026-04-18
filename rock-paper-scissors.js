/* FUNCTION getComputerChoice
SET VAR randomNumber = random positive number <= 100
use randomNumber and intervals of 33 to select rock, paper, or scissors
RETURN result
ENDFUNCTION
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
SET VAR msg = User input instructions
PROMPT user input
VALIDATE rock, paper, or scissors: case insensitive
RETURN lowercase validated input
ENDFUNCTION
*/

function getHumanChoice(){
    
    const msg = "Type 'rock', 'paper', or 'scissors' to play!";
    let result = window.prompt(msg);
    result = result.toLowerCase();

    switch(result){
        
        case "rock":
        case "paper":
        case "scissors":
            return result;
            break;
        
    }
}



/* FUNCTION playGame
SET score variables to 0
FOR 5 loops
    GET selections
    CALL playRound
*/

function playGame(){

    let humanScore = 0;
    let computerScore = 0;

    /* FUNCTION: playRound(humanChoice, computerChoice)
    EVALUATE win, lose, or draw.
    SET VAR msg = round status
    LOG status message to user
    INCREMENT humanScore or computerScore score if there is a winner.
    ENDFUNCTION
    */

    function playRound(humanChoice, computerChoice){

        // If it's a draw, just log a message.
        if(humanChoice === computerChoice){
            
            const msg = "It's a draw! No winners!";
            
            console.log(msg)
        
        // If it's not a draw, update score and log status.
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

    for(i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    console.log(`Human Score: ${humanScore}   Computer Score: ${computerScore}`);
}

playGame();