let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let interval = null;

const display = document.getElementById("display");

function showTime() {
    display.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(milliseconds).padStart(2, "0");
}

function runWatch() {

    milliseconds++;

    if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
    }

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    showTime();
}

document.getElementById("startBtn").addEventListener("click", () => {

    if (interval !== null) return;

    interval = setInterval(runWatch, 10);

});

document.getElementById("stopBtn").addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

});

document.getElementById("resetBtn").addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    showTime();

    document.getElementById("lapList").innerHTML = "";

});

document.getElementById("lapBtn").addEventListener("click", () => {

    if (interval === null) return;

    const li = document.createElement("li");

    li.textContent = display.textContent;

    document.getElementById("lapList").appendChild(li);

});

showTime();