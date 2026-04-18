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
Play 5 rounds of Rock, Paper, Scissors, and keep score.
*/

function playGame(){

    let humanScore = 0;
    let computerScore = 0;

    /* FUNCTION playRound
    Given player choices, decide winner, print result, and update scores.
    */

    function playRound(humanChoice, computerChoice){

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

    for(i = 0; i < 5; i++){
        
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log(`Human Score: ${humanScore}   Computer Score: ${computerScore}`);
}

playGame();