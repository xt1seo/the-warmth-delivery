
(() => {
  "use strict";

  const scenes = [...document.querySelectorAll(".scene")];
  const backBtn = document.getElementById("backBtn");
  const dotsContainer = document.getElementById("dots");
  const soundBtn = document.getElementById("soundBtn");

  let currentScene = 0;
  let soundEnabled = false;
  let audioContext = null;

  const totalScenes = scenes.length;

  // Scene navigation
  function showScene(index) {
    if (index < 0 || index >= totalScenes) return;

    currentScene = index;

    scenes.forEach((scene, i) => {
      scene.classList.toggle("active", i === index);
    });

    backBtn.disabled = index === 0;

    document.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    if (soundEnabled) playTone(520, 0.12);
  }

  // Create navigation dots
  scenes.forEach((_, index) => {
    const dot = document.createElement("button");

    dot.className = "dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to scene ${index + 1}`);

    dot.addEventListener("click", () => {
      showScene(index);
    });

    dotsContainer.appendChild(dot);
  });

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
      showScene(currentScene + 1);
    });
  });

  backBtn.addEventListener("click", () => {
    showScene(currentScene - 1);
  });

  // Sweater customization
  const sweater = document.getElementById("sweater");
  const fitSelect = document.getElementById("fit");
  const charmSelect = document.getElementById("charm");
  const charmDisplay = sweater.querySelector(".body-knit span");

  document.querySelectorAll(".swatch").forEach(swatch => {
    swatch.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach(item => {
        item.classList.remove("selected");
      });

      swatch.classList.add("selected");

      sweater.style.setProperty(
        "--sweater-color",
        swatch.dataset.color
      );

      if (soundEnabled) playTone(650, 0.08);
    });
  });

  fitSelect.addEventListener("change", () => {
    sweater.style.setProperty(
      "--fit",
      fitSelect.value
    );
  });

  charmSelect.addEventListener("change", () => {
    charmDisplay.textContent = charmSelect.value;
  });

  // Gift opening
  const gift = document.getElementById("gift");
  const revealedSweater = document.getElementById("revealedSweater");
  const openGift = document.getElementById("openGift");
  const continueGift = document.getElementById("continueGift");

  openGift.addEventListener("click", () => {
    gift.classList.add("open");

    setTimeout(() => {
      revealedSweater.classList.add("show");
    }, 450);

    openGift.disabled = true;
    openGift.textContent = "Your package is open ✦";

    continueGift.classList.remove("hidden");

    if (soundEnabled) {
      playTone(520, 0.15);
      setTimeout(() => playTone(780, 0.2), 180);
    }
  });

  // Care label flip
  const careTag = document.getElementById("careTag");

  careTag.addEventListener("click", () => {
    careTag.classList.toggle("flipped");

    if (soundEnabled) playTone(600, 0.1);
  });

  // Certificate printing
  document.getElementById("saveCert").addEventListener("click", () => {
    window.print();
  });

  // Replay the delivery
  document.getElementById("replay").addEventListener("click", () => {
    gift.classList.remove("open");
    revealedSweater.classList.remove("show");

    openGift.disabled = false;
    openGift.innerHTML = 'Open your package <span>✧</span>';

    continueGift.classList.add("hidden");
    careTag.classList.remove("flipped");

    sweater.style.setProperty("--fit", "1");
    sweater.style.setProperty("--sweater-color", "#762b48");

    fitSelect.value = "1";
    charmSelect.value = "✦";
    charmDisplay.textContent = "✦";

    document.querySelectorAll(".swatch").forEach((item, i) => {
      item.classList.toggle("selected", i === 0);
    });

    showScene(0);
  });

  // Optional sound effects
  function playTone(frequency, duration) {
    if (!soundEnabled) return;

    try {
      audioContext ||= new (
        window.AudioContext ||
        window.webkitAudioContext
      )();

      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(
        0.045,
        audioContext.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + duration
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start();
      oscillator.stop(audioContext.currentTime + duration);
    } catch (error) {
      console.warn("Sound is unavailable:", error);
    }
  }

  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;

    soundBtn.textContent = soundEnabled
      ? "♫ Sound on"
      : "♫ Sound off";

    soundBtn.setAttribute(
      "aria-pressed",
      String(soundEnabled)
    );

    if (soundEnabled) playTone(660, 0.15);
  });

  // Initial state
  showScene(0);

})();
                            
