let btns = document.querySelectorAll(".box");
let rstbtn = document.querySelector("#reset");
let newbtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let para = document.querySelector("#msg");


let turnX = true;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

btns.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnX){
            box.innerText = "X";
            turnX = false;
        }
        else{
            box.innerText = 'O';
            turnX = true;
        }
        box.disabled = true;
        checkWinner();
    });
});


let checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1Val = btns[pattern[0]].innerText;
        let pos2Val = btns[pattern[1]].innerText;
        let pos3Val = btns[pattern[2]].innerText;

    if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
        if(pos1Val === pos2Val && pos2Val === pos3Val){
            console.log("Winner!");
            showWinner(pos1Val);
        }
    }
}
};


const showWinner = (winner) => {
    para.innerText = `Congragulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    btnDisable();
};

const btnDisable = () => {
    for(btn of btns){
        btn.disabled = true;
    }
};

const btnEnable = () => {
    for(btn of btns){
        btn.disabled = false;
        btn.innerText = "";
    }
};

const resetGame = () =>{
    turnX= true;
    btnEnable();
    msgContainer.classList.add("hide");
};

newbtn.addEventListener("click",resetGame);
rstbtn.addEventListener("click",resetGame);