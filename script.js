const timerStart = document.getElementById("timer-start")
const timerText = document.getElementById("timer-text")

timerStart.addEventListener("click", () => {
    let total = 60;

    const id = setInterval(() => {
        total -= 1;
        if (total === 30) {
            alert("Залишилось менше половини часу!")
        }
        if (total < 0) {
            clearInterval(id)
            timerText.textContent = "00:00"
            return;
        }
        const m = Math.floor(total / 60);
        const s = total % 60;
        timerText.textContent =
            `${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`
    }, 1000)
})




const start = document.querySelector(".start");
const text = document.querySelector(".text");

let startId = null;
let time = 30000;

start.addEventListener("click", () => {
    if (time <= 0) {
        time = 30000;
        document.body.classList.remove("blink-bg");
    }

    start.disabled = true;
    start.style.cursor = "default";
    start.textContent = "почати знову";

    startId = setInterval(() => {
        time -= 10;

        if (time <= 10000) {
            document.body.classList.add("blink-bg");
        }


        if (time <= 0) {
            time = 0;
            clearInterval(startId);
            startId = null;
            start.disabled = false;
            start.style.cursor = "pointer";
        }

        const h = Math.floor(time / 3600000);
        const m = Math.floor((time % 3600000) / 60000);
        const s = Math.floor((time % 60000) / 1000);
        const ms = time % 1000;

        text.textContent = `${h < 10 ? "0" + h : h}: ${m < 10 ? "0" + m : m}: ${s < 10 ? "0" + s : s}: ${ms < 100 ? "0" + ms : ms}`;
    }, 10);
});
