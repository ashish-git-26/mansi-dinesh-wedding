const urlParams = new URLSearchParams(window.location.search);
const YOUR_WHATSAPP_NUMBER = (urlParams.get("to") || "").replace(/\D/g, "");

const curtainWrapper = document.getElementById("curtainWrapper");
const openBtn = document.getElementById("openBtn");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

// Open Royal Curtains & Start Music
openBtn.addEventListener("click", () => {
    curtainWrapper.classList.add("open");
    bgMusic.play().then(() => {
        isPlaying = true;
        musicBtn.classList.add("playing");
    }).catch(() => {
        isPlaying = false;
    });
    setTimeout(revealOnScroll, 400);
});

// Music Play / Pause
musicBtn.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove("playing");
    } else {
        bgMusic.play();
        musicBtn.classList.add("playing");
    }
    isPlaying = !isPlaying;
});

// Direct WhatsApp Shubhechha Message
document.getElementById("wishBtn").addEventListener("click", () => {
    if (!YOUR_WHATSAPP_NUMBER) {
        alert("कृपया योग्य WhatsApp नंबर असलेली लिंक वापरा.");
        return;
    }
    const msg = encodeURIComponent("मानसी आणि दिनेश यांना शुभविवाहाच्या खूप खूप शुभेच्छा! त्यांच्या पुढील आयुष्यासाठी मनःपूर्वक सदिच्छा. 💐✨");
    window.open(`https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${msg}`, "_blank");
});

// Countdown Timer (27 Dec 2026, 6:48 PM)
const weddingDate = new Date("December 27, 2026 18:48:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById("countdown").innerHTML = "<h3>शुभविवाह सोहळा सुरू झाला आहे!</h3>";
        return;
    }

    document.getElementById("days").innerText = String(Math.floor(distance / (1000 * 60 * 60 * 24))).padStart(2, "0");
    document.getElementById("hours").innerText = String(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, "0");
    document.getElementById("minutes").innerText = String(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, "0");
    document.getElementById("seconds").innerText = String(Math.floor((distance % (1000 * 60)) / 1000)).padStart(2, "0");
}, 1000);

// Scroll Reveal
function revealOnScroll() {
    document.querySelectorAll(".reveal").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);

// Subtle Golden Sparkles
const sparkleContainer = document.getElementById("sparkles");
for (let i = 0; i < 24; i++) {
    const s = document.createElement("div");
    s.classList.add("sparkle");
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = (Math.random() * 6 + 6) + "s";
    s.style.animationDelay = (Math.random() * 6) + "s";
    sparkleContainer.appendChild(s);
}