//your JS code here. If required.
//your JS code here. If required.
const sounds = [
    "applause",
    "boo",
    "gasp",
    "tada",
    "victory",
    "wrong"
];

const buttons = document.getElementById("buttons");

let currentAudio = null;

function stopSound() {
    if (currentAudio !== null) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
}

sounds.forEach((sound) => {

    const btn = document.createElement("button");

    btn.classList.add("btn");

    btn.textContent = sound;

    buttons.appendChild(btn);

    btn.addEventListener("click", () => {

        stopSound();

        currentAudio = new Audio("sounds/" + sound + ".mp3");

        currentAudio.play();

    });

});

const stopBtn = document.createElement("button");

stopBtn.classList.add("stop");

stopBtn.textContent = "Stop";

document.body.appendChild(stopBtn);

stopBtn.addEventListener("click", stopSound);