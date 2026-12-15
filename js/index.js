// Textos en inglés. El español es el contenido original del HTML y se guarda al cargar.
const EN = {
  "nav.about": "About",
  "nav.experience": "Experience",
  "nav.stack": "Stack",
  "nav.projects": "Projects",
  "nav.homelab": "Server",
  "nav.contact": "Contact",

  "hero.status": "Backend Developer · currently at Degestec",
  "hero.lead": "I build APIs, wallets and microservices for online gaming platforms, with a focus on security, concurrency and making sure the numbers always add up.",
  "hero.cta1": "View experience",
  "hero.cta2": "Let's talk",
  "hero.cv": "Download CV",

  "stats.years": "years of experience as a developer",
  "stats.commits": "commits in production",
  "stats.repos": "repositories",
  "stats.services": "microservices built from scratch",

  "about.title": "About me",
  "about.p1": "I'm a backend developer focused on <strong>PHP/Laravel</strong> and <strong>Node.js/TypeScript</strong>. Since June 2025 I've been working at Degestec, in the online gaming and bingo industry: I develop the core backend of an online casino platform and contribute to designing its microservices from scratch.",
  "about.p2": "I enjoy work where details matter: balances that can't be duplicated, transactions that arrive late, webhooks that must be verified and financial reports that have to be exact. Before that I worked in Valencia integrating lead-generation APIs, CRMs and n8n automations, and in Mendoza (Argentina) as a full-stack developer connecting real-world systems —electronic invoicing with AFIP, payment providers, Mikrotik devices and biometric clocks over SSH. I keep learning Python.",

  "focus.1.t": "Wallets & payments",
  "focus.1.d": "Multi-currency wallets (balance, bonus, free spins), deposits, withdrawals and bank reconciliation.",
  "focus.2.t": "Integrations",
  "focus.2.d": "Seamless wallet with game aggregators and providers: idempotency, HMAC signing and late transactions.",
  "focus.3.t": "Microservices",
  "focus.3.d": "Services in Node.js, TypeScript, Prisma and Kafka: async messaging, signed webhooks and the outbox pattern.",
  "focus.4.t": "Security",
  "focus.4.d": "SSRF protection, refresh token rotation, rate limiting, 2FA and sensitive data kept out of logs.",

  "exp.title": "Experience",
  "exp.1.date": "Jun 2025 — present",
  "exp.1.place": "Valencia, Spain",
  "exp.1.summary": "Backend for an online casino platform and bingo hall management systems, in a microservices ecosystem.",
  "exp.1.b1": "Core casino backend (Laravel 12): player and back-office API, multi-currency wallets, deposits and withdrawals, reports and real-time updates with Laravel Reverb.",
  "exp.1.b2": "Seamless integration with game aggregators and providers: idempotent wallet, HMAC v2 signing, concurrency control and late transactions.",
  "exp.1.b3": "Contributed to designing and building microservices from scratch (Node.js, TypeScript, Prisma, Kafka), with signed webhooks and anti-replay protection.",
  "exp.1.b4": "Financial and regulatory reports for several markets (Spain and Chile) and a payments platform with bank reconciliation.",
  "exp.1.b5": "Quality: Pest tests, PHPStan static analysis, OpenAPI, CI and Conventional Commits.",
  "exp.2.date": "Mar 2024 — May 2025",
  "exp.2.place": "Valencia, Spain",
  "exp.2.title": "Junior Web Developer",
  "exp.2.summary": "Lead-generation APIs, process automation and integration with CRMs and external platforms.",
  "exp.2.b1": "Integrated and maintained multiple APIs for lead generation and data sync between external platforms and in-house systems.",
  "exp.2.b2": "Process automation with n8n, improving operational efficiency in business-critical workflows.",
  "exp.2.b3": "Connected the backend to external services such as Tipimail, Bitrix and other automation and CRM platforms.",
  "exp.2.b4": "Optimized and refactored internal systems to scale growing digital products.",
  "exp.2.b5": "Implemented cookie consent banners with Cookiebot for company projects.",

  "exp.3.date": "Jan 2022 — Mar 2023",
  "exp.3.title": "Full Stack Developer",
  "exp.3.summary": "Internal systems for an internet service provider: billing, collections, network and staff.",
  "exp.3.b1": "Built the electronic invoicing system connected to the AFIP (Argentine tax authority) Web Service.",
  "exp.3.b2": "SSH communication with routers to suspend service or throttle bandwidth.",
  "exp.3.b3": "Generated payment files with customer debts for several payment providers, and imported their responses to reconcile who had paid.",
  "exp.3.b4": "Extracted queues from the Mikrotik traffic controller and synced them with the database.",
  "exp.3.b5": "Sync with biometric clocks for employee attendance tracking, and contributed to the inventory system.",

  "stack.title": "Stack",
  "stack.data": "Data & messaging",
  "stack.quality": "Quality & infrastructure",

  "projects.title": "Side projects",
  "projects.lead": "What I build outside work to learn and try out new technologies.",
  "projects.1.kind": "Full stack · real time",
  "projects.1.d": "Platform for lost, found and adoptable pets in the Valencia area. Listings with photo and location on a map, and real-time chat between users.",
  "projects.2.kind": "Full stack · REST API",
  "projects.2.t": "HR Manager",
  "projects.2.d": "Human resources management system: REST API with token authentication and a web dashboard. I build it as part of a team using branches and reviewed pull requests, and it has a staging environment where every branch is tested before reaching production. Deployed on my home server and published through Cloudflare Tunnel.",
  "projects.2.shots": "View 8 screenshots",
  "projects.2.g1": "Dashboard: time off, monthly hours, birthdays, announcements and documents at a glance",
  "projects.2.g2": "Requests: HR approves or rejects time off, remote work and clock-in corrections",
  "projects.2.g3": "Time off and absences: yearly calendar, days left and the status of each request",
  "projects.2.g4": "Remote work: employees pick their days and HR approves them",
  "projects.2.g5": "Time tracking: daily hours per employee and monthly compliance",
  "projects.2.g6": "Announcements to the whole company or to a team, with priority levels",
  "projects.2.g7": "Documents: payslips, medical certificates and receipts for each employee",
  "projects.2.g8": "Mobile version",
  "projects.7.kind": "Front end · PWA · Audio",
  "projects.7.d": "App to learn guitar, bass and piano: interactive fretboard and keyboard, chords, scales, technique exercises with a metronome and ear training. It has a microphone tuner, recognizes chords live, can be played with a MIDI keyboard and works offline. Everything is stored on the device.",
  "projects.6.kind": "Full stack · PWA · OCR",
  "projects.6.d": "PWA to scan supermarket receipts (photo or PDF) and track shared spending as a couple. Receipts are read with local OCR, no external services, and it has reports by category and store, price history, a monthly budget with push alerts and sync between devices. Runs on my home server.",
  "projects.6.note": "Not on GitHub yet",
  "projects.3.kind": "Full stack · interactive UI",
  "projects.3.t": "My Library",
  "projects.3.d": "Personal library shown as a room with bookcases and work tables, where books are organized by dragging and dropping their spines onto the shelves.",
  "projects.4.kind": "Hardware · AI",
  "projects.4.d": "Desktop robot with a personality: an ESP32 with an OLED face and a PC acting as its brain (camera vision, voice and AI). Controlled from the phone with its own app, and it sings 8-bit songs.",

  "homelab.title": "My home server",
  "homelab.p1": "I'm learning to run my own server. I repurposed an old laptop (a Dell Vostro with a Ryzen 5, 16 GB of RAM and two SSDs), installed <strong>Ubuntu 24.04 LTS</strong> on it, and deploy my side projects there with <strong>Docker Compose</strong>.",
  "homelab.p2": "To make them reachable outside my local network I use <strong>Cloudflare Tunnel</strong> with <strong>my own domain</strong>: traffic comes in through Cloudflare and reaches the server without opening any ports on the router. Each project gets its own subdomain, such as <strong>tonica.fhnano.com</strong> or <strong>tickets.fhnano.com</strong>.",
  "homelab.p3": "A single <strong>cloudflared</strong> container serves almost every project through a shared Docker network (TicketWise and Tónica have their own tunnel). Only each project's entry service (nginx or the frontend) joins that network; databases and internal services stay isolated on the project's private network.",
  "homelab.now": "Where it stands today",
  "homelab.c1": "<strong>HR Manager</strong>: 9 containers (Laravel API, queues, scheduled tasks, WebSockets with Reverb, Nuxt frontend, two nginx —entry and API—, MySQL and the documentation site).",
  "homelab.c5": "<strong>HR Manager staging</strong>: an isolated copy of production where my teammate and I deploy branches to test them. Only code that already deployed cleanly to staging can reach production, always with a backup first and numbered versions to roll back if something breaks.",
  "homelab.c9": "<strong>My own admin panel</strong> (Laravel 12, Nuxt 4 and a dependency-free Python agent that is the only path to Docker): one-click staging and production deployments with live output, per-user and per-environment permissions, a full audit log, read-only database queries, email alerts for deployments, backups and security, mandatory 2FA, and installable as a PWA.",
  "homelab.c2": "<strong>TicketWise</strong>: a single container with the Node API, the PWA, SQLite and Tesseract OCR.",
  "homelab.c10": "<strong>Tónica</strong>: an nginx container serving the PWA, with its own Cloudflare tunnel.",
  "homelab.c3": "Docker starts with the machine without logging in, and containers restart on their own and have healthchecks.",
  "homelab.c6": "<strong>Monitoring</strong>: VictoriaMetrics and Grafana with host and per-container metrics, centralized logs with Loki and Alloy, and email alerts (disk, RAM, temperature, containers down).",
  "homelab.c7": "<strong>Automated nightly backups</strong> of databases, files and configuration, kept on the server plus an encrypted off-site copy on Google Drive using rclone. Unchanged data isn't uploaded again, and an email alert goes out if a backup fails or isn't uploaded.",
  "homelab.c8": "<strong>n8n</strong> for automations, with its own PostgreSQL database.",
  "homelab.c4": "Internal dashboards (Grafana, n8n, staging and the admin panel) are protected with Cloudflare Access, and the panel also with 2FA; key-only SSH with per-user tunnel limits; a reviewed firewall; automatic OS security updates, pinned and up-to-date image versions, and rotated Docker logs.",
  "homelab.next": "What I want to learn next",
  "homelab.n1": "Keep hardening the server with Fail2ban.",
  "homelab.panel.title": "Inside the admin panel",
  "homelab.panel.note": "Screenshots of the real panel with sample data: users, emails, commits and logs are made up.",
  "homelab.shot1": "Production deployment: what changes, new migrations and whether that exact code was already tested in staging",
  "homelab.shot2": "Dashboard: host metrics, containers and the Cloudflare tunnel",
  "homelab.shot3": "Per-user and per-environment permissions, and who can deploy over SSH",
  "homelab.shot4": "Read-only access to the project databases",
  "homelab.n3": "Building n8n automations connected to my projects.",
  "homelab.n4": "Automatic deployment with CI/CD on push.",
  "homelab.f1.t": "Visitor",
  "homelab.f1.d": "Connects from anywhere",
  "homelab.f2.t": "Own domain",
  "homelab.f2.d": "fhnano.com · DNS and subdomains on Cloudflare",
  "homelab.f3.d": "Outbound connection, no open ports",
  "homelab.f4.t": "Old laptop running Ubuntu",
  "homelab.f4.d": "On my local network",
  "homelab.f5.d": "One container per service",

  "contact.title": "Contact",
  "contact.lead": "Have a project or an offer? Drop me a line and I'll get back to you soon.",
  "form.name": "Name",
  "form.message": "Message",
  "form.send": "Send message",
  "form.privacy": "I only use your details to reply to you. I don't store or share them.",

  "footer.top": "Back to top ↑",
};

