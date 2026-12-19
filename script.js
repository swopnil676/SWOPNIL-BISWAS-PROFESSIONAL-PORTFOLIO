// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navAnchors = document.querySelectorAll(".nav-links a");

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});
navAnchors.forEach(link => link.addEventListener("click", closeMenu));

// Rotating role text with a typewriter effect
const roleElement = document.getElementById("typedRole");
const roles = ["SOFTWARE ENGINEER", "AI/ML ENGINEER", "GENERATIVE AI DEVELOPER"];
let roleIndex = 0, charIndex = roles[0].length, deleting = true;
function typeRole() {
  const current = roles[roleIndex];
  if (deleting) {
    charIndex--;
    roleElement.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 350);
      return;
    }
  } else {
    const next = roles[roleIndex];
    charIndex++;
    roleElement.textContent = next.slice(0, charIndex);
    if (charIndex >= next.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  }
  setTimeout(typeRole, deleting ? 42 : 78);
}
setTimeout(typeRole, 1800);

// Reveal elements as they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
function watchReveal(element) {
  element.style.setProperty("--delay", `${Number(element.dataset.delay || 0)}ms`);
  revealObserver.observe(element);
}
document.querySelectorAll(".reveal").forEach(watchReveal);

// Header state, scroll progress and active navigation
const header = document.querySelector(".site-header");
const progressBar = document.getElementById("progressBar");
const sections = [...document.querySelectorAll("main section[id]")];
function handleScroll() {
  header.classList.toggle("scrolled", window.scrollY > 20);
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navAnchors.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Subtle pointer glow on devices that support a fine pointer
const cursorGlow = document.getElementById("cursorGlow");
if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", event => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  }, { passive: true });
}

