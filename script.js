/* ==========================================================================
   ✿  EDIT YOUR GIFT HERE  ✿
   Everything you might want to personalise lives in this top block.
   Change the text and file names below, save, and you're done.
   ========================================================================== */

const SITE = {
  // Text on the welcome screen ("heroName" gets the handwritten pink highlight)
  heroName: "Ayouta",
  heroTitle: "Happy early birthday, Ayouta",
  heroSubtitle: "Madem manajmouch naadiw 3idmiledk maa badhna f devoirat i wanted to make today special for you.",
  buttonLabel: "Open your gift",
  finalGiftMessage: "check your valorant acc for the last gift :3",
  footerText: "Made with all my love for Ayouta"
};

const BIRTHDAY = {
  // January 6, 2027 at 00:00 — uses the phone/computer's local time
  year: 2027,
  month: 1,     // 1 = January
  day: 6,
  hour: 0,
  minute: 0,
  message: "Happy Birthday!"
};

/* --------------------------------------------------------------------------
   PHOTO WALL
   Put your pictures in the "images" folder, then write just the file name.
   Example: "images/our-first-date.jpg"  ->  file: "our-first-date.jpg"
   If a file is missing (or left blank), a pretty placeholder is shown.
   "tilt" is the little polaroid angle in degrees (try -4 to 4).
   -------------------------------------------------------------------------- */
const PHOTOS = [
  { file: "photo-1.jpg.jpg", caption: "The smile that still makes my whole day", tilt: -3 },
  { file: "photo-2.jpg.jpg", caption: "Sometimes a little picture makes my whole day :3", tilt: 2.5 },
  { file: "photo-3.jpg.jpg", caption: "my fav pic of you of all time ", tilt: -2 }
];

/* --------------------------------------------------------------------------
   THE LETTER
   Replace the paragraphs below with your own words.
   Each string in "paragraphs" becomes a separate paragraph.
   -------------------------------------------------------------------------- */
const LETTER = {
  salutation: "A7la ayoutaa",
  paragraphs: [
    "Happy birthday l a7la w a3az ayouta fl aalem thanks for being a part of my life w thank you for living it with me w being with me fl khayeb kbal lbehi",
    "Habit nkolk eli nhebek barcha w rak ensena mouhema barcha f hyeti w lyoum youfa laam w nchlh laam jey wel aawem jeyin lkol yetaadew alina bel khir",
    "Shih mazel mch lyoum bday teek ama i wanted to make today special for you khater momkn nhar 3idmiledk tkoun makch mawjouda so here u go",
    "Enty ensena behya barcha w you deserve all the happiness f denya lkol wrabi aatik kol khir w rani ena dima maak win matesthakni w happy birthdayyyyy mar okhraa"
  ],
  signature: "From zeldy, with all my love"
};

/* ==========================================================================
   ✿  END OF EDITING AREA — no need to change anything below this line  ✿
   ========================================================================== */

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const formatTwo = (n) => String(n).padStart(2, "0");

/* ---------- Nice local placeholder when a picture is missing ---------- */
function placeholderDataUri(label) {
  const safe = String(label || "Your photo")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 620">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fdf1f2"/>
        <stop offset="1" stop-color="#f6dde1"/>
      </linearGradient>
    </defs>
    <rect width="600" height="620" fill="url(#g)"/>
    <rect x="28" y="28" width="544" height="564" rx="8" fill="none" stroke="#e5a9b6" stroke-width="3" stroke-dasharray="10 10" opacity="0.8"/>
    <path d="M300 355s-96-58-96-125c0-40 30-68 66-68 19 0 27 8 30 16 3-8 11-16 30-16 36 0 66 28 66 68 0 67-96 125-96 125Z" fill="#e5a9b6" opacity="0.72"/>
    <text x="300" y="435" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="34" fill="#8c626c">A photo will live here</text>
    <text x="300" y="480" text-anchor="middle" font-family="Georgia, serif" font-size="21" fill="#a38087">${safe}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function setImageWithFallback(img, file, label) {
  img.dataset.fallbackUsed = "";
  img.onerror = () => {
    if (img.dataset.fallbackUsed === "1") return;
    img.dataset.fallbackUsed = "1";
    img.src = placeholderDataUri(label || file || "Your photo");
  };
  const clean = (file || "").trim();
  img.src = clean ? "images/" + clean : placeholderDataUri(label || "Your photo");
}

/* ---------- Small floating hearts ---------- */
function createFloatingHearts() {
  const layer = document.getElementById("hearts-layer");
  const count = window.innerWidth < 600 ? 8 : 14;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 21s-8-4.9-8-10.7C4 6.9 6.7 4.5 9.5 4.5c1.4 0 2.1.6 2.5 1.2.4-.6 1.1-1.2 2.5-1.2C17.3 4.5 20 6.9 20 10.3 20 16.1 12 21 12 21Z"/></svg>';
    const size = 9 + Math.random() * 11;
    heart.style.width = size + "px";
    heart.style.height = size + "px";
    heart.style.left = Math.random() * 94 + "%";
    heart.style.setProperty("--duration", (15 + Math.random() * 14) + "s");
    heart.style.setProperty("--delay", (-Math.random() * 28) + "s");
    heart.style.setProperty("--sway", ((Math.random() * 2 - 1) * 36) + "px");
    heart.style.setProperty("--opacity", (0.14 + Math.random() * 0.14).toFixed(2));
    layer.appendChild(heart);
  }
}

