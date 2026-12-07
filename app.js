// ---------------------------------------------------------------------
// CourseBuddy frontend — talks to the Flask API
// ---------------------------------------------------------------------
const API = (window.API_BASE_URL || "").replace(/\/$/, "");

let selectedGoal = "";
let selectedLevel = "";

const goalContainer = document.getElementById("goal-options");
const levelContainer = document.getElementById("level-options");
const resultsEl = document.getElementById("results");
const loadingEl = document.getElementById("loading");
const emptyHintEl = document.getElementById("empty-hint");
const recommendBtn = document.getElementById("recommend-btn");

// ---- helpers --------------------------------------------------------
async function apiGet(path) {
  const res = await fetch(`${API}${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

async function apiPost(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text; // textContent => no HTML injection
  return node;
}

// ---- option buttons -------------------------------------------------
function renderOptions(container, items, getSelected, onSelect) {
  container.innerHTML = "";
  items.forEach((item) => {
    const btn = el("button", "option-button" + (getSelected() === item ? " selected" : ""), item);
    btn.type = "button";
    btn.addEventListener("click", () => onSelect(item));
    container.appendChild(btn);
  });
}

function setupOptions(goals, levels) {
  const drawGoals = () =>
    renderOptions(goalContainer, goals, () => selectedGoal, (g) => { selectedGoal = g; drawGoals(); });
  const drawLevels = () =>
    renderOptions(levelContainer, levels, () => selectedLevel, (l) => { selectedLevel = l; drawLevels(); });
  drawGoals();
  drawLevels();
}

// ---- YouTube links --------------------------------------------------
// Verified full-course videos for broad topics; anything else falls back
// to a YouTube search so we never guess a video ID.
const VIDEO_MAP = [
  { match: "javascript", id: "PkZNo7MFNFg" },
  { match: "typescript", id: "PkZNo7MFNFg" },
  { match: "html", id: "mU6anWqZJcc" },
  { match: "css", id: "mU6anWqZJcc" },
  { match: "python", id: "rfscVS0vtbw" },
  { match: "programming fundamentals", id: "rfscVS0vtbw" },
  { match: "node.js", id: "Oe421EPjeBE" },
  { match: "sql", id: "HXV3zeQKqGY" },
  { match: "react", id: "nTeuhbP7wdE" },
  { match: "machine learning", id: "i_LwzRVP7bg" },
  { match: "deep learning", id: "VyWAvY2CF9c" },
  { match: "neural network", id: "VyWAvY2CF9c" },
  { match: "statistics", id: "xxpc-HPKN28" },
  { match: "database", id: "26ls5lNiijk" },
  { match: "linux", id: "sWbUDq4S6Y8" },
  { match: "git", id: "zTjRZNkhiEU" },
  { match: "docker", id: "fqMOX6JJhGo" },
  { match: "kubernetes", id: "d6WC5n9G_sM" },
];

function openYoutubeFor(course) {
  const haystack = `${course.skill || ""} ${course.title}`.toLowerCase();
  const hit = VIDEO_MAP.find((entry) => haystack.includes(entry.match));
  const url = hit
    ? `https://www.youtube.com/watch?v=${hit.id}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(
        `${course.title} ${course.skill || ""} tutorial`.trim()
      )}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// ---- results --------------------------------------------------------
const courseIcon = (i) => (i === 0 ? "🚀" : i === 1 ? "⚡" : "💡");

function renderResults(courses, goal, level) {
  emptyHintEl.style.display = "none";
  resultsEl.innerHTML = "";

  const heading = el("div", "section-heading");
  heading.appendChild(el("p", "tag", "YOUR RESULTS"));
  heading.appendChild(el("h2", "", "Recommended Courses"));
  const sub = el("p");
  sub.append("Based on your goal of ");
  sub.appendChild(el("strong", "", goal));
  sub.append(" at ");
  sub.appendChild(el("strong", "", level));
  sub.append(" level.");
  heading.appendChild(sub);
  resultsEl.appendChild(heading);

  if (!courses.length) {
    resultsEl.appendChild(el("p", "empty-hint", "No courses found for that combination."));
    return;
  }

  const grid = el("div", "course-grid");
  courses.forEach((course, i) => {
    const card = el("div", "course-card");
    card.appendChild(el("div", "course-icon", courseIcon(i)));
    card.appendChild(el("div", "course-rating", `⭐ ${course.rating}`));
    card.appendChild(el("h3", "", course.title));
    card.appendChild(el("p", "", course.description));

    const info = el("div", "course-info");
    info.appendChild(el("span", "", `📊 ${course.level}`));
    info.appendChild(el("span", "", `⏱️ ${course.duration}`));
    card.appendChild(info);

    const btn = el("button", "view-button", "Explore Course →");
    btn.type = "button";
    btn.addEventListener("click", () => openYoutubeFor(course));
    card.appendChild(btn);
    grid.appendChild(card);
  });
  resultsEl.appendChild(grid);
}

function renderError(message) {
  emptyHintEl.style.display = "none";
  resultsEl.innerHTML = "";
  resultsEl.appendChild(el("p", "empty-hint", `⚠️ ${message}`));
}

async function recommendCourses() {
  if (!selectedGoal || !selectedLevel) {
    alert("Please select both your goal and level.");
    return;
  }
  resultsEl.innerHTML = "";
  emptyHintEl.style.display = "none";
  loadingEl.style.display = "block";
  recommendBtn.disabled = true;

  try {
    const data = await apiPost("/api/recommend", { goal: selectedGoal, level: selectedLevel, top_n: 6 });
    renderResults(data.courses, data.goal, data.level);
  } catch (err) {
    renderError(err.message || "Could not reach the server. Is the backend running?");
  } finally {
    loadingEl.style.display = "none";
    recommendBtn.disabled = false;
    document.getElementById("courses").scrollIntoView({ behavior: "smooth" });
  }
}

// ---- init -----------------------------------------------------------
async function init() {
  emptyHintEl.style.display = "block";
  recommendBtn.addEventListener("click", recommendCourses);
  try {
    const [g, l] = await Promise.all([apiGet("/api/goals"), apiGet("/api/levels")]);
    setupOptions(g.goals, l.levels);
  } catch (err) {
    renderError("Could not load goals from the server. Start the backend with: python app.py");
  }
}

init();
