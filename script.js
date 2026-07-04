function unlock(){

let pass=document.getElementById("pass").value.trim();

if(pass==="GMG2207"){

document.querySelector(".card").style.display="none";
document.getElementById("page2").style.display="flex";
document.getElementById("music").play()

}else{

document.getElementById("error").innerHTML="❌ Wrong Passcode";

}

}
function yesPage(){

document.getElementById("page2").style.display="none";

document.getElementById("page3").style.display="flex";

}


function moveNo(){

let btn=document.getElementById("noBtn");

let x=Math.floor(Math.random()*220)-110;
let y=Math.floor(Math.random()*160)-80;

btn.style.transform=`translate(${x}px,${y}px)`;

}
function page4(){

document.getElementById("page3").style.display="none";

document.getElementById("page4").style.display="flex";

}

function page5(){

document.getElementById("page4").style.display="none";

document.getElementById("page5").style.display="flex";

}
function page6(){

document.getElementById("page5").style.display="none";
document.getElementById("page6").style.display="flex";

}
function page7(){

document.getElementById("page6").style.display="none";

document.getElementById("page7").style.display="flex";

}
function page8(){

document.getElementById("page7").style.display="none";

document.getElementById("page8").style.display="flex";

}
document.addEventListener("click", function () {
  document.getElementById("bgMusic").play();
}, { once: true });




