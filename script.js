function checkPassword() {
  const correctPassword = "ilovenaksh";
  const enteredPassword = document.getElementById("password-input").value;

  if (enteredPassword === correctPassword) {
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  } else {
    document.getElementById("error-message").textContent = "Wrong password 💔 Try again.";
  }
}



document.addEventListener("DOMContentLoaded", () => {
  // Helper: Safely query elements
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // Glitter Overlay — moving little hearts and stars
  const glitter = $("#glitter");
  if (glitter) {
    const isGifts = document.body.classList.contains("gifts-page");
    const COUNT = isGifts ? 80 : 42;
    for (let i = 0; i < COUNT; i++) {
      const el = document.createElement("span");
      el.className = "g-item";
      if (isGifts) {
        el.textContent = Math.random() < 0.6 ? "✨" : "⭐";
      } else {
        el.textContent = Math.random() < 0.6 ? "💖" : "⭐";
      }
      el.style.setProperty("--x", Math.round(Math.random() * 100) + "%");
      el.style.setProperty("--size", 12 + Math.round(Math.random() * 12) + "px");
      el.style.setProperty("--dur", 10 + Math.round(Math.random() * 10) + "s");
      el.style.setProperty("--delay", Math.round(Math.random() * 6) + "s");
      glitter.appendChild(el);
    }
  }

  // MUSIC TOGGLE (Landing page)
  const bgMusic = $("#bgMusic");
  const musicToggle = $("#musicToggle");
  let musicStarted = false;

  // Auto-start background music on first user interaction (click)
  if (bgMusic && musicToggle) {
    const startMusicIfNeeded = () => {
      if (musicStarted) return;
      musicStarted = true;
      bgMusic.volume = 0.6;
      bgMusic
        .play()
        .then(() => {
          musicToggle.classList.add("playing");
        })
        .catch(() => {
          // Some browsers require explicit interaction. Toggle will still work.
        });
      document.removeEventListener("click", startMusicIfNeeded);
    };
    document.addEventListener("click", startMusicIfNeeded, { once: true });

    // Toggle button to play/pause music
    musicToggle.addEventListener("click", (e) => {
      e.preventDefault();
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicToggle.classList.add("playing");
        });
      } else {
        bgMusic.pause();
        musicToggle.classList.remove("playing");
      }
    });
  }

  // GIFTS PAGE INTERACTIONS
  const gifts = $$(".gift");
  const modals = $$(".modal");

  // Open modal by id (e.g., "letter", "edit", "song")
  const openModal = (key) => {
    const el = $(`#modal-${key}`);
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    if (key === "song") {
      const audio = $("#songAudio");
      const disc = $("#cd");
      if (audio) {
        audio.play().then(() => {
          if (disc) disc.classList.add("playing");
        }).catch(() => {});
      }
    }
  };
  // Close modal
  const closeModal = (el) => {
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  };

  // Gift click/keyboard handlers
  gifts.forEach((gift) => {
    const key = gift.getAttribute("data-gift");
    gift.addEventListener("click", () => openModal(key));
    gift.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(key);
      }
    });
  });

  // Close via [x] buttons
  $$("[data-close]").forEach((btn) =>
    btn.addEventListener("click", () => closeModal(btn.closest(".modal")))
  );
  // Close when clicking backdrop
  modals.forEach((m) =>
    m.addEventListener("click", (e) => {
      if (e.target === m) closeModal(m);
    })
  );
  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modals.forEach((m) => closeModal(m));
    }
  });

  // SECRET HEARTS — reveal after 5 clicks
  const heartButtons = $$(".click-heart");
  const secret = $("#secret-message");
  let heartClicks = 0;
  if (heartButtons.length && secret) {
    heartButtons.forEach((hb) =>
      hb.addEventListener("click", () => {
        heartClicks++;
        if (heartClicks >= 5 && secret.hasAttribute("hidden")) {
          secret.removeAttribute("hidden");
        }
      })
    );
  }

  // SONG PLAYER — play/pause + rotating CD
  const songAudio = $("#songAudio");
  const songPlay = $("#songPlay");
  const songPause = $("#songPause");
  const cd = $("#cd");
  if (songAudio && songPlay && songPause && cd) {
    songPlay.addEventListener("click", () => {
      songAudio.play().catch(() => {});
      cd.classList.add("playing");
    });
    songPause.addEventListener("click", () => {
      songAudio.pause();
      cd.classList.remove("playing");
    });
    // Keep CD state in sync if user uses native controls or ends
    songAudio.addEventListener("play", () => cd.classList.add("playing"));
    songAudio.addEventListener("pause", () => cd.classList.remove("playing"));
    songAudio.addEventListener("ended", () => cd.classList.remove("playing"));
  }
});
