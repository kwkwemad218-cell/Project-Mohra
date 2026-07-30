const PASSWORD = "Mohra126111";

const passwordScreen = document.getElementById("passwordScreen");
const introScreen = document.getElementById("introScreen");
const mainWebsite = document.getElementById("mainWebsite");

const passwordInput = document.getElementById("passwordInput");

const introVideo = document.getElementById("introVideo");
const music = document.getElementById("music");

const loveCounter = document.getElementById("loveCounter");

function checkPassword() {

    if(passwordInput.value !== PASSWORD){

        alert("Wrong Password ❤️");

        passwordInput.focus();

        return;

    }

    passwordScreen.classList.add("hidden");

    introScreen.classList.remove("hidden");

    introVideo.currentTime = 0;

    introVideo.play().catch(()=>{

        alert("اضغط مرة واحدة على الفيديو لتشغيله");

    });

}

introVideo.addEventListener("ended",()=>{

    introScreen.classList.add("hidden");

    mainWebsite.classList.remove("hidden");

    music.volume = 0.45;

    music.play().catch(()=>{});

    startCounter();

});

passwordInput.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        checkPassword();

    }

});



/* ------------------------------ */
/* LOVE COUNTER */
/* ------------------------------ */

function startCounter(){

    const startDate = new Date("2026-07-17T00:00:00");

    updateCounter();

    setInterval(updateCounter,1000);

    function updateCounter(){

        const now = new Date();

        let diff = now-startDate;

        if(diff<0){

            loveCounter.innerHTML="Our Story Starts Soon ❤️";

            return;

        }

        const days=Math.floor(diff/(1000*60*60*24));

        diff-=days*(1000*60*60*24);

        const hours=Math.floor(diff/(1000*60*60));

        diff-=hours*(1000*60*60);

        const minutes=Math.floor(diff/(1000*60));

        diff-=minutes*(1000*60);

        const seconds=Math.floor(diff/1000);

        loveCounter.innerHTML=

        days+" Days ❤️ "

        +hours+" Hours ❤️ "

        +minutes+" Minutes ❤️ "

        +seconds+" Seconds";

    }

}



/* ------------------------------ */
/* IMAGE ANIMATION */
/* ------------------------------ */

const images=document.querySelectorAll(".gallery img");

images.forEach((img)=>{

    img.addEventListener("click",()=>{

        img.classList.toggle("zoom");

    });

});



/* ------------------------------ */
/* SCROLL EFFECT */
/* ------------------------------ */

window.addEventListener("scroll",()=>{

    const y=window.scrollY;

    document.body.style.backgroundPositionY=(y*0.2)+"px";

});