const audio = document.getElementById("birthdayAudio");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const progressBar = document.getElementById("progressBar");
const celebrateBtn = document.getElementById("celebrateBtn");

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicLabel.textContent = "Pause music";
      musicToggle.classList.add("playing");
    } catch (error) {
      musicLabel.textContent = "Add music file";
      alert("Add your birthday.mp3 file inside the music folder, then try again.");
    }
  } else {
    audio.pause();
    musicLabel.textContent = "Play music";
    musicToggle.classList.remove("playing");
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
});

function launchConfetti(amount = 100) {
  const symbols = ["✦", "●", "■", "♥", "✧", "★"];
  const colours = ["#ff5cb8", "#4de5e5", "#ffd66b", "#9b7bff", "#8cff9b", "#ff8b5c"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.color = colours[Math.floor(Math.random() * colours.length)];
    piece.style.fontSize = `${8 + Math.random() * 15}px`;
    piece.style.animationDuration = `${2.5 + Math.random() * 3}s`;
    piece.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6500);
  }
}

function popScrollPoppers() {
  ["left", "right"].forEach((side) => {
    const popper = document.createElement("div");
    popper.className = `scroll-popper ${side}`;
    popper.textContent = "🎉";
    document.body.appendChild(popper);
    setTimeout(() => popper.remove(), 1000);
  });
  launchConfetti(14);
}

let lastScrollPop = 0;
let scrollPopTimer;
window.addEventListener("scroll", () => {
  const now = Date.now();

  if (now - lastScrollPop > 550) {
    lastScrollPop = now;
    clearTimeout(scrollPopTimer);
    scrollPopTimer = setTimeout(popScrollPoppers, 70);
  }
}, { passive: true });

celebrateBtn.addEventListener("click", () => {
  launchConfetti(190);
  popScrollPoppers();
});
window.addEventListener("load", () => setTimeout(() => launchConfetti(55), 500));
