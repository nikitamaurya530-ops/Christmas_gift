function openGift() {
    const gift = document.getElementById("gift");

    if (gift.classList.contains("open")) return;

    gift.classList.add("open");

    document.getElementById("instruction").style.display = "none";

    setTimeout(() => {
        document.getElementById("message").style.display = "block";
        createSnow();
    }, 700);
}

function resetGift() {
    document.getElementById("gift").classList.remove("open");
    document.getElementById("message").style.display = "none";
    document.getElementById("instruction").style.display = "block";
}

function createSnow() {
    for (let i = 0; i < 35; i++) {
        const snow = document.createElement("div");
        snow.innerHTML = "❄";
        snow.style.position = "fixed";
        snow.style.left = Math.random() * 100 + "vw";
        snow.style.top = "-20px";
        snow.style.color = "white";
        snow.style.fontSize = "20px";
        snow.style.pointerEvents = "none";
        snow.style.zIndex = "5";
        document.body.appendChild(snow);

        const duration = 3000 + Math.random() * 3000;

        snow.animate([
            { transform: "translateY(0)", opacity: 1 },
            { transform: "translateY(110vh)", opacity: 0 }
        ], {
            duration: duration
        });

        setTimeout(() => snow.remove(), duration);
    }
}