const i18nNodes = document.querySelectorAll("[data-i18n]");
const ES = {};
i18nNodes.forEach((el) => { ES[el.dataset.i18n] = el.innerHTML.trim(); });

// Duración de cada puesto (meses inclusivos, como LinkedIn) y años totales de experiencia
function monthsBetween(from, to) {
  const [fy, fm] = from.split("-").map(Number);
  let ty, tm;
  if (to) {
    [ty, tm] = to.split("-").map(Number);
  } else {
    const now = new Date();
    ty = now.getFullYear();
    tm = now.getMonth() + 1;
  }
  return (ty - fy) * 12 + (tm - fm) + 1;
}

function formatDuration(months, lang) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (lang === "en") {
    if (y) parts.push(y + (y === 1 ? " yr" : " yrs"));
    if (m) parts.push(m + (m === 1 ? " mo" : " mos"));
  } else {
    if (y) parts.push(y + (y === 1 ? " año" : " años"));
    if (m) parts.push(m + (m === 1 ? " mes" : " meses"));
  }
  return parts.join(" ");
}

function renderDurations(lang) {
  let total = 0;
  document.querySelectorAll(".timeline__duration").forEach((el) => {
    const months = monthsBetween(el.dataset.from, el.dataset.to);
    total += months;
    el.textContent = formatDuration(months, lang);
  });
  const years = document.getElementById("yearsExp");
  if (years && total) years.textContent = Math.floor(total / 12) + "+";
}

