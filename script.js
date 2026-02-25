const startTimer = document.getElementById("startTimer");
const stopTimer = document.getElementById("stopTimer");
const resetTimer = document.getElementById("resetTimer");
const timer = document.getElementById("timer")

let time = undefined;
let count = 0;
let prevTime;

startTimer.onclick = startTime;
stopTimer.onclick = stopTime;
resetTimer.onclick = resetTime;

function startTime() {
    if (!time)
    time = window.setInterval(function () {count++; timer.innerHTML = count}, 1000);
}

function stopTime() {
    window.clearInterval(time);
    prevTime = time;
    time = undefined;
}

function resetTime() {
    count = 0;
    prevTime = count;
    timer.innerHTML = prevTime;
    stopTime();
}