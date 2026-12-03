
/* ==========================================
   THE WARMTH DELIVERY
   Main interaction script
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const scenes = [...document.querySelectorAll(".scene")];
  const backBtn = document.getElementById("backBtn");
  const dotsContainer = document.getElementById("dots");
  const soundBtn = document.getElementById("soundBtn");

  let currentScene = 0;
  let soundEnabled = false;
  let rainEnabled = false;
  let audioContext = null;
  let rainSource = null;
  let rainGain = null;
  let rainFilter = null;
  let rainTimer = null;

  const totalScenes = scenes.length;

  /* ==========================================
     SCENE NAVIGATION
     ========================================== */

  function createDots() {
    if (!dotsContainer) return;

    dotsContainer.innerHTML = "";

    scenes.forEach((scene, index) => {
      const dot = document.createElement("button");

      dot.className = "dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to scene ${index + 1}`);

      dot.addEventListener("click", () => {
        if (index <= currentScene) {
          goToScene(index);
        }
      });

      dotsContainer.appendChild(dot);
    });
  }

  function updateNavigation() {
    const dots = [...document.querySelectorAll(".dot")];

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentScene);
    });

    if (backBtn) {
      backBtn.disabled = currentScene === 0;
    }
  }

  function goToScene(index) {
    if (index < 0 || index >= totalScenes) return;

    scenes.forEach((scene, sceneIndex) => {
      scene.classList.toggle("active", sceneIndex === index);
    });

    currentScene = index;
    updateNavigation();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    updateSiriusForScene(index);
  }

  function nextScene() {
    if (currentScene < totalScenes - 1) {
      goToScene(currentScene + 1);
    }
  }

  function previousScene() {
    if (currentScene > 0) {
      goToScene(currentScene - 1);
    }
  }

  document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", nextScene);
  });

  if (backBtn) {
    backBtn.addEventListener("click", previousScene);
  }

  createDots();
  goToScene(0);

  /* ==========================================
     SWEATER CUSTOMIZER
     ========================================== */

  const sweater = document.getElementById("sweater");
  const fitSelect = document.getElementById("fit");
  const charmSelect = document.getElementById("charm");
  const swatches = document.querySelectorAll(".swatch");
  const sweaterCharm = sweater?.querySelector(".body-knit span");

  swatches.forEach(swatch => {
    swatch.addEventListener("click", () => {
      const color = swatch.dataset.color;

      if (!color || !sweater) return;

      sweater.style.setProperty("--sweater-color", color);

      swatches.forEach(item => {
        item.classList.remove("selected");
      });

      swatch.classList.add("selected");
    });
  });

  if (fitSelect && sweater) {
    fitSelect.addEventListener("change", () => {
      sweater.style.setProperty("--fit", fitSelect.value);
    });
  }

  if (charmSelect && sweaterCharm) {
    charmSelect.addEventListener("change", () => {
      sweaterCharm.textContent = charmSelect.value;
    });
  }

  /* ==========================================
     SIRIUS DIALOGUE
     ========================================== */

  const siriusLines = {
    4: [
      "أهلاً. أنا سيريوس. النجم المسؤول على الطلب ده، ومراقبة إنك متعملش مصيبة. آه، أنا نجم فعلًا. Sirius، لو الاسم مش مألوف بالنسبالك، فدي مشكلتك مش مشكلتي. عمومًا، أنا هنا عشان أوصّلك الهدية وأتأكد إنها وصلت سليمة. ومعلومة صغيرة: أنا مش بشتغل عندك، فبلاش أوامر كتير. أنا بعمل ده غصب عني... تقريبًا."
    ],
    5: [
      "ركز معايا بقى، عشان مش هعيد الكلام مرتين. أولًا: السويتر دي تتعامل معاها باحترام وماتمدش ايدك على حاجه انا ماقلتكش تلمسها. ثانيًا: فيه حاجة مرفقة بيها، متتجاهلهاش. ثالثًا: لو ضغطت على كل حاجة عشوائي، متلومش غير نفسك. خلصنا؟ ممتاز. لأول مرة من ساعة ما بدأت الشغل، حد بيسمع الكلام. معجزة تاريخة يخواتي."
    ],
    6: [
      "يلا، امسكها براحة. مش عايزين نبعتي تقرير عن سويتر اتبهدلت في أول أربع ثواني.",
      "آه، فيه ورقة كمان. واضح إن الموضوع مش مجرد توصيل هدوم. البشر فعلًا بيحبوا يعقدوا الحاجات البسيطة.",
      "خد وقتك في القراءة. مش مستعجل... يعني مش مستني رد فعلك ولا حاجة."
    ],
    7: [
      "متنساش تقلب الورقة. مش هفضل واقف هنا أشرحلك كل حاجة، أنا نجم مش مدرس خصوصي.",
      "حلو. أخيرًا حد بيعرف يتعامل مع ورقة من غير ما يحتاج دليل استخدام."
    ],
    8: [
      "مبروك. بقيت المالك الرسمي للسويتر. شهادة معتمدة منّي شخصيًا، وده شرف مش بيحصل كل يوم."
    ],
    9: [
      "أوووه، بص بص على الحلاوة دي كلها! مين الحريفة اللي عملت كل ده؟ إيه الجمدان ده؟ وبعدين إنت بتبص كده ليه؟ اعمل أي رياكشن حلو يوحّد ربنا، واخلص عشان ورايا طلبات تانية."
    ]
  };

  function setSiriusLine(elementId, text) {
    const element = document.getElementById(elementId);

    if (element) {
      element.textContent = text;
    }
  }

  function updateSiriusForScene(sceneIndex) {
    if (sceneIndex === 6) {
      setSiriusLine("pickupLine", siriusLines[6][0]);
    }

    if (sceneIndex === 7) {
      setSiriusLine("tagLine", siriusLines[7][0]);
    }
  }

  /* ==========================================
     PICK UP THE SWEATER
     ========================================== */

  const pickupSweater = document.getElementById("pickupSweater");
  const pickupNote = document.getElementById("pickupNote");
  const pickupHint = document.getElementById("pickupHint");
  const continuePickup = document.getElementById("continuePickup");

  let sweaterPickedUp = false;

  if (pickupSweater) {
    pickupSweater.addEventListener("click", () => {
      if (sweaterPickedUp) return;

      sweaterPickedUp = true;

      pickupSweater.classList.add("picked-up");

      pickupSweater.innerHTML = `
        <span class="pickup-sweater-icon">🧥</span>
        <span class="pickup-hint">PACKAGE COLLECTED ✓</span>
      `;

      pickupSweater.style.transform = "scale(.96)";
      pickupSweater.style.borderColor = "#d99bad";

      if (pickupNote) {
        pickupNote.classList.remove("hidden");
      }

      if (pickupHint) {
        pickupHint.textContent =
          "There's something attached to your sweater. Tap the note to read it.";
      }

      setSiriusLine("pickupLine", siriusLines[6][1]);

      playTinySound();
    });
  }

  /* ==========================================
     NOTE MODAL
     ========================================== */

  const noteModal = document.getElementById("noteModal");
  const openNote = document.getElementById("openNote");
  const closeNote = document.getElementById("closeNote");

  function showNote() {
    if (!noteModal) return;

    noteModal.classList.remove("hidden");
    noteModal.setAttribute("aria-hidden", "false");

    setSiriusLine("pickupLine", siriusLines[6][2]);

    if (continuePickup) {
      continuePickup.classList.remove("hidden");
    }

    playTinySound();

    closeNote?.focus();
  }

  function hideNote() {
    if (!noteModal) return;

    noteModal.classList.add("hidden");
    noteModal.setAttribute("aria-hidden", "true");

    openNote?.focus();
  }

  if (openNote) {
    openNote.addEventListener("click", showNote);
  }

  if (closeNote) {
    closeNote.addEventListener("click", hideNote);
  }

  if (noteModal) {
    noteModal.addEventListener("click", event => {
      if (event.target === noteModal) {
        hideNote();
      }
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && noteModal && !noteModal.classList.contains("hidden")) {
      hideNote();
    }
  });

  /* ==========================================
     CARE TAG
     ========================================== */

  const careTag = document.getElementById("careTag");

  if (careTag) {
    careTag.addEventListener("click", () => {
      careTag.classList.toggle("flipped");

      const flipped = careTag.classList.contains("flipped");

      setSiriusLine(
        "tagLine",
        flipped
          ? siriusLines[7][1]
          : siriusLines[7][0]
      );

      playTinySound();
    });
  }

  /* ==========================================
     CERTIFICATE PRINT
     ========================================== */

  const saveCert = document.getElementById("saveCert");

  if (saveCert) {
    saveCert.addEventListener("click", () => {
      window.print();
    });
  }

  /* ==========================================
     REPLAY
     ========================================== */

  const replay = document.getElementById("replay");

  if (replay) {
    replay.addEventListener("click", () => {
      sweaterPickedUp = false;

      if (pickupNote) {
        pickupNote.classList.add("hidden");
      }

      if (continuePickup) {
        continuePickup.classList.add("hidden");
      }

      if (pickupHint) {
        pickupHint.textContent =
          "Pick up your sweater to reveal the little note.";
      }

      if (pickupSweater) {
        pickupSweater.innerHTML = `
          <span class="pickup-sweater-icon">🧥</span>
          <span class="pickup-hint">TAP TO PICK UP</span>
        `;
        pickupSweater.style.transform = "";
        pickupSweater.style.borderColor = "";
      }

      if (noteModal) {
        noteModal.classList.add("hidden");
      }

      if (careTag) {
        careTag.classList.remove("flipped");
      }

      if (swatches.length && sweater) {
        const firstColor = swatches[0].dataset.color;

        sweater.style.setProperty("--sweater-color", firstColor);

        swatches.forEach((swatch, index) => {
          swatch.classList.toggle("selected", index === 0);
        });
      }

      if (fitSelect && sweater) {
        fitSelect.value = "1";
        sweater.style.setProperty("--fit", "1");
      }

      if (charmSelect && sweaterCharm) {
        charmSelect.value = "✦";
        sweaterCharm.textContent = "✦";
      }

      goToScene(0);
    });
  }

  /* ==========================================
     AUDIO HELPERS
     ========================================== */

  function getAudioContext() {
    if (!audioContext) {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return null;

      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    return audioContext;
  }

  function playTinySound() {
    if (!soundEnabled) return;

    const context = getAudioContext();

    if (!context) return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(
      880,
      context.currentTime + .12
    );

    gain.gain.setValueAtTime(.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      .07,
      context.currentTime + .02
    );
    gain.gain.exponentialRampToValueAtTime(
      .0001,
      context.currentTime + .2
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + .21);
  }

  /* ==========================================
     RAIN SOUND
     ========================================== */

  function createRain() {
    const context = getAudioContext();

    if (!context || rainSource) return;

    const bufferSize = context.sampleRate * 2;
    const buffer = context.createBuffer(
      1,
      bufferSize,
      context.sampleRate
    );

    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    rainSource = context.createBufferSource();
    rainSource.buffer = buffer;
    rainSource.loop = true;

    rainFilter = context.createBiquadFilter();
    rainFilter.type = "lowpass";
    rainFilter.frequency.value = 1100;

    rainGain = context.createGain();
    rainGain.gain.value = 0;

    rainSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(context.destination);

    rainSource.start();

    rainGain.gain.setTargetAtTime(
      .09,
      context.currentTime,
      .5
    );

    rainEnabled = true;
  }

  function stopRain() {
    if (!rainSource || !audioContext) return;

    rainGain.gain.setTargetAtTime(
      0,
      audioContext.currentTime,
      .25
    );

    const oldSource = rainSource;

    window.setTimeout(() => {
      try {
        oldSource.stop();
      } catch (error) {}

      if (rainSource === oldSource) {
        rainSource = null;
        rainGain = null;
        rainFilter = null;
      }
    }, 1200);

    rainEnabled = false;
  }

  /* ==========================================
     SOUND BUTTON
     ========================================== */

  function updateSoundButton() {
    if (!soundBtn) return;

    soundBtn.textContent = soundEnabled
      ? "♫ Sound on"
      : "♫ Sound off";

    soundBtn.setAttribute(
      "aria-pressed",
      String(soundEnabled)
    );
  }

  if (soundBtn) {
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;

      if (soundEnabled) {
        getAudioContext();
        createRain();
      } else {
        stopRain();
      }

      updateSoundButton();
    });
  }

  updateSoundButton();

  /* ==========================================
     OPTIONAL SPOTIFY PLAYER
     ========================================== */

  const spotifyFrame = document.getElementById("spotifyPlayer");

  if (spotifyFrame) {
    spotifyFrame.setAttribute(
      "allow",
      "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    );
  }

  /* ==========================================
     ACCESSIBILITY
     ========================================== */

  if (noteModal) {
    noteModal.setAttribute("aria-hidden", "true");
  }

  /* ==========================================
     INITIAL STATE
     ========================================== */

  if (continuePickup) {
    continuePickup.classList.add("hidden");
  }

  if (pickupNote) {
    pickupNote.classList.add("hidden");
  }

  if (noteModal) {
    noteModal.classList.add("hidden");
  }

  console.log("The Warmth Delivery is ready.");
});