function setLang(lang) {
  const dict = lang === "en" ? EN : ES;
  i18nNodes.forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  document.documentElement.lang = lang;
  const cv = document.getElementById("cvLink");
  if (cv) cv.href = lang === "en" ? "assets/CV_FernandoHeredia_ing.pdf" : "assets/CV_FernandoHeredia.pdf";
  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
  renderDurations(lang);
  try { localStorage.setItem("lang", lang); } catch (e) { /* sin storage */ }
}

document.querySelectorAll(".lang__btn").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

let savedLang = null;
try { savedLang = localStorage.getItem("lang"); } catch (e) { /* sin storage */ }
if (savedLang === "en") setLang("en");
else renderDurations("es");

// Navbar: fondo al hacer scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Menú móvil
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

function setMenu(open) {
  links.classList.toggle("is-open", open);
  nav.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
links.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

// Link activo según la sección visible
const navAnchors = links.querySelectorAll("a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// Animación de aparición
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (el.closest(".hero") ? i * 80 : 0) + "ms";
  revealObserver.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();

// Formulario de contacto: envío a Formspree sin salir de la página
const FORM_MSG = {
  es: {
    sending: "Enviando…",
    ok: "¡Gracias por escribirme! Te respondo a la brevedad.",
    error: 'No se pudo enviar el mensaje. Probá de nuevo o escribime a <a href="mailto:fernandoheredia33@gmail.com">fernandoheredia33@gmail.com</a>.',
    subject: (name) => `Portfolio: mensaje de ${name}`,
  },
  en: {
    sending: "Sending…",
    ok: "Thanks for reaching out! I'll get back to you soon.",
    error: 'The message could not be sent. Please try again or email me at <a href="mailto:fernandoheredia33@gmail.com">fernandoheredia33@gmail.com</a>.',
    subject: (name) => `Portfolio: message from ${name}`,
  },
};

const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

function showStatus(type, html) {
  formStatus.hidden = false;
  formStatus.className = "form__status is-" + type;
  formStatus.innerHTML = html;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = FORM_MSG[document.documentElement.lang === "en" ? "en" : "es"];
  const button = form.querySelector('button[type="submit"]');
  const label = button.innerHTML;

  const data = new FormData(form);
  data.set("_subject", msg.subject(String(data.get("name")).trim()));

  button.disabled = true;
  button.textContent = msg.sending;
  formStatus.hidden = true;

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    form.reset();
    showStatus("ok", msg.ok);
  } catch (err) {
    showStatus("error", msg.error);
  } finally {
    button.disabled = false;
    button.innerHTML = label;
  }
});

