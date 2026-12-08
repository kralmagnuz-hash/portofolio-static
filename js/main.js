/**
 * ===========================================================================
 * THE LAST ARCHIVE — NieR: Automata Inspired Portfolio Engine
 * Boot Sequence, Menu Navigation, Content Rendering, System Messages
 * ===========================================================================
 */

// ---------------------------------------------------------------------------
// 1. ARCHIVE DATA — All portfolio content lives here for easy editing
// ---------------------------------------------------------------------------
const ARCHIVE = {
  name: "KRAL MAGNUS",
  role: "BACKEND",

  sections: [
    {
      id: "profile",
      num: "01",
      title: "PROFILE",
      subtitle: "Identity and introduction",
      record: "001",
      systemMsg: "PERSONAL RECORD FOUND",
    },
    {
      id: "projects",
      num: "02",
      title: "PROJECTS",
      subtitle: "Records of completed work",
      record: "002",
      systemMsg: "PROJECT ARCHIVE RETRIEVED",
    },
    {
      id: "abilities",
      num: "03",
      title: "ABILITIES",
      subtitle: "Languages and technologies",
      record: "003",
      systemMsg: "SYSTEM CAPABILITIES LOADED",
    },
    {
      id: "journey",
      num: "04",
      title: "JOURNEY",
      subtitle: "Learning and experience",
      record: "004",
      systemMsg: "CHRONOLOGICAL DATA DECODED",
    },
    {
      id: "contact",
      num: "05",
      title: "CONTACT",
      subtitle: "Establish connection",
      record: "005",
      systemMsg: "CONNECTION CHANNEL OPEN",
    },
  ],

  profile: {
    name: "KRAL MAGNUS",
    role: "BACKEND",
    photo: "assets/profile.jpeg",
    bio: [
      'Hi! I am <strong>Kral magnus</strong>, a high school student at <strong>SMKN 71 JKT</strong> with a passionate focus on Backend and web development.',
      'I specialize in crafting clean layouts, modern typography, and responsive web interfaces. This archive contains my collected works and capabilities — records of a developer navigating the vast digital landscape.',
    ],
    quote: {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
    },
  },

  projects: [
    {
      numeral: "I",
      title: "P3R PORTFOLIO",
      subtitle: "Nier Automata Reload UI & Web Audio Engine",
      desc: "Pixel-perfect vanilla recreation with SVG color-inversion, Web Audio SFX, and video backdrops.",
      url: "#",
    },
    {
      numeral: "II",
      title: "Nier automata PORTO",
      subtitle: "Phantom Thieves Comic Showcase",
      desc: "Signature comic-book high-contrast red & black interactive developer showcase.",
      url: "#",
    },
    {
      numeral: "III",
      title: "P5 FONT GENERATOR",
      subtitle: "Ransom Cutout Typography Tool",
      desc: "Custom typeface exploration tool for Ransom and Solid font systems.",
      url: "#",
    },
    {
      numeral: "IV",
      title: "AIOS UTBK PLATFORM",
      subtitle: "Neumorphic SNBT Exam Simulator",
      desc: "High-performance exam simulation platform with clean neumorphic design.",
      url: "#",
    },
    {
      numeral: "V",
      title: "CREATIX AGENCY",
      subtitle: "High-Performance Modern Web Platform",
      desc: "Full-featured modern agency website with responsive layouts and smooth animations.",
      url: "#",
    },
  ],

  abilities: [
    {
      category: "FRONTEND & WEB ENGINEERING",
      code: "01",
      skills: [
        { name: "JavaScript / TypeScript", level: 92 },
        { name: "React · Next.js · Vue 3", level: 88 },
        { name: "HTML5 · Modern CSS3 · Tailwind", level: 95 },
        { name: "SvelteKit · State Management", level: 84 },
        { name: "WebGL · Three.js · Canvas", level: 80 },
        { name: "UI/UX Design · Figma Systems", level: 86 },
      ],
    },
    {
      category: "BACKEND & CLOUD ARCHITECTURE",
      code: "02",
      skills: [
        { name: "Node.js · Express · REST APIs", level: 85 },
        { name: "Python · FastAPI · Django", level: 82 },
        { name: "SQL · PostgreSQL · Supabase", level: 80 },
        { name: "Docker · CI/CD · Cloud Hosting", level: 76 },
        { name: "Git · GitHub · Workflows", level: 90 },
        { name: "WebSockets & Realtime Systems", level: 78 },
      ],
    },
    {
      category: "AI & MACHINE LEARNING",
      code: "03",
      skills: [
        { name: "Prompt Engineering & Agents", level: 90 },
        { name: "TensorFlow / PyTorch", level: 82 },
        { name: "NLP & LLM API Integration", level: 85 },
        { name: "Computer Vision · MediaPipe", level: 80 },
        { name: "Vector DB & RAG Architecture", level: 84 },
      ],
    },
    {
      category: "LANGUAGE PROFICIENCY",
      code: "04",
      skills: [
        { name: "Bahasa Indonesia (Native)", level: 100 },
        { name: "English (Professional)", level: 86 },
        { name: "English (Technical Writing)", level: 90 },
        { name: "English (Conversational)", level: 82 },
      ],
    },
  ],

  journey: [
    {
      year: "2025",
      event: "Began Learning Web Development",
      detail: "First steps into HTML, CSS, and JavaScript — the fundamentals of the digital frontier.",
    },
    {
      year: "2025",
      event: "Created First Portfolio Project",
      detail: "Built a website about Uniqlo with html, css, javascript, php.",
    },
    {
      year: "2025",
      event: "Nier automata Portfolio",
      detail: "Developed a comic-book inspired interactive showcase with bold red & black aesthetics.",
    },
    {
      year: "2025",
      event: "Persona 3 Reload Portfolio",
      detail: "Pixel-perfect recreation of P3R's pause menu with Web Audio API and video backdrops.",
    },
    {
      year: "2025",
      event: "AI & Machine Learning Exploration",
      detail: "Began integrating frontier LLMs, prompt engineering, and agentic coding workflows.",
    },
    {
      year: "2025",
      event: "The Last Archive",
      detail: "Designed this NieR: Automata-inspired archive terminal — blending game UI with portfolio design.",
    },
  ],

  contact: [
    {
      name: "GMAIL",
      value: "kralmagnuz@gmail.com",
      desc: "Primary communication channel for direct inquiries.",
      url: "mailto:aiosssml@gmail.com",
      icon: "mail",
    },
    {
      name: "GITHUB",
      value: "github.com/Aiosssss",
      desc: "Source code, repositories, and open-source experiments.",
      url: "https://github.com/Aiosssss",
      icon: "github",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2. BOOT SEQUENCE LINES
// ---------------------------------------------------------------------------
const BOOT_LINES = [
  { text: "> INITIALIZING ARCHIVE SYSTEM...", delay: 0 },
  { text: "> LOADING KERNEL................. OK", delay: 400, hasOk: true },
  { text: "> MOUNTING DATA RECORDS.......... OK", delay: 800, hasOk: true },
  { text: "> SCANNING PERSONAL DATA........ OK", delay: 1200, hasOk: true },
  { text: "> PERSONAL RECORDS FOUND", delay: 1600, highlight: true },
  { text: "> DECRYPTING RECORDS............ OK", delay: 2000, hasOk: true },
  { text: "> ARCHIVE READY", delay: 2600, ready: true },
  { text: "", delay: 2800 },
  { text: "> ENTERING THE LAST ARCHIVE...", delay: 3000, highlight: true },
];

// ---------------------------------------------------------------------------
// 3. SVG ICON TEMPLATES
// ---------------------------------------------------------------------------
const ICONS = {
  mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
    <path d="M22 7l-10 7L2 7"></path>
  </svg>`,
  github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>`,
  linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>`,
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>`,
  external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>`,
};

// ---------------------------------------------------------------------------
// 4. APPLICATION STATE
// ---------------------------------------------------------------------------
let currentSection = "profile";
let soundEnabled = false;
let bootComplete = false;
let isTransitioning = false;

// ---------------------------------------------------------------------------
// 5. DOM ELEMENT CACHE
// ---------------------------------------------------------------------------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
  bootScreen: $("#boot-screen"),
  bootLines: $("#boot-lines"),
  bootBar: $("#boot-bar"),
  bootBarWrap: $("#boot-bar-wrap"),
  bootSkip: $("#boot-skip"),
  grain: $(".grain"),
  scanlines: $(".scanlines"),
  app: $("#app"),
  headerName: $("#header-name"),
  sidebarNav: $("#sidebar-nav"),
  panel: $("#panel"),
  panelContent: $("#panel-content"),
  systemMsg: $("#system-msg"),
  systemMsgText: $("#system-msg-text"),
  bottomRecord: $("#bottombar-record"),
  soundToggle: $("#sound-toggle"),
  toggleState: $("#toggle-state"),
  particles: $("#particles"),
  sfxNav: $("#sfx-nav"),
  sfxConfirm: $("#sfx-confirm"),
  atmosphereVideo: $(".atmosphere-video"),
  splashScreen: $("#splash-screen"),
  splashWipe: $("#splash-wipe"),
};

// ---------------------------------------------------------------------------
// 6. SPLASH / OPENING SCREEN
// ---------------------------------------------------------------------------
function runSplash() {
  const splash = DOM.splashScreen;
  const wipe   = DOM.splashWipe;
  if (!splash) { runBoot(); return; }

  let entered = false;

  const enterArchive = () => {
    if (entered) return;
    entered = true;
    document.removeEventListener("keydown", enterArchive);
    document.removeEventListener("click",   enterArchive);

    // 1. Wipe to black
    wipe.classList.add("active");

    setTimeout(() => {
      // 2. Hide splash (already under the wipe)
      splash.classList.add("hidden");

      // 3. Brief hold on black, then fade wipe out revealing boot
      setTimeout(() => {
        wipe.classList.remove("active");
        wipe.classList.add("fade-out");
        runBoot();

        setTimeout(() => {
          wipe.remove();
        }, 800);
      }, 300);
    }, 500);
  };

  // Listen for any interaction after 1.8 s (let animations settle)
  setTimeout(() => {
    document.addEventListener("keydown", enterArchive, { once: true });
    document.addEventListener("click",   enterArchive, { once: true });
  }, 1800);
}

// ---------------------------------------------------------------------------
// 7. BOOT SEQUENCE
// ---------------------------------------------------------------------------
function runBoot() {
  let skipped = false;

  const skipBoot = () => {
    if (skipped) return;
    skipped = true;
    document.removeEventListener("keydown", skipBoot);
    document.removeEventListener("click", skipBoot);
    finishBoot();
  };

  // Allow skip after 800ms
  setTimeout(() => {
    document.addEventListener("keydown", skipBoot, { once: true });
    document.addEventListener("click", skipBoot, { once: true });
  }, 800);

  // Show progress bar
  setTimeout(() => {
    DOM.bootBarWrap.classList.add("visible");
  }, 200);

  // Type out boot lines with delays
  BOOT_LINES.forEach((line, i) => {
    setTimeout(() => {
      if (skipped) return;
      const div = document.createElement("div");
      div.className = "boot-line";
      div.style.animationDelay = "0ms";

      if (line.hasOk) {
        const parts = line.text.split("OK");
        div.textContent = parts[0];
        const okSpan = document.createElement("span");
        okSpan.className = "ok";
        okSpan.textContent = "OK";
        div.appendChild(okSpan);
      } else {
        div.textContent = line.text;
      }

      if (line.highlight) div.classList.add("highlight");
      if (line.ready) div.classList.add("ready");

      DOM.bootLines.appendChild(div);

      // Update progress bar
      const progress = Math.min(((i + 1) / BOOT_LINES.length) * 100, 100);
      DOM.bootBar.style.width = progress + "%";
    }, line.delay);
  });

  // Auto-finish after all lines
  const totalDuration = BOOT_LINES[BOOT_LINES.length - 1].delay + 800;
  setTimeout(() => {
    if (!skipped) finishBoot();
  }, totalDuration);
}

function finishBoot() {
  if (bootComplete) return;
  bootComplete = true;

  // Fade out boot screen
  DOM.bootScreen.classList.add("fade-out");

  setTimeout(() => {
    DOM.bootScreen.style.display = "none";

    // Activate overlays
    DOM.grain.classList.add("active");
    DOM.scanlines.classList.add("active");

    // Show main app
    DOM.app.classList.add("visible");

    // Play background video
    if (DOM.atmosphereVideo) {
      DOM.atmosphereVideo.play().catch(() => {});
    }

    // Initialize content
    initApp();
  }, 800);
}

// ---------------------------------------------------------------------------
// 7. APP INITIALIZATION
// ---------------------------------------------------------------------------
function initApp() {
  // Set header name
  DOM.headerName.textContent = ARCHIVE.name;

  // Render sidebar menu
  renderMenu();

  // Render initial section
  renderSection("profile", false);

  // Spawn particles
  spawnParticles();

  // Bind events
  bindEvents();
}

// ---------------------------------------------------------------------------
// 8. SIDEBAR MENU
// ---------------------------------------------------------------------------
function renderMenu() {
  DOM.sidebarNav.innerHTML = "";

  ARCHIVE.sections.forEach((section) => {
    const item = document.createElement("div");
    item.className = "nav-item" + (section.id === currentSection ? " active" : "");
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `${section.title}: ${section.subtitle}`);
    item.dataset.section = section.id;

    item.innerHTML = `
      <span class="nav-num mono">${section.num}</span>
      <div class="nav-text">
        <div class="nav-title">${section.title}</div>
        <div class="nav-subtitle">${section.subtitle}</div>
      </div>
    `;

    DOM.sidebarNav.appendChild(item);
  });
}

function setActiveMenu(sectionId) {
  $$(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.section === sectionId);
  });
}

// ---------------------------------------------------------------------------
// 9. CONTENT RENDERING — Section Router
// ---------------------------------------------------------------------------
function renderSection(sectionId, showMessage = true) {
  if (isTransitioning || sectionId === currentSection) return;
  isTransitioning = true;

  const sectionData = ARCHIVE.sections.find((s) => s.id === sectionId);
  if (!sectionData) { isTransitioning = false; return; }

  // Play nav sound
  if (soundEnabled && showMessage) playSound(DOM.sfxNav);

  // Update state
  currentSection = sectionId;
  setActiveMenu(sectionId);

  // Update bottom bar
  DOM.bottomRecord.textContent = `RECORD ${sectionData.record} // ${sectionData.title}`;

  // Fade out current content
  DOM.panelContent.classList.add("fading-out");

  const transitionDelay = showMessage ? 200 : 50;

  setTimeout(() => {
    // Show system message
    if (showMessage) showSystemMessage(sectionData.systemMsg);

    // Render new content
    switch (sectionId) {
      case "profile": renderProfile(); break;
      case "projects": renderProjects(); break;
      case "abilities": renderAbilities(); break;
      case "journey": renderJourney(); break;
      case "contact": renderContact(); break;
    }

    // Fade in new content
    DOM.panelContent.classList.remove("fading-out");

    // Scroll to top
    const scrollContainer = DOM.panelContent.closest(".panel-scroll");
    if (scrollContainer) scrollContainer.scrollTop = 0;

    setTimeout(() => {
      isTransitioning = false;
      // Trigger ability bar animations if on abilities section
      if (sectionId === "abilities") animateAbilityBars();
    }, 100);
  }, transitionDelay);
}

// ---------------------------------------------------------------------------
// 10. SYSTEM MESSAGE TOAST
// ---------------------------------------------------------------------------
let msgTimeout = null;

function showSystemMessage(text) {
  clearTimeout(msgTimeout);
  DOM.systemMsgText.textContent = text;
  DOM.systemMsg.classList.add("visible");

  msgTimeout = setTimeout(() => {
    DOM.systemMsg.classList.remove("visible");
  }, 2000);
}

// ---------------------------------------------------------------------------
// 11. SECTION RENDERERS
// ---------------------------------------------------------------------------

// ── PROFILE ──
function renderProfile() {
  const p = ARCHIVE.profile;
  DOM.panelContent.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">PERSONAL RECORD</h2>
      <span class="section-code mono">[001]</span>
    </div>
    <div class="section-rule"></div>

    <div class="profile-card">
      <div class="profile-photo-wrap">
        <img src="${p.photo}" alt="${p.name}" class="profile-photo" loading="lazy">
      </div>
      <div class="profile-identity">
        <h3 class="profile-name">${p.name}</h3>
        <div class="profile-role">${p.role}</div>
        <div class="profile-bio">
          ${p.bio.map((para) => `<p>${para}</p>`).join("")}
        </div>
      </div>
    </div>

    <div class="profile-quote">
      <blockquote class="quote-text">${p.quote.text}</blockquote>
      <cite class="quote-author mono">— ${p.quote.author}</cite>
    </div>

    <div class="profile-status">
      <span class="profile-status-dot"></span>
      <span>RECORD STATUS: ACTIVE</span>
    </div>
  `;
}

// ── PROJECTS ──
function renderProjects() {
  const projects = ARCHIVE.projects;
  DOM.panelContent.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">PROJECT ARCHIVE</h2>
      <span class="section-code mono">[002]</span>
    </div>
    <div class="section-rule"></div>

    <div class="section-label">RECORDS OF COMPLETED WORK</div>

    <div class="projects-grid">
      ${projects
      .map(
        (proj, i) => `
        <a href="${proj.url}" class="project-card stagger-item" style="animation-delay: ${i * 80}ms" target="${proj.url !== '#' ? '_blank' : '_self'}" rel="noopener noreferrer">
          <div class="project-card-head">
            <span class="project-numeral mono">${proj.numeral}</span>
            <span class="project-line"></span>
            <span class="project-title">${proj.title}</span>
          </div>
          <div class="project-subtitle">${proj.subtitle}</div>
          <div class="project-desc">${proj.desc}</div>
          <span class="project-arrow mono">VIEW →</span>
        </a>
      `
      )
      .join("")}
    </div>
  `;
}

// ── ABILITIES ──
function renderAbilities() {
  const groups = ARCHIVE.abilities;
  DOM.panelContent.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">SYSTEM CAPABILITIES</h2>
      <span class="section-code mono">[003]</span>
    </div>
    <div class="section-rule"></div>

    ${groups
      .map(
        (group) => `
      <div class="ability-group">
        <div class="ability-group-header">
          <span class="ability-group-title">${group.category}</span>
          <span class="ability-group-code mono">[${group.code}]</span>
        </div>
        ${group.skills
            .map(
              (skill) => `
          <div class="ability-row">
            <span class="ability-name">${skill.name}</span>
            <div class="ability-bar-track">
              <div class="ability-bar-fill" data-level="${skill.level}"></div>
            </div>
            <span class="ability-level mono">${skill.level}</span>
          </div>
        `
            )
            .join("")}
      </div>
    `
      )
      .join("")}
  `;
}

function animateAbilityBars() {
  const bars = $$(".ability-bar-fill");
  bars.forEach((bar, i) => {
    const level = bar.dataset.level;
    setTimeout(() => {
      bar.style.width = level + "%";
      bar.classList.add("animated");
    }, i * 60);
  });
}

// ── JOURNEY ──
function renderJourney() {
  const events = ARCHIVE.journey;
  DOM.panelContent.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">CHRONOLOGICAL RECORD</h2>
      <span class="section-code mono">[004]</span>
    </div>
    <div class="section-rule"></div>

    <div class="section-label">TIMELINE OF LEARNING & EXPERIENCE</div>

    <div class="journey-timeline">
      ${events
      .map(
        (ev, i) => `
        <div class="journey-item" style="animation-delay: ${i * 120}ms">
          <div class="journey-year mono">${ev.year}</div>
          <div class="journey-event">${ev.event}</div>
          <div class="journey-detail">${ev.detail}</div>
        </div>
      `
      )
      .join("")}
    </div>
  `;
}

// ── CONTACT ──
function renderContact() {
  const channels = ARCHIVE.contact;
  DOM.panelContent.innerHTML = `
    <div class="section-header">
      <h2 class="section-title">CONNECTION REQUEST</h2>
      <span class="section-code mono">[005]</span>
    </div>
    <div class="section-rule"></div>

    <div class="section-label">ESTABLISH LINK</div>

    <div class="contact-channels">
      ${channels
      .map(
        (ch, i) => `
        <a href="${ch.url}" class="contact-card stagger-item" style="animation-delay: ${i * 100}ms" target="${ch.url.startsWith('mailto') ? '_self' : '_blank'}" rel="noopener noreferrer">
          <div class="contact-icon">
            ${ICONS[ch.icon] || ICONS.external}
          </div>
          <div class="contact-info">
            <div class="contact-channel-name">${ch.name}</div>
            <div class="contact-value">${ch.value}</div>
            <div class="contact-rule"></div>
            <div class="contact-desc">${ch.desc}</div>
          </div>
        </a>
      `
      )
      .join("")}
    </div>

    <div class="contact-status">
      <span class="contact-status-dot"></span>
      <span>STATUS: AWAITING CONNECTION</span>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// 12. SOUND SYSTEM
// ---------------------------------------------------------------------------
function playSound(audioEl) {
  if (!audioEl || !soundEnabled) return;
  try {
    audioEl.currentTime = 0;
    audioEl.volume = 0.3;
    audioEl.play().catch(() => { });
  } catch (e) { /* silently fail */ }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  DOM.toggleState.textContent = soundEnabled ? "ON" : "OFF";
  DOM.soundToggle.classList.toggle("on", soundEnabled);

  if (soundEnabled) {
    // Preload audio
    if (DOM.sfxNav) DOM.sfxNav.load();
    if (DOM.sfxConfirm) DOM.sfxConfirm.load();
    playSound(DOM.sfxConfirm);
  }
}

// ---------------------------------------------------------------------------
// 13. PARTICLE SYSTEM
// ---------------------------------------------------------------------------
function spawnParticles() {
  if (!DOM.particles) return;

  // Respect reduced motion
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const count = 25;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 12 + Math.random() * 20 + "s";
    p.style.animationDelay = Math.random() * 15 + "s";
    p.style.width = (1 + Math.random() * 2) + "px";
    p.style.height = p.style.width;
    p.style.opacity = 0;
    DOM.particles.appendChild(p);
  }
}

// ---------------------------------------------------------------------------
// 14. EVENT BINDING
// ---------------------------------------------------------------------------
function bindEvents() {
  // ── Menu clicks ──
  DOM.sidebarNav.addEventListener("click", (e) => {
    const item = e.target.closest(".nav-item");
    if (!item) return;
    renderSection(item.dataset.section);
  });

  // ── Menu keyboard ──
  DOM.sidebarNav.addEventListener("keydown", (e) => {
    const item = e.target.closest(".nav-item");
    if (!item) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      renderSection(item.dataset.section);
    }
  });

  // ── Global keyboard navigation ──
  document.addEventListener("keydown", (e) => {
    if (!bootComplete || isTransitioning) return;

    const sections = ARCHIVE.sections;
    const currentIdx = sections.findIndex((s) => s.id === currentSection);

    switch (e.key) {
      case "ArrowUp":
      case "ArrowLeft":
        e.preventDefault();
        if (currentIdx > 0) {
          renderSection(sections[currentIdx - 1].id);
        }
        break;

      case "ArrowDown":
      case "ArrowRight":
        e.preventDefault();
        if (currentIdx < sections.length - 1) {
          renderSection(sections[currentIdx + 1].id);
        }
        break;

      case "1": case "2": case "3": case "4": case "5":
        const idx = parseInt(e.key) - 1;
        if (sections[idx]) renderSection(sections[idx].id);
        break;
    }
  });

  // ── Sound toggle ──
  DOM.soundToggle.addEventListener("click", toggleSound);
}

// ---------------------------------------------------------------------------
// 15. LAUNCH
// ---------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  runSplash();
});
