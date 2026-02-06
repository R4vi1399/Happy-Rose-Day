// TYPEWRITER EFFECT

const text = "Happy Rose Day, Kashish 🌹";
let i = 0;

function typeWriter(){
    if(i < text.length){
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 65);
    }
}

typeWriter();


// SURPRISE CARD

document.getElementById("secretBtn").onclick = () =>{
    document.getElementById("card").classList.remove("hidden");
}


// FLOATING HEARTS (Optimized for phones)

function createHeart(){

    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = (Math.random()*14 + 10) + "px";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },5000);
}

setInterval(createHeart, 600);
