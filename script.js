const gifts = [

"❤️ Gift 1: I Love Youu Alwayss And these never gonna stop!",

"🌸 Gift 2: If kindness had a face, it would probably look a lot like you.",

"🍫 Gift 3: Virtual Hugs Delivered Successfully!",

"✨ Gift 4: Wish unlocked — May every day bring you something beautiful.",

"💌 Final Gift: Shree, this countdown isn't about websites. It's about showing effort, care, and making sure you know how special you are. ❤️"

];

function openGift(index, element){

element.classList.add("opened");

element.innerHTML = "✅ Opened";

document.getElementById("messageBox").innerHTML =
gifts[index];

for(let i=0;i<12;i++){

createConfetti();

}

}

function createConfetti(){

const item =
document.createElement("div");

item.classList.add("float");

item.innerHTML =
["❤️","🎁","🌸","✨","💖"][Math.floor(Math.random()*5)];

item.style.left =
Math.random()*100 + "vw";

item.style.animationDuration =
(Math.random()*3+4)+"s";

document.body.appendChild(item);

setTimeout(()=>{
item.remove();
},7000);

}