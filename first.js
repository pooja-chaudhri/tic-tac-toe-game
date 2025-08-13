let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let  newbtn = document.querySelector("#newbtn");
let msg = document.querySelector("#msg");
let msgconatiner = document.querySelector(".msg-container");
let turnIndicator = document.querySelector("#turn-indicator");



let turn0 = true;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];
const resetgame = () =>{
     turn0 = true;
    enablebox();
   msgconatiner.classList.add("hide");   
   turnIndicator.innerText = "Player O's Turn"; 

}


boxes.forEach((box) =>{
box.addEventListener("click", () =>{
    

    if(turn0){
        box.innerText = "O";
        turn0 = false;
        turnIndicator.innerText = "Player X's Turn";

    }
    else{
        box.innerText = "X";
        turn0 = true;
        turnIndicator.innerText = "Player O's Turn";

    }
    box.disabled = true;

    checkWinner();
});
});

const disablebox = ()=>{
    for( box of boxes){
        box.disabled = true;
    }
}

const enablebox = ()=>{
    for( box of boxes){
        box.innerText = "";
        box.disabled = false;
        box.classList.remove("winning-cell");
    }
}
const showwinner = (winner,pattern = null ) =>{

    if (winner === "Draw"){
        msg.innerText=  "It's a Draw! No one wins 😅";;
    }
    else{
    msg.innerText = `🎉 Congratulations! Player ${winner} wins! 🏆`;
    
    pattern.forEach (index => {
        boxes[index].classList.add("winning-cell");
        });
    };
     msgconatiner.classList.remove("hide");
    disablebox();
}

const checkWinner=()=>{

    let isWinnerFound = false;
 for ( let pattern of winPattern){
   let pos1val = boxes[pattern[0]].innerText
   let pos2val = boxes[pattern[1]].innerText;
   let pos3val = boxes[pattern[2]].innerText;

   if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val === pos2val && pos2val === pos3val){

            showwinner(pos1val,pattern);
            isWinnerFound = true;
            return;

        }
   }
}

if (!isWinnerFound){
    let allfield = true;
    boxes.forEach(box =>{
        if(box.innerText === ""){
            allfield = false;
        }
    });
    if (allfield){
        showwinner("Draw");
    }
}

};

newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click", resetgame);


