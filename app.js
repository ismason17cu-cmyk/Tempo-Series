let timer = null;
let remaining = 0;
let total = 0;
let beatInterval = 0;
let beats = 0;
let running = false;

const timeEl = document.getElementById("time");
const intervalEl = document.getElementById("interval");
const progressEl = document.getElementById("progress");

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
}

function startTimer() {
    if (running) return;
    running = true;

    timer = setInterval(() => {
        remaining--;
        updateUI();

        const elapsed = total - remaining;
        const currentBeat = Math.floor(elapsed / beatInterval);

        if (currentBeat > beats && beats < 5) {
            beats++;
            navigator.vibrate(200);
            new Audio("beep.wav").play();
            document.getElementById("d"+beats).style.background = "lime";
        }

        if (remaining <= 0) stopTimer();

    }, 1000);
}

function stopTimer() {
    running = false;
    clearInterval(timer);
}

function resetTimer() {
    stopTimer();
    beats = 0;
    document.querySelectorAll(".dot").forEach(d => d.style.background="#444");
    const mode = parseInt(document.getElementById("mode").value);
    total = mode;
    remaining = mode;
    beatInterval = total / 5;
    updateUI();
}

function updateUI() {
    timeEl.textContent = formatTime(remaining);
    intervalEl.textContent = `Intervalo por pulsación: ${beatInterval}s`;

    const progress = (1 - remaining / total) * 100;
    progressEl.style.width = progress + "%";

    const elapsed = total - remaining;
    const nextBeat = (Math.floor(elapsed / beatInterval)+1)*beatInterval;
    const diff = nextBeat - elapsed;

    if (diff < beatInterval/7) progressEl.style.background = "lime";
    else if (diff < beatInterval/3) progressEl.style.background = "yellow";
    else progressEl.style.background = "red";
}

document.getElementById("mode").onchange = resetTimer;
document.getElementById("startPause").onclick = () => running ? stopTimer() : startTimer();
document.getElementById("reset").onclick = resetTimer;

resetTimer();