/* ---------- Confetti (no libraries) ---------- */
const confettiCanvas = document.getElementById("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiParticles = [];
let confettiFrame = null;

function resizeConfettiCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function launchConfetti() {
  if (prefersReducedMotion()) return;
  resizeConfettiCanvas();
  const colors = ["#e5a9b6", "#b96c7c", "#f3c8d0", "#c9a87c", "#fff4e6", "#d98fa1"];
  const count = window.innerWidth < 600 ? 85 : 140;
  confettiParticles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * window.innerHeight * 0.5,
    vx: (Math.random() - 0.5) * 2.8,
    vy: 1.8 + Math.random() * 2.6,
    size: 5 + Math.random() * 7,
    rotation: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.14,
    color: colors[Math.floor(Math.random() * colors.length)],
    heart: Math.random() > 0.55,
    life: 0
  }));

  if (confettiFrame) cancelAnimationFrame(confettiFrame);

  function drawHeart(size) {
    confettiCtx.beginPath();
    confettiCtx.moveTo(0, size * 0.35);
    confettiCtx.bezierCurveTo(-size, -size * 0.2, -size * 0.5, -size, 0, -size * 0.35);
    confettiCtx.bezierCurveTo(size * 0.5, -size, size, -size * 0.2, 0, size * 0.35);
    confettiCtx.fill();
  }

  function tick() {
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = 0;
    confettiParticles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx += Math.sin(p.life * 0.05 + p.rotation) * 0.02;
      p.rotation += p.spin;
      p.life += 1;
      if (p.y < window.innerHeight + 40 && p.life < 360) {
        alive++;
        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.rotation);
        confettiCtx.globalAlpha = Math.min(1, (360 - p.life) / 90);
        confettiCtx.fillStyle = p.color;
        if (p.heart) drawHeart(p.size);
        else confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        confettiCtx.restore();
      }
    });
    if (alive > 0) {
      confettiFrame = requestAnimationFrame(tick);
    } else {
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confettiFrame = null;
    }
  }
  tick();
}

window.addEventListener("resize", resizeConfettiCanvas);

/* ---------- Countdown ---------- */
function initCountdown() {
  const target = new Date(
    BIRTHDAY.year,
    BIRTHDAY.month - 1,
    BIRTHDAY.day,
    BIRTHDAY.hour || 0,
    BIRTHDAY.minute || 0,
    0,
    0
  );
  const grid = document.getElementById("countdown-grid");
  const dateLabel = document.getElementById("countdown-date");
  const birthdayState = document.getElementById("birthday-state");
  const units = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    minutes: document.getElementById("cd-minutes"),
    seconds: document.getElementById("cd-seconds")
  };
  let celebrated = false;

  dateLabel.textContent = `${new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(target)} · ${formatTwo(BIRTHDAY.hour || 0)}:${formatTwo(BIRTHDAY.minute || 0)}`;

  function showBirthday() {
    grid.hidden = true;
    dateLabel.hidden = true;
    birthdayState.hidden = false;
    if (!celebrated) {
      celebrated = true;
      launchConfetti();
    }
  }

  function update() {
    const remaining = target.getTime() - Date.now();
    if (remaining <= 0) {
      showBirthday();
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    units.days.textContent = formatTwo(Math.floor(totalSeconds / 86400));
    units.hours.textContent = formatTwo(Math.floor((totalSeconds % 86400) / 3600));
    units.minutes.textContent = formatTwo(Math.floor((totalSeconds % 3600) / 60));
    units.seconds.textContent = formatTwo(totalSeconds % 60);
  }

  update();
  setInterval(update, 1000);
  document.getElementById("celebrate-again").addEventListener("click", launchConfetti);
}

