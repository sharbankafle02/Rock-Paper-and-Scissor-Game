const choice=["rock","paper","scissors"];
const rock=document.getElementById("rock");
const paper=document.getElementById("paper");
const scissor=document.getElementById("scissors");
const result=document.getElementById("result");
const player=document.getElementById("player");
const computer=document.getElementById("computer");
const playerImage=document.getElementById("player-image");
const computerImage=document.getElementById("computer-image");
const playerResult=document.getElementById("player-result");
const computerResult=document.getElementById("computer-result");
const tieResult=document.getElementById("tie-result");
const resetButton=document.getElementById("reset-button");
let playerScore=0;
let computerScore=0;
let tieScore=0;
function playGame(playerChoice){
    const computerChoice=choice[Math.floor(Math.random()*3)];
    if(playerChoice===computerChoice){
        result.textContent="It's a Tie!!";
        tieScore++;
    }
    else if((playerChoice==="rock" && computerChoice==="scissors") ||
            (playerChoice==="paper" && computerChoice==="rock") ||
            (playerChoice==="scissors" && computerChoice==="paper")){
                result.textContent="You Win!!";
                playerScore++;
            }
    else{
        result.textContent="You Loose!!";
        computerScore++;
    }
    playerResult.textContent=`Player: ${playerScore}`;
    computerResult.textContent=`Computer: ${computerScore}`;
    tieResult.textContent=`Tie: ${tieScore}`;
    playerImage.src=`${playerChoice}-emoji.png`;
    computerImage.src=`${computerChoice}-emoji.png`;
}
resetButton.onclick=function(){
    playerScore=0;
    computerScore=0;
    tieScore=0;
    result.textContent="Game Reset!!";
    playerResult.textContent=`Player: ${playerScore}`;
    computerResult.textContent=`Computer: ${computerScore}`;
    tieResult.textContent=`Tie: ${tieScore}`;
}