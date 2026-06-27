// ===============================
// PREMIUM BIRTHDAY WEBSITE
// script.js
// ===============================

// Loader
window.addEventListener("load", () => {

setTimeout(() => {

document.getElementById("loader").style.opacity = "0";

setTimeout(() => {

document.getElementById("loader").style.display = "none";

},1000);

},3000);

});

// ----------------------
// Typewriter
// ----------------------

const text="Happy Birthday My Beautiful Future Wife ❤️";

let i=0;

function type(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(type,80);

}

}

setTimeout(type,3200);

// ----------------------
// Letter
// ----------------------

function openLetter(){

const letter=document.getElementById("letter");

const btn=document.getElementById("letterBtn");

if(letter.style.display==="block"){

letter.style.display="none";

btn.innerHTML="Open ❤️";

}else{

letter.style.display="block";

btn.innerHTML="Close ❤️";

letter.scrollIntoView({
behavior:"smooth"
});

}

}

// ----------------------
// Music
// ----------------------

function playMusic(){

const song=document.getElementById("song");

song.play();

document.querySelector("#hero button").innerHTML="❤️ Forever Yours ❤️";

}

// ----------------------
// Hearts
// ----------------------

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,300);

// ----------------------
// Image Slider
// ----------------------

const slides=document.querySelectorAll(".slide");

let current=0;

setInterval(()=>{

slides[current].classList.remove("active");

current++;

if(current>=slides.length){

current=0;

}

slides[current].classList.add("active");

},3000);

// ----------------------
// Final Button
// ----------------------

function loveForever(){

document.getElementById("finalMessage").style.display="block";

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

fireworks();

}

// ----------------------
// Fireworks
// ----------------------

function fireworks(){

for(let i=0;i<120;i++){

const fire=document.createElement("div");

fire.innerHTML=["✨","🎉","❤️","💖","🎊"][Math.floor(Math.random()*5)];

fire.style.position="fixed";

fire.style.left=Math.random()*100+"vw";

fire.style.top=Math.random()*100+"vh";

fire.style.fontSize=(15+Math.random()*30)+"px";

fire.style.pointerEvents="none";

fire.style.transition="1.5s";

fire.style.zIndex="9999";

document.body.appendChild(fire);

setTimeout(()=>{

fire.style.opacity="0";

fire.style.transform="translateY(-120px) scale(2)";

},50);

setTimeout(()=>{

fire.remove();

},1600);

}

}

// ----------------------
// Touch Effect
// ----------------------

document.addEventListener("touchstart",(e)=>{

const x=e.touches[0].clientX;

const y=e.touches[0].clientY;

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=x+"px";

heart.style.top=y+"px";

heart.style.fontSize="28px";

heart.style.pointerEvents="none";

heart.style.transition=".8s";

heart.style.zIndex="9999";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-80px) scale(2)";

heart.style.opacity="0";

},50);

setTimeout(()=>{

heart.remove();

},900);

});