"use strict";

const subjects = [
  { id: "matemaatika", name: "Matemaatika", grades: [5, 6, 8] },
  { id: "informaatika", name: "Informaatika", grades: [7] },
  { id: "inimeseopetus", name: "Inimeseõpetus", grades: [8] }
];

const folders = {
  lesson: "tunniulesanded/",
  homework: "kodused-ulesanded/"
};

const LIMIT = 8;

let mode = "lesson";
let subject = "matemaatika";
let grade = 5;
let showAll = false;

const catalogs = {
  lesson: [],
  homework: []
};

const status = {
  lesson: "loading",
  homework: "loading"
};

const $ = id => document.getElementById(id);

function el(tag, cls, text) {
  const node = document.createElement(tag);

  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;

  return node;
}

function taskUrl(path, type) {
  if (typeof path !== "string" || !path.trim()) return null;

  try {
    const base = new URL(folders[type], document.baseURI);
    const url = new URL(path, document.baseURI);

    return url.origin === base.origin &&
      url.pathname.startsWith(base.pathname)
      ? url.href
      : null;

  } catch {
    return null;
  }
}

function filterButton(label, active, click) {
  const b = el(
    "button",
    "filter-button" + (active ? " active" : ""),
    label
  );

  b.type = "button";
  b.setAttribute("aria-pressed", String(active));
  b.addEventListener("click", click);

  return b;
}

function renderFilters() {
  $("subject-buttons").replaceChildren(
    ...subjects.map(s =>
      filterButton(s.name, s.id === subject, () => {
        subject = s.id;

        if (!s.grades.includes(grade)) {
          grade = s.grades[0];
        }

        showAll = false;
        renderFilters();
        renderTasks();
      })
    )
  );

  const s = subjects.find(x => x.id === subject);

  $("grade-buttons").replaceChildren(
    ...s.grades.map(g =>
      filterButton(`${g}. klass`, g === grade, () => {
        grade = g;
        showAll = false;

        renderFilters();
        renderTasks();
      })
    )
  );
}

function card(task, index) {
  const a = el("a", "task-card");

  a.href = taskUrl(task.url, mode);

  const cover = el("div", "task-cover");

  const symbols = ["π", "×", "%", "√", "÷", "x", "+", "="];

  const symbol = el(
    "span",
    "cover-symbol",
    symbols[index % 8]
  );

  symbol.setAttribute("aria-hidden", "true");
  cover.append(symbol);

  const src = taskUrl(task.cover, mode);

  if (src) {
    const img = el("img");

    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";

    img.addEventListener("error", () => img.remove());

    img.src = src;
    cover.append(img);
  }

  const body = el("div", "task-content");

  body.append(
    el("h3", "", task.title),
    el("p", "", task.description || "Interaktiivne ülesanne")
  );

  const meta = el("div", "task-meta");

  const arrow = el("span", "task-arrow", "→");

  arrow.setAttribute("aria-hidden", "true");

  meta.append(
    el(
      "span",
      "task-type",
      mode === "lesson" ? "Harjutamine" : "Kodutöö"
    ),
    arrow
  );

  body.append(meta);
  a.append(cover, body);

  return a;
}

function dateValue(value) {
  const d = Date.parse(value);

  return Number.isFinite(d) ? d : 0;
}

function renderTasks() {
  const list = $("task-list");
  const all = $("show-all");

  list.replaceChildren();
  all.hidden = true;

  $("results-title").textContent =
    `${showAll ? "Kõik" : "Viimased"} ${
      mode === "lesson"
        ? "tunniülesanded"
        : "kodused ülesanded"
    }`;

  const context =
    `${subjects.find(s => s.id === subject).name} · ${grade}. klass`;

  $("results-count").textContent = context;

  if (status[mode] !== "ready") {
    list.append(
      el(
        "div",
        "empty-state",
        status[mode] === "loading"
          ? "Ülesannete laadimine..."
          : "Ülesannete laadimine ebaõnnestus. Palun värskenda lehte."
      )
    );

    return;
  }

  const filtered = catalogs[mode]
    .map((task, i) => ({ task, i }))
    .filter(({ task }) =>
      task.subject === subject &&
      task.grade === grade
    )
    .sort((a, b) =>
      dateValue(b.task.createdAt) -
      dateValue(a.task.createdAt) ||
      b.i - a.i
    )
    .map(x => x.task);

  $("results-count").textContent =
    `${context} · ${filtered.length} ${
      filtered.length === 1 ? "ülesanne" : "ülesannet"
    }`;

  if (!filtered.length) {
    list.append(
      el(
        "div",
        "empty-state",
        "Selle klassi ülesanded lisatakse peagi."
      )
    );

    return;
  }

  (showAll ? filtered : filtered.slice(0, LIMIT))
    .forEach((t, i) => list.append(card(t, i)));

  all.hidden = filtered.length <= LIMIT;

  all.textContent = showAll
    ? "Näita vähem ↑"
    : "Vaata kõiki →";

  all.setAttribute("aria-expanded", String(showAll));
}

async function loadCatalog(type) {
  try {
    const response = await fetch(
      `${folders[type]}catalog.json`,
      { cache: "no-cache" }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid catalog");
    }

    catalogs[type] = data.filter(t =>
      t &&
      typeof t.id === "string" &&
      typeof t.title === "string" &&
      typeof t.subject === "string" &&
      Number.isInteger(t.grade) &&
      taskUrl(t.url, type)
    );

    status[type] = "ready";

  } catch (error) {
    console.error("Catalog error:", type, error);

    status[type] = "error";
  }

  if (mode === type) {
    renderTasks();
  }
}

const categories = document.querySelectorAll(".category-card");

categories.forEach(b =>
  b.addEventListener("click", () => {
    mode = b.dataset.mode;
    showAll = false;

    categories.forEach(c => {
      const active = c.dataset.mode === mode;

      c.classList.toggle("active", active);
      c.setAttribute("aria-pressed", String(active));
    });

    renderTasks();
  })
);

$("show-all").addEventListener("click", () => {
  showAll = !showAll;
  renderTasks();
});

$("year").textContent = new Date().getFullYear();

renderFilters();
renderTasks();

loadCatalog("lesson");
loadCatalog("homework");
