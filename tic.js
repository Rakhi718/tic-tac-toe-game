const btns=document.querySelectorAll(".btn");
const msg=document.querySelector("#msg");
const msgcont=document.querySelector(".msgcont");
const reset=document.querySelector("#rst");
const newgame=document.querySelector(".Newgame");



let opt0=true;
let count=0;


const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [3,4,5],
    [6,7,8],
    [2,4,6],
    [1,4,7],
    [2,5,8]
];

btns.forEach((btn)=> {
  btn.addEventListener("click", () => {
     if(opt0){
    btn.innerText = "O";
    btn.style.color="red";
    opt0=false;
      }
    else{
    btn.innerText="X";
    btn.style.color="blue";
    opt0=true;
     }
 btn.disabled = true;
 count++;
 let iswinner=checkwinner();

 if (count ===9 && ! iswinner){
    gamedraw();
 }
});
});

const gamedraw = () =>{
    msg.innerText="Game was draw";
    msgcont.classList.remove("hide");
}

const disableboxes = () =>{
    for(let btn of btns){
        btn.disabled = true;
    }
}

const enableboxes=()=>{
    for(let btn of btns){
        btn.disabled = false;
        btn.innerText="";
    }
};

const resetgame = () => {
 opt0=true;
 count=0;
 msgcont.classList.add("hide");
 enableboxes();
}

const showwinner=(winner)=>{
    msg.innerText=`Congrats! winner is ${winner}`;
    msgcont.classList.remove("hide");
    disableboxes();
};

const checkwinner=()=>{
    for(let pattern of winpattern){
        let pos1value=btns[pattern[0]].innerText;
        let pos2value=btns[pattern[1]].innerText;
        let pos3value=btns[pattern[2]].innerText;
    
        if(pos1value!=""&&pos2value!=""&&pos3value!=""){
            if(pos1value===pos2value&&pos2value===pos3value){
                showwinner(pos1value);
                return true;
            }}
        }};


reset.addEventListener("click",()=>{
  resetgame();
})
newgame.addEventListener("click",()=>{
    resetgame();
});