// ---------- Galería de capturas en un <dialog> (panel y proyectos) ----------
// Cada ítem: { src, caption: nodo cuyo texto se lee al mostrarlo (así respeta el idioma activo) }.
const lightbox = document.getElementById("lightbox");
if (lightbox && typeof lightbox.showModal === "function") {
  const big = lightbox.querySelector("img");
  const caption = lightbox.querySelector(".lightbox__caption");
  const count = lightbox.querySelector(".lightbox__count");
  const navs = lightbox.querySelectorAll(".lightbox__nav");
  let items = [];
  let index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const item = items[index];
    big.src = item.src;
    big.alt = item.caption.textContent.trim();
    caption.textContent = big.alt;
    count.textContent = `${index + 1} / ${items.length}`;
  };
  const open = (list, i) => {
    items = list;
    navs.forEach((b) => { b.hidden = list.length < 2; });
    count.hidden = list.length < 2;
    show(i);
    lightbox.showModal();
  };

  // Capturas del panel: la galería son las 4 miniaturas de la sección.
  const panelBtns = [...document.querySelectorAll(".shot__btn")];
  const panelItems = panelBtns.map((btn) => ({
    src: btn.dataset.full,
    caption: btn.closest(".shot").querySelector("figcaption"),
  }));
  panelBtns.forEach((btn, i) => btn.addEventListener("click", () => open(panelItems, i)));

  // Proyectos: el botón apunta a una lista oculta <ul id="..."> con las imágenes y pies de foto.
  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    const list = document.getElementById(btn.dataset.gallery);
    if (!list) return;
    const projectItems = [...list.querySelectorAll("li")].map((li) => ({ src: li.dataset.src, caption: li }));
    btn.addEventListener("click", () => open(projectItems, 0));
  });

  navs.forEach((b) => b.addEventListener("click", () => show(index + Number(b.dataset.step))));
  lightbox.querySelector(".lightbox__close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("keydown", (e) => {
    if (items.length < 2) return;
    if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
  });

  // Deslizar con el dedo en móvil.
  let touchX = null;
  lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchX === null || items.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  });
}
