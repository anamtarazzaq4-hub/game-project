let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

// Scoreboard Elements
let scoreOText = document.querySelector("#score-o");
let scoreXText = document.querySelector("#score-x");
let scoreDrawText = document.querySelector("#score-draw");

let scoreO = 0;
let scoreX = 0;
let scoreDraw = 0;

let turnO = true; //playerX, playerO
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8], 
];

const resetGame = () => {
    turnO = true
      count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
};

const gameDraw = () => {
    msg.innerText = "Game was a Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();

    //  add scoreboard
    scoreDraw++;
    scoreDrawText.innerText = scoreDraw;
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            //playerO
            box.innerText = "O";
           box.style.color = "#0077ff"; 
            turnO = false;
        } else {
            //playerX 
            box.innerText ="X";  
            box.style.color = "#e63946"; 
            turnO = true;
        }
        box.disabled = true;
            count++; //  in every turn count 1 add

        let isWinner = checkWinner();

        // if 9 boxes fillup than winner is not declear at that time so draw is happen
        if (count === 9 && !isWinner) {
            gameDraw();
        } 

    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}; 

const enableBoxes = () => {
    for (let box of boxes) {
     box.disabled = false;
     box.innerText = "";
 }
}; 

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`; 
    msgContainer.classList.remove("hide");
    disableBoxes();

        // Winner of score add
    if (winner === "O") {
        scoreO++;
        scoreOText.innerText = scoreO;
    } else {
        scoreX++;
        scoreXText.innerText = scoreX;
    }
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

          if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
              showWinner(pos1Val);

                 return true; // Winner 
          }
       }
    }

    return false; //no one is winner
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
