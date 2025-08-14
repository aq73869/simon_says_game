let gameseq=[];
let userseq=[];

let btns=["red","green","yellow","blue"];

let h2=document.querySelector("h2");

let started=false;
let level=0;

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game started");
        started=true;

        levelup();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout (function(){
        btn.classList.remove("flash");
    },250);
}

function levelup(){
    level++;
    h2.innerText=`level ${level}`;

    let rndIdx=Math.floor(Math.random() * 3);
    let randomColor=btns[rndIdx];
    let randombtn=document.querySelector(`.${randomColor}`);
    
    console.log(rndIdx);
    console.log(randomColor);
    console.log(randombtn);

    btnFlash(randombtn);
};

function btnPress(){
    let btn=this;
    btnFlash(btn);
}

let allbtn=document.querySelectorAll(".btn");
for(btn of allbtn){
    btn.addEventListener("click",btnPress);
}