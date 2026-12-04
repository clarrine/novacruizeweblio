const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");

if (dot && ring && window.matchMedia("(pointer: fine)").matches) {
  let ringX = 0;
  let ringY = 0;
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  const animateCursor = () => {
    ringX += (mouseX - ringX) * 0.13;
    ringY += (mouseY - ringY) * 0.13;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("mouseenter", () => ring.classList.add("active"));
    element.addEventListener("mouseleave", () => ring.classList.remove("active"));
  });
}

const profileImage = document.querySelector("#profileImage");
const profileFallback = document.querySelector("#profileFallback");

if (profileImage && profileFallback) {
  const showProfileImage = () => {
    profileImage.classList.remove("is-hidden");
    profileFallback.classList.add("is-hidden");
  };
  const showProfileFallback = () => {
    profileImage.classList.add("is-hidden");
    profileFallback.classList.remove("is-hidden");
  };

  profileImage.addEventListener("load", showProfileImage);
  profileImage.addEventListener("error", showProfileFallback);
  if (profileImage.complete && profileImage.naturalWidth > 0) showProfileImage();
}

/* Ash & Ember Dissolve Cycle */
const ashFrame = document.querySelector("#ashFrame");
const ashCanvas = document.querySelector("#ashCanvas");

if (ashFrame && ashCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = ashCanvas.getContext("2d");
  let particles = [];

  function resizeAshCanvas() {
    ashCanvas.width = ashFrame.clientWidth;
    ashCanvas.height = ashFrame.clientHeight;
  }
  resizeAshCanvas();
  window.addEventListener("resize", resizeAshCanvas);

  function spawnAsh(count) {
    const w = ashCanvas.width;
    const h = ashCanvas.height;
    for (let i = 0; i < count; i++) {
      const ember = Math.random() > 0.45;
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -0.6 - Math.random() * 1.8,
        size: 1.5 + Math.random() * 3.5,
        alpha: 0.95,
        decay: 0.008 + Math.random() * 0.012,
        color: ember ? "rgba(216, 180, 254," : "rgba(180, 170, 195,"
      });
    }
  }

  function animateAsh() {
    ctx.clearRect(0, 0, ashCanvas.width, ashCanvas.height);
    particles = particles.filter((p) => p.alpha > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      ctx.fillStyle = `${p.color}${Math.max(0, p.alpha)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(animateAsh);
  }
  animateAsh();

  setInterval(() => {
    ashFrame.classList.add("is-ash");
    spawnAsh(130);
    setTimeout(() => {
      spawnAsh(70);
      ashFrame.classList.remove("is-ash");
    }, 1700);
  }, 6500);
}

/* Font + Colour Cycling when clicking headings or the font switcher button */
const fontColorThemes = [
  { label: "Serif · Violet", font: '"Instrument Serif", Georgia, serif', accent: "#8b5cf6", soft: "#c4b5fd" },
  { label: "Display · Cyan", font: '"Syne", sans-serif', accent: "#22d3ee", soft: "#a5f3fc" },
  { label: "Sans · Rose", font: '"DM Sans", sans-serif', accent: "#fb7185", soft: "#fecdd3" },
  { label: "Serif · Amber", font: '"Instrument Serif", Georgia, serif', accent: "#fbbf24", soft: "#fde68a" }
];
let fontThemeIndex = 0;
const fontColorButton = document.querySelector("#fontColorButton");

function applyFontAndColorTheme(index) {
  const theme = fontColorThemes[index];
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--heading-font", theme.font);
  rootStyle.setProperty("--coral", theme.accent);
  rootStyle.setProperty("--yellow", theme.soft);
  if (fontColorButton) {
    fontColorButton.textContent = `Font & Colour: ${theme.label}`;
  }
}

function cycleFontAndColor() {
  fontThemeIndex = (fontThemeIndex + 1) % fontColorThemes.length;
  applyFontAndColorTheme(fontThemeIndex);
}

if (fontColorButton) {
  fontColorButton.addEventListener("click", cycleFontAndColor);
}

document.querySelectorAll(".font-cycle-target").forEach((heading) => {
  heading.addEventListener("click", cycleFontAndColor);
});

const paletteModes = [
  {
    name: "Deep Violet",
    sections: [
      ["#8b5cf6", "#c4b5fd", "#6d28d9", "#a855f7"],
      ["#7c3aed", "#c4b5fd", "#5b21b6", "#a855f7"],
      ["#a78bfa", "#d8b4fe", "#6d28d9", "#c084fc"],
      ["#7e22ce", "#c4b5fd", "#9333ea", "#a855f7"]
    ]
  },
  {
    name: "Neon Violet",
    sections: [
      ["#a855f7", "#e9d5ff", "#7e22ce", "#c084fc"],
      ["#9333ea", "#d8b4fe", "#6b21a8", "#c026d3"],
      ["#c084fc", "#e9d5ff", "#7e22ce", "#a855f7"],
      ["#9333ea", "#f0abfc", "#7e22ce", "#d946ef"]
    ]
  },
  {
    name: "Royal Purple",
    sections: [
      ["#6d28d9", "#c4b5fd", "#4c1d95", "#8b5cf6"],
      ["#7e22ce", "#d8b4fe", "#581c87", "#9333ea"],
      ["#8b5cf6", "#ddd6fe", "#5b21b6", "#a78bfa"],
      ["#6b21a8", "#d8b4fe", "#7e22ce", "#a855f7"]
    ]
  },
  {
    name: "Amethyst Glow",
    sections: [
      ["#9333ea", "#e9d5ff", "#7e22ce", "#d946ef"],
      ["#a855f7", "#f0abfc", "#701a75", "#c026d3"],
      ["#c084fc", "#f5d0fe", "#86198f", "#e879f9"],
      ["#7e22ce", "#f0abfc", "#9333ea", "#d946ef"]
    ]
  }
];

const sectionIndexes = { sunset: 0, electric: 1, night: 2, pop: 3 };
const paletteButton = document.querySelector("#paletteButton");
const paletteSections = document.querySelectorAll("[data-palette]");
let paletteIndex = 0;
let currentSectionPalette = "sunset";

function applySectionPalette(sectionName) {
  const sectionIndex = sectionIndexes[sectionName];
  if (sectionIndex === undefined) return;
  currentSectionPalette = sectionName;

  const [coral, yellow, blue, acid] = paletteModes[paletteIndex].sections[sectionIndex];
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--coral", coral);
  rootStyle.setProperty("--yellow", yellow);
  rootStyle.setProperty("--blue", blue);
  rootStyle.setProperty("--acid", acid);
}

const paletteObserver = new IntersectionObserver((entries) => {
  const visibleSections = entries.filter((entry) => entry.isIntersecting);
  if (visibleSections.length === 0) return;

  visibleSections.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
  applySectionPalette(visibleSections[0].target.dataset.palette);
}, { threshold: [0.2, 0.4, 0.65] });

paletteSections.forEach((section) => paletteObserver.observe(section));

if (paletteButton) {
  paletteButton.addEventListener("click", () => {
    paletteIndex = (paletteIndex + 1) % paletteModes.length;
    paletteButton.textContent = `Palette: ${paletteModes[paletteIndex].name}`;
    applySectionPalette(currentSectionPalette);
  });
}

const roleTicker = document.querySelector("#roleTickerText");
const roles = ["Cyber Security", "Graphic Design", "Web Design", "IT Support"];
let roleIndex = 0;

if (roleTicker && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleTicker.textContent = roles[roleIndex];
  }, 2400);
}

const filterButtons = document.querySelectorAll(".filter-pill");
const projectCards = document.querySelectorAll(".project[data-category]");
const projectSearch = document.querySelector("#projectSearch");
const emptyMessage = document.querySelector("#emptyMessage");
let selectedCategory = "all";

function filterProjects() {
  if (!projectSearch) return;
  const query = projectSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  projectCards.forEach((card) => {
    const categoryMatches = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const content = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    const queryMatches = content.includes(query);
    const visible = categoryMatches && queryMatches;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    filterProjects();
  });
});

if (projectSearch) {
  projectSearch.addEventListener("input", filterProjects);
}

document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    projectSearch &&
    !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
  ) {
    event.preventDefault();
    projectSearch.focus();
  }
});

const skillFocus = document.querySelector("#skillFocus");
const skillDescriptions = {
  cyber: "Cyber Security — Diploma qualification and a security-aware approach to digital work.",
  design: "Graphic Design — Certificate training in visual communication, layout, and graphic design.",
  web: "Web Design — Certificate training focused on creating clear, engaging experiences for the web.",
  support: "IT Support — Attachment experience at KPA from October to December 2025 and TELKOM from September to December 2024."
};

document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".skill-card").forEach((skillCard) => {
      const active = skillCard === card;
      skillCard.classList.toggle("active", active);
      skillCard.setAttribute("aria-pressed", String(active));
    });
    if (skillFocus) {
      skillFocus.textContent = skillDescriptions[card.dataset.skill] || "";
    }
  });
});

/* Ash & Ember Dissolve Cycle for About Photo */
const aboutAshFrame = document.querySelector("#aboutAshFrame");
const aboutAshCanvas = document.querySelector("#aboutAshCanvas");

if (aboutAshFrame && aboutAshCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const actx = aboutAshCanvas.getContext("2d");
  let aboutParticles = [];

  function resizeAboutAshCanvas() {
    aboutAshCanvas.width = aboutAshFrame.clientWidth;
    aboutAshCanvas.height = aboutAshFrame.clientHeight;
  }
  resizeAboutAshCanvas();
  window.addEventListener("resize", resizeAboutAshCanvas);

  function spawnAboutAsh(count) {
    const w = aboutAshCanvas.width;
    const h = aboutAshCanvas.height;
    for (let i = 0; i < count; i++) {
      const ember = Math.random() > 0.45;
      aboutParticles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 1.4,
        vy: -0.6 - Math.random() * 1.8,
        size: 1.5 + Math.random() * 3.5,
        alpha: 0.95,
        decay: 0.008 + Math.random() * 0.012,
        color: ember ? "rgba(216, 180, 254," : "rgba(180, 170, 195,"
      });
    }
  }

  function animateAboutAsh() {
    actx.clearRect(0, 0, aboutAshCanvas.width, aboutAshCanvas.height);
    aboutParticles = aboutParticles.filter((p) => p.alpha > 0);
    for (const p of aboutParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;
      actx.fillStyle = `${p.color}${Math.max(0, p.alpha)})`;
      actx.beginPath();
      actx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      actx.fill();
    }
    requestAnimationFrame(animateAboutAsh);
  }
  animateAboutAsh();

  setInterval(() => {
    aboutAshFrame.classList.add("is-ash");
    spawnAboutAsh(130);
    setTimeout(() => {
      spawnAboutAsh(70);
      aboutAshFrame.classList.remove("is-ash");
    }, 1700);
  }, 6500);
}

/* Comments Section Logic */
const commentForm = document.querySelector("#commentForm");
const commentsList = document.querySelector("#commentsList");
const commentStatus = document.querySelector("#commentStatus");
const STORAGE_KEY = "claire_portfolio_comments_v1";

function loadComments() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveComments(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

function renderComments() {
  if (!commentsList) return;
  const items = loadComments();
  commentsList.innerHTML = "";

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "comment-item";

    const header = document.createElement("div");
    header.className = "comment-item-header";

    const author = document.createElement("strong");
    author.textContent = item.name;

    const date = document.createElement("span");
    date.textContent = item.date;

    const text = document.createElement("p");
    text.textContent = item.message;

    header.append(author, date);
    article.append(header, text);
    commentsList.appendChild(article);
  });
}

if (commentForm) {
  renderComments();

  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.querySelector("#commentName");
    const emailInput = document.querySelector("#commentEmail");
    const messageInput = document.querySelector("#commentMessage");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) {
      if (commentStatus) commentStatus.textContent = "Please enter your name and a comment.";
      return;
    }

    const items = loadComments();
    items.unshift({
      name,
      email,
      message,
      date: new Date().toLocaleDateString("en-KE", { year: "numeric", month: "short", day: "numeric" })
    });
    saveComments(items);
    renderComments();

    commentForm.reset();
    if (commentStatus) {
      commentStatus.textContent = "Comment posted.";
    }
  });
}

/* Gmail Subject Chooser */
const gmailSubjectSelect = document.querySelector("#gmailSubjectSelect");
const gmailComposeLink = document.querySelector("#gmailComposeLink");
const gmailAddress = "clairenafu003@gmail.com";

function updateGmailLink() {
  if (!gmailSubjectSelect || !gmailComposeLink) return;
  const subject = encodeURIComponent(gmailSubjectSelect.value);
  const nameVal = document.querySelector("#commentName")?.value.trim() || "";
  const msgVal = document.querySelector("#commentMessage")?.value.trim() || "";
  const bodyText = msgVal
    ? `${msgVal}${nameVal ? `\n\nFrom: ${nameVal}` : ""}`
    : nameVal
      ? `Hello Claire, my name is ${nameVal}.`
      : "";
  const bodyQuery = bodyText ? `&body=${encodeURIComponent(bodyText)}` : "";
  gmailComposeLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(gmailAddress)}&su=${subject}${bodyQuery}`;
}

if (gmailSubjectSelect) {
  gmailSubjectSelect.addEventListener("change", updateGmailLink);
  document.querySelector("#commentName")?.addEventListener("input", updateGmailLink);
  document.querySelector("#commentMessage")?.addEventListener("input", updateGmailLink);
  updateGmailLink();
}

/* Scroll Progress & Back to Top */
const scrollProgress = document.querySelector("#scrollProgress");
const backToTop = document.querySelector("#backToTop");

function updateScrollUI() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle("show", window.scrollY > 400);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();
if (backToTop) {
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
