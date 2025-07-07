const boxes = document.querySelectorAll(".box");
const gameInfo = document.querySelector(".game-info");
const newGameBtn = document.querySelector(".btn");

let currentPlayer;
let gameGrid// Array to hold the state of the game

const winningPositions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
    ]; // All possible winning positions


    //function to initialize the game
const initGame = () => {
    currentPlayer = "X";
    gameGrid = ["", "", "", "", "", "", "", "", ""]; // Reset the game grid - in code
    // Reset the game grid - in UI
    boxes.forEach((box,index)=>{
        box.innerText = "";
        boxes[index].style.pointerEvents = "all"; // Enable pointer events for all boxes
        //initialize box css
        box.classList=`box box${index+1}`;
    });
    newGameBtn.classList.remove("active");
    gameInfo.innerText =`Current Player - ${currentPlayer}`;
}
initGame(); // Initialize the game when the script loads


function swapTurn() {
    if (currentPlayer === "X") {
        currentPlayer = "O";
    }
    else{
        currentPlayer = "X";
    }
    gameInfo.innerText = `Current Player - ${currentPlayer}`; // Update the UI with the current player

}

function checkGameOver() {
    let answer = "";
    winningPositions.forEach((position) => {
        //all 3 boxes r non empty n have same values
         if((gameGrid[position[0]]!==""|| gameGrid[position[1]]!=="" || gameGrid[position[2]]!==""
    ) && (gameGrid[position[0]] === gameGrid[position[1]] && gameGrid[position[1]] === gameGrid[position[2]])) {

        // check the winner
        if(gameGrid[position[0]]==="X")
            answer = "X";
        else
        answer = "O";

        //disavle pointer event
        boxes.forEach((box)=>{
            box.style.pointerEvents="none";
        })

        //now we know who is the winner
        boxes[position[0]].classList.add("win");
        boxes[position[1]].classList.add("win");
        boxes[position[2]].classList.add("win");

        
    }

    });

    if(answer!==""){
        gameInfo.innerText=`WINNER PLAYER - ${answer}`;
        newGameBtn.classList.add("active");
        return;
    }

    //draw
    let fillCount = 0;
    gameGrid.forEach((box)=>{
        if(box!=="")
            fillCount++;
    });

    if(fillCount===9){
        gameInfo.innerText="Game Tied!";
        newGameBtn.classList.add("active");
    }
   
    

}

// Function to handle click on a box
function handleClick(index) {
    if (gameGrid[index]===""){ // it executes only if the box is empty
        boxes[index].innerText = currentPlayer; // UI update
        gameGrid[index] = currentPlayer; // Update the game grid(created by me) with the current player's move
        boxes[index].style.pointerEvents = "none"; // the cursor pointer changes to arrow
        //swap turn
        swapTurn();
        //check for win or draw
        checkGameOver();
    }
}

// Function to handle box click
boxes.forEach((box, index) => { //har ek box ke liye event listener
    box.addEventListener("click",()=> {
        handleClick(index); //to know which box was clicked
    })
});

newGameBtn.addEventListener("click", initGame); // Reset the game when the new game button is clicked