// Gentle 3D tilt on the profile card
const tiltCard = document.querySelector(".tilt-card");
if (tiltCard && window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  tiltCard.addEventListener("pointermove", event => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  });
  tiltCard.addEventListener("pointerleave", () => {
    tiltCard.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Projects: data-driven cards with filters (all repos verified from github.com/swopnil676)
const GH = "https://github.com/swopnil676/";
// cat: ai = Generative AI / agents, ml = machine learning, py = Python apps. Add `img` (file in assets/projects/) for a thumbnail.
const projects = [
  { t: "Multi-Agent AI Research System", k: "AGENTIC AI · RESEARCH", d: "Search, reader, writer and critic agents that research a topic on the web and compile a report.", s: ["Python", "LangChain", "Groq", "Tavily", "Streamlit"], cat: "ai", repo: "AI-Research-System", live: "https://ai-research-system-6gg23ngynkanpldfcynmtt.streamlit.app/", img: "multi-agent-ai-research-system.jpg" },
  { t: "AI Video Assistant", k: "GENERATIVE AI · RAG", d: "Turns YouTube videos into transcripts, summaries and answers to questions about the content.", s: ["Python", "Whisper", "LangChain", "RAG", "yt-dlp"], cat: "ai", repo: "AI-Video-Assistant", img: "ai-video-assistant.jpg" },
  { t: "AI Resume Analyzer", k: "GENERATIVE AI · RAG", d: "Analyzes a resume to extract candidate details, identify relevant skills and return structured insights.", s: ["Python", "LangChain", "RAG", "Pydantic"], cat: "ai", repo: null, img: "ai-resume-analyzer.jpg" },
  { t: "Credit Risk Prediction System", k: "MACHINE LEARNING · API", d: "Predicts loan default risk with a FastAPI backend and a responsive web interface.", s: ["Python", "Scikit-learn", "XGBoost", "FastAPI"], cat: "ml", repo: "CREDIT-RISK-PREDICTION-SYSTEM", live: "https://credit-risk-prediction-system-1vdj.onrender.com", img: "credit-risk-prediction.jpg" },
  { t: "E-Commerce Revenue Prediction", k: "MACHINE LEARNING · REGRESSION", d: "End-to-end revenue prediction with exploratory analysis, feature engineering and a web front end.", s: ["Python", "Pandas", "Scikit-learn", "Vercel"], cat: "ml", repo: "SALES-PREDICTION-SYSTEM", live: "https://sales-prediction-system-woad.vercel.app", img: "sales-revenue-predictor.jpg" },
  { t: "Car Price Prediction", k: "MACHINE LEARNING · API", d: "Predicts used-car prices with a Random Forest model behind a web app.", s: ["Python", "Scikit-learn", "FastAPI", "Streamlit"], cat: "ml", repo: "CAR-PRICE-PREDICTION", live: "https://car-price-prediction-bdxxqvprffszgjrn9bej73.streamlit.app/", img: "car-price-prediction.jpg" },
  { t: "Heart Stroke Prediction", k: "MACHINE LEARNING · CLASSIFICATION", d: "Estimates stroke risk from patient input features in a Streamlit app.", s: ["Python", "Pandas", "Scikit-learn", "Streamlit"], cat: "ml", repo: "HEART-STROKE-PREDICTION", live: "https://heart-stroke-prediction-gm4vbnkjarhaum5wf6sl3w.streamlit.app/", img: "heart-stroke-prediction.jpg" },
  { t: "Email Spam Detection System", k: "MACHINE LEARNING · NLP", d: "Classifies email text as spam or not spam with a machine learning model served through FastAPI.", s: ["Python", "Scikit-learn", "Pandas", "FastAPI"], cat: "ml", repo: null, img: "email-spam-detection.jpg" },
  { t: "Customer Purchase Predictor", k: "MACHINE LEARNING · CLASSIFICATION", d: "End-to-end project that predicts whether an online visitor will make a purchase.", s: ["Python", "Scikit-learn", "Jupyter"], cat: "ml", repo: "CUSTOMER-PURCHASE-PREDICTOR", live: "https://customer-purchase-predictor.onrender.com", img: "customer-purchase-predictor.jpg" },
  { t: "NYC Room Type Predictor", k: "MACHINE LEARNING · API", d: "Web application that predicts the room type of a New York listing, served through FastAPI.", s: ["Python", "FastAPI", "Machine Learning"], cat: "ml", repo: "NYC-ROOM-TYPE-PREDICTOR", live: "https://nyc-room-type-predictor-q75i.onrender.com", img: "nyc-room-type-predictor.jpg" },
  { t: "Movie Recommendation System", k: "MACHINE LEARNING · RECOMMENDER", d: "Content-based recommender built with Python, FastAPI and Streamlit.", s: ["Python", "Pandas", "FastAPI", "Streamlit"], cat: "ml", repo: "MOVIE-RECOMENDATION-SYSTEM", live: "https://movie-recomendation-system-dwp8gxdy6vpeopamtkm9cd.streamlit.app/", img: "movie-recommendation-system.jpg" },
  { t: "Gemini Terminal Chatbot", k: "GENERATIVE AI · TERMINAL", d: "Python terminal chatbot powered by the Google Gemini API.", s: ["Python", "Gemini API", "LLM"], cat: "ai", repo: "Gemini-3.6-Flash-Terminal-Chatbot", img: "gemini-terminal-chatbot.png" },
  { t: "Typing Speed Analyzer", k: "PYTHON · PRODUCTIVITY", d: "Calculates typing speed (WPM) and accuracy.", s: ["Python", "WPM"], cat: "py", repo: "Typing-Speed-Analyzer", img: "typing-speed-analyzer.png" },
  { t: "Python Weather App", k: "PYTHON · API INTEGRATION", d: "Fetches real-time weather information for a city.", s: ["Python", "Weather API"], cat: "py", repo: "Python-Weather-Application", img: "weather-app.png" },
  { t: "Attendance Management System", k: "PYTHON · OOP", d: "Command-line app for managing student attendance records and reports.", s: ["Python", "OOP", "JSON"], cat: "py", repo: "ATTENDENCE-MANAGEMENT-SYSTEM", img: "attendance-management-system.png" },
  { t: "Emotions Intelligence System", k: "AI · DEEP LEARNING", d: "AI-powered emotion intelligence system built with Python and TensorFlow.", s: ["Python", "TensorFlow", "NLP"], cat: "ai", repo: "EMOTIONS-INTELLIGENCE-SYSTEM", live: "https://emotions-intelligence-system.onrender.com" },
  { t: "Mental Health Score Predictor", k: "MACHINE LEARNING · API", d: "Web application that predicts mental health scores from lifestyle features.", s: ["Python", "Scikit-learn", "FastAPI"], cat: "ml", repo: "MENTAL-HEALTH-SCORE-PREDICTOR", live: "https://mental-health-score-predictor-t3vo.onrender.com" },
  { t: "Food Delivery Time Prediction", k: "MACHINE LEARNING · REGRESSION", d: "Random Forest regression model, tuned with RandomizedSearchCV, that predicts delivery time.", s: ["Python", "Scikit-learn", "Streamlit"], cat: "ml", repo: "Random-forest-Food-Delivery", live: "https://random-forest-food-delivery-gm2sikmbh6dhjn7fnhd7vy.streamlit.app/" },
  { t: "XGBoost Marks Prediction", k: "MACHINE LEARNING · REGRESSION", d: "Regression project that predicts student marks with XGBoost.", s: ["Python", "XGBoost", "Streamlit"], cat: "ml", repo: "XGboost-Marks-Prediction", live: "https://xgboost-marks-prediction-pz3bkdektzufbh3va5urjs.streamlit.app/" },
  { t: "Sentiment Analysis Tool", k: "NLP · TEXT ANALYSIS", d: "Command-line tool that scores text sentiment with VADER and keeps a JSON history.", s: ["Python", "NLTK", "VADER", "JSON"], cat: "ai", repo: "AI-POWERED-SENTIMENT-ANALYSIS-TOOL" },
];
const filters = [["all", "ALL"], ["live", "LIVE DEMOS"], ["ai", "GEN AI & AGENTS"], ["ml", "MACHINE LEARNING"], ["py", "PYTHON APPS"]];
const PAGE = 9;
const grid = document.getElementById("projectGrid");
const filterBar = document.getElementById("filterBar");
const moreBtn = document.getElementById("moreBtn");
let activeFilter = "all", expanded = false;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function link(href, label, className) {
  const a = el("a", `project-link ${className || ""}`.trim());
  a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
  a.append(label + " ", el("span", "", "↗"));
  return a;
}
function buildCard(p, i) {
  const card = el("article", "project-card reveal");
  card.dataset.delay = String((i % 3) * 70);
  const thumb = el("div", "project-thumb");
  const glyph = () => { thumb.replaceChildren(el("span", "thumb-glyph", p.t.split(" ").slice(0, 2).map(w => w[0]).join(""))); };
  if (p.img) {
    const img = new Image();
    img.src = `assets/projects/${p.img}`; img.alt = `${p.t} preview`; img.loading = "lazy";
    img.onerror = glyph;
    thumb.append(img);
  } else glyph();
  if (p.live) thumb.append(el("span", "live-badge", "LIVE"));
  const info = el("div", "project-info");
  const stack = el("div", "project-stack");
  p.s.forEach(t => stack.append(el("span", "", t)));
  const links = el("div", "project-links");
  links.append(p.repo ? link(GH + p.repo, "GitHub repo") : link(GH.slice(0, -1) + "?tab=repositories", "GitHub profile"));
  if (p.live) links.append(link(p.live, "Live application", "live"));
  info.append(el("div", "project-kicker", p.k), el("h3", "", p.t), el("p", "", p.d), stack, links);
  card.append(thumb, info);
  return card;
}
const cards = projects.map(buildCard);
grid.append(...cards);
cards.forEach(watchReveal);

function renderProjects() {
  const matches = projects.map((p, i) => [p, i]).filter(([p]) => activeFilter === "all" || (activeFilter === "live" ? p.live : p.cat === activeFilter));
  const limit = activeFilter === "all" && !expanded ? PAGE : matches.length;
  cards.forEach(c => { c.hidden = true; });
  matches.slice(0, limit).forEach(([, i]) => { cards[i].hidden = false; });
  const hiddenCount = matches.length - limit;
  moreBtn.hidden = !(activeFilter === "all" && (hiddenCount > 0 || expanded));
  moreBtn.textContent = expanded ? "Show fewer" : `Show ${hiddenCount} more projects`;
}
filters.forEach(([key, label]) => {
  const b = el("button", "filter-btn", label);
  b.type = "button"; b.setAttribute("aria-pressed", String(key === activeFilter));
  b.addEventListener("click", () => {
    activeFilter = key; expanded = false;
    filterBar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    renderProjects();
  });
  filterBar.append(b);
});
moreBtn.addEventListener("click", () => { expanded = !expanded; renderProjects(); });
renderProjects();

// Resume viewer
const resumeModal = document.getElementById("resumeModal");
const resumeImg = document.getElementById("resumeImg");
document.querySelectorAll("[data-resume-open]").forEach(btn => btn.addEventListener("click", () => {
  if (!resumeImg.src) resumeImg.src = document.querySelector(".resume-thumb img").getAttribute("src");
  resumeModal.showModal();
}));
document.getElementById("resumeClose").addEventListener("click", () => resumeModal.close());
resumeModal.addEventListener("click", e => { if (e.target === resumeModal) resumeModal.close(); });