/* ---------- Photo wall + full-screen viewer ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
let lastFocused = null;

function openLightbox(index) {
  const photo = PHOTOS[index];
  lastFocused = document.activeElement;
  lightboxCaption.textContent = photo.caption;
  lightboxImage.alt = photo.caption;
  setImageWithFallback(lightboxImage, photo.file, photo.caption);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

function initPhotoWall() {
  const wall = document.getElementById("photo-wall");
  PHOTOS.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "polaroid";
    button.style.setProperty("--tilt", (photo.tilt || 0) + "deg");
    button.setAttribute("aria-label", "Open photo: " + photo.caption);

    const frame = document.createElement("span");
    frame.className = "polaroid__frame";
    const img = document.createElement("img");
    img.className = "polaroid__img";
    img.alt = photo.caption;
    img.loading = "lazy";
    setImageWithFallback(img, photo.file, photo.caption);
    frame.appendChild(img);

    const caption = document.createElement("span");
    caption.className = "polaroid__caption";
    caption.textContent = photo.caption;

    button.append(frame, caption);
    button.addEventListener("click", () => openLightbox(index));
    wall.appendChild(button);
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
}

/* ---------- Envelope & typewriter letter ---------- */
function initLetter() {
  const stage = document.getElementById("letter-stage");
  const envelope = document.getElementById("envelope");
  const hint = document.getElementById("envelope-hint");
  const paper = document.getElementById("letter-paper");
  const salutation = document.getElementById("letter-salutation");
  const body = document.getElementById("letter-body");
  const signature = document.getElementById("letter-signature");
  const replay = document.getElementById("letter-replay");

  const lines = [LETTER.salutation, ...LETTER.paragraphs, LETTER.signature];
  const elements = [salutation];
  LETTER.paragraphs.forEach(() => {
    const p = document.createElement("p");
    body.appendChild(p);
    elements.push(p);
  });
  elements.push(signature);

  let timer = null;

  function typeLetter() {
    clearTimeout(timer);
    replay.hidden = true;
    paper.setAttribute("aria-live", "off");
    elements.forEach((el) => { el.textContent = ""; });

    if (prefersReducedMotion()) {
      elements.forEach((el, i) => { el.textContent = lines[i]; });
      paper.setAttribute("aria-live", "polite");
      replay.hidden = false;
      return;
    }

    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    cursor.setAttribute("aria-hidden", "true");
    let lineIndex = 0;
    let charIndex = 0;

    function step() {
      if (lineIndex >= lines.length) {
        cursor.remove();
        paper.setAttribute("aria-live", "polite");
        replay.hidden = false;
        return;
      }
      const el = elements[lineIndex];
      const text = lines[lineIndex];
      if (charIndex === 0) el.appendChild(cursor);

      if (charIndex < text.length) {
        const ch = text.charAt(charIndex);
        el.insertBefore(document.createTextNode(ch), cursor);
        charIndex++;
        const pause = /[.!?]/.test(ch) ? 110 : /[,;:]/.test(ch) ? 55 : 14;
        timer = setTimeout(step, pause);
      } else {
        lineIndex++;
        charIndex = 0;
        cursor.remove();
        timer = setTimeout(step, 240);
      }
    }
    step();
  }

  envelope.addEventListener("click", () => {
    const isOpen = stage.classList.contains("is-open");
    if (!isOpen) {
      stage.classList.add("is-open");
      envelope.setAttribute("aria-expanded", "true");
      envelope.setAttribute("aria-label", "Letter is open. Tap to read it again.");
      hint.textContent = "For you, always";
    }
    typeLetter();
  });

  replay.addEventListener("click", typeLetter);
}

/* ---------- Reveal on scroll ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((el) => el.classList.add("in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  items.forEach((el) => observer.observe(el));
}

/* ---------- Put it all together ---------- */
(function applySiteText() {
  const title = document.getElementById("hero-title");
  const index = SITE.heroTitle.indexOf(SITE.heroName);
  title.textContent = "";
  if (index === -1) {
    title.textContent = SITE.heroTitle;
  } else {
    const highlight = document.createElement("span");
    highlight.textContent = SITE.heroName;
    title.append(
      document.createTextNode(SITE.heroTitle.slice(0, index)),
      highlight,
      document.createTextNode(SITE.heroTitle.slice(index + SITE.heroName.length))
    );
  }
  document.querySelector(".hero__subtitle").textContent = SITE.heroSubtitle;
  document.getElementById("open-gift").querySelector("span").textContent = SITE.buttonLabel;
  document.querySelector(".birthday-state__message").textContent = BIRTHDAY.message;
  document.querySelector(".birthday-state__note").textContent =
    `Today is all yours, ${SITE.heroName}. I hope it feels as lovely as you make everyone else feel.`;
  document.querySelector(".envelope__label").textContent = `To ${SITE.heroName} · with love`;
  document.getElementById("final-gift-message").textContent = SITE.finalGiftMessage;
  document.querySelector(".footer p").textContent = SITE.footerText;
})();

document.getElementById("open-gift").addEventListener("click", () => {
  document.getElementById("gift").scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth"
  });
});

createFloatingHearts();
initCountdown();
initPhotoWall();
initLetter();
initScrollReveal();
